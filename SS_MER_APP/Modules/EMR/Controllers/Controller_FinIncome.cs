using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_FinIncome
    {
        static string AccessProgramCode = "FINANCE";
        public static List<Fin_IncomeView> GetAllIncome(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeViews
                    where c.Active == true
                    orderby c.IncomeCode ascending
                    select c).ToList();
        }

        public static Fin_IncomeView GetIncome(string income_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeViews where c.IncomeID == income_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteIncome(string income_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Fin_Income schedule = new Fin_Income();
                schedule = (from c in dc.Fin_Incomes where c.IncomeID == income_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveIncome(string income_id, string user_id, string code, string income_on, string desc, string income_no, string session_id, string operator_id, string customer_id, string supplier_id, string status, string note, string seq, string key,string amount, string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_Income the_record = new Fin_Income();
                Fin_Income check_name = new Fin_Income();

                if (income_id == "" || income_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IncomeID = Guid.NewGuid().ToString(),
                            IncomeNo = Controller_RunningNo.GetNewRunningCode("IncomeNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_Incomes.InsertOnSubmit(the_record);
                        income_id = the_record.IncomeNo;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Fin_Incomes where c.IncomeID == income_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.IncomeCode = code;
                DateTime expense_date = DateTime.Today;
                DateTime.TryParseExact(income_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out expense_date);
                the_record.IncomeOn = expense_date;
                the_record.Description = desc;
                the_record.IncomeSessionID = session_id;
                the_record.OperatorID = operator_id;
                the_record.CustomerID = customer_id;
                the_record.SupplierID = supplier_id;
                the_record.IncomeStatus = status;
                the_record.AdminNote = note;
                decimal sequence = 0, bal=0;
                Decimal.TryParse(seq, out sequence);
                the_record.Seq = sequence;
                the_record.HashKeys = key;
                Decimal.TryParse(amount, out bal);
                the_record.Amount = bal;

                #region update the log for Brand

                Fin_Income log_obj = dc.GetChangeSet().Updates.OfType<Fin_Income>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_Incomes.GetModifiedMembers(log_obj).ToList(), income_id, user_id,"Income- " + the_record.IncomeNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.IncomeID + "~" + the_record.IncomeNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllIncomeDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Fin_IncomeView
                         {
                             IncomeID = c.IncomeID,
                             SessionTitle = c.SessionTitle,
                             IncomeCode = c.IncomeCode,
                             Description = c.Description,
                             IncomeNo = c.IncomeNo,
                             IncomeOn=c.IncomeOn,
                             Amount=c.Amount,
                             OperatorName = c.OperatorName,
                             CustomerID = c.CustomerID,
                             SupplierName = c.SupplierName,
                             IncomeStatus = c.IncomeStatus,
                             CreatedByCode = c.CreatedByCode,
                             IncomeSessionID=c.IncomeSessionID
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllIncomeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         orderby c.SessionTitle descending
                         select new Fin_IncomeView
                         {
                             IncomeID = c.IncomeID,
                             SessionTitle = c.SessionTitle,
                             IncomeCode = c.IncomeCode,
                             Description = c.Description,
                             IncomeNo = c.IncomeNo,
                             IncomeOn = c.IncomeOn,
                             Amount=c.Amount,
                             OperatorName = c.OperatorName,
                             CustomerID = c.CustomerID,
                             CustomerName = c.CustomerName,
                             AdminNote = c.AdminNote,
                             //SupplierName = c.SupplierName,
                             IncomeStatus = c.IncomeStatus,
                             CreatedByCode = c.CreatedByCode,
                             IncomeSessionID = c.IncomeSessionID
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_IncomeViews
                                        where
                       (
                        c.SessionTitle.Contains(search_text)
                      || c.IncomeCode.Contains(search_text)
                      || c.OperatorName.Contains(search_text)
                      || c.SupplierName.Contains(search_text)
                      || c.IncomeNo.Contains(search_text)
                         || c.Description.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.IncomeNo).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string GetAllIncomeJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.IncomeOn.Value.Date >= from_date_search.Date && c.IncomeOn.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.IncomeOn.Value.Date == from_date_search.Date)))

                        
                         select c).OrderByDescending(c=>c.IncomeNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IncomeID = row.IncomeID;
                the_record.SessionTitle = row.SessionTitle;
                the_record.IncomeNo = row.IncomeNo;
                the_record.IncomeOn = row.IncomeOn;
                the_record.Amount = row.Amount;
                the_record.OperatorName = row.OperatorName;
                the_record.IncomeCode = row.IncomeCode;
                the_record.SupplierName = row.SupplierName;
                the_record.Description = row.Description;
                the_record.CustomerName = row.CustomerName;
                the_record.AdminNote = row.AdminNote;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllIncomeBySessionJSON(string RequestID, string from_date, string to_date, string session)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         &&
                            ( c.IncomeOn.Value.Date >= from_date_search.Date && c.IncomeOn.Value.Date
                              <= to_date_search.Date) &&(session=="All" || c.SessionTitle==session)
                              && c.IncomeStatus=="Approved"



                         select c).OrderByDescending(c => c.IncomeOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IncomeID = row.IncomeID;
                the_record.SessionTitle = row.SessionTitle;
                the_record.IncomeNo = row.IncomeNo;
                the_record.IncomeOn = row.IncomeOn;
                the_record.Amount = row.Amount;
                the_record.OperatorName = row.OperatorName;
                the_record.IncomeCode = row.IncomeCode;
                the_record.SupplierName = row.SupplierName;
                the_record.Description = row.Description;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllAdjustIncomeBySessionJSON(string RequestID, string from_date, string to_date, string session)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         &&
                            ( c.StartDay.Date >= from_date_search.Date && c.StartDay.Date
                              <= to_date_search.Date) 
                            



                         select c).OrderByDescending(c => c.StartDay).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IncomeWeekID = row.IncomeWeekID;
                the_record.WeekName = row.WeekName;
                the_record.SaleIncome = row.Real_SaleIncome;
                the_record.CreditReceive = row.Real_CreditReceive;
                the_record.Total = row.Real_Total;
                the_record.OtherIncome = row.Real_OtherIncome;
             
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}