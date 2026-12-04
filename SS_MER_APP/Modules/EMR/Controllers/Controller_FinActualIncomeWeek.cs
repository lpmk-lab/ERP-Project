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
    public class Controller_FinActualIncomeWeek
    {
        static string AccessProgramCode = "FINANCE";
        public static List<Fin_IncomeWeekView> GetAllIncomeWeek(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeWeekViews
                    where c.Active == true
                    orderby c.WeekName ascending
                    select c).ToList();
        }

        public static Fin_IncomeWeekView GetIncomeWeek(string incomeWeek_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeWeekViews where c.IncomeWeekID == incomeWeek_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteIncomeWeek(string incomeWeek_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Fin_IncomeWeek schedule = new Fin_IncomeWeek();
                schedule = (from c in dc.Fin_IncomeWeeks where c.IncomeWeekID == incomeWeek_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveIncomeWeek(
            string incomeWeek_id, 
            string user_id,
            string income_id, 
            string week_name,
            string start_day,
            string end_day,
            string sale_income, 
            string credit_receive, 
            string other_income,
            string total, 
            string real_saleIncome, 
            string real_creditReceive, 
            string real_otherIncome,
            string real_total, 
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_IncomeWeek the_record = new Fin_IncomeWeek();
                DateTime start_date = DateTime.Today;
                DateTime end_date = DateTime.Today;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime.TryParseExact(start_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out start_date);
                DateTime.TryParseExact(end_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out end_date);
                if (incomeWeek_id == "" || incomeWeek_id == null)
                {
                    #region Check Duplicate Date
                    Fin_IncomeWeek the_data = (from c in dc.Fin_IncomeWeeks
                                               where ((start_date.Date >= c.StartDay.Date && start_date.Date <= c.EndDay.Date) 
                                               || (end_date.Date >= c.StartDay.Date && end_date.Date <= c.EndDay.Date) 
                                               || (start_date.Date <= c.StartDay.Date && end_date.Date >= c.EndDay.Date)) 
                                               && c.Active == true select c).FirstOrDefault();
                    if (the_data != null)
                    {
                        throw new Exception("Duplicate Adjust Date. Please Check!");
                    }

                    #endregion
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Fin_IncomeWeek()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IncomeWeekID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_IncomeWeeks.InsertOnSubmit(the_record);
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Fin_IncomeWeeks where c.IncomeWeekID == incomeWeek_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.IncomeID = income_id;
                the_record.WeekName = start_date.Date.ToString("dd/MM/yyyy") + " -  " + end_date.Date.ToString("dd/MM/yyyy");
                the_record.StartDay = start_date;
                the_record.EndDay = end_date;

                decimal saleIncome = 0, creditReceive = 0, otherIncome=0, result=0, realSaleIncome=0, realCreditReceive=0, realOtherIncome=0,realTotal=0;
                Decimal.TryParse(sale_income, out saleIncome);
                the_record.SaleIncome = saleIncome;

                Decimal.TryParse(credit_receive, out creditReceive);
                the_record.CreditReceive = creditReceive;

                Decimal.TryParse(other_income, out otherIncome);
                the_record.OtherIncome = otherIncome;

                Decimal.TryParse(total, out result);
                the_record.Total = result;

                Decimal.TryParse(real_saleIncome, out realSaleIncome);
                the_record.Real_SaleIncome = realSaleIncome;

                Decimal.TryParse(real_creditReceive, out realCreditReceive);
                the_record.Real_CreditReceive = realCreditReceive;

                Decimal.TryParse(real_otherIncome, out realOtherIncome);
                the_record.Real_OtherIncome = realOtherIncome;

                Decimal.TryParse(real_total, out realTotal);
                the_record.Real_Total = realTotal;

                Decimal.TryParse(total, out result);
                the_record.Total = result;

                #region update the log for Brand

                Fin_IncomeWeek log_obj = dc.GetChangeSet().Updates.OfType<Fin_IncomeWeek>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_IncomeWeeks.GetModifiedMembers(log_obj).ToList(), income_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.IncomeWeekID + "~" + the_record.WeekName;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllIncomeWeekDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeWeekViews
                         where c.Active == true
                         orderby c.StartDay descending
                         select new Fin_IncomeWeekView
                         {
                             IncomeWeekID = c.IncomeWeekID,
                             WeekName = c.WeekName,
                             StartDay = c.StartDay,
                             EndDay = c.EndDay,
                             SaleIncome = c.SaleIncome,
                             CreditReceive = c.CreditReceive,
                             OtherIncome = c.OtherIncome,
                             Total = c.Total,
                             Real_SaleIncome = c.Real_SaleIncome,
                             Real_CreditReceive = c.Real_CreditReceive,
                             Real_OtherIncome = c.Real_OtherIncome,
                             Real_Total = c.Real_Total,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_IncomeWeekViews
                                        where
                       (
                        c.WeekName.Contains(search_text)
                       )
                            && c.Active == true
                                        select c.WeekName).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }

        public static string GetAllIncomeWeekJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
                         //   (((search_period == "true" && c.StartDay.Date >= from_date_search.Date && c.StartDay.Date
                         //     <= to_date_search.Date)
                         //|| (search_period == "false" && c.StartDay.Date == from_date_search.Date)))
                                    ((((search_period == "true" && c.StartDay >= from_date_search.Date && c.StartDay <= to_date_search.Date)
                       || (search_period == "false" && c.StartDay == from_date_search.Date)))
                       || (((search_period == "true" && c.EndDay >= from_date_search.Date && c.EndDay <= to_date_search.Date)
                       || (search_period == "false" && c.EndDay == from_date_search.Date)))
                       || (search_period == "false" && (c.StartDay < from_date_search && (Convert.ToInt16((c.EndDay - c.StartDay).Days)) >= (Convert.ToInt16((from_date_search - c.StartDay).Days))))
  )

                       select c).OrderByDescending(c => c.StartDay).ToList();
 
            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IncomeWeekID = row.IncomeWeekID;
                the_record.WeekName = row.WeekName;
                the_record.StartDay = row.StartDay;
                the_record.EndDay = row.EndDay;
                the_record.SaleIncome = row.SaleIncome;
                the_record.CreditReceive = row.CreditReceive;
                the_record.OtherIncome = row.OtherIncome;
                the_record.Total = row.Total;
                the_record.Real_SaleIncome = row.Real_SaleIncome;
                the_record.Real_CreditReceive = row.Real_CreditReceive;
                the_record.Real_OtherIncome = row.Real_OtherIncome;
                the_record.Real_Total = row.Real_Total;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetActualBalance(string start_day, string end_day,string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                DateTime start_date = DateTime.Today;
                DateTime end_date = DateTime.Today;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime.TryParseExact(start_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out start_date);
                DateTime.TryParseExact(end_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out end_date);
                var saleIncome_list = (from c in dc.Fin_Incomes where 
                                       (c.IncomeSessionID == "e98d461d-db2e-47ac-af64-f4b7790bbed3"
                                       || c.IncomeSessionID == "b6604448-3f11-4a32-a53a-8bd42ee229ad"
                                       || c.IncomeSessionID == "00df289b-7a71-415d-a7e9-768505cc8efe"
                                       //|| c.IncomeSessionID == "00df289b-7a71-415d-a7e9-768505cc8efe"
                                       || c.IncomeSessionID == "0754c456-1e32-4e17-a32c-79605a1a9da9"
                                       || c.IncomeSessionID == "4ee4ff01-aefa-4607-b509-351041fe8ce5")
                                       && c.IncomeOn.Value.Date >= start_date && c.IncomeOn.Value.Date <= end_date && c.Active == true && c.IncomeStatus== "Approved"
                                       select c).ToList();
                var creditCollect_list = (from c in dc.Fin_Incomes where
                                          c.IncomeSessionID == "bd227f65-6586-49a8-aac3-e8997a2b9955" && c.IncomeOn.Value.Date >= start_date && c.IncomeOn.Value.Date <= end_date && c.Active == true && c.IncomeStatus == "Approved"
                                          select c).ToList();
                var other_list = (from c in dc.Fin_Incomes where
                                   (c.IncomeSessionID != "e98d461d-db2e-47ac-af64-f4b7790bbed3"
                                       && c.IncomeSessionID != "b6604448-3f11-4a32-a53a-8bd42ee229ad"
                                       && c.IncomeSessionID != "00df289b-7a71-415d-a7e9-768505cc8efe"
                                       && c.IncomeSessionID != "4ee4ff01-aefa-4607-b509-351041fe8ce5"
                                       && c.IncomeSessionID != "0754c456-1e32-4e17-a32c-79605a1a9da9"
                                  && c.IncomeSessionID != "bd227f65-6586-49a8-aac3-e8997a2b9955")
                                  && c.IncomeOn.Value.Date >= start_date && c.IncomeOn.Value.Date <= end_date && c.Active == true && c.IncomeStatus == "Approved"
                                  select c).ToList();
                decimal saleIncome = 0, creditCollect = 0, other = 0,total = 0;
                if (saleIncome_list != null)
                {
                    saleIncome = Convert.ToDecimal((from c in saleIncome_list select c.Amount).Sum());
                }
                if (creditCollect_list != null)
                {
                    creditCollect = Convert.ToDecimal((from c in creditCollect_list select c.Amount).Sum());
                }
                if (other_list != null)
                {
                    other = Convert.ToDecimal((from c in other_list select c.Amount).Sum());
                }
                total = saleIncome + creditCollect + other;
                return "Success~" + saleIncome + "~" + creditCollect+ "~" + other + "~" + total;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

    }
}