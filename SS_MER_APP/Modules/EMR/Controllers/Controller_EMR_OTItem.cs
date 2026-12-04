using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_OTItem
    {
        static string AccessProgramCode = "EMR";

        /* for get all OT Item data  */
        public static EMR_OTItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OTItemViews where c.OTVoucherItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get all OT data  */
        public static string GetAllOTItemDataJSONbyOrder(string ot_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OTItemViews
                         where c.Active == true && (ot_id == "All" || c.OTVoucherID == ot_id)
                         orderby c.CreatedOn descending
                         select new EMR_OTItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OTVoucherID = c.OTVoucherID,
                             OTVoucherItemID = c.OTVoucherItemID,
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
                             ModifiedOn = c.ModifiedOn,
                             CreatedOn = c.CreatedOn,
                             CreatedBy = c.CreatedBy,
                             ModifiedBy = c.ModifiedBy,
                             UOMCombineIDs = c.UOMCombineIDs,
                             UOMCombineLabels = c.UOMCombineLabels,
                             isMaterial = c.isMaterial,
                             isCheckExpire = c.isCheckExpire,
                             ItemExpireSave = c.ItemExpireSave
                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.OTVoucherID = row.OTVoucherID;
                the_record.OTVoucherItemID = row.OTVoucherItemID;
                the_record.UnitID = row.UnitID;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.Price = row.Price;
                the_record.Qty = row.Qty;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.Cost = row.Cost;
                the_record.Discount = row.Discount;
                the_record.DiscountPercentage = row.DiscountPercentage;
                the_record.DiscountValue = row.DiscountValue;
                the_record.DefaultUnitQty = row.DefaultUnitQty;
                the_record.TotalQty = row.TotalQty;
                the_record.Remarks = row.Remarks;
                the_record.TotalCost = row.TotalCost;
                the_record.AddedBy = row.AddedBy;
                the_record.AddedOn = row.AddedOn;
                the_record.AddedType = row.AddedType;
                the_record.AddedByCode = row.AddedByCode;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.ItemExpireSave = row.ItemExpireSave;
                if (row.isMaterial == true)
                {
                    the_record.Type = "Material";
                }
                else
                {
                    the_record.Type = "Drug";
                }
                the_record.isCheckExpire = row.isCheckExpire;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllOTItemDataJSONbyOTID(string ot_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OTItemViews
                         where c.Active == true && c.OTVoucherID == ot_id
                         orderby c.CreatedOn descending
                         select new EMR_OTItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OTVoucherID = c.OTVoucherID,
                             OTVoucherItemID = c.OTVoucherItemID,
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
                             AddedByCode = c.AddedByCode

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.OTVoucherID = row.OTVoucherID;
                the_record.OTVoucherItemID = row.OTVoucherItemID;
                the_record.UnitID = row.UnitID;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.Price = row.Price;
                the_record.Qty = row.Qty;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.Cost = row.Cost;
                the_record.Discount = row.Discount;
                the_record.DiscountPercentage = row.DiscountPercentage;
                the_record.DiscountValue = row.DiscountValue;
                the_record.DefaultUnitQty = row.DefaultUnitQty;
                the_record.TotalQty = row.TotalQty;
                the_record.Remarks = row.Remarks;
                the_record.TotalCost = row.TotalCost;
                the_record.AddedBy = row.AddedBy;
                the_record.AddedOn = row.AddedOn;
                the_record.AddedType = row.AddedType;
                the_record.AddedByCode = row.AddedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetOTItemDetailByItemID(string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_OTItemViews
                         where c.Active == true && c.OTVoucherItemID == item_id
                         orderby c.CreatedOn descending
                         select new EMR_OTItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OTVoucherID = c.OTVoucherID,
                             OTVoucherItemID = c.OTVoucherItemID,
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
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        /* for delete OT Item*/
        public static string DeleteOTItem(string ot_item_id, string ot_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                EMR_OTItem schedule = new EMR_OTItem();
                EMR_OT schedule_parent = new EMR_OT();
                schedule = (from c in dc.EMR_OTItems where c.OTVoucherItemID == ot_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule_parent = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.VoucherStatus == "Completed")
                    return "Error~Voucher Have Been Completed";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_OTItems.DeleteOnSubmit(schedule);

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var list = CalculateTotal(schedule.OTVoucherID);
                EMR_OT Clinic = (from c in dc.EMR_OTs where c.OTVoucherID == schedule.OTVoucherID && c.Active == true select c).FirstOrDefault();
                Controllers.Controller_INVExpireDate.DeleteExpireOut(schedule.OTVoucherItemID, RequestID);
                return "Success~" + list[0] + "~" + list[1];
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT Item*/
        public static string SaveOTItem(
            string ot_item_id, 
            string user_id,
            string ot_id,
            string item_id,
            string unit_id,
            string price,
            string qty, 
            string cost, 
            string discount, 
            string dis_per,
            string dis_value,
            string remark, 
            string totalcost, 
            string addby, 
            string addon,
            string addtype, 
            string unit_qty, 
            string total_qty,
            string itemExpireSavePackage,
            string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_OTItem the_record = new EMR_OTItem();
                EMR_OTItem check_name = new EMR_OTItem();
                EMR_OT invoice = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();

                if (ot_item_id == "" || ot_item_id == null)
                {
                    EMR_OTItem old_item = (from c in dc.EMR_OTItems where c.ItemID == item_id && c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_OTItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OTVoucherItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            AddedBy = user_id,
                            AddedOn = DateTime.Now
                        };
                        dc.EMR_OTItems.InsertOnSubmit(the_record);
                        ot_item_id = the_record.OTVoucherItemID;


                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_OTItems where c.OTVoucherItemID == ot_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                EMR_ItemUOM record2 = (from c in nc.EMR_ItemUOMs
                                       where c.Active == true && c.ItemUOMID == unit_id
                                       select c).FirstOrDefault();
                //Customer Name Change
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                decimal Cost = 0;
                decimal.TryParse(cost, out Cost);
                decimal Discount = 0;
                decimal.TryParse(discount, out Discount);
                decimal Totalcost = 0;
                decimal DiscountVal = 0;
                decimal.TryParse(dis_value, out DiscountVal);

                decimal.TryParse(totalcost, out Totalcost);
                decimal Qty = 1;

                decimal.TryParse(qty, out Qty);
                if (Qty == 0)
                {
                    Qty = 1;
                }
                decimal defaultqty = 0;
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_sale = 0;
                decimal.TryParse(total_qty, out total_sale);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = record2.ItemID;
                the_record.OTVoucherID =ot_id;
                the_record.UnitID = unit_id;
                the_record.Price = Price;
                the_record.Cost = Cost;
                the_record.Qty = Qty;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalQty = total_sale;
                the_record.DiscountValue = DiscountVal;
                if (dis_per == "true")
                    the_record.DiscountPercentage = true;
                else
                    the_record.DiscountPercentage = false;
                the_record.Discount = Discount;
                the_record.Remarks = remark == "undefined" ? "" : remark;
                the_record.ItemExpireSave = itemExpireSavePackage;
                decimal total_cost = 0;


                the_record.TotalCost = Totalcost;
                the_record.AddedType = addtype;
                DateTime add_date = DateTime.Now;
                if (addon != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(addon, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out add_date);
                }


                #region update the log for OT Item

                EMR_OTItem log_obj = dc.GetChangeSet().Updates.OfType<EMR_OTItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_OTItems.GetModifiedMembers(log_obj).ToList(), ot_item_id, user_id, "OT Item- " + the_record.OTVoucherID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                var List = CalculateTotal(the_record.OTVoucherID);
                //Update Expire Date
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.OTVoucherItemID, RequestID);
                List<string> first_loop = itemExpireSavePackage.Split('/').ToList();
                foreach (string c in first_loop)
                {
                    List<string> second_loop = c.Split('~').ToList();

                    if (second_loop.Count > 1)
                    {
                        //if (invoice.VoucherType == "lab")
                        //{
                        Controllers.Controller_INVExpireDate.SaveExpireOut("", the_record.ItemID, invoice.LocationID, second_loop[1], second_loop[0], the_record.OTVoucherItemID, RequestID, "OT Sale", "");
                        //}
                        //else
                        //{
                        //    Controllers.Controller_INVExpireDate.SaveExpireOut("", the_record.ItemID, invoice.LocationID, second_loop[1], second_loop[0], the_record.InvoiceItemID, RequestID, "Pharmacy Sale", "");
                        //}
                    }
                }
                return "Success~" + the_record.OTVoucherItemID + "~" + List[0] + "~" + List[1];

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static ArrayList CalculateTotal(string OT_ID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            EMR_OT invoice = (from c in dc.EMR_OTs where c.OTVoucherID == OT_ID && c.Active == true select c).FirstOrDefault();
            Decimal ServiceTotalcost = 0;
            decimal.TryParse(((from c in dc.EMR_OTServices where c.OTVoucherID == OT_ID && c.Active == true select c.Total).Sum()).ToString(), out ServiceTotalcost);
            Decimal ItemTotalCost = 0;
            decimal.TryParse(((from c in dc.EMR_OTItems where c.OTVoucherID == OT_ID && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);

            invoice.Remain = ServiceTotalcost + ItemTotalCost - Convert.ToDecimal(invoice.PayAmount);
            invoice.TotalCost = ServiceTotalcost + ItemTotalCost;
            if (invoice.Remain < 0)
            {
                invoice.Remain = 0;
            }
            var arlist1 = new ArrayList();
            arlist1.Add(ServiceTotalcost + ItemTotalCost);
            arlist1.Add(invoice.Remain);
            dc.SubmitChanges();
            return arlist1;
        }
    }
}