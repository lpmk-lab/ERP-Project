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
    public class Controller_EMR_Order
    {
        static string AccessProgramCode = "EMR";
        public static List<EMR_OrderView> GetAllOrder(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OrderViews
                    where c.Active == true
                    select c).OrderByDescending(c => c.CreatedOn).ToList();          
        }

        public static EMR_OrderView GetOrder(string order_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OrderViews where c.OrderID == order_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteOrder(string order_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";

                EMR_Order schedule = new EMR_Order();
                schedule = (from c in dc.EMR_Orders where c.OrderID == order_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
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

        public static string SaveOrder(string order_id, string user_id, string patient_id, string start_on, string status, string re_type, string re_id,string staff, string delivery_date, string RequestID, string from_location_id,
           string to_location_id)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                EMR_Order the_record = new EMR_Order();
                EMR_Order check_name = new EMR_Order();

                if (order_id == "" || order_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Order()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OrderID = Guid.NewGuid().ToString(),
                            OrderNo = Controller_RunningNo.GetNewRunningCode("Order", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Orders.InsertOnSubmit(the_record);
                        order_id = the_record.OrderID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Orders where c.OrderID == order_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                DateTime starton = DateTime.Today;
                DateTime.TryParseExact(start_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out starton);

                the_record.StartOn = starton;
                the_record.OrderStatus = status;
                the_record.ReferenceType = re_type;
                the_record.ReferenceID = re_id;
                the_record.StaffName = staff;
                the_record.LocationIDFrom = from_location_id;
                the_record.LocationIDTo = to_location_id;
                DateTime delivery_on = DateTime.Today;
                DateTime.TryParseExact(delivery_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out delivery_on);
                the_record.DeliveryDate = delivery_on;

                //#region Update Stock Move
                //if (status == "Ordered")
                //{
                //    string UpdateStockBalance_result = AddOrderToLocationMove(order_id);
                //    if (UpdateStockBalance_result.Split('~')[0] != "Success") throw new Exception(UpdateStockBalance_result.Split('~')[1]);
                //    else
                //    {
                //        the_record.OrderStatus = status;
                //        dc.SubmitChanges();
                //    }


                //} 
                //#endregion

                #region update the log for Brand

                EMR_Order log_obj = dc.GetChangeSet().Updates.OfType<EMR_Order>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Orders.GetModifiedMembers(log_obj).ToList(), order_id, user_id, "Order- " + the_record.OrderNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.OrderID + "~" + the_record.OrderNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string AddOrderToLocationMove(string order_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_BillingDataContext dc_bill = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            string move_id = "";

            EMR_Order stockOrder = new EMR_Order();
            try
            {


                stockOrder = (from c in dc_bill.EMR_Orders where c.Active == true && c.OrderID == order_id select c).FirstOrDefault();

                string stockMove_result = Controller_INVLocationMove.SaveLocationMove("", stockOrder.CreatedBy, "", stockOrder.StartOn?.ToString("yyyy/MM/dd hh:mm:ss tt"), "Completed", stockOrder.LocationIDFrom, stockOrder.LocationIDTo, "Stock Order", stockOrder.ModifiedBy);

                List<EMR_OrderItem> item_list = (from c in dc_bill.EMR_OrderItems where c.OrderID == order_id && c.Active == true select c).ToList();

                if (stockMove_result.Split('~')[0] == "Success")
                {
                    move_id = stockMove_result.Split('~')[1];
                    foreach (var item in item_list)
                    {
                        decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                                   where c.Active == true && c.FromUOM == item.UnitID
                                                   orderby c.Conversion descending
                                                   select c.Conversion).FirstOrDefault();
                        uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                        string total_qty = (Convert.ToDecimal(item.Qty) * uom_conversion).ToString();
                        string stockMove_item_result = Controller_INVLocationMoveItem.SaveLocationMoveItem("", stockOrder.CreatedBy, move_id, "", item.ItemID, item.Qty.ToString(), item.UnitID, uom_conversion.ToString(), total_qty, "", stockOrder.ModifiedBy,"");
                        if (stockMove_item_result.Split('~')[0] != "Success") throw new Exception(stockMove_result.Split('~')[1]);
                    }

                    string stock_transaction_result = Controller_Stock.update_stock_transaction("delivery_order", move_id);
                    if (stock_transaction_result != "Success") throw new Exception("Inventory Stock Flow Error.");

                }
                else throw new Exception(stockMove_result.Split('~')[1]);

                return "Success~";
            }
            catch (Exception e)
            {
                if (move_id != "")
                {

                    INV_LocationMove stockMove = (from c in dc.INV_LocationMoves where c.LocationMoveID == move_id select c).FirstOrDefault();
                    if (stockMove != null) dc.INV_LocationMoves.DeleteOnSubmit(stockMove);

                    List<INV_LocationMoveItem> items_list = (from c in dc.INV_LocationMoveItems where c.LocationMoveID == move_id select c).ToList();
                    if (items_list != null) dc.INV_LocationMoveItems.DeleteAllOnSubmit(items_list);

                    List<INV_StockFlow> the_flow = (from c in dc.INV_StockFlows where c.RefID == move_id select c).ToList();
                    if (the_flow != null) dc.INV_StockFlows.DeleteAllOnSubmit(the_flow);

                    dc.SubmitChanges();

                }
                return "Error~" + e.Message;
            }

        }

        public static string SaveOrderFromVisitForm(string visit_id, string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                EMR_Visit the_record = (from c in dc_emr.EMR_Visits where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();

                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                EMR_Order order = new EMR_Order();
                if (the_record != null)
                {
                    order.OrderID = Guid.NewGuid().ToString();
                    order.OrderNo = Controller_RunningNo.GetNewRunningCode("Order", RequestID);
                    order.CreatedBy = RequestID;
                    order.CreatedOn = DateTime.Now;
                    order.Active = true;
                    order.LastAction = Guid.NewGuid().ToString();

                    System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                    order.ModifiedBy = RequestID;
                    order.ModifiedOn = DateTime.Now;
                    order.LastAction = Guid.NewGuid().ToString();
                    order.PatientID = the_record.PatientID;
                    DateTime starton = DateTime.Now;
                    var date=DateTime.Parse(starton.ToString("yyyy/MM/dd hh:mm:ss tt"));
                    order.StartOn = date;
                    order.OrderStatus =the_record.Status;                  
                    order.ReferenceID = the_record.VisitID;
                    order.ReferenceType = the_record.VisitType;

                    dc.EMR_Orders.InsertOnSubmit(order);
                }

                #region update the log for Brand

                EMR_Order log_obj = dc.GetChangeSet().Updates.OfType<EMR_Order>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Orders.GetModifiedMembers(log_obj).ToList(), order.OrderID, RequestID, "Order- " + the_record.VisitNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + order.OrderID + "~" + order.OrderNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetOrderbyCustomerDataJSON(string customer_id, string searchText)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_OrderViews
                         where c.Active == true && ((customer_id==null || customer_id == "") || (customer_id!="" && customer_id!=null && c.PatientID==customer_id))
                         && c.OrderStatus=="Ordered"
                           && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.CustomerName.Contains(searchText)
                                    || c.CustomerCode.Contains(searchText)
                                     || c.OrderNo.Contains(searchText)                                    
                                     || c.StaffName.Contains(searchText)                                    
                                )
                            )
                         )
                         select new EMR_OrderView
                         {
                             OrderID = c.OrderID,
                             PatientID = c.PatientID,
                             CustomerName = c.CustomerName,
                             CustomerCode = c.CustomerCode,
                             OrderNo = c.OrderNo,
                             StartOn = c.StartOn,
                             OrderStatus = c.OrderStatus,
                             ReferenceType = c.ReferenceType,
                             ReferenceID = c.ReferenceID,
                             VisitNo = c.VisitNo,
                             StaffName = c.StaffName,
                             FromLocation = c.FromLocation,
                             LocationIDTo = c.LocationIDTo,
                             ToLocation = c.ToLocation,
                             DeliveryDate = c.DeliveryDate,
                             CreatedOn = c.CreatedOn
                         }).OrderByDescending(c => c.CreatedOn).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllOrderDataJSON(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_OrderViews
                         where c.Active == true && (visit_id == "All" || c.ReferenceID == visit_id)

                         select new EMR_OrderView
                         {
                             OrderID = c.OrderID,
                             PatientID = c.PatientID,
                             CustomerName = c.CustomerName,
                             CustomerCode = c.CustomerCode,
                             OrderNo = c.OrderNo,
                             StartOn = c.StartOn,
                             OrderStatus = c.OrderStatus,
                             ReferenceType = c.ReferenceType,
                             ReferenceID = c.ReferenceID,
                             VisitNo = c.VisitNo,
                             StaffName = c.StaffName,
                             FromLocation = c.FromLocation,
                             ToLocation = c.ToLocation,
                             DeliveryDate = c.DeliveryDate,
                             CreatedOn = c.CreatedOn
                         }).OrderByDescending(c => c.CreatedOn).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllOrderJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_OrderViews
                         where c.Active == true

                         select new EMR_OrderView
                         {
                             OrderID = c.OrderID,
                             PatientID = c.PatientID,
                             CustomerName = c.CustomerName,
                             CustomerCode = c.CustomerCode,
                             OrderNo = c.OrderNo,
                             StartOn = c.StartOn,
                             OrderStatus = c.OrderStatus,
                             ReferenceType = c.ReferenceType,
                             ReferenceID = c.ReferenceID,
                             StaffName = c.StaffName,
                             FromLocation = c.FromLocation,
                             ToLocation = c.ToLocation,
                             DeliveryDate = c.DeliveryDate,
                             VisitNo = c.VisitNo
                         }).OrderByDescending(c => c.OrderNo).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_OrderViews
                                        where
                       (
                        c.OrderNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.VisitNo.Contains(search_text)
                      || c.CustomerCode.Contains(search_text)
                      || c.OrderStatus.Contains(search_text)
                      || c.ReferenceType.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.OrderID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string GetAllOrderJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.EMR_OrderViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.StartOn.Value.Date >= from_date_search.Date && c.StartOn.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.StartOn.Value.Date == from_date_search.Date)))


                         select c).OrderByDescending(c => c.OrderNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.OrderID = row.OrderID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.OrderNo = row.OrderNo;
                the_record.StartOn = row.StartOn;
                the_record.OrderStatus = row.OrderStatus;
                the_record.ReferenceType = row.ReferenceType;
                the_record.FromLocation = row.FromLocation;
                the_record.ToLocation = row.ToLocation;

                the_record.ReferenceID = row.ReferenceID;
                the_record.VisitNo = row.VisitNo;
                the_record.StaffName = row.StaffName;
                the_record.DeliveryDate = row.DeliveryDate;
                the_record.OperatorName = row.OperatorName;

                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}