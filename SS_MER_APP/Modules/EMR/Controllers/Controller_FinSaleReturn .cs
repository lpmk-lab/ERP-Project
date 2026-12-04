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
    /* Author :  NNH */
    public class Controller_FinSaleReturn
    {
        static string AccessProgramCode = "Sale-Return";

        public static string SaveSaleReturn(
            string return_id,
            string user_id,
            string return_no,
            string return_date,
            string status,
            string invoice_id,
            string invoice_no,
            string reason,
            string supplier_id,
            string receive_by,
            string location_id,
            string remark,
            string return_amount,
            string discount,
            string refund_amount,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_SaleReturn the_record = new Fin_SaleReturn();

                if (string.IsNullOrEmpty(return_id))
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    //{
                        the_record = new Fin_SaleReturn()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ReturnID = Guid.NewGuid().ToString(),
                            ReturnNo = Controller_RunningNo.GetNewRunningCode("SaleReturnNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc_fin.Fin_SaleReturns.InsertOnSubmit(the_record);
                        return_id = the_record.ReturnID;
                        the_record.InvoiceID = invoice_id;
                    //}
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == return_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.InvoiceNo = invoice_no;
                the_record.ReturnStatus = status;
                the_record.Remark = remark;
                DateTime sale_return_date = DateTime.Today;
                DateTime.TryParseExact(return_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out sale_return_date);
                if (sale_return_date.Year < 2000)
                    sale_return_date = DateTime.Now;
                the_record.ReturnDate = sale_return_date;
                the_record.Reason = reason;
                the_record.ReturnAmount = string.IsNullOrEmpty(return_amount) ? 0 : Convert.ToDecimal(return_amount);
                the_record.RefundAmount = string.IsNullOrEmpty(refund_amount) ? 0 : Convert.ToDecimal(refund_amount);
                the_record.Discount = string.IsNullOrEmpty(discount) ? 0 : Convert.ToDecimal(discount);
                the_record.SupplierID = supplier_id;
                the_record.LocationID = location_id;
                the_record.ReceiptByID = receive_by;

                #region update the log for Brand

                Fin_SaleReturn log_obj = dc_fin.GetChangeSet().Updates.OfType<Fin_SaleReturn>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc_fin.Fin_SaleReturns.GetModifiedMembers(log_obj).ToList(), return_id, user_id, "Sale Return- " + the_record.ReturnNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc_fin.SubmitChanges();
                if(status == "Completed")
                {
                    Controllers.Controller_Stock.update_stock_transaction("sale-return", return_id);
                    #region Update expense

                    Fin_SaleReturn vouncher = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == return_id select c).FirstOrDefault();
                    Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.ReturnID select c).FirstOrDefault();

                    if (expense == null)
                    {
                        expense = new Fin_Expense()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            ExpenseID = vouncher.ReturnID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                    }
                    expense.ModifiedBy = user_id;
                    expense.ExpenseStatus = "Approved";
                    expense.ModifiedOn = DateTime.Now;
                    expense.LastAction = Guid.NewGuid().ToString();
                    expense.Amount = vouncher.RefundAmount;
                    expense.ExpenseCode = "SR";
                    expense.ExpenseOn = DateTime.Now;
                    expense.ExpenseNo = vouncher.ReturnNo;
                    expense.SupplierID = vouncher.SupplierID;
                    expense.ExpenseSessionID = "cd8ce2f4-82ad-4faa-adbe-541f1a21538d";
                    dc_fin.SubmitChanges(); 
                    #endregion

                }
                return "Success~" + the_record.ReturnID + "~" + the_record.ReturnNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllSaleReturnDataJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc_fin.Fin_SaleReturnViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.ReturnDate.Value.Date >= from_date_search.Date && c.ReturnDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.ReturnDate.Value.Date == from_date_search.Date)))
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ReturnID = row.ReturnID;
                the_record.ReturnNo = row.ReturnNo;
                the_record.ReturnDate = row.ReturnDate;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.SupplierID = row.SupplierID;
                the_record.Status = row.ReturnStatus;
                the_record.Remark = row.Remark;
                the_record.Reason = row.Reason;
                the_record.ReturnAmount = row.ReturnAmount;
                the_record.RefundAmount = row.RefundAmount;
                the_record.Discount = row.Discount;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                //the_record.Crea = row.Crea;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static Fin_SaleReturnView GetSaleReturnDetail(string return_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();

            Fin_SaleReturnView st = (from c in dc_fin.Fin_SaleReturnViews where c.ReturnID == return_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        public static string DeleteSaleReturn(string return_id, string request_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            try
            {
                Fin_SaleReturn the_record = new Fin_SaleReturn();
                the_record = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == return_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = request_id;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc_fin.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
    }
}