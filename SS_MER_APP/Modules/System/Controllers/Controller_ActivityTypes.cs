using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using System.Data.Linq;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_ActivityTypes
    {
        static string AccessProgramCode = "SYSTEM";
       
        public static TIC_ActivityTypeView GetActivityType(string activityType_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_ActivityTypeViews where c.ActivityTypeID == activityType_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteActivityType(string activityType_id, string user_id, string RequestID)
        {
            //Security Check
            

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                TIC_ActivityType dep = new TIC_ActivityType();
                dep = (from c in dc.TIC_ActivityTypes where c.ActivityTypeID == activityType_id && c.Active == true select c).FirstOrDefault();
                if (dep == null)
                    return "Error~We can't find";
                dep.Active = false;
                dep.ModifiedOn = DateTime.Now;
                dep.ModifiedBy = user_id;
                dep.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string SaveActivityType(
            string activityType_id,
            string user_id,
            string activityTypeLabel,
            string activityTypeCode,
            string remark,
            string RequestID)
        {
            try
            {
                //Security Check
               

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                TIC_ActivityType activityType = new TIC_ActivityType();

                if (activityType_id == "")
                {
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, user_id, "create")) throw new Exception("No Access.");
                    activityType = new TIC_ActivityType()
                    {
                        Active = true,
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        ActivityTypeID = Guid.NewGuid().ToString(),


                    };
                    activityType_id = activityType.ActivityTypeID;
                    dc.TIC_ActivityTypes.InsertOnSubmit(activityType);
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, user_id, "update")) throw new Exception("No Access.");
                    activityType = (from c in dc.TIC_ActivityTypes where c.ActivityTypeID == activityType_id select c).FirstOrDefault();
                    if (activityType == null) throw new Exception("System cannot find the record.");
                }


                activityType.ActivityTypeLabel = string.IsNullOrEmpty(activityTypeLabel) ? "" : activityTypeLabel.Replace("%27", "");
                activityType.ActivityTypeCode = string.IsNullOrEmpty(activityTypeCode) ? "" : activityTypeCode.Replace("%27", "");
                activityType.Remark = string.IsNullOrEmpty(remark) ? "" : remark.Replace("%27", "");
                activityType.ModifiedBy = user_id;
                activityType.ModifiedOn = DateTime.Now;
                activityType.LastAction = Guid.NewGuid().ToString();

                #region update the log for Bot_Promotion

                TIC_ActivityType log_obj = dc.GetChangeSet().Updates.OfType<TIC_ActivityType>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TIC_ActivityTypes.GetModifiedMembers(log_obj).ToList(), activityType_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();


                return "Success~" + activityType.ActivityTypeID + "~" + activityType.ActivityTypeCode;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllActivityTypeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.TIC_ActivityTypeViews
                         where c.Active == true
                         orderby c.ActivityTypeCode ascending
                         select new TIC_ActivityTypeView
                         {
                             ActivityTypeID = c.ActivityTypeID,
                             ActivityTypeLabel = c.ActivityTypeLabel,
                             ActivityTypeCode = c.ActivityTypeCode,
                             Remark = c.Remark

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic activityType = new Newtonsoft.Json.Linq.JObject();

                activityType.ActivityTypeID = row.ActivityTypeID;
                activityType.ActivityTypeLabel = row.ActivityTypeLabel;
                activityType.ActivityTypeCode = row.ActivityTypeCode;
                activityType.Remark = row.Remark;


                lists.Add(activityType);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.TIC_ActivityTypes
                                        where
                (
                c.ActivityTypeLabel.Contains(search_text) ||
                c.ActivityTypeCode.Contains(search_text)

                )
                && c.Active == true
                                        select c.ActivityTypeID).ToList();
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