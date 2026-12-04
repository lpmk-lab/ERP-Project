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
    public class Controller_EMR_EyeTest
    {
        static string AccessProgramCode = "EMR";
        public static string GetAllEyeTestJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.EMR_EyeTestViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date)))

                         orderby c.VisitNo descending
                         select c).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.VisitID = row.VisitID;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;
                the_record.RefNo = row.RefNo;
                the_record.PD = row.PD;

                the_record.VisitNo = row.VisitNo;
                the_record.CustomerName = row.CustomerName;
                the_record.DOB = row.DOB;
                
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static EMR_EyeTestView GetEyeTest(string eyetest_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_EyeTestViews where c.EyeTestID == eyetest_id && c.Active == true select c).FirstOrDefault();
        }

        public static string GetAllEyeTestJSONByTestNo(string RequestID, string eyetest_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            var Query = (from c in dc.EMR_EyeTestViews
                         where c.Active == true
                         && c.EyeTestID == eyetest_id

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.EyeTestID = row.EyeTestID;
                the_record.TestOn = row.TestOn;
                the_record.VisitID = row.VisitID;
                the_record.LResult = row.LResult;
                the_record.RResult = row.RResult;
                the_record.RefNo = row.RefNo;
                the_record.PD = row.PD;

                the_record.VisitNo = row.VisitNo;
                the_record.CustomerName = row.CustomerName;
                the_record.DOB = row.DOB;

                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string DeleteEyeTest(string eyetest_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_EyeTest schedule = new EMR_EyeTest();
                schedule = (from c in dc.EMR_EyeTests where c.EyeTestID == eyetest_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = eyetest_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveEyeTest(
         string eyetest_id,
         string visit_id,
        // string patient_id,
         string l_result,
         string r_result,
         string ud,
         string cyl,
         string remark,
         string teston,
         string recom,

         string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_EyeTest the_record = new EMR_EyeTest();
                EMR_EyeTest check_name = new EMR_EyeTest();
                EMR_EyeTest the_record_check = (from c in dc.EMR_EyeTests where c.EyeTestID != eyetest_id && c.Active == true && c.VisitID == visit_id select c).FirstOrDefault();
                if (the_record_check != null)
                {
                    return ("Error~Duplicate Visit No");

                }
                if (eyetest_id == "" || eyetest_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_EyeTest()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            EyeTestID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_EyeTests.InsertOnSubmit(the_record);
                        eyetest_id = the_record.EyeTestID;

                        Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","", "Dist", "L", "",RequestID);
                        Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","","Read", "L", "",RequestID);
                        Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","","Cons", "L", "",RequestID);
                           Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","", "Dist", "R", "",RequestID);
                        Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","","Read", "R", "",RequestID);
                        Controllers.Controller_EMR_EyeTestList.SaveEyeTestLeft("", eyetest_id, "","","","","Cons", "R", "",RequestID);
                    
                    }
                    check_name = (from c in dc.EMR_EyeTests where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_EyeTests where c.EyeTestID == eyetest_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                decimal.TryParse(l_result, out decimal L_result);
                the_record.LResult = L_result;
                //if (the_record.RFirstmmhg == 0)
                //{
                //    the_record.RFirstmmhg = R_first;
                //}

                decimal.TryParse(r_result, out decimal R_result);
                the_record.RResult = R_result;

                decimal.TryParse(ud, out decimal Ud);
                the_record.RefNo = ud;
                
                the_record.PD = cyl;
                
                the_record.Remark = remark;
                the_record.Recommand = recom;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime test_Date = DateTime.Today;
                DateTime.TryParseExact(teston, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out test_Date);
                the_record.TestOn = test_Date;
                #region update the log for EyeTest

                EMR_EyeTest log_obj = dc.GetChangeSet().Updates.OfType<EMR_EyeTest>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_EyeTests.GetModifiedMembers(log_obj).ToList(), eyetest_id, RequestID, "Eye Test- " + the_record.VisitID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.EyeTestID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            dynamic the_record = new Newtonsoft.Json.Linq.JObject();
            string vitalID = "";
            //Add into Query Statment
            EMR_EyeTestView row = (from c in dc.EMR_EyeTestViews
                                   where c.Active == true
                                     && c.VisitID == visit_id

                                     select c).OrderByDescending(c => c.CreatedOn).FirstOrDefault();
            if (row == null)
            {
                return "not found";

            }
            else {

                List<EMR_EyeTestLeftandRightView> list_records = (from c in dc.EMR_EyeTestLeftandRightViews
                                       where c.Active == true &&
                                         c.EyeTestID==row.EyeTestID 

                                       select c).ToList();
                foreach (EMR_EyeTestLeftandRightView record in list_records)
                {
                    if (record.Type == "Dist")

                    {
                        the_record.DL_STest = record.STest;
                        the_record.DL_CTest = record.CTest;
                        the_record.DL_ATest = record.ATest;
                        the_record.DR_STest = record.RSTest;
                        the_record.DR_CTest = record.RCTest;
                        the_record.DR_ATest = record.RATest;
                    }
                    else if(record.Type == "Cons")
                    {
                        the_record.CL_STest = record.STest;
                        the_record.CL_CTest = record.CTest;
                        the_record.CL_ATest = record.ATest;
                        the_record.CR_STest = record.RSTest;
                        the_record.CR_CTest = record.RCTest;
                        the_record.CR_ATest = record.RATest;

                    }
                    else if (record.Type == "Read")
                    {
                        the_record.RL_STest = record.STest;
                        the_record.RL_CTest = record.CTest;
                        the_record.RL_ATest = record.ATest;
                        the_record.RR_STest = record.RSTest;
                        the_record.RR_CTest = record.RCTest;
                        the_record.RR_ATest = record.RATest;

                    }

                }
              
                
                return "true"+"~"+ row.EyeTestID + "~"+ the_record;
             }
        

           
        }
        public static string GetEyeTestIDByVisitID(string visit_id, string RequestID)
        {
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            string EyeTestID = "";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            var the_record = (from c in dc.EMR_EyeTests where c.VisitID == visit_id && c.Active == true select c).OrderByDescending(x => x.CreatedOn).FirstOrDefault();
            if (the_record != null)
            {
                EyeTestID = the_record.EyeTestID;
            }
            return EyeTestID;
        }
        public static EMR_EyeTestView GetEyeTestJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            EMR_EyeTestView row = (from c in dc.EMR_EyeTestViews
                                   where c.Active == true
                                     && c.VisitID == visit_id

                                select c).OrderByDescending(c => c.CreatedOn).FirstOrDefault();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;

            return row;
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_EyeTestViews
                                        where
                       (
                        c.VisitNo.Contains(search_text)
                         || c.RResult.ToString().Contains(search_text)
                         || c.LResult.ToString().Contains(search_text)
                      
                       )
                            && c.Active == true
                                        select c.EyeTestID).ToList();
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