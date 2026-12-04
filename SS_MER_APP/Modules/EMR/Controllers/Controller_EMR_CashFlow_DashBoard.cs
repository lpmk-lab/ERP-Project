using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_CashFlow_DashBoard
    {
        static string AccessProgramCode = "FINANCE";
        public static List<Monthly_Cash_FlowResult> GetAllMonthlyCashFlow(string from_date, string to_date,string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext(); 


            return dc.Monthly_Cash_Flow(search_from_date, search_to_date).ToList();

        }
        public static string GetCashFlowListByMonthlyDashBoard(string startdate, string enddate, string status, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }

            List<Monthly_Cash_Flow_detailResult> result_list = dc.Monthly_Cash_Flow_detail(search_from_date, search_to_date, status).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.day = row.datee.Value.Date.ToString("dd");
                record.val = row.Amount;
                record.invoicedate = row.datee.Value.Date.ToString("dd-MM-yyyy");
                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetCashFlowSessionListByMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         &&
                             c.IncomeOn.Value.Date >= search_from_date && c.IncomeOn.Value.Date
                              <= search_to_date select c.Amount).Sum();
                        


                         
            List<Monthly_session_incomeResult> result_list = dc.Monthly_session_income(search_from_date, search_to_date).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.sessiones = row.sessiones;
                record.per = row.per;
               
                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetCashFlowSessionListByAdjustMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }
            var Query = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         &&
                             c.StartDay.Date >= search_from_date && c.StartDay.Date
                              <= search_to_date
                         select c.Real_Total).Sum();
            var SaleIncome = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         &&
                             c.StartDay.Date >= search_from_date && c.StartDay.Date
                              <= search_to_date
                         select c.Real_SaleIncome).Sum();
            var CreditReceive = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         &&
                             c.StartDay.Date >= search_from_date && c.StartDay.Date
                              <= search_to_date
                         select c.Real_CreditReceive).Sum();
            var OtherIncome = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         &&
                             c.StartDay.Date >= search_from_date && c.StartDay.Date
                              <= search_to_date
                         select c.Real_OtherIncome).Sum();
            




            List<FIN_Adjust_ReportResult> result_list = dc.FIN_Adjust_Report(search_from_date, search_to_date,"").ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            //foreach (var row in result_list)
            //{
            dynamic record = new Newtonsoft.Json.Linq.JObject();

            record.sessiones ="Sale Income";
            record.per = SaleIncome;

             lists.Add(record);

            dynamic record1 = new Newtonsoft.Json.Linq.JObject();
            record1.sessiones ="Credit Received";
            record1.per = CreditReceive;

            lists.Add(record1);
            dynamic record2 = new Newtonsoft.Json.Linq.JObject();

            record2.sessiones ="Other Income";
            record2.per = OtherIncome;

            lists.Add(record2);
            //}

            return lists.ToString();

        }
        public static string GetCashFlowSessionListByMonthlyDashBoardExpense(string startdate, string enddate, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }
            var Query = (from c in dc.Fin_IncomeViews
                         where c.Active == true
                         &&
                             c.IncomeOn.Value.Date >= search_from_date && c.IncomeOn.Value.Date
                              <= search_to_date
                         select c.Amount).Sum();




            List<Monthly_session_expenseResult> result_list = dc.Monthly_session_expense(search_from_date, search_to_date).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.sessiones = row.sessiones;
                record.per = row.per;

                lists.Add(record);
            }

            return lists.ToString();

        }

        public static string GetCashFlowListByYearlyDashBoard(string startdate, string enddate, string status, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }

            List<Yearly_Cash_Flow_detailResult> result_list = dc.Yearly_Cash_Flow_detail(search_from_date, search_to_date, status).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                switch (row.datee)
                {
                    case "1":
                        record.day = "Jan";
                        break;
                    case "2":
                        record.day = "Feb";
                        break;
                    case "3":
                        record.day = "Mar";
                        break;
                    case "4":
                        record.day = "Apr";
                        break;
                    case "5":
                        record.day = "May";
                        break;
                    case "6":
                        record.day = "Jun";
                        break;
                    case "7":
                        record.day = "Jul";
                        break;
                    case "8":
                        record.day = "Aug";
                        break;
                    case "9":
                        record.day = "Sep";
                        break;
                    case "10":
                        record.day = "Oct";
                        break;
                    case "11":
                        record.day = "Nov";
                        break;
                    case "12":
                        record.day = "Dec";
                        break;                       
                }                
                record.val = row.Amount;
                record.invoicedate = row.datee;
                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetCashFlowListByAdjustMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }

            List<FIN_Adjust_ReportResult> result_list = dc.FIN_Adjust_Report(search_from_date.Date, search_to_date.Date, "").ToList();
          
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
               
                record.val = row.Real_Total;
                record.invoicedate = row.StartDay.ToString("dd/MM/yyyy")+" - "+ row.EndDay.ToString("dd/MM/yyyy");
                lists.Add(record);
            }

            return lists.ToString();

        }
        public static List<Yearly_Cash_FlowResult> GetAllYearlyCashFlow(string from_date, string to_date, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();


            return dc.Yearly_Cash_Flow(search_from_date, search_to_date).ToList();

        }
        public static string GetCashFlowSessionListByYearlyDashBoard(string startdate, string month, string type, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
     
            List<Yearly_session_incomeResult> result_list = dc.Yearly_session_income(search_from_date, month,type).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                switch (row.sessiones)
                {
                    case "1":
                        record.sessiones = "Jan";
                        break;
                    case "2":
                        record.sessiones = "Feb";
                        break;
                    case "3":
                        record.sessiones = "Mar";
                        break;
                    case "4":
                        record.sessiones = "Apr";
                        break;
                    case "5":
                        record.sessiones = "May";
                        break;
                    case "6":
                        record.sessiones = "Jun";
                        break;
                    case "7":
                        record.sessiones = "Jul";
                        break;
                    case "8":
                        record.sessiones = "Aug";
                        break;
                    case "9":
                        record.sessiones = "Sep";
                        break;
                    case "10":
                        record.sessiones = "Oct";
                        break;
                    case "11":
                        record.sessiones = "Nov";
                        break;
                    case "12":
                        record.sessiones = "Dec";
                        break;
                }      
                record.per = row.per;

                lists.Add(record);
            }

            return lists.ToString();

        }

        public static string GetCashFlowSessionListByYearlyDashBoardExpense(string startdate, string month, string type, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }          
          
            List<Yearly_session_expenseResult> result_list = dc.Yearly_session_expense(search_from_date, month,type).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                switch (row.sessiones)
                {
                    case "1":
                        record.sessiones = "Jan";
                        break;
                    case "2":
                        record.sessiones = "Feb";
                        break;
                    case "3":
                        record.sessiones = "Mar";
                        break;
                    case "4":
                        record.sessiones = "Apr";
                        break;
                    case "5":
                        record.sessiones = "May";
                        break;
                    case "6":
                        record.sessiones = "Jun";
                        break;
                    case "7":
                        record.sessiones = "Jul";
                        break;
                    case "8":
                        record.sessiones = "Aug";
                        break;
                    case "9":
                        record.sessiones = "Sep";
                        break;
                    case "10":
                        record.sessiones = "Oct";
                        break;
                    case "11":
                        record.sessiones = "Nov";
                        break;
                    case "12":
                        record.sessiones = "Dec";
                        break;
                }
                record.per = row.per;

                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetAllIncomeBySession(string RequestID, string from_date, string to_date, string session)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<Income_SessionResult> result_list = dc.Income_Session(search_from_date, search_to_date, session).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.datee = row.datee;
                record.Amount = row.Amount;

                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetAllExpenseBySession(string RequestID, string from_date, string to_date, string session)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<Expense_SessionResult> result_list = dc.Expense_Session(search_from_date, search_to_date, session).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.datee = row.datee;
                record.Amount = row.Amount;

                lists.Add(record);
            }

            return lists.ToString();

        }
    }
}