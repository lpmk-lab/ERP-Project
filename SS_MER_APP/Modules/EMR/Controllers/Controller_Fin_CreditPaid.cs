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
    public class Controller_Fin_CreditPaid
    {
        private static IFormatProvider enUS;
        static string AccessProgramCode = "STOCK-IN";

        public static string GetAllCreditPaidJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc.Fin_CreditPaidViews
                         where
                            (((search_period == "true" && c.PaidDate.Date >= from_date_search.Date && c.PaidDate.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.PaidDate.Date == from_date_search.Date)))
                            && c.Active == true

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CreditPaidID = row.CreditPaidID;
                the_record.CreditPaidNo = row.CreditPaidNo;
                the_record.PaidDate = row.PaidDate;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.VouncherAmount = row.VouncherAmount;
                the_record.OtherTitle1 = row.OtherTitle1;
                the_record.OtherAmount1 = row.OtherAmount1;
                the_record.PaidAmount = row.PaidAmount;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                the_record.Status = row.Status;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static Fin_CreditPaidView GetCreditPaid(string paid_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_CreditPaidViews where c.CreditPaidID == paid_id && c.Active == true select c).FirstOrDefault();
        }

        public static string SaveCreditPaid(
            string paid_id,
            string paid_date,
            string supplier_id,
            string voucher_amt,
            string other1,
            string other1_amt,
            string paid_amt,
            string remark,
            string status,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_CreditPaid the_record = new Fin_CreditPaid();

                if (paid_id == "" || paid_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Fin_CreditPaid()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        CreditPaidID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        CreditPaidNo = Controller_RunningNo.GetNewRunningCode("CreditPaid", RequestID)
                    };
                    dc.Fin_CreditPaids.InsertOnSubmit(the_record);
                    paid_id = the_record.CreditPaidID;
                }

                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_CreditPaids  where c.CreditPaidID == paid_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                DateTime value_paidDate = DateTime.Today;
                DateTime.TryParseExact(paid_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out value_paidDate);
                if (value_paidDate.Year < 2000)
                    value_paidDate = DateTime.Now;
                the_record.PaidDate = value_paidDate;
                the_record.SupplierID = supplier_id;
                the_record.VouncherAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);
                the_record.OtherAmount1 = string.IsNullOrEmpty(other1_amt) ? 0 : Convert.ToDecimal(other1_amt);
                the_record.PaidAmount = string.IsNullOrEmpty(paid_amt) ? 0 : Convert.ToDecimal(paid_amt);
                the_record.OtherTitle1 = other1;
                the_record.Remark = remark;
                the_record.Status = status;

                #region update the log for Paid

                Fin_CreditPaid log_obj = dc.GetChangeSet().Updates.OfType<Fin_CreditPaid>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_CreditPaids.GetModifiedMembers(log_obj).ToList(), paid_id, RequestID, "Credit Paid- " + the_record.CreditPaidNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                //#region update PO
                //LINQ_FinanceDataContext dc_finance = new LINQ_FinanceDataContext();
                //Fin_CreditPaid creditpaid = (from c in dc.Fin_CreditPaids where c.CreditPaidID == paid_id select c).FirstOrDefault();

                //if (creditpaid.Status == "Completed")
                //{
                //    List<Fin_CreditPaidItem> paid_items = (from c in dc.Fin_CreditPaidItems where c.CreditPaidID == paid_id && c.Active == true select c).ToList();
                //    foreach(var item in paid_items)
                //    {
                //        Fin_PO po = (from c in dc.Fin_POs where c.POID == item.RefID select c).FirstOrDefault();
                //        po.CreditPaidAmount = (po.CreditPaidAmount + item.ItemAmount);
                //        po.Balance -= item.ItemAmount;
                //    }
                //}
                //dc.SubmitChanges();
                //#endregion

                #region update expense
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_CreditPaid vouncher = (from c in dc.Fin_CreditPaids where c.CreditPaidID == paid_id select c).FirstOrDefault();
                Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.CreditPaidID select c).FirstOrDefault();
                if (vouncher.Status == "Completed")
                {
                    if (expense == null)
                    {
                        expense = new Fin_Expense()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            ExpenseID = vouncher.CreditPaidID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                    }
                    expense.ModifiedBy = RequestID;
                    expense.ExpenseStatus = "Approved";
                    expense.SupplierID = vouncher.SupplierID;
                    expense.ModifiedOn = DateTime.Now;
                    expense.LastAction = Guid.NewGuid().ToString();
                    expense.Amount = vouncher.PaidAmount;
                    expense.ExpenseCode = "CP";
                    expense.ExpenseOn = vouncher.PaidDate;
                    expense.ExpenseNo = vouncher.CreditPaidNo;
                    expense.Description = vouncher.Remark;
                    //expense.ExpenseSessionID = "bd227f65-6586-49a8-aac3-e8997a2b9955";
                    expense.ExpenseSessionID = GetExpenseSessionId(RequestID);
                    dc_fin.SubmitChanges();
                }
                #endregion

                return "Success~" + the_record.CreditPaidID + "~" + the_record.CreditPaidNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for delete Credit Receive*/
        public static string DeleteCreditPaid(string paid_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                Fin_CreditPaid the_record = new Fin_CreditPaid();
                the_record = (from c in dc.Fin_CreditPaids where c.CreditPaidID == paid_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                {
                    return "Error~We can't find";
                }
                else
                {
                    //delete credit paid items
                    the_record.Active = false;
                    the_record.ModifiedOn = DateTime.Now;
                    the_record.ModifiedBy = RequestID;
                    the_record.LastAction = Guid.NewGuid().ToString();
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                    List<Fin_CreditPaidItem> paidItems = (from c in dc.Fin_CreditPaidItems where c.CreditPaidID == the_record.CreditPaidID && c.Active == true select c).ToList();
                    foreach (var item in paidItems)
                    {
                        Controller_Fin_CreditPaidItem.DeleteCreditPaidItem(item.CreditPaidItemID, RequestID);
                    }
                }
           
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static void DeleteCreditPaidItem(string paiditem_id, string RequestID)
        {
            //Security Check
            
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            
                Fin_CreditPaidItem the_record = new Fin_CreditPaidItem();
                the_record = (from c in dc.Fin_CreditPaidItems where c.CreditPaidItemID == paiditem_id && c.Active == true select c).FirstOrDefault();
              
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                #region Update Credit Paid             
                Fin_CreditPaid the_paid = (from c in dc.Fin_CreditPaids where c.CreditPaidID == the_record.CreditPaidID && c.Active == true select c).FirstOrDefault();
                the_paid.VouncherAmount = Convert.ToDecimal(the_paid.VouncherAmount) - Convert.ToDecimal(the_record.ItemAmount);
                the_paid.PaidAmount = Convert.ToDecimal(the_paid.PaidAmount) - Convert.ToDecimal(the_record.ItemAmount);

                dc.SubmitChanges();
                #endregion

                #region Update PO
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_PO po = (from c in dc_fin.Fin_POs where c.POID == the_record.RefID && the_record.CreditPaidItemID == paiditem_id && c.Active == true select c).FirstOrDefault();
                po.CreditPaidAmount = Convert.ToDecimal(po.CreditPaidAmount) - Convert.ToDecimal(the_record.ItemAmount);
                po.Balance = Convert.ToDecimal(po.TotalCost) - Convert.ToDecimal(po.VoucherPayAmount) - Convert.ToDecimal(po.CreditPaidAmount);
                dc_fin.SubmitChanges();
                #endregion

            
            
           
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_CreditPaidViews
                                        where(c.CreditPaidNo.Contains(search_text))&& c.Active == true
                                        select c.CreditPaidID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }


        public static string GetExpenseSessionId(string requestid)
        {
            string expenseSessionId = string.Empty;
            var expenseSessionObj = Controller_FinExpenseSession.GetExpenseSessionTitle("Credit Paid", requestid);
            if (expenseSessionObj != null)
            {
                expenseSessionId = expenseSessionObj.ExpenseSessionID;
            }
            else
            {
                expenseSessionId = Controller_FinExpenseSession.SaveExpenseSession(string.Empty, requestid, string.Empty, "Credit Paid", string.Empty, string.Empty, string.Empty, string.Empty, requestid);
                string[] arrList = expenseSessionId.Split('~');
                if (!string.IsNullOrEmpty(arrList[1]) && arrList[0] == "Success")
                    expenseSessionId = arrList[1];
            }
            return expenseSessionId;
        }
    }
}