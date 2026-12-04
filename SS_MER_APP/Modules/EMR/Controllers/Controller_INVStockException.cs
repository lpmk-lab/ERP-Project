using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_INVStockException
    {
        static string AccessProgramCode = "EXCEPTION";

        public static string GetAllStockExceptionJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.INV_StockExceptionViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.Date.Value.Date >= from_date_search.Date && c.Date.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.Date.Value.Date == from_date_search.Date)))
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.StockExceptionID = row.StockExceptionID;
                the_record.Date = row.Date;
                the_record.UserName = row.UserName;
                the_record.ExceptionType = row.ExceptionType;
                the_record.Status = row.Status;
                the_record.RequestByName = row.RequestByName;
                the_record.RequestOn = row.RequestOn;
                the_record.SupplierName = row.SupplierName;

                if (row.Status == "New")
                {
                    the_record.Status = "   " + row.Status;
                }
                else if (row.Status == "Pending")
                {
                    the_record.Status = "  " + row.Status;
                }
                else
                    the_record.Status = row.Status;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static INV_StockExceptionView GetStockException(string exception_id,string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error: You don't have permission to view this page.");
                INV_StockExceptionView the_record = (from c in dc.INV_StockExceptionViews where c.StockExceptionID == exception_id select c).FirstOrDefault();
                return the_record;
            }
            catch (Exception e)
            {
                return null;
            }
        }

        public static string DeleteStockException(string exception_id,string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";
                INV_StockException the_record = (from c in dc.INV_StockExceptions where c.StockExceptionID == exception_id select c).FirstOrDefault();
                if (the_record == null) throw new Exception("The record is not found.");
                the_record.Active = false;
                List<INV_StockExceptionItem> items = (from c in dc.INV_StockExceptionItems where c.StockExceptionID == the_record.StockExceptionID select c).ToList();
                foreach (INV_StockExceptionItem item in items)
                {
                    dc.INV_StockExceptionItems.DeleteOnSubmit(item);
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                    //Expire Feature
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(item.StockExceptionItemID, RequestID);
                }
                dc.SubmitChanges();
                return "Success~";
            }
            catch (Exception e)
            {
                return "Error~"+e.Message;
            }
        }

        
        public static string SaveStockException(string exception_id, string exception_date, string exception_status, string user_name,string exception_type,
           string request_by_id,string request_on, string status_by_id, string status_on,
           string from_location_id,string to_location_id, string from_station_id, string to_station_id,
           string exception_desp,string RequestID,string supplier_id)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StockException the_record = new INV_StockException();

                if (exception_id == "" || exception_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new INV_StockException()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StockExceptionID = Guid.NewGuid().ToString(),
                           ExceptionNo=  Controller_RunningNo.GetNewRunningCode("StockExceptionNo", RequestID),

                        };
                        dc.INV_StockExceptions.InsertOnSubmit(the_record);
                        exception_id = the_record.StockExceptionID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.INV_StockExceptions where c.StockExceptionID == exception_id && c.Active==true select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                
                DateTime exp_date = DateTime.Today;
                DateTime.TryParseExact(exception_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out exp_date);
                if (exp_date.Year < 2000)
                    exp_date = DateTime.Now;
                the_record.Date = exp_date;

                the_record.UserName = user_name;
                the_record.Status = exception_status =="Completed"? the_record.Status : exception_status;
                the_record.ExceptionType = exception_type;

                the_record.RequestBy = request_by_id;
                DateTime request_date = DateTime.Today;
                DateTime.TryParseExact(request_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out request_date);
                if (request_date.Year < 2000)
                    request_date = DateTime.Now;
                the_record.RequestOn = request_date;

                the_record.StatusBy = status_by_id;
                DateTime status_date = DateTime.Today;
                DateTime.TryParseExact(status_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out status_date);
                if (status_date.Year < 2000)
                    status_date = DateTime.Now;
                the_record.StatusOn = status_date;

                the_record.FromLocation = from_location_id;
                the_record.ToLocation = to_location_id;
                the_record.Status = exception_status;
                the_record.FromStation = from_station_id;
                the_record.ToStation = to_station_id;

                the_record.Description = exception_desp.Replace("%27", "'");
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.SupplierID = supplier_id;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges();
                #region update the log for Stock In

               
                if (exception_status == "Completed")
                {
                    string UpdateStockBalance_result = AddStockExceptionToStockIn(exception_id);
                    if (UpdateStockBalance_result.Split('~')[0] != "Success") throw new Exception(UpdateStockBalance_result.Split('~')[1]);
                    else
                    {
                        the_record.Status = exception_status;
                        dc.SubmitChanges();
                    }


                }

                INV_StockException log_obj = dc.GetChangeSet().Updates.OfType<INV_StockException>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StockExceptions.GetModifiedMembers(log_obj).ToList(), exception_id, RequestID, "Stock Exception- " + the_record.ExceptionNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                
              
                return "Success~" + the_record.StockExceptionID +"~"+the_record.ExceptionNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string AddStockExceptionToStockIn(string exception_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            string stockIn_id = "";

            INV_StockException stockException = new INV_StockException();
            try
            {
               

                stockException = (from c in dc.INV_StockExceptions where c.Active == true && c.StockExceptionID == exception_id select c).FirstOrDefault();
                
                //string stockIn_result = Controller_INVStockIn.SaveStockIn("", stockException.RequestBy, "", "", stockException.ExceptionNo, stockException.StatusOn?.ToString("yyyy/MM/dd hh:mm:ss tt"), "Completed", stockException.FromLocation, stockException.StatusBy, "","", stockException.Description==""?"Stock Exception for "+stockException.ExceptionType: stockException.Description, stockException.ModifiedBy);
                //string stockIn_result = Controller_INVStockIn.SaveStockIn("", stockException.RequestBy, "", "", stockException.ExceptionNo, stockException.StatusOn?.ToString("yyyy/MM/dd hh:mm:ss tt"), "Completed", stockException.FromLocation, stockException.StatusBy, "","", stockException.ExceptionType, stockException.ModifiedBy);
               
                //List<INV_StockExceptionItem> item_list = (from c in dc.INV_StockExceptionItems where c.StockExceptionID == exception_id && c.Active == true select c).ToList();

                //if (stockIn_result.Split('~')[0] == "Success")
                //{
                //    stockIn_id = stockIn_result.Split('~')[1];
                //    foreach (var item in item_list)
                //    {
                //        decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                //                                  where c.Active == true && c.FromUOM == item.ItemUOMID
                //                                  orderby c.Conversion descending
                //                                   select c.Conversion).FirstOrDefault();
                //        uom_conversion = uom_conversion == null ?  1 : uom_conversion;
                //        string total_qty = (Convert.ToDecimal(item.QTY) * uom_conversion).ToString();
                //        string stockIn_item_result = Controller_INVStockInItem.SaveStockInItem("", stockException.RequestBy, stockIn_id, item.GenericID, item.ItemID, item.QTY, item.ItemUOMID ,"","", uom_conversion.ToString() , total_qty, item.Price, "b2162f4c-1b0b-4f94-aef9-51bf95057e22", item.Cost, item.Remark,stockException.ModifiedBy);
                //        if (stockIn_item_result.Split('~')[0] != "Success") throw new Exception(stockIn_result.Split('~')[1]);
                //    }

                    //string stock_transaction_result = Controller_Stock.update_stock_transaction("stock_in_exception", stockIn_id);
                    //if (stock_transaction_result != "Success") throw new Exception("Inventory Stock Flow Error.");

                    string stock_transaction_result = Controller_Stock.update_stock_transaction("stock_exception", exception_id);
                    if (stock_transaction_result != "Success") throw new Exception("Inventory Stock Flow Error.");
                //}
                //else throw new Exception(stockIn_result.Split('~')[1]);

               return "Success~";
            }
            catch(Exception e)
            {
                if(stockIn_id != "")
                {

                    INV_StockIn stockIn = (from c in dc.INV_StockIns where c.StockInID == stockIn_id select c).FirstOrDefault();
                    if (stockIn != null) dc.INV_StockIns.DeleteOnSubmit(stockIn);

                    List<INV_StockInItem> items_list = (from c in dc.INV_StockInItems where c.StockInID == stockIn_id select c).ToList();
                    if (items_list != null)  dc.INV_StockInItems.DeleteAllOnSubmit(items_list);

                   List<INV_StockFlow> the_flow = (from c in dc.INV_StockFlows where c.RefID == stockIn_id select c).ToList();
                    if (the_flow != null) dc.INV_StockFlows.DeleteAllOnSubmit(the_flow);

                    dc.SubmitChanges();

                }
                return "Error~" + e.Message;
            }
            
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_StockExceptions
                                        where
                       (
                        c.ExceptionNo.Contains(search_text)
                         || c.ExceptionType.Contains(search_text)
                      || c.Description.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.StockExceptionID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }
    }
}