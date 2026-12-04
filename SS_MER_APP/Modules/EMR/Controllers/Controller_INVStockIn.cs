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
    public class Controller_INVStockIn
    {
        static string AccessProgramCode = "STOCK-IN";

        /* for get all stock in  */
        public static string GetAllStockInJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.INV_StockInViews

                         where
                            (((search_period == "true" && c.StockInDate.Value.Date >= from_date_search.Date && c.StockInDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.StockInDate.Value.Date == from_date_search.Date)))
                         && c.Active == true

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.StockInID = row.StockInID;
                the_record.StockInNo = row.StockInNo;
                the_record.StockInDate = row.StockInDate;
                the_record.SupplierName = row.SupplierName;
                the_record.LocationName = row.LocationName;
                the_record.CountryID = row.CountryID;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.StockInSupplierID = row.StockInSupplierID;
                the_record.StockInSupplierName = row.StockInSupplierName;
                the_record.RefNo = row.RefNo;
                the_record.CountryName = row.CountryName;
                the_record.Remark = row.Remark;
                if (row.StockInStatus == "New")
                {
                    the_record.StockInStatus = "   " + row.StockInStatus;
                }
                else if (row.StockInStatus == "Completed")
                {
                    the_record.StockInStatus = "  " + row.StockInStatus;
                }
                else
                    the_record.StockInStatus = row.StockInStatus;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one stock in data */
        public static INV_StockInView GetStockInDetail(string stockIn_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_StockInView st = (from c in dc.INV_StockInViews where c.StockInID == stockIn_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        /* for delete stock in */
        public static string DeleteStockIn(string stockIn_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_StockIn schedule = new INV_StockIn();
                schedule = (from c in dc.INV_StockIns where c.StockInID == stockIn_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                DateTime previousFiveDay = DateTime.Now;
                if (previousFiveDay.AddDays(-5) > schedule.StockInDate)
                {
                    return "Error~Only allow to Cancel Vouchers  which are opened within Five Day ";
                }
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.StockInStatus = "Cancelled";

                schedule.LastAction = Guid.NewGuid().ToString();
                List<INV_StockInItem> schedule_item = (from c in dc.INV_StockInItems where c.StockInID == stockIn_id && c.Active == true select c).ToList();
                foreach(INV_StockInItem c in schedule_item)
                {                   
                    c.ModifiedOn = DateTime.Now;
                    c.ModifiedBy = user_id;
                    c.LastAction = Guid.NewGuid().ToString();
                    List<INV_ExpireIn> item_exp = (from e in dc.INV_ExpireIns where e.RefID == c.StockInItemID select e).ToList();
                    if (item_exp != null)
                        dc.INV_ExpireIns.DeleteAllOnSubmit(item_exp);
                    dc.SubmitChanges();
                }

                List<INV_StockFlow> strockFlow_record = (from c in dc.INV_StockFlows where c.RefID == stockIn_id  select c).ToList();
                foreach (INV_StockFlow c in strockFlow_record)
                {
                    dc.INV_StockFlows.DeleteOnSubmit(c);
                }
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~" + schedule.StockInID;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save stock in */
        public static string SaveStockIn(
           string stockIn_id,
           string user_id,
           string stockIn_no,
           string invoice_no,
           string ref_no,
           string stockIn_on,
           string status,
           string location_id,
           string supplier_id,    
           string stock_in_supplier_id,
           string country_id,          
           string remark,
           string RequestID)
        {
            try
            {               
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StockIn the_record = new INV_StockIn();

                if (stockIn_id == "" || stockIn_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_StockIn()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StockInID = Guid.NewGuid().ToString(),
                            StockInNo = Controller_RunningNo.GetNewRunningCode("StockInNo", user_id),                      
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_StockIns.InsertOnSubmit(the_record);
                        stockIn_id = the_record.StockInID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_StockIns where c.StockInID == stockIn_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
            
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Remark = remark.Replace("%27", "'");
                the_record.StockInStatus = status;
                DateTime stockIn_date = DateTime.Today;
                DateTime.TryParseExact(stockIn_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out stockIn_date);
                if (stockIn_date.Year < 2000)
                    stockIn_date = DateTime.Now;
                the_record.StockInDate = stockIn_date;
                the_record.LocationID = location_id;
                the_record.CountryID = country_id;
                the_record.InvoiceNo = invoice_no;
                the_record.SupplierID = supplier_id;
                the_record.StockInSupplierID = stock_in_supplier_id;
                the_record.RefNo = ref_no;


                #region update the log for Stock In

                INV_StockIn log_obj = dc.GetChangeSet().Updates.OfType<INV_StockIn>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StockIns.GetModifiedMembers(log_obj).ToList(), stockIn_id, user_id, "Stock In- " + the_record.StockInNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                if(the_record.StockInStatus== "Completed")
                {
                    Controller_INVExpireDate.GenerateExpireInBatchNoForStockIn(the_record.StockInID);

                }
                return "Success~" + the_record.StockInID + "~" + the_record.StockInNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for stock in advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_StockIns
                                        where
                       (
                        c.StockInNo.Contains(search_text)
                         || c.StockInStatus.Contains(search_text)
                      || c.Remark.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.StockInID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetAllStockINExpireDataJSON(string RequestID, string stockin_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            //Add into Query Statment
            var Query = (from c in dc.INV_StockInItemViews
                         where c.Active == true
                         && c.StockInID == stockin_id
                         select c).OrderByDescending(c => c.StockInNo).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
               

                var expire_in_record = (from c in dc.INV_ExpireInViews where c.Active == true && c.RefID == row.StockInItemID select c).OrderByDescending(c => c.BatchNo).ToList();

                foreach (var record in expire_in_record)
                {
                    dynamic the_record_Json = new Newtonsoft.Json.Linq.JObject();
                    the_record_Json.ExpireInID = record.ExpireInID;
                    the_record_Json.ExpireDate = record.ExpireDate;
                    the_record_Json.InQty = record.InQty;
                    the_record_Json.BatchNo = record.BatchNo;
                    the_record_Json.ItemName = record.ItemName;

                    lists.Add(the_record_Json);
                }
            }
            return lists.ToString();
        }
    }
}