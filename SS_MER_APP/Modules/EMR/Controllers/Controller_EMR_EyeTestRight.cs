using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.DynamicData;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_EyeTestRight
    {
        static string AccessProgramCode = "EMR";
        public static string GetAllEyeTestRightJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.EMR_EyeTestRightViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date)))

                         select c).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.EyeTestRID = row.EyeTestRID;
                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.Distance = row.Distance;
                the_record.STest = row.STest;
                the_record.CTest = row.CTest;
                the_record.ATest = row.ATest;
                the_record.UD = row.UD;
                the_record.CYL = row.CYL;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;

                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static EMR_EyeTestRightView GetEyeTestRight(string eyetestright_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_EyeTestRightViews where c.EyeTestRID == eyetestright_id && c.Active == true select c).FirstOrDefault();
        }

        public static string GetAllEyeTestRightJSONByTestNo(string RequestID, string eyetestright_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            var Query = (from c in dc.EMR_EyeTestRightViews
                         where c.Active == true
                         && c.EyeTestRID == eyetestright_id

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.EyeTestRID = row.EyeTestRID;
                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.Distance = row.Distance;
                the_record.STest = row.STest;
                the_record.CTest = row.CTest;
                the_record.ATest = row.ATest;
                the_record.UD = row.UD;
                the_record.CYL = row.CYL;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;

                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string DeleteEyeTestRight(string eyetestright_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_EyeTestRight schedule = new EMR_EyeTestRight();
                schedule = (from c in dc.EMR_EyeTestRights where c.EyeTestRID == eyetestright_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = eyetestright_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveEyeTestRight(
         string eyetestright_id,
        // string patient_id,
         string distance,
         string s_test,
         string c_test,
         string a_test,
         string remark,
         string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_EyeTestRight the_record = new EMR_EyeTestRight();

                if (eyetestright_id == "" || eyetestright_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_EyeTestRight()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            EyeTestRID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_EyeTestRights.InsertOnSubmit(the_record);
                        eyetestright_id = the_record.EyeTestRID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_EyeTestRights where c.EyeTestRID == eyetestright_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Distance = distance;

                //if (the_record.RFirstmmhg == 0)
                //{
                //    the_record.RFirstmmhg = R_first;
                //}


                the_record.STest = s_test;
                the_record.CTest = c_test;
                the_record.ATest = a_test;

                the_record.Remark = remark;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                #region update the log for EyeTest

                EMR_EyeTestRight log_obj = dc.GetChangeSet().Updates.OfType<EMR_EyeTestRight>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_EyeTestRights.GetModifiedMembers(log_obj).ToList(), eyetestright_id, RequestID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.EyeTestRID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_EyeTestRightViews
                                        where
                       (
                           c.Distance.ToString().Contains(search_text)
                           || c.RResult.ToString().Contains(search_text)
                         || c.LResult.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.EyeTestRID).ToList();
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