using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Globalization;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  HWYW */
    public class Controller_Fin_POItem
    {
        static string AccessProgramCode = "STOCK-IN";

        /* for get all PO item data */
        public static string GetAllPOItemDataJSON(string po_id)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Add into Query Statment
            var Query = (from c in dc.Fin_POItemViews
                         where c.Active == true && c.POID == po_id
                         select new Fin_POItemView
                         {
                             POItemID = c.POItemID,
                             POID = c.POID,
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             POQty = c.POQty,
                             UnitID = c.UnitID,
                             UomLabel = c.UomLabel,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalPOQty = c.TotalPOQty,
                             Price = c.Price,
                             CurrencyExchangeID = c.CurrencyExchangeID,
                             CurrencyExchangeName = c.CurrencyExchangeName,
                             CurrencyExchangeCode = c.CurrencyExchangeCode,
                             TotalCost = c.TotalCost,
                             FOCQty = c.FOCQty,
                             ReceivedQty = c.ReceivedQty,
                             RemainingQty = c.RemainingQty,
                             DiscountPercentage = c.DiscountPercentage,
                             TotalDiscount = c.TotalDiscount,
                             Balance = c.Balance,
                             FinalPrice = c.FinalPrice,
                             Remark = c.Remark,
                             CreatedOn = c.CreatedOn,
                             ModifiedOn = c.ModifiedOn,
                             ModifiedByCode = c.ModifiedByCode,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for get one PO item */
        public static Fin_POItemView GetPOItem(string po_item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_POItemViews where c.POItemID == po_item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete PO item*/
        public static string DeletePOItem(string po_item_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";

                Fin_POItem record = new Fin_POItem();
                record = (from c in dc.Fin_POItems where c.POItemID == po_item_id && c.Active == true select c).FirstOrDefault();
                if (record == null)
                    return "Error~We can't find";
                record.Active = false;
                record.ModifiedOn = DateTime.Now;
                record.ModifiedBy = user_id;
                record.LastAction = Guid.NewGuid().ToString();
                Fin_PO po_invoice = (from c in dc.Fin_POs where c.POID == record.POID && c.Active == true select c).FirstOrDefault();

                po_invoice.TotalItemCost -= Convert.ToDecimal(record.Balance);
                po_invoice.CommercialTax = (Convert.ToDecimal(po_invoice.TotalItemCost) + Convert.ToDecimal(po_invoice.Other1Amount) + Convert.ToDecimal(po_invoice.Other2Amount)) * (po_invoice.CommercialTaxPercent / 100);
                po_invoice.TotalCost = Convert.ToDecimal(po_invoice.TotalItemCost) + Convert.ToDecimal(po_invoice.Other1Amount) + Convert.ToDecimal(po_invoice.Other2Amount) + Convert.ToDecimal(po_invoice.CommercialTax);
                po_invoice.TotalDiscount = Convert.ToDecimal(po_invoice.TotalCost) * (po_invoice.TotalDiscountPercent / 100);
                po_invoice.TotalCost = Convert.ToDecimal(po_invoice.TotalCost) - Convert.ToDecimal(po_invoice.TotalDiscount);
                po_invoice.Balance = Convert.ToDecimal(po_invoice.TotalCost) - Convert.ToDecimal(po_invoice.VoucherPayAmount) - Convert.ToDecimal(po_invoice.CreditPaidAmount);

                if (po_invoice.Balance < 0)
                    po_invoice.Balance = 0;
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save PO item */
        public static string SavePOItem(string po_item_id, string user_id, string po_id, string generic_id, string item_id, string po_qty, string unit, string unit_qty, string total_qty, string price, string currency, string total_cost, string remark, string foc_qty, string discount, string discount_percent, string balance_item, string final_price, string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_POItem the_record = new Fin_POItem();
                Fin_PO po_invoice = (from c in dc.Fin_POs where c.POID == po_id && c.Active == true select c).FirstOrDefault();


                if (po_item_id == "" || po_item_id == null)
                {
                    //Fin_POItem old_item = (from c in dc.Fin_POItems where c.ItemID == item_id && c.POID == po_id && c.Active == true select c).FirstOrDefault();
                    //if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new Fin_POItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            POItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_POItems.InsertOnSubmit(the_record);
                        po_item_id = the_record.POItemID;
                        if (po_invoice.TotalCost == null)
                            po_invoice.TotalCost = 0;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_POItems where c.POItemID == po_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                //Customer Name Change
                decimal poqty = 0;
                decimal.TryParse(po_qty, out poqty);
                decimal defaultqty = 0;
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_in = 0;
                decimal.TryParse(total_qty, out total_in);
                decimal item_price = 0;
                decimal.TryParse(price, out item_price);
                decimal total_amt = 0;
                decimal.TryParse(total_cost, out total_amt);
                decimal focqty = 0;
                decimal.TryParse(foc_qty, out focqty);
                decimal discount_amt = 0;
                decimal.TryParse(discount, out discount_amt);
                decimal discount_per = 0;
                decimal.TryParse(discount_percent, out discount_per);
                decimal balance = 0;
                decimal.TryParse(balance_item, out balance);
                decimal final_amt = 0;
                decimal.TryParse(final_price, out final_amt);
                //end Customer Name Change
                if (total_qty == "0")
                {
                    throw new Exception("Total item quantity cannot be 0.");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.UnitID = unit;
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.POID = po_id;
                the_record.POQty = poqty;
                the_record.GenericID = generic_id;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalPOQty = total_in;
                the_record.Price = item_price;
                the_record.CurrencyExchangeID = currency;

                the_record.FOCQty = focqty;
                the_record.TotalDiscount = discount_amt;
                the_record.DiscountPercentage = discount_per;
            

                decimal total = 0;
                if (the_record.Balance > balance)
                {
                    total = Convert.ToDecimal(the_record.Balance) - Convert.ToDecimal(balance);
                    po_invoice.TotalItemCost -= Convert.ToDecimal(total);
                }
                else
                {
                    total = balance - Convert.ToDecimal(the_record.Balance);
                    po_invoice.TotalItemCost += Convert.ToDecimal(total);
                }

                the_record.Balance = balance;
                the_record.FinalPrice = final_amt;
                the_record.ReceivedQty = 0;
                the_record.RemainingQty = total_in;
                the_record.Remark = remark == "undefined" ? " " : remark;

                po_invoice.CommercialTax = (Convert.ToDecimal(po_invoice.TotalItemCost) + Convert.ToDecimal(po_invoice.Other1Amount) + Convert.ToDecimal(po_invoice.Other2Amount)) * (po_invoice.CommercialTaxPercent / 100);
                po_invoice.TotalCost = Convert.ToDecimal(po_invoice.TotalItemCost) + Convert.ToDecimal(po_invoice.Other1Amount) + Convert.ToDecimal(po_invoice.Other2Amount) + Convert.ToDecimal(po_invoice.CommercialTax);
                po_invoice.TotalDiscount = Convert.ToDecimal(po_invoice.TotalCost) * (po_invoice.TotalDiscountPercent / 100);
                po_invoice.TotalCost = Convert.ToDecimal(po_invoice.TotalCost) - Convert.ToDecimal(po_invoice.TotalDiscount);
                po_invoice.Balance = Convert.ToDecimal(po_invoice.TotalCost) - Convert.ToDecimal(po_invoice.VoucherPayAmount) - Convert.ToDecimal(po_invoice.CreditPaidAmount);

                if (po_invoice.Balance < 0)
                    po_invoice.Balance = 0;
                the_record.TotalCost = total_amt;
                #region update the log for UOM

                Fin_POItem log_obj = dc.GetChangeSet().Updates.OfType<Fin_POItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_POItems.GetModifiedMembers(log_obj).ToList(), po_item_id, user_id, "PO- " + po_invoice.PONo) == false)
                    {
                        //Error fail to log.
                    }
                }

                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.POItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
    }
}