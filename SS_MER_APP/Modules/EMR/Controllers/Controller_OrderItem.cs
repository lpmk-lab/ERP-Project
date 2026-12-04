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
    public class Controller_OrderItem
    {
        public static EMR_OrderItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OrderItemViews where c.OrderItemID == item_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteOrderItem(string order_item_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_OrderItem schedule = new EMR_OrderItem();
                EMR_Order schedule_parent = new EMR_Order();
                schedule = (from c in dc.EMR_OrderItems where c.OrderItemID == order_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule_parent = (from c in dc.EMR_Orders where c.OrderID == schedule.OrderID && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.OrderStatus == "Completed")
                    return "Error~Voucher Have Been Completed";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveOrderItem(string order_item_id, string user_id, string order_id, string item_id, string unit_id, string price, string qty, string cost,string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon,string addtype, string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_OrderItem the_record = new EMR_OrderItem();
                EMR_OrderItem check_name = new EMR_OrderItem();

                if (order_item_id == "" || order_item_id == null)
                {
                    EMR_OrderItem old_item = (from c in dc.EMR_OrderItems where c.ItemID == item_id && c.OrderID == order_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_OrderItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OrderItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            AddedBy = user_id,
                            AddedOn= DateTime.Now
                        };
                        dc.EMR_OrderItems.InsertOnSubmit(the_record);
                        order_item_id = the_record.OrderItemID;
                    }
                  
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_OrderItems where c.OrderItemID == order_item_id select c).FirstOrDefault();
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
                decimal Qty = 0;
                decimal.TryParse(qty, out Qty);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = record2.ItemID;
                the_record.OrderID = order_id;
                the_record.UnitID = unit_id;
                the_record.Price = Price;
                the_record.Cost = Cost;
                the_record.Qty = Qty;
                the_record.DiscountValue = DiscountVal;
                if (dis_per=="true")
                the_record.DiscountPercentage = true;
                else
                    the_record.DiscountPercentage = false;
                the_record.Discount = Discount;
                the_record.Remarks = remark == "undefined" ? "" : remark;
                the_record.TotalCost = Totalcost;
               
                the_record.AddedType = addtype;
                DateTime add_date = DateTime.Now;
                if (addon != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(addon, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out add_date);
                }

                decimal? uom_conversion = (from c in nc.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == the_record.UnitID
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                decimal total_qty =Qty*Convert.ToDecimal(uom_conversion);
                //the_record.AddedOn = add_date;
                the_record.DefaultUnitQty = uom_conversion;
                the_record.TotalQty =total_qty;

                #region update the log for Brand

                EMR_OrderItem log_obj = dc.GetChangeSet().Updates.OfType<EMR_OrderItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_OrderItems.GetModifiedMembers(log_obj).ToList(), order_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.OrderItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAllOrderItemDataJSONbyOrder( string order_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OrderItemViews
                         where c.Active == true && (order_id=="All" ||c.OrderID == order_id)
                         orderby c.CreatedOn descending
                         select new EMR_OrderItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OrderID = c.OrderID,
                             OrderItemID=c.OrderItemID,
                             UnitID = c.UnitID,
                             ItemUOMID=c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             Price = c.Price,
                             Qty = c.Qty,
                             GenericName=c.GenericName,
                             CreatedByCode = c.CreatedByCode,
                             Cost = c.Cost,
                             Discount=c.Discount,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountValue = c.DiscountValue,
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType=c.AddedType,
                             AddedByCode=c.AddedByCode ,
                             itemGroupType = c.itemGroupType,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static string GetAllOrderItemDataJSONbyVisitID(string customer_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OrderItemViews
                         where c.Active == true && c.ReferenceID == customer_id
                         orderby c.CreatedOn descending
                         select new EMR_OrderItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OrderID = c.OrderID,
                             OrderItemID = c.OrderItemID,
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
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             AddedByCode = c.AddedByCode,
                             itemGroupType=c.itemGroupType

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.OrderID = row.OrderID;
                the_record.OrderItemID = row.OrderItemID;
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
                the_record.Remarks = row.Remarks;
                the_record.TotalCost = row.TotalCost;
                the_record.AddedBy = row.AddedBy;
                the_record.AddedOn = row.AddedOn;
                the_record.AddedType = row.AddedType;
                the_record.AddedByCode = row.AddedByCode;
                the_record.itemGroupType = row.itemGroupType;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllOrderItemDataJSONbyVisitIDEMR(string visit_Id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OrderItemViews
                         where c.Active == true && c.ReferenceID == visit_Id
                         orderby c.CreatedOn descending
                         select new EMR_OrderItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             OrderID = c.OrderID,
                             OrderItemID = c.OrderItemID,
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
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             AddedByCode = c.AddedByCode,
                             itemGroupType = c.itemGroupType,
                             GenericName = c.GenericName

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.OrderID = row.OrderID;
                the_record.OrderItemID = row.OrderItemID;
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
                the_record.Remarks = row.Remarks;
                the_record.TotalCost = row.TotalCost;
                the_record.AddedBy = row.AddedBy;
                the_record.AddedOn = row.AddedOn;
                the_record.AddedType = row.AddedType;
                the_record.AddedByCode = row.AddedByCode;
                the_record.itemGroupType = row.itemGroupType;
                the_record.GenericName = row.GenericName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

    }
}