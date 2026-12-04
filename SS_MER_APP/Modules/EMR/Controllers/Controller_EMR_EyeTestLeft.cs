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
    public class Controller_EMR_EyeTestList
    {
        static string AccessProgramCode = "EMR";
        public static string GetAllEyeTestLeftJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.EMR_EyeTestListViews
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

                the_record.EyeTestLID = row.EyeTestLID;
                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.Distance = row.Distance;
                the_record.STest = row.STest;
                the_record.CTest = row.CTest;
                the_record.ATest = row.ATest;
                the_record.RefNo = row.RefNo;
                the_record.PD = row.PD;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;

                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static EMR_EyeTestListView GetEyeTestLeft(string eyetestleft_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_EyeTestListViews where c.EyeTestLID == eyetestleft_id && c.Active == true select c).FirstOrDefault();
        }

        public static string GetAllEyeTestLeftJSONByTestNo(string RequestID, string eyetest_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            var Query = (from c in dc.EMR_EyeTestListViews
                         where c.Active == true
                         && c.EyeTestID == eyetest_id

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.EyeTestLID = row.EyeTestLID;
                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.Distance = row.Distance;
                the_record.STest = row.STest;
                the_record.CTest = row.CTest;
                the_record.ATest = row.ATest;
                the_record.RefNo = row.RefNo;
                the_record.PD = row.PD;
                the_record.Type = row.Type;
                the_record.Side = row.Side;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;

                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string DeleteEyeTestLeft(string eyetestleft_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_EyeTestList schedule = new EMR_EyeTestList();
                schedule = (from c in dc.EMR_EyeTestLists where c.EyeTestLID == eyetestleft_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = eyetestleft_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveEyeTestLeft(
         string eyetestleft_id,
         string eyetest_id,
         string distance,
         string s_test,
         string c_test,
         string a_test,
         string type,
         string side,
         string remark,
         string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_EyeTestList the_record = new EMR_EyeTestList();

                if (eyetestleft_id == "" || eyetestleft_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_EyeTestList()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            EyeTestLID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_EyeTestLists.InsertOnSubmit(the_record);
                        eyetestleft_id = the_record.EyeTestLID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_EyeTestLists where c.EyeTestLID == eyetestleft_id select c).FirstOrDefault();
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
                the_record.Type = type;
                the_record.EyeTestID = eyetest_id;
                the_record.Side = side;
                
                the_record.Remark = remark;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                #region update the log for EyeTest

                EMR_EyeTestList log_obj = dc.GetChangeSet().Updates.OfType<EMR_EyeTestList>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_EyeTestLists.GetModifiedMembers(log_obj).ToList(), eyetestleft_id, RequestID, "Eye Test List- " + the_record.EyeTestID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.EyeTestLID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string UpdateEyeTestLeft(
        string eyetestleft_id,
        string s_test,
        string c_test,
        string a_test,
        string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_EyeTestList the_record = new EMR_EyeTestList();

               
                 the_record = (from c in dc.EMR_EyeTestLists where c.EyeTestLID == eyetestleft_id select c).FirstOrDefault();
                if (the_record == null) throw new Exception("System cannot find the record");
                
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
              

                //if (the_record.RFirstmmhg == 0)
                //{
                //    the_record.RFirstmmhg = R_first;
                //}


                the_record.STest = s_test;
                the_record.CTest = c_test;
                the_record.ATest = a_test;
              
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                #region update the log for EyeTest

                EMR_EyeTestList log_obj = dc.GetChangeSet().Updates.OfType<EMR_EyeTestList>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_EyeTestLists.GetModifiedMembers(log_obj).ToList(), eyetestleft_id, RequestID, "Eye Test List- " + the_record.EyeTestID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.EyeTestLID;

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
            List<string> the_records = (from c in dc.EMR_EyeTestListViews
                                        where
                       (
                           c.Distance.ToString().Contains(search_text)
                           ||c.RResult.ToString().Contains(search_text)
                         || c.LResult.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.EyeTestLID).ToList();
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