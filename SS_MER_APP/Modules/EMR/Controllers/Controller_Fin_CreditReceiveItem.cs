using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Fin_CreditReceiveItem
    {
        private static readonly IFormatProvider enUS;
        private static readonly string AccessProgramCode = "FINANCE";
        /* for get all CreditReceive data  */
        public static string GetCreditReceiveItem(string receive_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return null;
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<Fin_CreditReceiveItemView> Query = (from c in dc.Fin_CreditReceiveItemViews
                                                     where c.Active == true && c.CreditReceivedID == receive_id
                                                     select new Fin_CreditReceiveItemView
                                                     {
                                                         CreditReceivedItemID = c.CreditReceivedItemID,
                                                         CreditReceivedID = c.CreditReceivedID,
                                                         Remark = c.Remark,
                                                         RemainAmount = c.RemainAmount,
                                                         ItemAmount = c.ItemAmount,
                                                         InvoiceNo = c.InvoiceNo,
                                                         DepositAmount = c.DepositAmount

                                                     }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for delete Credit Receive*/
        public static string DeleteCreditReceiveItem(string receiveitem_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
            {
                return "Permission : You don't have permission to delete this record";
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                Fin_CreditReceiveItem the_record = new Fin_CreditReceiveItem();
                the_record = (from c in dc.Fin_CreditReceiveItems where c.CreditReceivedItemID == receiveitem_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                {
                    return "Error~We can't find";
                }

                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                #region Update Invoice
                LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
                EMR_Invoice the_invoice = (from c in dc_bil.EMR_Invoices where c.InvoiceID == the_record.RefID && the_record.CreditReceivedItemID == receiveitem_id && c.Active == true select c).FirstOrDefault();
                the_invoice.CreditReceivedAmount = Convert.ToDecimal(the_invoice.CreditReceivedAmount) - Convert.ToDecimal(the_record.ItemAmount);
                the_invoice.TotalDiscount = Convert.ToDecimal(the_invoice.TotalDiscount) - Convert.ToDecimal(the_record.DepositAmount);
                the_invoice.Balance = Convert.ToDecimal(the_invoice.TotalCost) - Convert.ToDecimal(the_invoice.Prepaid) - Convert.ToDecimal(the_invoice.TotalDiscount) - Convert.ToDecimal(the_invoice.InvoicePayment) - Convert.ToDecimal(the_invoice.CreditReceivedAmount);
                dc_bil.SubmitChanges();
                #endregion

                #region Update Credit Receive             
                Fin_CreditReceive the_receive = (from c in dc.Fin_CreditReceives where c.CreditReceivedID == the_record.CreditReceivedID && c.Active == true select c).FirstOrDefault();
                if (the_receive != null)
                {
                    the_receive.VouncherAmount = Convert.ToDecimal(the_receive.VouncherAmount) - Convert.ToDecimal(the_record.ItemAmount);
                    the_receive.ReceivedAmount = Convert.ToDecimal(the_receive.ReceivedAmount) - Convert.ToDecimal(the_record.ItemAmount);

                    dc.SubmitChanges();
                }
                #endregion

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save Credit Receive */
        public static string SaveCreditReceiveItem(
            string receiveitem_id,
            string receive_id,
            string ref_id,
            string remain_amt,
            string voucher_amt,
            string deposit_amt,
            string remark,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_CreditReceiveItem the_record = new Fin_CreditReceiveItem();
                decimal currentBalance = GetInvoiceBalance(ref_id);
                decimal paymentAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);

                if (paymentAmount > currentBalance)
                {
                    throw new Exception("Amount is greater than your remain amount.");
                }
                if (receiveitem_id == "" || receiveitem_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Fin_CreditReceiveItem()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        CreditReceivedItemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.Fin_CreditReceiveItems.InsertOnSubmit(the_record);
                    receiveitem_id = the_record.CreditReceivedItemID;
                }

                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return " Error : You don't have permission to update this record";
                    }

                    the_record = (from c in dc.Fin_CreditReceiveItems where c.CreditReceivedItemID == receiveitem_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CreditReceivedID = receive_id;
                the_record.RefID = ref_id;
                the_record.RemainAmount = string.IsNullOrEmpty(remain_amt) ? 0 : Convert.ToDecimal(remain_amt);
                the_record.DepositAmount = string.IsNullOrEmpty(deposit_amt) ? 0 : Convert.ToDecimal(deposit_amt);


                the_record.Remark = remark;

                //decimal? original_remain_balance = the_record.ItemAmount + GetInvoiceBalance(ref_id);

                //the_record.ItemAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);

                //if (the_record.ItemAmount > original_remain_balance)
                //{
                //    throw new Exception("Amount is greater than your remain amount.");
                //}
                the_record.ItemAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);
                #region update the log for Receive
                Fin_CreditReceiveItem log_obj = dc.GetChangeSet().Updates.OfType<Fin_CreditReceiveItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_CreditReceiveItems.GetModifiedMembers(log_obj).ToList(), receiveitem_id, RequestID,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                CalculateInvoiceBalance(ref_id);

                #region Update Credit Receive
                decimal total_vouncher = 0;
                remark = "";
                Fin_CreditReceive the_receive = (from c in dc.Fin_CreditReceives where c.CreditReceivedID == receive_id && c.Active == true select c).FirstOrDefault();
                List<Fin_CreditReceiveItemView> items = (from c in dc.Fin_CreditReceiveItemViews where c.CreditReceivedID == receive_id && c.Active == true select c).ToList();
                foreach (Fin_CreditReceiveItemView item in items)
                {
                    total_vouncher = total_vouncher + item.ItemAmount;
                    if (remark != "")
                    {
                        remark = remark + ", " + Environment.NewLine;
                    }

                    remark += item.InvoiceNo;
                    the_receive.Remark = remark;

                }
                the_receive.VouncherAmount = total_vouncher;
                the_receive.ReceivedAmount = total_vouncher + Convert.ToDecimal(the_receive.OtherAmount1);
                dc.SubmitChanges();
                #endregion

               
                return "Success~" + the_record.CreditReceivedItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static void CalculateInvoiceBalance(string invoice_id)
        {
            decimal receive = 0;
            decimal discount = 0;
            LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            EMR_Invoice the_invoice = (from c in dc_bil.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();

            decimal.TryParse(((from c in dc.Fin_CreditReceiveItems where c.RefID == invoice_id && c.Active == true select c.ItemAmount).Sum()).ToString(), out decimal credit_receive);
            decimal.TryParse(((from c in dc.Fin_CreditReceiveItems where c.RefID == invoice_id && c.Active == true select c.DepositAmount).Sum()).ToString(), out decimal DepositAmount);

            receive = Convert.ToDecimal(credit_receive);
            discount = Convert.ToDecimal(DepositAmount);

            the_invoice.CreditReceivedAmount = receive;
            the_invoice.TotalDiscount += discount;
            the_invoice.Balance = Convert.ToDecimal(the_invoice.TotalCost)
                - Convert.ToDecimal(the_invoice.Prepaid)
                - Convert.ToDecimal(the_invoice.TotalDiscount)
                - Convert.ToDecimal(the_invoice.InvoicePayment)
                - receive
                + Convert.ToDecimal(the_invoice.Other2Amount)
                + Convert.ToDecimal(the_invoice.Other1Amount);

            dc_bil.SubmitChanges();
        }
        public static decimal GetInvoiceBalance(string invoice_id)
        {
            decimal remain = 0;
            LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
            EMR_Invoice the_invoice = (from c in dc_bil.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();

            remain = Convert.ToDecimal(the_invoice.Balance);
            dc_bil.SubmitChanges();

            return remain;
        }
    }
}