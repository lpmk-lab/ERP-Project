using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Fin_Consignment_Refund
    {
        static string AccessProgramCode = "FINANCE";

        public static string GetAllConsignmentRefundJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.Fin_ConsignmentRefundViews
                         where (c.Active == true
                         &&
                            ((search_period == "true" && c.VoucherDate.Date >= from_date_search.Date &&
                                c.VoucherDate.Date <= to_date_search.Date)
                            || (search_period == "false" && c.VoucherDate.Date == from_date_search.Date)))

                         select c).OrderByDescending(c => c.ConRefundNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach ( var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ConRefundID = row.ConRefundID;
                the_record.ConRefundNo = row.ConRefundNo;
                the_record.SupplierName = row.SupplierName;
                the_record.StartDate = row.StartDate;
                the_record.EndDate = row.EndDate;
                the_record.VoucherDate = row.VoucherDate;
                the_record.Amount = row.Amount;
                the_record.Status = row.Status;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SaveConsignmentRefund(
            string con_refund_id,
            string start_day,
            string end_day,
            string voucher_date,
            string supplier_id,
            string amt,
            string remark,
            string status,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_ConsignmentRefund the_record = new Fin_ConsignmentRefund();
                DateTime start_date = DateTime.Today;
                DateTime end_date = DateTime.Today;
                DateTime voucher_day = DateTime.Today;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime.TryParseExact(start_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out start_date);
                DateTime.TryParseExact(end_day, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out end_date);
                DateTime.TryParseExact(voucher_date, "yyyy/MM/dd", enUS, System.Globalization.DateTimeStyles.None, out voucher_day);
                if (con_refund_id == "" || con_refund_id == null)
                {
                    #region Check Duplicate Date
                    Fin_ConsignmentRefund the_data = (from c in dc.Fin_ConsignmentRefunds
                                                      where ((start_date.Date >= c.StartDate && start_date.Date <= c.EndDate)
                                                       || (end_date.Date >= c.StartDate && end_date.Date <= c.EndDate)
                                                       || (start_date.Date <= c.StartDate && end_date.Date >= c.EndDate))
                                                       && c.SupplierID == supplier_id && c.Active == true
                                                       select c).FirstOrDefault();
                    if (the_data != null)
                    {
                        throw new Exception("Duplicate Date. Please Check!");
                    }
                    #endregion

                    //Security Check
                    the_record = new Fin_ConsignmentRefund()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ConRefundID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        ConRefundNo = Controller_RunningNo.GetNewRunningCode("ConRefund", RequestID)
                    };
                    dc.Fin_ConsignmentRefunds.InsertOnSubmit(the_record);
                    con_refund_id = the_record.ConRefundID;
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_ConsignmentRefunds where c.ConRefundID == con_refund_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.StartDate = start_date;
                the_record.EndDate = end_date;
                the_record.VoucherDate = voucher_day;
                the_record.SupplierID = supplier_id;
                the_record.Amount = string.IsNullOrEmpty(amt) ? 0 : Convert.ToDecimal(amt);
                the_record.Remark = remark;
                the_record.Status = status;
                if (status == "Completed")
                {
                    LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                    Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == the_record.ConRefundID select c).FirstOrDefault();
                    if (expense == null)
                    {
                        expense = new Fin_Expense()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            ExpenseID = the_record.ConRefundID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                    }
                    expense.ModifiedBy = RequestID;
                    expense.ExpenseStatus = "Approved";
                    expense.ModifiedOn = DateTime.Now;
                    expense.LastAction = Guid.NewGuid().ToString();
                    expense.Amount = the_record.Amount;
                    expense.ExpenseCode = "ConRef";
                    expense.ExpenseOn = DateTime.Now;
                    expense.ExpenseNo = the_record.ConRefundNo;
                    expense.SupplierID = the_record.SupplierID;
                    expense.ExpenseSessionID = "0710da9d-a597-4b55-a1dd-43a7c6c7e678";
                    dc_fin.SubmitChanges();
                }
            
                #region update the log for Consignment Refund

                Fin_ConsignmentRefund log_obj = dc.GetChangeSet().Updates.OfType<Fin_ConsignmentRefund>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_ConsignmentRefunds.GetModifiedMembers(log_obj).ToList(), con_refund_id, RequestID, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();

                return "Success~" + the_record.ConRefundID + "~" + the_record.ConRefundNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static Fin_ConsignmentRefundView GetConRefund(string con_refund_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error: You don't have permission to view this page.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_ConsignmentRefundViews where c.ConRefundID == con_refund_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteConRefund(string con_refund_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();

            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return ("Error: You don't have permission to delete this record.");
                }

                Fin_ConsignmentRefund schedule = new Fin_ConsignmentRefund();
                schedule = (from c in dc.Fin_ConsignmentRefunds where c.ConRefundID == con_refund_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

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

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return ("Error: You don't have permission to view this record.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_ConsignmentRefunds
                                        where (c.ConRefundNo.Contains(search_text)) && c.Active == true
                                        select c.ConRefundID).ToList();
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