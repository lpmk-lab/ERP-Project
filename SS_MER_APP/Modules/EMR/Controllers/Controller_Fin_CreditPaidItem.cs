using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Fin_CreditPaidItem
    {
        private static IFormatProvider enUS;
        static string AccessProgramCode = "STOCK-IN";
        /* for get all Credit Paid data  */
        public static string GetCreditPaidItem(string paid_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            var Query = (from c in dc.Fin_CreditPaidItemViews
                         where c.Active == true && c.CreditPaidID == paid_id
                         select new Fin_CreditPaidItemView
                         {
                             CreditPaidItemID = c.CreditPaidItemID,
                             CreditPaidID = c.CreditPaidID,
                             Remark = c.Remark,
                             RemainAmount = c.RemainAmount,
                             ItemAmount = c.ItemAmount,
                             PONo = c.PONo

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for delete Credit Paid*/
        public static string DeleteCreditPaidItem(string paiditem_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                Fin_CreditPaidItem the_record = new Fin_CreditPaidItem();
                the_record = (from c in dc.Fin_CreditPaidItems where c.CreditPaidItemID == paiditem_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                #region Update Credit Paid             
                Fin_CreditPaid the_paid = (from c in dc.Fin_CreditPaids where c.CreditPaidID == the_record.CreditPaidID && c.Active == true select c).FirstOrDefault();
                if (the_paid != null)
                {
                    Fin_CreditPaidItemView the_recordView = (from c in dc.Fin_CreditPaidItemViews where c.CreditPaidItemID == paiditem_id  select c).FirstOrDefault();
                    the_paid.VouncherAmount = Convert.ToDecimal(the_paid.VouncherAmount) - Convert.ToDecimal(the_record.ItemAmount);
                    the_paid.PaidAmount = Convert.ToDecimal(the_paid.PaidAmount) - Convert.ToDecimal(the_record.ItemAmount);
                    the_paid.Remark = the_paid.Remark.Replace(the_recordView.PONo, "");

                    dc.SubmitChanges();
                }
                #endregion

                #region Update PO
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_PO po = (from c in dc_fin.Fin_POs where c.POID == the_record.RefID && the_record.CreditPaidItemID == paiditem_id && c.Active == true select c).FirstOrDefault();
                po.CreditPaidAmount = Convert.ToDecimal(po.CreditPaidAmount) - Convert.ToDecimal(the_record.ItemAmount);
                po.Balance = Convert.ToDecimal(po.TotalCost) - Convert.ToDecimal(po.VoucherPayAmount) - Convert.ToDecimal(po.CreditPaidAmount);
                dc_fin.SubmitChanges();
                #endregion

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save Credit Paid */
        public static string SaveCreditPaidItem(
            string paiditem_id,
            string paid_id,
            string ref_id,
            string remain_amt,
            string voucher_amt,
            string remark,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_CreditPaidItem the_record = new Fin_CreditPaidItem();
                if (paiditem_id == "" || paiditem_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Fin_CreditPaidItem()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        CreditPaidItemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.Fin_CreditPaidItems.InsertOnSubmit(the_record);
                    paiditem_id = the_record.CreditPaidItemID;
                }

                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_CreditPaidItems where c.CreditPaidItemID == paiditem_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CreditPaidID = paid_id;
                the_record.RefID = ref_id;
                the_record.RemainAmount = string.IsNullOrEmpty(remain_amt) ? 0 : Convert.ToDecimal(remain_amt);
               

                the_record.Remark = remark;
                decimal? original_remain_balance = the_record.ItemAmount + GetPOBalance(ref_id);

                the_record.ItemAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);

                if (the_record.ItemAmount > original_remain_balance) throw new Exception("Amount is greater than your remain amount.");
                the_record.ItemAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);
                #region update the log for Receive
                Fin_CreditPaidItem log_obj = dc.GetChangeSet().Updates.OfType<Fin_CreditPaidItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_CreditPaidItems.GetModifiedMembers(log_obj).ToList(), paiditem_id, RequestID,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                #region Update Credit Paid
                decimal total_vouncher = 0;
                remark = "";
                Fin_CreditPaid the_paid = (from c in dc.Fin_CreditPaids where c.CreditPaidID == paid_id && c.Active == true select c).FirstOrDefault();
                List<Fin_CreditPaidItemView> items = (from c in dc.Fin_CreditPaidItemViews where c.CreditPaidID == paid_id && c.Active == true select c).ToList();
                foreach (Fin_CreditPaidItemView item in items)
                {
                    total_vouncher = total_vouncher + item.ItemAmount;
                    if (remark != "") remark = remark + ", " + Environment.NewLine;
                    remark += item.PONo;
                    the_paid.Remark = remark;

                }
                the_paid.VouncherAmount = total_vouncher;
                the_paid.PaidAmount = total_vouncher + Convert.ToDecimal(the_paid.OtherAmount1);
                dc.SubmitChanges();
                #endregion

                CalculatePOBalance(ref_id);
                return "Success~" + the_record.CreditPaidItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static void CalculatePOBalance(string po_id)
        {
            decimal paid = 0;
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            Fin_PO po = (from c in dc_fin.Fin_POs where c.POID == po_id && c.Active == true select c).FirstOrDefault();

            Decimal credit_paid = 0;
            decimal.TryParse(((from c in dc_fin.Fin_CreditPaidItems where c.RefID == po_id && c.Active == true select c.ItemAmount).Sum()).ToString(), out credit_paid);

            paid = Convert.ToDecimal(credit_paid);

            po.CreditPaidAmount = paid;
            po.Balance = Convert.ToDecimal(po.TotalCost) - Convert.ToDecimal(po.VoucherPayAmount) - Convert.ToDecimal(po.CreditPaidAmount);
            dc_fin.SubmitChanges();
        }
        public static decimal GetPOBalance(string po_id)
        {
            decimal remain = 0;
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            Fin_PO po = (from c in dc_fin.Fin_POs where c.POID == po_id && c.Active == true select c).FirstOrDefault();

            remain = Convert.ToDecimal(po.Balance);
            dc_fin.SubmitChanges();

            return remain;
        }
    }
}