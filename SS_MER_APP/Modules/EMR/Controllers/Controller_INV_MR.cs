using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INV_MR
    {              
        private static IFormatProvider enUS;
        static string AccessProgramCode = "MR";
        /* for get all MR data  */
        public static string GetAllMRJSON(string RequestID, string from_date, string to_date, string search_period)
        {
         
            LINQ_SYSTEMDataContext dc_master = new LINQ_SYSTEMDataContext();
            //Security Check
            SysUserView the_user = (from c in dc_master.SysUserViews where c.UserID == RequestID where c.Active == true select c).FirstOrDefault();

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);
            var Query= new List<INV_MRVIew>(); 
          if (  the_user.DepartmentName != "StationUser")
            {
                Query = (from c in dc.INV_MRVIews
                         where
                            (((search_period == "true" && c.MRDate.Value.Date >= from_date_search.Date && c.MRDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.MRDate.Value.Date == from_date_search.Date)))
                            && c.Active == true 

                         select c).ToList();
            }
            else
            {
                Query = (from c in dc.INV_MRVIews
                         where
                            (((search_period == "true" && c.MRDate.Value.Date >= from_date_search.Date && c.MRDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.MRDate.Value.Date == from_date_search.Date)))
                            && c.Active == true && (c.StationID == the_user.StationID)

                         select c).ToList();

            }
         

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.MRID = row.MRID;
                the_record.MRNo = row.MRNo;
                the_record.MRDate = row.MRDate;
                the_record.MRType = row.MRType;
                the_record.RequestByID = row.RequestByID;
                the_record.RequestByUser = row.RequestByUser;
                the_record.RequestToID = row.RequestToID;
                the_record.RequestToUser = row.RequestToUser;
                the_record.StationID = row.StationID;
                the_record.StationName = row.StationName;
                the_record.ApprovedBy = row.ApprovedBy;
                the_record.SuperApprovedBy = row.SuperApprovedBy;
                the_record.SuperApprovedByUser = row.SuperApprovedByUser;
                the_record.AprrovedByUser = row.AprrovedByUser;
                the_record.ApprovedRemark = row.ApprovedRemark;
                the_record.CreatedByCode = row.CreatedByCode;
                if (row.MRStatus == "New") {
                    the_record.MRStatus ="    "+ row.MRStatus;
                }
                else if (row.MRStatus == "Checked")
                {
                    the_record.MRStatus = "   " + row.MRStatus;
                }
                else if (row.MRStatus == "Requested")
                {
                    the_record.MRStatus = "  " + row.MRStatus;
                }
                else if (row.MRStatus == "Partial Issued")
                {
                    the_record.MRStatus = " " + row.MRStatus;
                }
                else 
                    the_record.MRStatus = row.MRStatus;               

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get all MR data  */
        public static string GetAllMRDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess("ISSUE", RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
          
            var Query = (from c in dc.INV_MRVIews                       
                           where c.Active == true && c.MRStatus!="New" && c.MRStatus!="Issued" && c.MRStatus!= "Rejected" && c.MRStatus != "Checked"
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.MRID = row.MRID;
                the_record.MRNo = row.MRNo;
                the_record.MRDate = row.MRDate;
                the_record.MRType = row.MRType;
                the_record.RequestByID = row.RequestByID;
                the_record.RequestByUser = row.RequestByUser;
                the_record.RequestToID = row.RequestToID;
                the_record.RequestToUser = row.RequestToUser;
                the_record.StationID = row.StationID;
                the_record.StationName = row.StationName;
                the_record.ApprovedBy = row.ApprovedBy;
                the_record.SuperApprovedBy = row.SuperApprovedBy;
                the_record.SuperApprovedByUser = row.SuperApprovedByUser;
                the_record.AprrovedByUser = row.AprrovedByUser;
                the_record.ApprovedRemark = row.ApprovedRemark;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.MRStatus = row.MRStatus;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one MR data */
        public static INV_MRVIew GetMR(string mr_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_MRVIews where c.MRID == mr_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete MR*/
        public static string DeleteMR(string mr_id, string RequestID)
        { 
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                INV_MR the_operator = new INV_MR();
                the_operator = (from c in dc.INV_MRs where c.MRID == mr_id && c.Active == true select c).FirstOrDefault();
                if (the_operator == null)
                    return "Error~We can't find";
                the_operator.Active = false;
                the_operator.ModifiedOn = DateTime.Now;
                the_operator.ModifiedBy = RequestID;
                the_operator.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save MR */
        public static string SaveMR(
            string mr_id,
            string mr_date,
            string mr_type,
            string requestby_user,
            string requestto_user,
            string location,
            string approvedby_user,
            string superApprovedby_user,
            string status,
            string remark, 
            string stsremark,
            string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                INV_MR the_record = new INV_MR();
                if (mr_id == "" || mr_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new INV_MR()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            MRID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            MRNo = Controller_RunningNo.GetNewRunningCode("INV_MR", RequestID)
                        };
                        dc.INV_MRs.InsertOnSubmit(the_record);
                        mr_id = the_record.MRID;
                    }
  
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_MRs where c.MRID == mr_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
             
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                DateTime re_date = DateTime.Today;
                DateTime.TryParseExact(mr_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out re_date);
                if (re_date.Year < 2000)
                    re_date = DateTime.Now;
                the_record.MRDate = re_date;
                the_record.MRType = mr_type;
                the_record.RequestByID = requestby_user;
                the_record.RequestToID = requestto_user;
                the_record.ApprovedBy = approvedby_user;
                the_record.SuperApprovedBy = superApprovedby_user;
                the_record.StationID = location;
                the_record.ApprovedRemark = remark;
                the_record.MRStatus = status;
                the_record.StatusRemark = stsremark;
                #region update the log for Brand

                INV_MR log_obj = dc.GetChangeSet().Updates.OfType<INV_MR>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_MRs.GetModifiedMembers(log_obj).ToList(), mr_id, RequestID, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.MRID+"~"+the_record.MRNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for MR advance search */
        public static string do_single_search(string search_text, string RequestID)
        { 
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_MRVIews
                                        where
                       (
                        c.MRNo.Contains(search_text)
                   

                       )
                            && c.Active == true
                                        select c.MRID).ToList();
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