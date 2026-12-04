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
    public class Controller_EMR_TONOTest
    {
        static string AccessProgramCode = "EMR";
        public static string GetAllTonoJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.TONODataViews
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

                the_record.TONOTestID = row.TONOTestID;
                the_record.TestOn = row.TestOn;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.PatientID = row.PatientID;
                the_record.PatientNo = row.CustomerCode;
                the_record.PatientName = row.CustomerName;
              
                the_record.RFirstmmhg = row.RFirstmmhg;
                the_record.RSecondmmhg = row.RSecondmmhg;
                the_record.RAvgmmhg = row.RAvgmmhg;
                the_record.RResult = row.RResult;

                the_record.LFirstmmhg = row.LFirstmmhg;
                the_record.LSecondmmhg = row.LSecondmmhg;
                the_record.LAvgmmhg = row.LAvgmmhg;
                the_record.LResult = row.LResult;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static TONODataView GetToNoTest(string tonotest_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.TONODataViews where c.TONOTestID == tonotest_id && c.Active == true select c).FirstOrDefault();
        }


        public static string GetTONOIDByVisitID(string visit_id,string RequestID)
        {
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            string TonoID = "";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            var the_record= (from c in dc.TONODataViews where c.VisitID == visit_id && c.Active == true  select c ).OrderByDescending(x=> x.CreatedOn).FirstOrDefault();
            if (the_record != null)
            {
                TonoID = the_record.TONOTestID;
            }
            return TonoID;
        }

        public static string GetAllTONOJSONByTestNo(string RequestID, string tonotest_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            var Query = (from c in dc.TONODataViews
                         where c.Active == true
                         && c.TONOTestID == tonotest_id

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.TONOTestID = row.TONOTestID;
                the_record.TestOn = row.TestOn;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.PatientID = row.PatientID;
                the_record.PatientNo = row.CustomerCode;
                the_record.PatientName = row.CustomerName;

                the_record.RFirstmmhg = row.RFirstmmhg;
                the_record.RSecondmmhg = row.RSecondmmhg;
                the_record.RAvgmmhg = row.RAvgmmhg;
                the_record.RResult = row.RResult;

                the_record.LFirstmmhg = row.LFirstmmhg;
                the_record.LSecondmmhg = row.LSecondmmhg;
                the_record.LAvgmmhg = row.LAvgmmhg;
                the_record.LResult = row.LResult;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string DeleteTONO(string tonotest_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                TONOData schedule = new TONOData();
                schedule = (from c in dc.TONODatas where c.TONOTestID == tonotest_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = tonotest_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveTONO(
         string tonotest_id,
         string visit_id,
        // string patient_id,
         string rfirst,
         string rSecond,
         string rAvg,
         string rResult,
         string lfirst,
         string lSecond,
         string lAvg,
         string lResult,
         string remark,
         string teston,
         string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                TONOData the_record = new TONOData();
                TONOData check_name = new TONOData();
                TONOData the_record_check = (from c in dc.TONODatas where c.TONOTestID != tonotest_id && c.Active == true && c.VisitID == visit_id select c).FirstOrDefault();
                if (the_record_check != null)
                {
                    return ("Error~Duplicate Visit No");

                }
                if (tonotest_id == "" || tonotest_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new TONOData()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            TONOTestID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.TONODatas.InsertOnSubmit(the_record);
                        tonotest_id = the_record.TONOTestID;
                    }
                    check_name = (from c in dc.TONODatas where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.TONODatas where c.TONOTestID == tonotest_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                //decimal.TryParse(rfirst, out decimal R_first);
                the_record.RFirstmmhg = rfirst;
                //if (the_record.RFirstmmhg == 0)
                //{
                //    the_record.RFirstmmhg = R_first;
                //}

                //decimal.TryParse(rSecond, out decimal R_Second);
                the_record.RSecondmmhg = rSecond;

                //decimal.TryParse(rAvg, out decimal R_Avg);
                the_record.RAvgmmhg = rAvg;
                the_record.RResult = rResult;

                //decimal.TryParse(lfirst, out decimal L_first);
                the_record.LFirstmmhg = lfirst;
                //decimal.TryParse(lSecond, out decimal L_Second);
                the_record.LSecondmmhg = lSecond;

                //decimal.TryParse(lAvg, out decimal L_Avg);
                the_record.LAvgmmhg = lAvg;
                the_record.LResult = lResult;

                the_record.Remark = remark;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime test_Date = DateTime.Today;
                DateTime.TryParseExact(teston, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out test_Date);
                the_record.TestOn = test_Date;
                #region update the log for TONO

                TONOData log_obj = dc.GetChangeSet().Updates.OfType<TONOData>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TONODatas.GetModifiedMembers(log_obj).ToList(), tonotest_id, RequestID , "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.TONOTestID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static TONODataView GetTONOJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            TONODataView row = (from c in dc.TONODataViews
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
            List<string> the_records = (from c in dc.TONODataViews
                                        where
                       (
                        c.VisitNo.Contains(search_text)
                         || c.RResult.Contains(search_text)
                         || c.LResult.Contains(search_text)
                      || c.VisitType.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.TONOTestID).ToList();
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