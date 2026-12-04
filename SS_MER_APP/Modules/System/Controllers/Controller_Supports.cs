using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using System.Data.Linq;


namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_Supports
    {
        static string AccessProgramCode = "SYSTEM";
        public static List<TIC_SupportView> GetAllTeamSupport(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_SupportViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static TIC_SupportView GetTeamSupport(string support_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            TIC_SupportView the_result = (from c in dc.TIC_SupportViews where c.SupportID == support_id && c.Active == true select c).FirstOrDefault();

            return the_result;
        }

        public static string DeleteTeamSupport(string support_id, string user_id, string RequestID)
        {
            //Security Check
          

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                TIC_Support req = new TIC_Support();
                req = (from c in dc.TIC_Supports where c.SupportID == support_id && c.Active == true select c).FirstOrDefault();
                if (req == null)
                    return "Error~We can't find";
                req.Active = false;
                req.ModifiedOn = DateTime.Now;
                req.ModifiedBy = user_id;
                req.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string SaveTeamSupport(string support_id,
            string user_id,
            string support_no,
            string support_date,
            string project_id,
            string request_by_info,
            string support_by_id,
            string module,
            string support_type,
            string is_remote,
            string is_site_visit,
            string duration,
            string support_desc,
            string support_status,
            string remark,
            string approved_by_id,
            string approved_on,
            string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                TIC_Support the_record = new TIC_Support();
                if (support_id == "" || support_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                    the_record = new TIC_Support()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        SupportID = Guid.NewGuid().ToString(),
                        SupportNo = SS_MER_APP.Controllers.Controller_RunningNo.GetNewRunningCode("SupportNo", user_id),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.TIC_Supports.InsertOnSubmit(the_record);
                    support_id = the_record.SupportID;
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.TIC_Supports where c.SupportID == support_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.SupportDate = System.Convert.ToDateTime(support_date);
                the_record.ProjectID = project_id;
                the_record.RequestByInfo = request_by_info;
                the_record.SupportByID = support_by_id;
                the_record.Module = module;
                the_record.SupportType = support_type;
                the_record.IsRemote = System.Convert.ToBoolean(is_remote);
                the_record.IsSiteVisit = System.Convert.ToBoolean(is_site_visit);
                the_record.Duration = System.Convert.ToInt16(duration);
                the_record.SupportDescription = support_desc;
                the_record.SupportStatus = support_status;
                the_record.Remark = remark;
                the_record.ApprovedBy = approved_by_id;

                DateTime approved_Date = DateTime.Today;
                DateTime.TryParseExact(approved_on, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out approved_Date);
                if (approved_Date == DateTime.Today && approved_Date != null)
                {
                    approved_Date = Convert.ToDateTime(approved_Date); // null
                }
                the_record.ApprovedOn = approved_Date;

                #region update the log for Bot_Promotion

                TIC_Support log_obj = dc.GetChangeSet().Updates.OfType<TIC_Support>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TIC_Supports.GetModifiedMembers(log_obj).ToList(), support_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.SupportID + "~" + the_record.SupportNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllTeamSupportJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
          
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);


            //Add into Query Statment
            var Query = (from c in dc.TIC_SupportViews
                         where
                         (((search_period == "true" && c.SupportDate >= from_date_search && c.SupportDate
                              <= to_date_search)
                         || (search_period == "false" && c.SupportDate == from_date_search)))
                         && c.Active == true

                         orderby c.SupportNo ascending
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic request = new Newtonsoft.Json.Linq.JObject();

                request.SupportID = row.SupportID;
                request.SupportNo = row.SupportNo;
                request.SupportDate = row.SupportDate;
                request.ProjectID = row.ProjectID;
                request.ProjectCode = row.ProjectCode;
                request.RequestByInfo = row.RequestByInfo;
                request.SupportByID = row.SupportByID;
                request.SupportName = row.SupportName;
                request.Module = row.Module;
                request.SupportType = row.SupportType;
                request.IsRemote = row.IsRemote;
                request.IsSiteVisit = row.IsSiteVisit;
                request.Duration = row.Duration;
                request.SupportDescription = row.SupportDescription;
                request.SupportStatus = row.SupportStatus;
                request.Remark = row.Remark;
                request.ApprovedBy = row.ApprovedBy;
                request.ApprovedOn = row.ApprovedOn;
                lists.Add(request);
            }
            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.TIC_SupportViews
                                        where (c.RequestByInfo.Contains(search_text) || c.SupportNo.Contains(search_text))
                                        && c.Active == true
                                        select c.SupportID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }


        }

    }
}