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
    public class Controller_INVConsignmentItem
    {
        private static readonly string AccessProgramCode = "CONSIGNMENT";
        public static string GetAllConsignmentItemDataJSON(string cs_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Add into Query Statment
            List<INV_ConsignmentItemView> Query = (from c in dc.INV_ConsignmentItemViews
                                               where c.Active == true && c.CSID == cs_id
                                               select new INV_ConsignmentItemView
                                               {
                                                   UnitID = c.UnitID,
                                                   UomLabel = c.UomLabel,
                                                   UOMCombineIDs = c.UOMCombineIDs,
                                                   UOMCombineLabels = c.UOMCombineLabels,
                                                   CSItemID = c.CSItemID,
                                                   ItemName = c.ItemName,
                                                   CSRealItemID = c.CSRealItemID,
                                                   RefItemID = c.RefItemID,
                                                   CSID = c.CSID,
                                                   InQty = c.InQty,
                                                   TotalQty = c.TotalQty,
                                                   DefQty = c.DefQty,
                                                   Remark = c.Remark,
                                                   Price = c.Price,
                                                   Cost = c.Cost
                                               }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static INV_ConsignmentItemView GetConsignmentItem(string cs_item_id, string request_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "read"))
            //{
            //    return null;
            //}

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_ConsignmentItemViews where c.CSItemID == cs_item_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteConsignmentItem(string cs_item_id, string user_id, string request_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "delete"))
                //{
                //    return "Error : You don't have permission to delete this record";
                //}

                INV_ConsignmentItem csitem = new INV_ConsignmentItem();
                csitem = (from c in dc.INV_ConsignmentItems where c.CSItemID == cs_item_id && c.Active == true select c).FirstOrDefault();

                if (csitem == null)
                {
                    return "Error~We can't find";
                }

                csitem.Active = false;
                csitem.ModifiedOn = DateTime.Now;
                csitem.ModifiedBy = user_id;
                csitem.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<INV_ExpireIn> expire_data = (from c in dc.INV_ExpireIns where c.RefID == cs_item_id && c.Active == true select c).ToList();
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

        public static string SaveConsignmentItem(string cs_item_id, string user_id, string cs_id, string item_id, string in_qty,string def_qty,string total_qty, string unit, string price, string cost, string remark, string request_id)
        {
            try
            { 
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
                INV_ConsignmentItem the_record = new INV_ConsignmentItem();
                INV_ConsignmentItem check_name = new INV_ConsignmentItem();
                bool isnewRecord = false;
                if (string.IsNullOrEmpty(cs_item_id))
                {
                    isnewRecord = true;
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "create"))
                    //{
                    //    return " Error : You don't have permission to create record";
                    //}

                    {
                        the_record = new INV_ConsignmentItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CSItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_ConsignmentItems.InsertOnSubmit(the_record);
                        cs_item_id = the_record.CSItemID;
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "update"))
                    //{
                    //    return " Error : You don't have permission to update this record";
                    //}

                    the_record = (from c in dc.INV_ConsignmentItems where c.CSItemID == cs_item_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }

                  
                }


                decimal.TryParse(in_qty, out decimal inqty);
                decimal.TryParse(def_qty, out decimal defqty);
                decimal.TryParse(total_qty, out decimal totalqty);

                decimal.TryParse(price, out decimal item_price);
                decimal.TryParse(cost, out decimal total_amt);

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
               
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                INV_Consignment ConSignment_record = (from c in dc.INV_Consignments where c.CSID == cs_id && c.Active == true select c).FirstOrDefault();
                Mst_Supplier supplier_record = (from c in dc_master.Mst_Suppliers where c.SupplierID == ConSignment_record.SupplierID select c).FirstOrDefault();
                EMR_Item The_Item_Record = (from c in dc_master.EMR_Items
                                            where c.isCS == true && c.CsParentItemID == item_id && c.CSSupplierID == ConSignment_record.SupplierID && c.Active==true select c).FirstOrDefault();
                EMR_Item The_Item_Record2 = (from c in dc_master.EMR_Items
                                            where c.isCS == true && c.ItemID == item_id && c.CSSupplierID == ConSignment_record.SupplierID && c.Active == true
                                            select c).FirstOrDefault();
                var new_Cs_item = "";
                var new_CS_Item_Name = "";
                if (The_Item_Record == null && The_Item_Record2==null)
                {
                    #region Create New Consigment Item

                    EMR_Item Parent_Item = (from c in dc_master.EMR_Items where c.ItemID == item_id select c).FirstOrDefault();
                    EMR_Item the_new_item = new EMR_Item()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ItemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        ItemNo = Parent_Item.ItemNo +"-"+ supplier_record.CS_No,
                        UOMCombineIDs = "",
                        UOMCombineLabels = ""
                    };
                    dc_master.EMR_Items.InsertOnSubmit(the_new_item);
                   

                    the_new_item.ModifiedBy = user_id;
                    the_new_item.ModifiedOn = DateTime.Now;
                    the_new_item.LastAction = Guid.NewGuid().ToString();
                    the_new_item.ItemName = Parent_Item.ItemName + "-" + supplier_record.CS_No;
                    the_new_item.AlertNote = Parent_Item.AlertNote;

                    the_new_item.ItemGroupID = Parent_Item.ItemGroupID;
                    the_new_item.GenericID = Parent_Item.GenericID;
                    the_new_item.Status = Parent_Item.Status;
                    the_new_item.InventUOMID = Parent_Item.InventUOMID;
                    the_new_item.DefaultItemPrice = Parent_Item.DefaultItemPrice;
                    the_new_item.Remark = Parent_Item.Remark;
                    the_new_item.ShortCode = Parent_Item.ShortCode;
                    the_new_item.ShowSeq = Parent_Item.ShowSeq;
                    the_new_item.WarningLevelQuantity = Parent_Item.WarningLevelQuantity;
                    the_new_item.isMaterial = Parent_Item.isMaterial;
                    the_new_item.isStockCount = Parent_Item.isStockCount;
                    the_new_item.isCheckExpire = Parent_Item.isCheckExpire;
                    the_new_item.isCS = true;
                    the_new_item.CsParentItemID = item_id;
                    the_new_item.CSSupplierID = supplier_record.SupplierID;


                    #endregion
                    dc_master.SubmitChanges();
                    new_Cs_item = the_new_item.ItemID;
                    new_CS_Item_Name = the_new_item.ItemName;
                    #region Create New Consigment Item UOM
                    List<EMR_ItemUOM> parent_UOM_List = (from c in dc_master.EMR_ItemUOMs where c.ItemID == item_id select c).ToList();
                    foreach(EMR_ItemUOM parent_UOM in parent_UOM_List)
                    {
                        EMR_ItemUOM  the_record_UOM = new EMR_ItemUOM()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc_master.EMR_ItemUOMs.InsertOnSubmit(the_record_UOM);

                        the_record_UOM.ModifiedBy = user_id;
                        the_record_UOM.ModifiedOn = DateTime.Now;
                        the_record_UOM.LastAction = Guid.NewGuid().ToString();
                        the_record_UOM.ItemID = the_new_item.ItemID;
                        the_record_UOM.UomLabel = parent_UOM.UomLabel;
                        the_record_UOM.ShowSeq = parent_UOM.ShowSeq;

                        the_record_UOM.Status = parent_UOM.Status;
                        dc_master.SubmitChanges();
                        #endregion
                        #region Create New Consigment Item UOM Price
                        EMR_ItemPrice parent_Price_List = (from c in dc_master.EMR_ItemPrices where c.UnitID == parent_UOM.ItemUOMID select c).FirstOrDefault();
                        if (parent_Price_List!=null)
                        {
                            EMR_ItemPrice the_record_UOM_Price = new EMR_ItemPrice()
                            {
                                CreatedBy = user_id,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemPriceID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };
                            dc_master.EMR_ItemPrices.InsertOnSubmit(the_record_UOM_Price);

                            the_record_UOM_Price.ModifiedBy = user_id;
                            the_record_UOM_Price.ModifiedOn = DateTime.Now;
                            the_record_UOM_Price.LastAction = Guid.NewGuid().ToString();
                            the_record_UOM_Price.ItemID = the_new_item.ItemID;
                            the_record_UOM_Price.UnitID = the_record_UOM.ItemUOMID;
                            the_record_UOM_Price.Price = parent_Price_List.Price;
                            dc_master.SubmitChanges();
                        }
                        #endregion
                       
                    }
                    #region Create New Consigment Item UOM Conversation

                    List<EMR_ItemUOMConversionView> parent_Uom_coversation_List = (from c in dc_master.EMR_ItemUOMConversionViews where c.ItemID == item_id select c).ToList();
                    foreach (EMR_ItemUOMConversionView parent_Uom_coversation in parent_Uom_coversation_List)
                    {
                        var form_uom = (from c in dc_master.EMR_ItemUOMs where c.UomLabel == parent_Uom_coversation.fromUOMlabel && c.ItemID == the_new_item.ItemID select c.ItemUOMID).FirstOrDefault();
                        var to_uom = (from c in dc_master.EMR_ItemUOMs where c.UomLabel == parent_Uom_coversation.toUOMlabe && c.ItemID == the_new_item.ItemID select c.ItemUOMID).FirstOrDefault();
                        EMR_ItemUOMConversion the_record_conversation = new EMR_ItemUOMConversion()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMCovID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc_master.EMR_ItemUOMConversions.InsertOnSubmit(the_record_conversation);
                        the_record_conversation.ModifiedBy = user_id;
                        the_record_conversation.ModifiedOn = DateTime.Now;
                        the_record_conversation.LastAction = Guid.NewGuid().ToString();
                        the_record_conversation.ItemID = the_new_item.ItemID;
                        the_record_conversation.Name = parent_Uom_coversation.Name;

                        the_record_conversation.FromUOM = form_uom;
                        the_record_conversation.ToUOM = to_uom;

                        the_record_conversation.Conversion = parent_Uom_coversation.Conversion;

                        the_record_conversation.ShowSeq = parent_Uom_coversation.ShowSeq;

                        the_record_conversation.Status = parent_Uom_coversation.Status;

                        dc_master.SubmitChanges();

                    }

                    #endregion

                }
                else
                {
                    if (The_Item_Record != null)
                    {
                        new_Cs_item = The_Item_Record.ItemID;
                        new_CS_Item_Name = The_Item_Record.ItemName;
                    }
                   else
                    {
                        new_Cs_item = The_Item_Record2.ItemID;
                        new_CS_Item_Name = The_Item_Record2.ItemName;
                    }
                }
                if (isnewRecord == false)
                {
                    //#Expire Feature
                    if (the_record.CSRealItemID != new_Cs_item)
                    {
                        List<INV_ExpireIn> expire_records = (from c in dc.INV_ExpireIns where c.RefID == the_record.CSItemID && c.Active == true select c).ToList();
                        foreach (INV_ExpireIn expire_record in expire_records)
                        {
                            expire_record.ItemID = new_Cs_item;
                            bool? item = (from c in dc_master.EMR_Items where c.ItemID == new_Cs_item && c.Active == true select c.isCheckExpire).FirstOrDefault();
                            if (item == false)
                            {
                                dc.INV_ExpireIns.DeleteOnSubmit(expire_record);
                            }
                            dc.SubmitChanges();
                        }
                    }
                    //#end Expire Feature
                }
                var Uomlabel = (from c in dc_master.EMR_ItemUOMs where c.ItemUOMID == unit  select c.UomLabel).FirstOrDefault();
                var UnitID=(from c in dc_master.EMR_ItemUOMs where c.UomLabel== Uomlabel && c.ItemID == new_Cs_item select c.ItemUOMID).FirstOrDefault();
                the_record.UnitID = UnitID;
                the_record.CSRealItemID = new_Cs_item;
                the_record.RefItemID = item_id;
                the_record.CSID = cs_id;
                the_record.InQty = inqty;
                the_record.DefQty = defqty;
                the_record.TotalQty = totalqty;
                the_record.Price = item_price;
                the_record.Cost = total_amt;
                the_record.Remark = remark == "undefined" ? " " : remark;

                #region update the log for UOM

                INV_ConsignmentItem log_obj = dc.GetChangeSet().Updates.OfType<INV_ConsignmentItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_ConsignmentItems.GetModifiedMembers(log_obj).ToList(), cs_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }

                #endregion
                dc.SubmitChanges();
                //Controllers.Controller_INVExpireDate.DeleteAllExpireIn(cs_item_id);
                //var isSuccess = Controllers.Controller_INVExpireDate.SaveExpireIn(string.Empty, DateTime.Now.ToString("yyyy/MM/dd"), the_record.TotalQty.ToString(), cs_item_id, request_id, "consignment",string.Empty);
                return "Success~" + the_record.CSItemID+"~"+the_record.CSRealItemID+"~"+ new_CS_Item_Name;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
    }
}