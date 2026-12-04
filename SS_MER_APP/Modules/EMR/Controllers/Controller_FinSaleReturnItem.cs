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
    public class Controller_FinSaleReturnItem
    {
        public static string SaveSaleReturnItem(string return_item_id, string user_id, string return_id, string item_id, string unit_id,string status, string take_qty, string return_qty,string total_qty, string fromlocation_id, string tolocation_id,string remark,string price,string total_cost, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_SaleReturnItem the_record = new Fin_SaleReturnItem();

                if (string.IsNullOrEmpty(return_item_id))
                {

                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    //{
                    the_record = new Fin_SaleReturnItem()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ReturnItemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc_fin.Fin_SaleReturnItems.InsertOnSubmit(the_record);
                    return_item_id = the_record.ReturnItemID;
                    //}
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc_fin.Fin_SaleReturnItems where c.ReturnItemID == return_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    
                    //#region Expire Feature
                    if (the_record.ItemID != item_id)
                    {
                        List<INV_ExpireIn> expire_records = (from c in dc_inv.INV_ExpireIns where c.RefID == the_record.ReturnItemID && c.Active == true select c).ToList();
                        foreach (INV_ExpireIn expire_record in expire_records)
                        {
                            expire_record.ItemID = item_id;
                            bool? item = (from c in dc_master.EMR_Items where c.ItemID == item_id && c.Active == true select c.isCheckExpire).FirstOrDefault();
                            if (item == false)
                            {
                                dc_inv.INV_ExpireIns.DeleteOnSubmit(expire_record);
                            }
                            dc_inv.SubmitChanges();
                        }
                    }
                    //#endregion
                }

                decimal taken_item_qty = 0;
                decimal.TryParse(take_qty, out taken_item_qty);
                decimal return_item_qty = 0;
                decimal.TryParse(return_qty, out return_item_qty);

                decimal total_item_qty = 0;
                decimal.TryParse(total_qty, out total_item_qty);

                //decimal item_price = 0;
                //decimal.TryParse(price, out item_price);

                decimal total_item_cost = 0;
                decimal.TryParse(total_cost, out total_item_cost);

                decimal item_price = 0;
                decimal.TryParse(price, out item_price);

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.ReturnID = return_id;
                the_record.TakenQty = taken_item_qty;
                the_record.UnitID = unit_id;
                the_record.Status = status;
                the_record.TotalQty = total_item_qty;
                the_record.ReturnQty = return_item_qty;
                the_record.Price = item_price;
                the_record.TotalCost = total_item_cost;
                the_record.FromLocationID = fromlocation_id;
                the_record.ToLocationID = tolocation_id;
                the_record.Remark = remark == "undefined" ? " " : remark;

                #region update the log for UOM

                Fin_SaleReturnItem log_obj = dc_fin.GetChangeSet().Updates.OfType<Fin_SaleReturnItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc_fin.Fin_SaleReturnItems.GetModifiedMembers(log_obj).ToList(), return_item_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc_fin.SubmitChanges();
                UpdateSaleReturnCalculation(return_id);
                return "Success~" + the_record.ReturnItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllInvoiceItemDataJSONbyInvNo(string invoice_no,string request_id,string return_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            var fromlocationid = (from c in dc.EMR_InvoiceViews
                                  where c.Active == true && c.InvoiceNo == invoice_no
                                  select c.LocationID).FirstOrDefault();
            var Query = (from c in dc.EMR_InvoiceItemViews
                         where c.Active == true && c.InvoiceNo == invoice_no 
                         orderby c.CreatedOn descending
                         select new EMR_InvoiceItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InvoiceID = c.InvoiceID,
                             InvoiceItemID = c.InvoiceItemID,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             Price = c.Price,
                             Qty = c.Qty,
                             CreatedByCode = c.CreatedByCode,
                             Cost = c.Cost,
                             Discount = c.Discount,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountValue = c.DiscountValue,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalQty = c.TotalQty,
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             GenericName = c.GenericName,
                             AddedByCode = c.AddedByCode,
                             itemGroupType = c.itemGroupType,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                         }).ToList();

                        foreach(var item in Query)
                        {
                            SaveSaleReturnItem("", request_id, return_id, item.ItemID, item.UnitID,"New", item.TotalQty.ToString(), "", item.TotalQty.ToString(), fromlocationid, "", item.Remarks,item.Price.ToString(),"",request_id);
                        }

            return GetSaleReturnItemsDataJSON(return_id);

        }

        public static string GetSaleReturnItemsDataJSON(string return_id)
        {
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();

            var Query = (from c in dc_fin.Fin_SaleReturnItemViews
                         where c.Active == true && c.ReturnID == return_id
                         orderby c.CreatedOn descending
                         select new Fin_SaleReturnItemView
                         {
                             ReturnItemID = c.ReturnItemID,
                             ItemID=c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             //UomLabel = c.UomLabel,
                             Price = c.Price,
                             TotalCost = c.TotalCost,
                             TakenQty = c.TakenQty,
                             TotalQty = c.TotalQty,
                             ReturnQty = c.ReturnQty,
                             Remark = c.Remark,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static Fin_SaleReturnItemView GetReturnItemDetail(string item_id, string RequestID)
        {
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            return (from c in dc_fin.Fin_SaleReturnItemViews where c.ReturnItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteSaleReturnItem(string return_item_id, string request_id)
        {
            LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                Fin_SaleReturnItem salereturn = new Fin_SaleReturnItem();
                salereturn = (from c in dc_fin.Fin_SaleReturnItems where c.ReturnItemID == return_item_id && c.Active == true select c).FirstOrDefault();
                if (salereturn == null)
                    return "Error~We can't find";
                salereturn.Active = false;
                salereturn.ModifiedOn = DateTime.Now;
                salereturn.ModifiedBy = request_id;
                salereturn.LastAction = Guid.NewGuid().ToString();
                dc_fin.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<INV_ExpireIn> expire_data = (from c in dc_inv.INV_ExpireIns where c.RefID == return_item_id && c.Active == true select c).ToList();
                if (expire_data != null)
                {
                    dc_inv.INV_ExpireIns.DeleteAllOnSubmit(expire_data);
                    dc_inv.SubmitChanges();
                }

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        private static void UpdateSaleReturnCalculation(string return_id)
        {
            decimal? total_cost = 0;
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            Fin_SaleReturn sale_return = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == return_id && c.Active == true select c).FirstOrDefault();
            List<Fin_SaleReturnItem> sale_return_items = (from c in dc_fin.Fin_SaleReturnItems where c.ReturnID == return_id && c.Active == true select c).ToList();
            foreach(var return_item in sale_return_items)
            {
                total_cost += return_item.TotalCost;
            }

            decimal? discount_amount = 0;
            discount_amount = total_cost * (sale_return.Discount / 100);

            sale_return.ReturnAmount = total_cost;
            sale_return.RefundAmount = total_cost - discount_amount;
            dc_fin.SubmitChanges();
        }
    }
}