using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Commons.Method.StaffBranchRelationship;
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
    /* Author :  HWYW */
    public class Controller_Fin_PO
    {
        private static IFormatProvider enUS;
        static string AccessProgramCode = "STOCK-IN";
        /* for get all PO data  */
        public static string GetAllPOJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc.Fin_POViews
                         where
                            (((search_period == "true" && c.PODate.Date >= from_date_search.Date && c.PODate.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.PODate.Date == from_date_search.Date)))
                            && c.Active == true

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.InternalPONo = row.InternalPONo;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.SalePersonID = row.SalePersonID;
                the_record.Status = row.Status;
                the_record.TotalItemCost = row.TotalItemCost;
                the_record.Other1Title = row.Other1Title;
                the_record.Other1Amount = row.Other1Amount;
                the_record.Other2Title = row.Other2Title;
                the_record.Other2Amount = row.Other2Amount;
                the_record.Currency = row.Currency;
                the_record.TotalCost = row.TotalCost;
                the_record.VoucherPayAmount = row.VoucherPayAmount;
                the_record.CreditPaidAmount = row.CreditPaidAmount;
                the_record.Balance = row.Balance;
                the_record.PaymentStatus = row.PaymentStatus;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                the_record.CommercialTaxPercent = row.CommercialTaxPercent;
                the_record.CommercialTax = row.CommercialTax;
                the_record.TotalPOQty = row.TotalPOQty;
                the_record.Received = row.Received;
                the_record.Remain = row.Remain;
                the_record.UserName = row.UserName;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllPOItemJSON(string RequestID, string from_date, string to_date, string ItemID,string SupplierID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy/MM/dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = dc.POS_REPORT_PO(from_date_search, to_date_search, SupplierID, ItemID).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                var result = Controller_Sale_Report.getUomReportUnit(row.ItemID, row.POQty.Value, row.UomLabel);
                var resultFoc = Controller_Sale_Report.getUomReportUnit(row.ItemID, row.FOCQty.Value, row.UomLabel);
                decimal qty = (decimal)result["ConvertedQty"];
                decimal qtyFoc = (decimal)resultFoc["ConvertedQty"];
                string uom = result["UomName"].ToString();
                the_record.POID = row.POID;
                the_record.POItemID = row.POItemID;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.InternalPONo = row.InternalPONo;
                
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
               
                the_record.TotalCost = row.TotalCost;
               
                the_record.Balance = row.Balance;
               
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                
                the_record.TotalPOQty = qty+qtyFoc;
                the_record.Unit = uom;


                the_record.ItemName = row.ItemName;
                the_record.TotalPOQty = qty + qtyFoc;
                the_record.FOCQty = qtyFoc;
                the_record.POQty = qty;
                the_record.ReceivedQty = row.ReceivedQty;
                the_record.RemainingQty = row.RemainingQty;
                the_record.Price = row.Price;
                the_record.FinalPrice = row.FinalPrice;
                
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        /* for get all PO data  */
        public static string GetAllPODataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();

            var Query = (from c in dc.Fin_POViews
                         where c.Active == true 
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.InternalPONo = row.InternalPONo;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.DueDate = row.DueDate;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.SalePersonID = row.SalePersonID;
                the_record.Status = row.Status;
                the_record.TotalItemCost = row.TotalItemCost;
                the_record.Other1Title = row.Other1Title;
                the_record.Other1Amount = row.Other1Amount;
                the_record.Other2Title = row.Other2Title;
                the_record.Other2Amount = row.Other2Amount;
                the_record.Currency = row.Currency;
                the_record.TotalCost = row.TotalCost;
                the_record.VoucherPayAmount = row.VoucherPayAmount;
                the_record.CreditPaidAmount = row.CreditPaidAmount;
                the_record.Balance = row.Balance;
                the_record.PaymentStatus = row.PaymentStatus;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                the_record.CommercialTaxPercent = row.CommercialTaxPercent;
                the_record.CommercialTax = row.CommercialTax;
                the_record.UserName = row.UserName;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one PO data */
        public static Fin_POView GetPO(string po_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_POViews where c.POID == po_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete PO*/
        public static string DeletePO(string po_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                Fin_PO the_record = new Fin_PO();
                the_record = (from c in dc.Fin_POs where c.POID == po_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save PO */
        public static string SavePO(
            string po_id,
            string po_date,
            string CreditDueDate,
            string DueDate,
            string supplier_id,
            string InternalPONo,   
            string Status,
            string Type,
            string TotalItemCost,
            string Other1Title,
            string Other1Amount,
            string Other2Title,
            string Other2Amount,
            string Currency,
            string TotalCost,
            string CommercialTaxPercent,
            string CommercialTax,
            string TotalDiscountPercent,
            string TotalDiscount,
            string VoucherPayAmount,
            string CreditPaidAmount,
            string Balance,
            string PaymentStatus,
            string remark,           
            string approve_by,           
            string customer_id,           
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_PO the_record = new Fin_PO();
                if (po_id == "" || po_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Fin_PO()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        POID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        PONo = Controller_RunningNo.GetNewRunningCode("FIN_PO", RequestID)
                    };
                    dc.Fin_POs.InsertOnSubmit(the_record);
                    po_id = the_record.POID;
                }

                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_POs where c.POID == po_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                DateTime value_POdate = DateTime.Today;
                DateTime value_creditduedate = DateTime.Today;
                DateTime value_duedate;
                DateTime.TryParseExact(po_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out value_POdate);
                DateTime.TryParseExact(CreditDueDate, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out value_creditduedate);
                DateTime.TryParseExact(DueDate, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out value_duedate);
                if (value_POdate.Year < 2000)
                    value_POdate = DateTime.Now;
                the_record.PODate = value_POdate;
                the_record.CreditDueDate = value_creditduedate;
                the_record.DueDate = value_duedate;
                the_record.InternalPONo = InternalPONo;
                the_record.SupplierID = supplier_id;
                the_record.ApprovedBy = approve_by;
                the_record.SalePersonID = "";
                the_record.Status = Status;
                the_record.Type = Type;
                the_record.TotalItemCost = string.IsNullOrEmpty(TotalItemCost) ? 0 : Convert.ToDecimal( TotalItemCost);
                the_record.CommercialTaxPercent = string.IsNullOrEmpty(CommercialTaxPercent) ? 0 : Convert.ToDecimal(CommercialTaxPercent);
                the_record.CommercialTax = string.IsNullOrEmpty(CommercialTax) ? 0 : Convert.ToDecimal( CommercialTax);
                the_record.TotalDiscountPercent = string.IsNullOrEmpty(TotalDiscountPercent) ? 0 : Convert.ToDecimal(TotalDiscountPercent);
                the_record.TotalDiscount = string.IsNullOrEmpty(TotalDiscount) ? 0 : Convert.ToDecimal(TotalDiscount);
                the_record.Other1Title = Other1Title;
                the_record.Other1Amount = string.IsNullOrEmpty(Other1Amount) ? 0 : Convert.ToDecimal( Other1Amount);
                the_record.Other2Title = Other2Title;
                the_record.Other2Amount = string.IsNullOrEmpty(Other2Amount) ? 0 : Convert.ToDecimal( Other2Amount);
                the_record.Currency = Currency;
                the_record.TotalCost = string.IsNullOrEmpty(TotalCost) ? 0 : Convert.ToDecimal(TotalCost); 
                the_record.VoucherPayAmount = string.IsNullOrEmpty(VoucherPayAmount) ? 0 : Convert.ToDecimal(VoucherPayAmount); 
                the_record.CreditPaidAmount = string.IsNullOrEmpty(CreditPaidAmount) ? 0 : Convert.ToDecimal(CreditPaidAmount); 
                the_record.Balance = string.IsNullOrEmpty(Balance) ? 0 : Convert.ToDecimal(Balance);
                the_record.PaymentStatus = PaymentStatus;
                the_record.Remark = remark;
                the_record.CustomerID = customer_id;
             
                #region update the log for PO

                Fin_PO log_obj = dc.GetChangeSet().Updates.OfType<Fin_PO>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_POs.GetModifiedMembers(log_obj).ToList(), po_id, RequestID,"PO- " + the_record.PONo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                #region update the log for Store Receive                
                if (Status == "Completed")
                {
                    string UpdateStoreReceive_result = AddPOToStoreReceive(po_id,RequestID);
                    if (UpdateStoreReceive_result.Split('~')[0] != "Success") throw new Exception(UpdateStoreReceive_result.Split('~')[1]);
                    else
                    {
                        the_record.Status = Status;
                        dc.SubmitChanges();
                    }
                    populate_finance_expense(po_id, RequestID);
                }
                #endregion
                return "Success~" + the_record.POID + "~" + the_record.PONo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string AddPOToStoreReceive(string po_id,string request_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            string store_receive_id = "";

            Fin_PO purchase_order = new Fin_PO();
            try
            {
                purchase_order = (from c in dc_fin.Fin_POs where c.Active == true && c.POID == po_id select c).FirstOrDefault();
                INV_StoreReceipt storeReceive = (from c in dc.INV_StoreReceipts where c.SRRefNo == purchase_order.PONo select c).FirstOrDefault();
                Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.RefID == purchase_order.POID select c).FirstOrDefault();
                if (storeReceive == null)
                {
                    string receive_result = Controller_INVStoreReceipt.SaveReceipt("", purchase_order.CreatedBy, "", purchase_order.PODate.ToString("yyyy/MM/dd hh:mm:ss tt"), "New", "PurchaseOrder", purchase_order.POID, purchase_order.PONo, "Purchase Order", purchase_order.SupplierID, "", "", "","", request_id);
                }
             
                    return "Success~";
              
            }
            catch (Exception e)
            {
                if (store_receive_id != "")
                {

                    INV_StoreReceipt storeReceive = (from c in dc.INV_StoreReceipts where c.ReceiptID == store_receive_id select c).FirstOrDefault();
                    if (storeReceive != null) dc.INV_StoreReceipts.DeleteOnSubmit(storeReceive);
                    dc.SubmitChanges();

                }
                return "Error~" + e.Message;
            }

        }

        public static string populate_finance_expense(string po_id,string request_id)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();

            Fin_PO vouncher = (from c in dc.Fin_POs where c.POID == po_id select c).FirstOrDefault();
            Fin_Expense expense = (from c in dc.Fin_Expenses where c.RefID == vouncher.POID select c).FirstOrDefault();

            if (vouncher.Active == false && expense != null)
            {
                dc.Fin_Expenses.DeleteOnSubmit(expense);

            }
            else
            {
                if (expense == null)
                {
                    expense = new Fin_Expense()
                    {
                        CreatedBy = vouncher.CreatedBy,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ExpenseID = Guid.NewGuid().ToString(),
                        ExpenseNo = Controller_RunningNo.GetNewRunningCode("ExpenseNo", vouncher.CreatedBy),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.Fin_Expenses.InsertOnSubmit(expense);
                }
                expense.ModifiedBy = vouncher.ModifiedBy;
                expense.ModifiedOn = DateTime.Now;
                expense.LastAction = Guid.NewGuid().ToString();
                expense.ExpenseCode = "Purchase";
                expense.ExpenseOn = vouncher.PODate;
                expense.Description = "";
                //expense.ExpenseSessionID = "be4ab0e1-01a9-445a-8ef0-f45a1b2c3445";
                expense.ExpenseSessionID = GetExpenseSessionId(request_id);
                expense.OperatorID = "";
                expense.CustomerID = "";
                expense.SupplierID = vouncher.SupplierID;
                expense.ExpenseStatus = "Approved";
                expense.AdminNote = "";
                expense.Seq = 0;
                expense.RefID = vouncher.POID;
                expense.Hashkeys = "";
                expense.Amount = vouncher.VoucherPayAmount;
                
            }
            dc.SubmitChanges();
            return "Success~";
        }
        /* for PO advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_POViews
                                        where
                       (
                        c.PONo.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.POID).ToList();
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
            var expenseSessionObj = Controller_FinExpenseSession.GetExpenseSessionTitle("Purchase Order", requestid);
            if(expenseSessionObj != null)
            {
                expenseSessionId = expenseSessionObj.ExpenseSessionID;
            }
            else
            {
                expenseSessionId = Controller_FinExpenseSession.SaveExpenseSession(string.Empty, requestid, string.Empty, "Purchase Order", string.Empty, string.Empty, string.Empty, string.Empty, requestid);
                string[] arrList = expenseSessionId.Split('~');
                if (!string.IsNullOrEmpty(arrList[1]) && arrList[0] == "Success")
                    expenseSessionId = arrList[1];
            }
            return expenseSessionId;
        }

        public static string SearchAllCreditPaidJSON(string RequestID, string searchText, string supplier_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<Fin_POView> Query = (from c in dc.Fin_POViews
                                                    where c.Active == true && (c.Status == "Completed" || c.Status == "Partially Received" || c.Status == "Fully Received") && c.Balance > 0 && c.SupplierID == supplier_id
                                                         && ((searchText == "") ||(searchText != "" &&(c.SupplierName.Contains(searchText)|| c.SupplierCode.Contains(searchText)|| c.PONo.Contains(searchText) || c.Status.Contains(searchText))))
                                                         select c).ToList().OrderByDescending(c => c.SupplierName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Fin_POView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.Status = row.Status;
                the_record.TotalCost = row.TotalCost;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                //the_record.VoucherType = row.VoucherType;
                //the_record.VoucherNoAndAmount = row.InvoiceNo + " ( " + row.Balance + " )";
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllPONoJSON(string RequestID, string supplier_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            //{
            //    throw new Exception("No Access.");
            //}

           LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<Fin_POView> Query = (from c in dc.Fin_POViews
                                                    where c.Active == true && (c.Status == "Completed" || c.Status == "Partially Received" || c.Status == "Fully Received") && c.Balance > 0 && c.SupplierID == supplier_id
                                                    select c).ToList().OrderByDescending(c => c.ModifiedOn);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Fin_POView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.Status = row.Status;
                the_record.TotalCost = row.TotalCost;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                //the_record.VoucherType = row.VoucherType;
                //the_record.VoucherNoAndAmount = row.InvoiceNo + " ( " + row.Balance + " )";
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllCrediPaidRemainJSON(string RequestID, string from_date, string to_date, string search_period, string tmr_due_date)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime tmr_due_date_search = DateTime.Today;
            string due_date = DateTime.Today.AddDays(1).ToString("yyyy-MM-dd");
            DateTime due_date_search = DateTime.Today.AddDays(1);
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);
            DateTime.TryParseExact(due_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out due_date_search);
            //var Query = (from c in dc.Fin_POViews
            //             where c.Active == true &&
            //             (c.DueDate >= due_date_search && due_date_search <= c.DueDate)
            //             select c).ToList();
            var Query = (from c in dc.Fin_POViews
                         where c.Active == true && (c.Status == "Completed" || c.Status == "Partially Received" || c.Status == "Fully Received") && c.Balance > 0 &&
                              ((search_period == "true" && c.PODate.Date >= from_date_search.Date && c.PODate.Date <= to_date_search.Date)
                                           || (search_period == "false")) &&
                          ((tmr_due_date == "true" && (c.DueDate >= due_date_search && due_date_search <= c.DueDate))
                            || (tmr_due_date == "false"))
                           // || (tmr_due_date == "false" && c.PODate.Date == from_date_search.Date))

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.DueDate = row.DueDate;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.TotalCost = row.TotalCost;
                the_record.CreditPaidAmount = row.CreditPaidAmount;
                the_record.Balance = row.Balance;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetPOReport(string POVoucher_id)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            Fin_POView the_invoice = (from c in dc.Fin_POViews where c.POID == POVoucher_id select c).FirstOrDefault();
            Mst_Supplier suppliers = (from c in dc_master.Mst_Suppliers where c.SupplierID == the_invoice.SupplierID && c.Active == true select c).FirstOrDefault();
            if (the_invoice != null)
            {
                string BranchInfo = StaffBranchRelationship.getAddressOfBranchByStaff(the_invoice.CreatedBy);
                VoucherReportObject the_result = new VoucherReportObject
                {
                    SupplierName = the_invoice.SupplierName,
                    SupplierCode = the_invoice.SupplierCode,
                    Date = the_invoice.PODate.ToString("dd/MM/yyyy"),

                    PONo = the_invoice.PONo,
                    BranchAddress = BranchInfo.Split('~')[0],
                    BranchType = BranchInfo.Split('~')[1],
                TotalItemCost = Convert.ToDecimal(the_invoice.TotalItemCost).ToString("#,##0"),
                    Other1Amount = Convert.ToDecimal(the_invoice.Other1Amount).ToString("#,##0"),
                    TotalDiscount = Convert.ToDecimal(the_invoice.TotalDiscount).ToString("#,##0"),
                    CommercialTax = Convert.ToDecimal(the_invoice.CommercialTax).ToString("#,##0"),
                    TotalCost = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                  
                };

                #region Item
                List<string> the_item_typees = (from c in dc.Fin_POItemViews
                                                where
                  c.POID == POVoucher_id /*&& c.itemGroupType != null*/
                  && c.Active == true
                                                select c.UomLabel).ToList();
                List<string> the_item_types = the_item_typees.Distinct().ToList();
                string item = "";
                //string item_remark = "";
                foreach (string the_item_type in the_item_types)
                {

                    string item_group = "";
                    List<Fin_POItemView> the_items = (from c in dc.Fin_POItemViews
                                                           where
                             c.POID == POVoucher_id
                             && c.Active == true
                                                      select c).OrderBy(c => c.CreatedOn).ToList();
                    int count = 0;
                    decimal totalAmt = 0;
                    decimal totalQty = 0;
                    string set_item = "";
                  //  string set_item_remark = "";

                    
                    foreach (Fin_POItemView the_item in the_items)
                    {
                        decimal itemNo = count + 1;
                        totalQty += the_item.POQty.Value;
                        totalAmt += the_item.TotalCost.Value;
                       
                            set_item = set_item +
                            "<tr style='border: 1px solid #5c5e5a;height: 20px'><td style='font-size:17px ;text-align:right;padding-right:6px'>" + itemNo +
                           "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:17px;padding-left:6px'>" + the_item.ItemName +
                           "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:17px;padding-left:6px'>" + the_item.UomLabel +
                            "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:17px;padding-right:6px'>" + the_item.Price.Value.ToString("#,##0.####") +
                           "<td style='border: 1px solid #5c5e5a;text-align:right;font-size:17px;'>" + the_item.POQty+
                           "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:17px;padding-right:6px'>" + the_item.FOCQty.Value.ToString("#,##0.####") +

                      "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 17px;padding-right:6px'>" + the_item.TotalDiscount.Value.ToString("#,##0") +
                      "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 17px;padding-right:6px'>" + the_item.TotalCost.Value.ToString("#,##0") +
                      //  "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 14px;padding-right:6px'>" + the_item.Balance.Value.ToString("#,##0") +

                      "</tr>";

                        //set_item_remark = set_item_remark +
                        //                                "<td style='font-size:16px'>" + the_item.ItemName +
                        //                                    "</td><td style='text-align:left;font-size:16px'>" + the_item.POQty +
                        //                                    "</td><td style='text-align:left;font-size:16px'>" + the_item.UomLabel +
                        //                                 //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                        //                                 "</td><td style='text-align:right;font-size: 16px;'>" + (the_item.Price).Value.ToString("#,#") + "  " + the_item.FOCQty + "</tr>";
                        
                        count++;
                    }
                   
                        item_group = "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:17px ;padding-left:6px'>" +
                                "<td style='text-align:left;font-size:16px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:17px;border: 1px solid #5c5e5a;text-align:center;padding-right:1px'> Item Cost" +
                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           "</td><td style='text-align:right;font-size: 17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.TotalItemCost.ToString("#,##0") + "</tr>" +

                           "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                                "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:17px;border: 1px solid #5c5e5a;text-align:center;padding-right:1px'> Extra Cost" +
                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           "</td><td style='text-align:right;font-size: 17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.Other1Amount.ToString("#,##0") + "</tr>" +
                           
                             "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                                "<td style='text-align:left;font-size:16px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'> Discount" +
                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           "</td><td style='text-align:right;font-size: 17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.TotalDiscount.Value.ToString("#,##0") + "</tr>" +

                           "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                                "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'> Tax" +
                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           "</td><td style='text-align:right;font-size: 17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.CommercialTax.Value.ToString("#,##0") + "</tr>" +


                           "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                           "<td style='text-align:left;font-size:16px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:17px;border: 1px solid #5c5e5a;text-align:center;padding-right:1px'> Total Cost" +
                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           "</td><td style='text-align:right;font-size: 17px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.TotalCost.Value.ToString("#,##0") + "</tr>" +
                           
                          
                            "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                                "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>"

                           //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                           //  "</td><td style='text-align:right;font-size: 10px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + totalAmt.ToString("#,##0") + "</tr>" 
                           
                           ;

                    

                    item = set_item + item_group;
                    //item_remark = set_item_remark;
                    set_item = "";
                }
                
                    the_result.Item = "<div class='row'><table class='table-border invoice-summary'  style='margin-top:10px;width:100%'><tr style='height: 20px'><td style='border: 1px solid #5c5e5a;width:5%;text-align:right;font-size:17px;padding-right:12px'>No</td><td style='border: 1px solid #5c5e5a;width:30%;text-align:left;font-size:17px;padding-left:6px'>Item Name</td><td style='border: 1px solid #5c5e5a;width:10%;text-align:left;font-size:17px;padding-left:6px'>Unit</td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:17px;padding-right:6px'>Price</td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:17px;padding-right:6px'>Qty</td ><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:17px;padding-right:6px'>FOC</td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:17px;padding-right:6px'>Discount</td><td  style='border: 1px solid #5c5e5a;width:15%;text-align:right;font-size:17px;padding-right:6px'>Balance</td></tr>" +
                       item + " </table></ div >";

                
                //the_result.ItemRemark = "<div class='row'> <table class='table table-bordered invoice-summary' > <thead     border-bottom: black 2px solid;><tr class='bg-trans-dark'>  <th style='width:40%'>Items</th><th class='text-left' style='width:20%'>Result   </th><th class='text-right' style='width:20%'>Reference</th><th class='text-right' style='width:20%'>Unit</th></tr> </thead>" +
                //    item_remark + " </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.SupplierName = the_result.SupplierName;
                record.SupplierCode = the_result.SupplierCode;
                record.Date = the_result.Date;
                record.PONo = the_result.PONo;
                record.Item = the_result.Item;
                record.POQty = the_result.POQty;
                record.UomLabel = the_result.UomLabel;
                record.Price = the_result.Price;
                record.FOCQty = the_result.FOCQty;
                record.ItemTotalCost = the_result.ItemTotalCost;
                record.ItemTotalDiscount = the_result.ItemTotalDiscount;
                record.Balance = the_result.Balance;
                record.TotalItemCost = the_result.TotalItemCost;
                record.Other1Amount = the_result.Other1Amount;
                record.TotalDiscount = the_result.TotalDiscount;
                record.CommercialTax = the_result.CommercialTax;
                record.TotalCost = the_result.TotalCost;
                if (the_result.BranchType == "" ||the_result.BranchType == "-" || the_result.BranchType == null)
                {
                    the_result.BranchType = HCMst.DefaultAddressType;

                }
                else
                {
                    record.BranchType = the_result.BranchType;
                }
                if (the_result.BranchAddress == "" || the_result.BranchAddress == "-" || the_result.BranchAddress == null)
                {
                    the_result.BranchAddress = HCMst.DefaultAddress;

                }
                else
                {
                    record.Address = the_result.BranchAddress;
                }
                return record.ToString();
            }
            else
            {
                return "";
            }
        }


        public class VoucherReportObject
        {
            public string SupplierName { get; set; }
            public string SupplierCode { get; set; }
            public string Date { get; set; }
            public string PONo { get; set; }
            public string Item { get; set; }
            public string POQty { get; set; }
            public string UomLabel { get; set; }
            public string Price { get; set; }
            public string FOCQty { get; set; }
            public string ItemTotalCost { get; set; }
            public string ItemTotalDiscount { get; set; }
            public string Balance { get; set; }
            public string TotalItemCost { get; set; }
            public string Other1Amount { get; set; }
            public string TotalDiscount { get; set; }
            public string CommercialTax { get; set; }
            public string TotalCost { get; set; }
            public string BranchType { get; set; }
            public string BranchAddress { get; set; }

        }

        public static string SearchAllVoucherJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<Fin_POView> Query = (from c in dc.Fin_POViews
                                                    where c.Active == true
                                                         && c.Status == "Completed" && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.SupplierName.Contains(searchText)
                                                                    || c.SupplierCode.Contains(searchText)
                                                                     || c.PONo.Contains(searchText)
                                                                )
                                                            )
                                                         )

                                                        select c).ToList().OrderByDescending(c => c.SupplierName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Fin_POView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.POID = row.POID;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierCode = row.SupplierCode;
                the_record.PONo = row.PONo;
                the_record.PODate = row.PODate;
                the_record.Status = row.Status;

                the_record.TotalCost = row.TotalCost;


                lists.Add(the_record);
            }
            return lists.ToString();
        }

    }
}