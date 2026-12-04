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
using SS_MER_APP.Commons.Method.StaffBranchRelationship;
using SS_MER_APP.Commons.HardCode;
using Newtonsoft.Json.Linq;
namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_INVLocationMove
    {
        static string AccessProgramCode = "STOCK-MOVE";

        public static List<INV_LocationMoveView> GetAllLocationMove(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record.");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            return (from c in dc.INV_LocationMoveViews
                    where c.Active == true
                    &&
                       (((search_period == "true" && c.MoveDate.Value.Date >= from_date_search.Date && c.MoveDate.Value.Date
                         <= to_date_search.Date)
                    || (search_period == "false" && c.MoveDate.Value.Date == from_date_search.Date)))


                    select c).OrderByDescending(c => c.MoveNo).ToList();


        }

        public static INV_LocationMoveView GetLocationMoveDetail(string move_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record.");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_LocationMoveView st = (from c in dc.INV_LocationMoveViews where c.LocationMoveID == move_id && c.Active == true select c).FirstOrDefault();
            return st;

        }

        public static string DeleteLocationMove(string move_id, string user_id, string RequestID)
        {

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("You don't have permission to delete this record.");

                INV_LocationMove schedule = new INV_LocationMove();
                schedule = (from c in dc.INV_LocationMoves where c.LocationMoveID == move_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                DateTime previousFiveDay = DateTime.Now;
                if (previousFiveDay.AddDays(-5) > schedule.MoveDate)
                {
                    return "Error~Only allow to Cancel Vouchers  which are opened within Five Day ";
                }
                schedule.Status = "Cancelled";
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                List<INV_LocationMoveItem> schedule_item = (from c in dc.INV_LocationMoveItems where c.LocationMoveID == move_id && c.Active == true select c).ToList();
                foreach (INV_LocationMoveItem c in schedule_item)
                {
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(c.LocationMoveItemID, RequestID);
                    Controllers.Controller_INVExpireDate.DeleteAllExpireIn(c.LocationMoveItemID);
                    c.ModifiedOn = DateTime.Now;
                    c.ModifiedBy = user_id;
                    c.LastAction = Guid.NewGuid().ToString();
                }
                dc.SubmitChanges();

                List<INV_StockFlow> strockFlow_record = (from c in dc.INV_StockFlows where c.RefID == move_id select c).ToList();
                foreach (INV_StockFlow c in strockFlow_record)
                {
                    dc.INV_StockFlows.DeleteOnSubmit(c);

                }
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~" + schedule.LocationMoveID;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveLocationMove(
           string move_id,
           string user_id,
           string move_no,
           string move_on,
           string status,
           string from_location_id,
           string to_location_id,
           string remark,
           string RequestID)
        {
            try
            {

                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_LocationMove the_record = new INV_LocationMove();

                if (move_id == "" || move_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("You don't have permission to Create this record.");
                    {
                        the_record = new INV_LocationMove()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LocationMoveID = Guid.NewGuid().ToString(),
                            MoveNo = Controller_RunningNo.GetNewRunningCode("LocationMoveNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_LocationMoves.InsertOnSubmit(the_record);
                        move_id = the_record.LocationMoveID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("You don't have permission to update this record.");

                    the_record = (from c in dc.INV_LocationMoves where c.LocationMoveID == move_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Remark = remark.Replace("%27", "'");
                the_record.Status = status;
                DateTime move_date = DateTime.Today;
                DateTime.TryParseExact(move_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out move_date);
                if (move_date.Year < 2000)
                    move_date = DateTime.Now;
                the_record.MoveDate = move_date;
                the_record.LocationIDFrom = from_location_id;
                the_record.LocationIDTo = to_location_id;


                #region update the log for Stock In

                INV_LocationMove log_obj = dc.GetChangeSet().Updates.OfType<INV_LocationMove>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_LocationMoves.GetModifiedMembers(log_obj).ToList(), move_id, user_id, "Location Move- " + the_record.MoveNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.LocationMoveID + "~" + the_record.MoveNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLocationMoveDataJSON(string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
                LINQ_INVDataContext dc = new LINQ_INVDataContext();

                //Add into Query Statment
                var Query = (from c in dc.INV_LocationMoveViews
                             where c.Active == true
                             orderby c.CreatedOn descending
                             select new INV_LocationMoveView
                             {
                                 LocationMoveID = c.LocationMoveID,
                                 MoveNo = c.MoveNo,
                                 MoveDate = c.MoveDate,
                                 Status = c.Status,
                                 FromLocationName = c.FromLocationName,
                                 ToLocationName = c.ToLocationName,
                                 Remark = c.Remark,
                                 CreatedByCode = c.CreatedByCode,

                             }).ToList();
                string return_str = new JavaScriptSerializer().Serialize(Query);
                return return_str;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLocationMoveJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.INV_LocationMoveViews
                         where

                            (((search_period == "true" && c.MoveDate.Value.Date >= from_date_search.Date && c.MoveDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.MoveDate.Value.Date == from_date_search.Date)))
                         && c.Active == true


                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationMoveID = row.LocationMoveID;
                the_record.MoveNo = row.MoveNo;
                the_record.MoveDate = row.MoveDate;
                the_record.FromLocationName = row.FromLocationName;
                the_record.ToLocationName = row.ToLocationName;
                the_record.Remark = row.Remark;
                if (row.Status == "New")
                {
                    the_record.Status = "   " + row.Status;
                }
                else if (row.Status == "Completed")
                {
                    the_record.Status = "  " + row.Status;
                }
                else
                    the_record.Status = row.Status;
                lists.Add(the_record);
            }
            return lists.ToString();


        }

        public static string do_single_search(string search_text, string RequestID, string device_id)
        {
            bool check = Controller_User_Access.Controller_Check_Login(device_id);
            if (check == false)
            {
                return "AnotherUser";
            }
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record..");
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                List<string> the_records = (from c in dc.INV_LocationMoves
                                            where
                           (
                            c.MoveNo.Contains(search_text)
                             || c.Status.Contains(search_text)
                          || c.Remark.ToString().Contains(search_text)

                           )
                                && c.Active == true
                                            select c.LocationMoveID).ToList();
                if (the_records.Count == 1)
                {
                    return "1~" + the_records[0];
                }
                else
                {
                    return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
                }
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetStockMoveReport(string StockMoveVoucher_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            INV_LocationMoveView the_invoice = (from c in dc.INV_LocationMoveViews where c.LocationMoveID == StockMoveVoucher_id select c).FirstOrDefault();
            //Mst_Supplier suppliers = (from c in dc_master.Mst_Suppliers where c.SupplierID == the_invoice.SupplierID && c.Active == true select c).FirstOrDefault();
            if (the_invoice != null)
            {
               // string BranchInfo = StaffBranchRelationship.getAddressOfBranchByStaff(the_invoice.CreatedBy);
                VoucherReportObject the_result = new VoucherReportObject
                {
                    FromLocationName = the_invoice.FromLocationName,
                    ToLocationName = the_invoice.ToLocationName,
                    //Date = the_invoice.MoveDate.ToString("dd/MM/yyyy"),
                    Date = the_invoice.MoveDate.Value.ToString("dd/MM/yyyy"),

                    StockMoveNo = the_invoice.MoveNo,
                    //BranchAddress = BranchInfo.Split('~')[0],
                    //BranchType = BranchInfo.Split('~')[1],
                    BranchAddress = the_invoice.BranchAddress,
                    BranchType = the_invoice.BranchType,
                   
                };

                #region Item
                List<string> the_item_typees = (from c in dc.INV_LocationMoveItemViews
                                                where
                  c.LocationMoveID == StockMoveVoucher_id /*&& c.itemGroupType != null*/
                  && c.Active == true
                                                select c.UomLabel).ToList();
                List<string> the_item_types = the_item_typees.Distinct().ToList();
                string item = "";
                //string item_remark = "";
                foreach (string the_item_type in the_item_types)
                {

                    //string item_group = "";
                    List<INV_LocationMoveItemView> the_items = (from c in dc.INV_LocationMoveItemViews
                                                      where
                        c.LocationMoveID == StockMoveVoucher_id
                        && c.Active == true
                                                      select c).OrderBy(c => c.CreatedOn).ToList();
                    int count = 0;
                    //decimal totalAmt = 0;
                    decimal totalQty = 0;
                    string set_item = "";
                    //  string set_item_remark = "";


                    foreach (INV_LocationMoveItemView the_item in the_items)
                    {
                        decimal itemNo = count + 1;
                        totalQty += the_item.MoveQuantity.Value;
                       // totalAmt += the_item.TotalCost.Value;

                        set_item = set_item +
                        "<tr style='border: 1px solid #5c5e5a;height: 20px'><td style='font-size:17px ;text-align:right;padding-right:6px'>" + itemNo +
                       "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:17px;padding-left:6px'>" + the_item.ItemName +
                       "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:17px;padding-left:6px'>" + the_item.UomLabel +
                       "<td style='border: 1px solid #5c5e5a;text-align:right;font-size:17px;'>" + the_item.MoveQuantity +

                  "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 17px;padding-right:6px'>" + the_item.Remark +
                  //  "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 14px;padding-right:6px'>" + the_item.Balance.Value.ToString("#,##0") +

                  "</tr>";

                        //set_item_remark = set_item_remark +
                        //                                "<td style='font-size:16px'>" + the_item.ItemName +
                        //                                    "</td><td style='text-align:left;font-size:16px'>" + the_item.POQty +
                        //                                    "</td><td style='text-align:left;font-size:16px'>" + the_item.UomLabel +
                        //                                 //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                        //                                 "</td><td style='text-align:right;font-size: 16px;'>" + (the_item.Price).Value.ToString("#,#") + "  " + the_item.FOCQty + "</tr>";

                        count++;
                    } ;



                    item = set_item;//+ item_group
                    //item_remark = set_item_remark;
                    set_item = "";
                }

                the_result.Item = "<div class='row'><table class='table-border invoice-summary'  style='margin-top:10px;width:100%'><tr style='height: 20px'><td style='border: 1px solid #5c5e5a;width:5%;text-align:right;font-size:17px;padding-right:10px'>No</td><td style='border: 1px solid #5c5e5a;width:30%;text-align:left;font-size:17px;padding-left:6px'>Item Name</td><td style='border: 1px solid #5c5e5a;width:10%;text-align:left;font-size:17px;padding-left:6px'>Unit</td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:17px;padding-right:4px'>Qty</td ><td  style='border: 1px solid #5c5e5a;width:15%;text-align:right;font-size:17px;padding-right:6px'>Remark</td></tr>" +
                   item + " </table></ div >";


                //the_result.ItemRemark = "<div class='row'> <table class='table table-bordered invoice-summary' > <thead     border-bottom: black 2px solid;><tr class='bg-trans-dark'>  <th style='width:40%'>Items</th><th class='text-left' style='width:20%'>Result   </th><th class='text-right' style='width:20%'>Reference</th><th class='text-right' style='width:20%'>Unit</th></tr> </thead>" +
                //    item_remark + " </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.FromLocationName = the_result.FromLocationName;
                record.ToLocationName = the_result.ToLocationName;
                record.Date = the_result.Date;
                record.StockMoveNo = the_result.StockMoveNo;
                record.Item = the_result.Item;
                record.POQty = the_result.POQty;
                record.UomLabel = the_result.UomLabel;
                record.Remark = the_result.Remark;
               // record.BranchAddress = the_result.BranchAddress;
                if (the_result.BranchType == "" || the_result.BranchType == "-" || the_result.BranchType == null)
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
                    record.BranchAddress = the_result.BranchAddress;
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
            public string FromLocationName { get; set; }
            public string ToLocationName { get; set; }
            public string Address { get; set; }
            // public DateTime? Date { get; set; }
            public string Date { get; set; }
            public string StockMoveNo { get; set; }
            public string Item { get; set; }
            public string POQty { get; set; }
            public string Unit { get; set; }
            public string Remark { get; set; }
            public string UomLabel { get; set; }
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

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<INV_LocationMoveView> Query = (from c in dc.INV_LocationMoveViews
                                                    where c.Active == true
                                                         && c.Status == "Completed" && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.MoveNo.Contains(searchText)
                                                                )
                                                            )
                                                         )

                                                    select c).ToList().OrderByDescending(c => c.CreatedOn);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (INV_LocationMoveView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationMoveID = row.LocationMoveID;
                the_record.LocationIDTo = row.LocationIDTo;
                the_record.LocationIDFrom = row.LocationIDFrom;
                the_record.Status = row.Status;
                the_record.MoveNo = row.MoveNo;
                the_record.MoveDate = row.MoveDate;
                the_record.Remark = row.Remark;
                

                lists.Add(the_record);
            }
            return lists.ToString();
        }
        //Store Move Item Report
        public static string GetReportStoreMoveItemList(string RequestID, string from_date, string to_date, string search_period)
        {
            // Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            // Initialize LINQ Data Context
            using (LINQ_INVDataContext dc = new LINQ_INVDataContext())
            {
                try
                {
                    DateTime search_from_date = DateTime.Today;
                    DateTime search_to_date = DateTime.Today;
                    CultureInfo culture = new CultureInfo("en-US");

                    // Parse dates safely
                    if (!string.IsNullOrEmpty(from_date))
                    {
                        search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
                    }
                    if (!string.IsNullOrEmpty(to_date))
                    {
                        search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
                    }

                    // Check if the stored procedure exists in LINQ to SQL
                    var storedProc = dc.GetType().GetMethod("GetStoreMoveItem");
                    if (storedProc == null)
                    {
                        throw new Exception("Stored Procedure 'GetStoreMoveItem' not found in LINQ Data Context.");
                    }

                    // Call the stored procedure and handle possible errors
                    List<GetStoreMoveItemResult> result_list = dc.GetStoreMoveItem(search_from_date, search_to_date, search_period).ToList();
                   
                    // Convert result to JSON
                    JArray lists = new JArray();
                    foreach (GetStoreMoveItemResult row in result_list)
                    {
                        JObject record = new JObject
                    {
                        { "MoveDate", row.MoveDate?.ToString("yyyy-MM-dd") ?? "N/A" },
                        { "MoveNo", row.MoveNo },
                        { "FromLocationName", row.FromLocationName },
                        { "ToLocationName", row.ToLocationName },
                        { "ItemName", row.ItemName },
                        { "ItemNo", row.ItemNo },
                        { "UomLabel", row.UomLabel },
                        { "TotalMoveQty", row.TotalMoveQty },
                        { "Remark", row.Remark }
                    };

                        lists.Add(record);
                    }

                    return lists.ToString();
                }
                catch (Exception ex)
                {
                    // Log and return error message
                    return $"{{ \"error\": \"{ex.Message}\" }}";
                }
            }
        }


    }
}