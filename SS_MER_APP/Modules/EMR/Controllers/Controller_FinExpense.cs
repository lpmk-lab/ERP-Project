using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_FinExpense
    {
        static string AccessProgramCode = "FINANCE";
        public static List<Fin_ExpenseView> GetAllExpense(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_ExpenseViews
                    where c.Active == true
                    orderby c.ExpenseCode ascending
                    select c).ToList();
        }

        public static Fin_ExpenseView GetExpense(string expense_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_ExpenseViews where c.ExpenseID == expense_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteExpense(string expense_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Fin_Expense schedule = new Fin_Expense();
                schedule = (from c in dc.Fin_Expenses where c.ExpenseID == expense_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveExpense(string expense_id, string user_id, string code, string expense_on, string desc, string expense_no, string session_id, string operator_id, string customer_id, string supplier_id, string status, string note, string seq, string key, string amount, string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_Expense the_record = new Fin_Expense();
                Fin_Expense check_name = new Fin_Expense();

                if (expense_id == "" || expense_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Fin_Expense()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ExpenseID = Guid.NewGuid().ToString(),
                            ExpenseNo = Controller_RunningNo.GetNewRunningCode("ExpenseNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_Expenses.InsertOnSubmit(the_record);
                        expense_id = the_record.ExpenseID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Fin_Expenses where c.ExpenseID == expense_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ExpenseCode = code;
                DateTime income_date = DateTime.Today;
                DateTime.TryParseExact(expense_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out income_date);
                the_record.ExpenseOn = income_date;
                the_record.Description = desc;
                the_record.ExpenseSessionID = session_id;
                the_record.OperatorID = operator_id;
                the_record.CustomerID = customer_id;
                the_record.SupplierID = supplier_id;
                the_record.ExpenseStatus = status;
                the_record.AdminNote = note;
                decimal sequence = 0, bal=0;
                Decimal.TryParse(seq, out sequence);
                the_record.Seq = sequence;
                the_record.Hashkeys = key;
                Decimal.TryParse(amount, out bal);
                the_record.Amount = bal;

                #region update the log for Brand

                Fin_Expense log_obj = dc.GetChangeSet().Updates.OfType<Fin_Expense>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_Expenses.GetModifiedMembers(log_obj).ToList(), expense_id, user_id, "Expense- " + the_record.ExpenseNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ExpenseID + "~" + the_record.ExpenseNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllExpenseDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Fin_ExpenseViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Fin_ExpenseView
                         {
                             ExpenseID = c.ExpenseID,
                             SessionTitle = c.SessionTitle,
                             ExpenseCode = c.ExpenseCode,
                             Description = c.Description,
                             ExpenseNo = c.ExpenseNo,
                             Amount = c.Amount,
                             OperatorName = c.OperatorName,
                             CustomerID = c.CustomerID,
                             SupplierName = c.SupplierName,
                             ExpenseStatus = c.ExpenseStatus,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllExpenseJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.Fin_ExpenseViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.ExpenseOn.Value.Date>= from_date_search.Date && c.ExpenseOn.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.ExpenseOn.Value.Date == from_date_search.Date)))
                         select c).OrderByDescending(c=>c.ExpenseOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ExpenseID = row.ExpenseID;
                the_record.SessionTitle = row.SessionTitle;
                the_record.ExpenseNo = row.ExpenseNo;
                the_record.ExpenseOn = row.ExpenseOn;
                the_record.OperatorName = row.OperatorName;
                the_record.Amount = row.Amount;
                the_record.ExpenseCode = row.ExpenseCode;
                the_record.SupplierName = row.SupplierName;
                the_record.Description = row.Description;
                the_record.ExpenseStatus = row.ExpenseStatus;
                the_record.SupplierName = row.SupplierName;
                the_record.AdminNote = row.AdminNote;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllExpenseJSONBySession(string RequestID, string from_date, string to_date, string session)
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
            var Query = (from c in dc.Fin_ExpenseViews
                         where c.Active == true
                         &&
                             ( c.ExpenseOn.Value.Date >= from_date_search.Date && c.ExpenseOn.Value.Date
                              <= to_date_search.Date) &&(session=="All"||c.SessionTitle==session)
                        && c.ExpenseStatus=="Approved"
                         select c).OrderByDescending(c => c.ExpenseOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ExpenseID = row.ExpenseID;
                the_record.SessionTitle = row.SessionTitle;
                the_record.ExpenseNo = row.ExpenseNo;
                the_record.ExpenseOn = row.ExpenseOn;
                the_record.OperatorName = row.OperatorName;
                the_record.Amount = row.Amount;
                the_record.ExpenseCode = row.ExpenseCode;
                the_record.SupplierName = row.SupplierName;
                the_record.Description = row.Description;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_ExpenseViews
                                        where
                       (
                        c.SessionTitle.Contains(search_text)
                      || c.ExpenseCode.Contains(search_text)
                      || c.OperatorName.Contains(search_text)
                      || c.SupplierName.Contains(search_text)
                      || c.ExpenseNo.Contains(search_text)
                         || c.Description.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.ExpenseID).ToList();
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