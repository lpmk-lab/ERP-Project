using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INVStoreReceiptItem
    {
        private static readonly string AccessProgramCode = "STOCK-RECEIVE";

        /* for get all store receive item data */
        public static string GetAllReceiptItemDataJSON(string receipt_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            //Add into Query Statment
            List<INV_StoreReceiptItemView> Query = (from c in dc.INV_StoreReceiptItemViews
                                                    where c.Active == true && c.ReceiptID == receipt_id/* &&(c.Rec c.RefQty > 0 )*/
                                                    select new INV_StoreReceiptItemView
                                                    {
                                                        ReceiptItemID = c.ReceiptItemID,
                                                        ItemName = c.ItemName,
                                                        ItemID = c.ItemID,
                                                        ReceiptID = c.ReceiptID,
                                                        GenericID = c.GenericID,
                                                        GenericName = c.GenericName,
                                                        itemGroupType = c.itemGroupType,
                                                        UomLabel = c.UomLabel,
                                                        DefaultUnitQty = c.DefaultUnitQty,
                                                        TotalReceiptQty = c.TotalReceiptQty,
                                                        RefQty = c.RefQty,
                                                        ReceiptQty = c.ReceiptQty,
                                                        CreatedByCode = c.CreatedByCode,
                                                        LocationID = c.LocationID,
                                                        CreatedOn = c.CreatedOn,
                                                        Remark = c.Remark,
                                                        ItemNo = c.ItemNo

                                                    }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for get one store receive item */
        public static INV_StoreReceiptItemView GetReceiptItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return null;
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_StoreReceiptItemViews where c.ReceiptItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete store receive item*/
        public static string DeleteReceiptItem(string receipt_item_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return "Error : You don't have permission to delete this record";
                }

                INV_StoreReceiptItem schedule = new INV_StoreReceiptItem();
                schedule = (from c in dc.INV_StoreReceiptItems where c.ReceiptItemID == receipt_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<INV_ExpireIn> expire_data = (from c in dc.INV_ExpireIns where c.RefID == receipt_item_id && c.Active == true select c).ToList();
                if (expire_data != null)
                {
                    dc.INV_ExpireIns.DeleteAllOnSubmit(expire_data);
                    dc.SubmitChanges();
                }
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save stock in item */
        public static string SaveReceiptItem(string receipt_item_id, string user_id, string receipt_id, string generic_id, string item_id, string unit_id, string ref_qty, string receipt_qty, string unit_qty, string total_qty, string location_id, string remark, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();

                INV_StoreReceiptItem the_record = new INV_StoreReceiptItem();
                INV_StoreReceiptItem check_name = new INV_StoreReceiptItem();

                if (receipt_item_id == "" || receipt_item_id == null)
                {
                    INV_StoreReceipt checkStoRec = (from c in dc.INV_StoreReceipts where c.ReceiptID == receipt_id && c.SRRefType != "Manual" && c.Active == true select c).FirstOrDefault();
                    //if (checkStoRec != null)
                    //{
                    //    throw new Exception("Can't allow to add new item for this record.");
                    //}
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        return " Error : You don't have permission to create record";
                    }

                    {
                        the_record = new INV_StoreReceiptItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ReceiptItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_StoreReceiptItems.InsertOnSubmit(the_record);
                        receipt_item_id = the_record.ReceiptItemID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return " Error : You don't have permission to update this record";
                    }

                    the_record = (from c in dc.INV_StoreReceiptItems where c.ReceiptItemID == receipt_item_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }


                    //#Expire Feature
                    if (the_record.ItemID != item_id)
                    {
                        List<INV_ExpireIn> expire_records = (from c in dc.INV_ExpireIns where c.RefID == the_record.ReceiptItemID && c.Active == true select c).ToList();
                        foreach (INV_ExpireIn expire_record in expire_records)
                        {
                            expire_record.ItemID = item_id;
                            bool? item = (from c in dc_master.EMR_Items where c.ItemID == item_id && c.Active == true select c.isCheckExpire).FirstOrDefault();
                            if (item == false)
                            {
                                dc.INV_ExpireIns.DeleteOnSubmit(expire_record);
                            }
                            dc.SubmitChanges();
                        }
                    }
                }
                //#end Expire Feature

                //Customer Name Change
                decimal.TryParse(ref_qty, out decimal r_qty);
                decimal.TryParse(receipt_qty, out decimal rq);

                EMR_ItemUOM item_uom = (from c in dc_master.EMR_ItemUOMs where c.ItemUOMID == unit_id && c.Active == true select c).FirstOrDefault();
                decimal? uom_conversion = 0;

                if (item_uom != null)
                {
                    uom_conversion = (from c in dc_master.EMR_ItemUOMConversions
                                      where c.Active == true && c.FromUOM == item_uom.ItemUOMID
                                      orderby c.Conversion descending
                                      select c.Conversion).FirstOrDefault();

                }

                uom_conversion = uom_conversion == null ? 1 : uom_conversion;

                decimal defaultqty = Convert.ToDecimal(uom_conversion);
                //decimal.TryParse(unit_qty, out defaultqty);
                decimal.TryParse(total_qty, out decimal total_receipt);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.ReceiptID = receipt_id;
                the_record.RefQty = r_qty;
                the_record.UnitID = unit_id;
                the_record.ReceiptQty = rq;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalReceiptQty = rq * defaultqty;
                the_record.LocationID = location_id;
                the_record.GenericID = generic_id;
                the_record.Remark = remark == "undefined" ? " " : remark;

                #region update the log for UOM

                INV_StoreReceiptItem log_obj = dc.GetChangeSet().Updates.OfType<INV_StoreReceiptItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StoreReceiptItems.GetModifiedMembers(log_obj).ToList(), receipt_item_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                //Controllers.Controller_INVExpireDate.DeleteAllExpireIn(receipt_item_id);
                //var isSuccess = Controllers.Controller_INVExpireDate.SaveExpireIn("", DateTime.Now.ToString("yyyy/MM/dd"), the_record.TotalReceiptQty.ToString(), receipt_item_id, RequestID, "store_receive","");

                return "Success~" + the_record.ReceiptItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string ReceiveAllItems(string receipt_id, string request_id)
        {
            string message = string.Empty;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            try
            {
                IQueryable<INV_StoreReceiptItemView> Query = (from c in dc.INV_StoreReceiptItemViews
                                                              where c.Active == true && c.ReceiptID == receipt_id
                                                              select c);
                foreach (INV_StoreReceiptItemView item in Query)
                {
                    SaveReceiptItem(item.ReceiptItemID, request_id, receipt_id, item.GenericID, item.ItemID, item.UnitID, item.RefQty.ToString(), item.RefQty.ToString(), item.DefaultUnitQty.ToString(), item.RefQty.ToString(), item.LocationID, item.Remark, request_id);
                }
                message = "Success";
            }
            catch (Exception ex)
            {
                message = ex.Message;
            }
            return message;
        }

    }
}