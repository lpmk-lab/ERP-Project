using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using System.Web.UI.WebControls;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class ControllerLuckCollect
    {
        static string AccessProgramCode = "STOCK-MOVE";

        public static List<LuckCollectView> GetAllLuckCollect(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            return (from c in dc.LuckCollectViews
                    where c.Active == true
                    &&
                       (((search_period == "true" && c.LucyCollectDate.Value.Date >= from_date_search.Date && c.LucyCollectDate.Value.Date
                         <= to_date_search.Date)
                    || (search_period == "false" && c.LucyCollectDate.Value.Date == from_date_search.Date)))


                    select c).OrderByDescending(c => c.LucyCollectDate).ToList();
        }

        public static LuckCollectView GetLuckCollectDetail(string move_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            LuckCollectView st = (from c in dc.LuckCollectViews where c.LucyCollectId == move_id && c.Active == true select c).FirstOrDefault();
            return st;

        }     
        public static LuckCollectItem GetLuckCollectItemDetail(string move_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("You don't have permission to view this record.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            LuckCollectItem st = (from c in dc.LuckCollectItems where c.LuckCollecttemID == move_id && c.Active == true select c).FirstOrDefault();
            return st;

        }

        public static string DeleteLuckCollect(string move_id, string user_id, string RequestID)
        {

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_INVDataContext dcINV = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("You don't have permission to delete this record.");

                LuckCollect schedule = new  LuckCollect();
                schedule = (from c in dc.LuckCollects where c.LucyCollectId == move_id && c.Active == true select c).FirstOrDefault();
 
                schedule.Status = "Cancelled";
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                

                List<INV_StockFlow> strockFlow_record = (from c in dcINV.INV_StockFlows where c.RefID == move_id select c).ToList();
                foreach (INV_StockFlow c in strockFlow_record)
                {
                    dcINV.INV_StockFlows.DeleteOnSubmit(c);

                }
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~" + schedule.LucyCollectId;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string DeleteLuckCollectItem(string move_id, string user_id, string RequestID)
        {

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_INVDataContext dcINV = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("You don't have permission to delete this record.");

                LuckCollectItem schedule = new LuckCollectItem();
                schedule = (from c in dc.LuckCollectItems where c.LuckCollecttemID == move_id && c.Active == true select c).FirstOrDefault();

             
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();


                List<INV_StockFlow> strockFlow_record = (from c in dcINV.INV_StockFlows where c.RefID == move_id select c).ToList();
                foreach (INV_StockFlow c in strockFlow_record)
                {
                    dcINV.INV_StockFlows.DeleteOnSubmit(c);

                }
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~" + schedule.LucyCollectId;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string SaveLuckCollect(
           string move_id,
           string user_id,
           string move_on,
           string status,
           string  location_id,
           string generic_id,
           string RequestID)
        {
            try
            {

                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                 LuckCollect the_record = new LuckCollect();

                if (move_id == "" || move_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("You don't have permission to Create this record.");
                    {
                        the_record = new LuckCollect()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LucyCollectId = Guid.NewGuid().ToString(),
                            LucyCollectNo = Controller_RunningNo.GetNewRunningCode("LuckCollectNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),
                            TotalCost =0,
                        };
                        AddCollectedItem(the_record.LucyCollectId, user_id, generic_id);
                        dc.LuckCollects.InsertOnSubmit(the_record);
                        move_id = the_record.LucyCollectId;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("You don't have permission to update this record.");

                    the_record = (from c in dc.LuckCollects where c.LucyCollectId == move_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                
                the_record.Status = status;
                the_record.GenericID = generic_id;
                DateTime move_date = DateTime.Today;
                DateTime.TryParseExact(move_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out move_date);
                if (move_date.Year < 2000)
                    move_date = DateTime.Now;
                the_record.LucyCollectDate = move_date;
                the_record.LocationID = location_id; 
                #region update the log for Stock In

                LuckCollect log_obj = dc.GetChangeSet().Updates.OfType<LuckCollect>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.LuckCollects.GetModifiedMembers(log_obj).ToList(), move_id, user_id, "lucky collect- " + the_record.LucyCollectNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
               
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == the_record.LucyCollectId select c).FirstOrDefault();
                if (the_record.Status == "Completed")
                {
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = the_record.LucyCollectId,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income);
                    }
                    income.ModifiedBy = user_id;
                    income.IncomeStatus = "Approved";
                    income.ModifiedOn = DateTime.Now;
                    income.LastAction = Guid.NewGuid().ToString();
                    income.Amount = the_record.TotalCost;
                    income.IncomeCode = "INV";
                    income.IncomeOn = DateTime.Now;
                    income.IncomeNo = the_record.LucyCollectNo;
                    income.CustomerID = "";
                    income.IncomeSessionID = "e98d461d-db2e-47ac-af64-f4b7790bbed2";
                    dc_fin.SubmitChanges();
                    Controllers.Controller_Stock.update_stock_transaction("LuckDraw", the_record.LucyCollectId);
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.LucyCollectId + "~" + the_record.LucyCollectNo;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static  void AddCollectedItem(string id,string userid,string  generic_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            var invoiceItems = (from c in dc.EMR_InvoiceItems where c.IsLuckyDraw == true && c.IsCollected==false   && c.Active == true select c).ToList();

            foreach(var invoiceItem in invoiceItems)
            {
                decimal LuckCollectCount = (
     from c in dc.LuckCollectItems
     where c.InvoiceItemId == invoiceItem.InvoiceItemID
           && c.Active == true
     select c.GetQty
 ).Sum() ?? 0;
                if (invoiceItem.Qty> LuckCollectCount)
                {
                    EMR_Item item = (from c in dc_mst.EMR_Items where c.ItemID == invoiceItem.ItemID select c).FirstOrDefault();
                    if (item.GenericID != generic_id)
                    {
                        continue;
                    }
                    decimal unitcost = 0;
                    var SaleLedger = (from c in dc_inv.Inv_StockReportViews where c.InvoiceItemID == invoiceItem.InvoiceItemID select c).FirstOrDefault();
                    if (SaleLedger != null)
                    {
                        unitcost = SaleLedger.UnitCost.Value;
                    }
                    LuckCollectItem the_record = new LuckCollectItem()
                    {
                        CreatedBy = userid,
                        CreatedOn = DateTime.Now,
                        ModifiedBy = userid,
                        ModifiedOn = DateTime.Now,
                        Active = true,
                        LucyCollectId = id,
                        LuckCollecttemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        ItemID = invoiceItem.ItemID,
                        UnitID = invoiceItem.UnitID,
                        Price = item.isLuckyDraw == true ? invoiceItem.Price : unitcost * invoiceItem.DefaultUnitQty,
                        Qty = invoiceItem.Qty- LuckCollectCount,
                        DefaultUnitQty = invoiceItem.DefaultUnitQty,
                        TotalQty = invoiceItem.TotalQty- LuckCollectCount,
                        FOCQty = 0,
                        Cost = 0,
                        NewItemID = invoiceItem.ItemID,
                        InvoiceItemId = invoiceItem.InvoiceItemID,
                        Percentage = 0,
                        PercentageValue = 0,
                        GetQty = 0
                    };                 
                    dc.LuckCollectItems.InsertOnSubmit(the_record);
                    dc.SubmitChanges();
                }
               
            }
        }
        public static string SaveCollectId(string id, string NewItemID,string qty,string user_id,string foc,string per)
        {
            decimal qTy = 0;
            decimal.TryParse(qty, out qTy);   
            decimal focQty = 0;
            decimal.TryParse(foc, out focQty);    
            decimal Percentage = 0;
            decimal.TryParse(per, out Percentage);
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            LuckCollectItem invoiceItems = (from c in dc.LuckCollectItems where c.LuckCollecttemID == id && c.Active == true select c).FirstOrDefault();
            invoiceItems.ItemID = NewItemID;
            invoiceItems.GetQty = qTy;
            invoiceItems.FOCQty = focQty;
            invoiceItems.Cost = invoiceItems.Price * qTy;
            invoiceItems.TotalQty = qTy * invoiceItems.DefaultUnitQty;
            invoiceItems.ModifiedBy = user_id;
            invoiceItems.Percentage = Percentage;
            invoiceItems.PercentageValue = invoiceItems.Cost* (Percentage/100);
            invoiceItems.ModifiedOn = DateTime.Now;
            invoiceItems.LastAction = Guid.NewGuid().ToString();
            decimal LuckCollectCount = (
from c in dc.LuckCollectItems
where c.InvoiceItemId == invoiceItems.InvoiceItemId
   && c.Active == true
select c.GetQty
).Sum() ?? 0;
            decimal LuckCollectTotal = LuckCollectCount + qTy;
            EMR_InvoiceItem invoiceItem = (from c in dc.EMR_InvoiceItems where  c.Active == true && c.InvoiceItemID == invoiceItems.InvoiceItemId select c).FirstOrDefault();
            if (invoiceItem != null)
            {
                if(invoiceItem.Qty== LuckCollectTotal)
                {
                    invoiceItem.IsCollected = true;

                }

            }
            CalculateTotal(invoiceItems.LucyCollectId);
            dc.SubmitChanges();
            return "Success~" + invoiceItems.LuckCollecttemID;
        }
        public static void CalculateTotal(string id)
        {
            using (LINQ_BillingDataContext dc = new LINQ_BillingDataContext())
            using (LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext())
            {
                List<LuckCollectItem> invoiceItems =
                    (from c in dc.LuckCollectItems
                     where c.LucyCollectId == id
                           && c.Active == true
                     select c).ToList();

                if (invoiceItems.Count == 0)
                {
                    return;
                }

                LuckCollect lc =
                    (from c in dc.LuckCollects
                     where c.LucyCollectId == id
                           && c.Active == true
                     select c).FirstOrDefault();

                if (lc == null)
                {
                    return;
                }

                decimal totalCost = 0;

                foreach (LuckCollectItem invoiceItem in invoiceItems)
                {
                    EMR_Item item =
                        (from c in dc_mst.EMR_Items
                         where c.Active == true
                               && c.ItemID == invoiceItem.NewItemID
                         select c).FirstOrDefault();

                    if (item == null)
                    {
                        continue;
                    }

                    decimal cost = invoiceItem.Cost ?? 0;
                    decimal percentageValue = invoiceItem.PercentageValue ?? 0;

                    if (item.isLuckyDraw == false)
                    {
                        totalCost += percentageValue;
                    }
                    else
                    {
                        totalCost += cost + percentageValue;
                    }
                }

                lc.TotalCost = totalCost;

                dc.SubmitChanges();
            }
        }
        public static string AddFocQty(string luckCollecttemID,string focqty)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
            var invoiceItems = (from c in dc.LuckCollectItems where c.LuckCollecttemID == luckCollecttemID  && c.Active == true select c).FirstOrDefault();
            decimal foc = 0;
            decimal.TryParse(focqty, out foc);
            invoiceItems.FOCQty = foc;
    
            dc.SubmitChanges();

            return "Success~" + invoiceItems.LucyCollectId;
        }
        public static string GetAllLuckCollectDataJSON(string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

                //Add into Query Statment
                var Query = (from c in dc.LuckCollectViews
                             where c.Active == true
                             orderby c.CreatedOn descending
                             select new LuckCollectView
                             {
                                 LucyCollectId = c.LucyCollectId,
                                 LucyCollectNo = c.LucyCollectNo,
                                 LucyCollectDate = c.LucyCollectDate,
                                 Status = c.Status,
                                 LocationName = c.LocationName,
                                 LocationID = c.LocationID,
                                 TotalCost = c.TotalCost,
                                 CreatedByCode = c.CreatedByCode,

                             }).ToList();
                string return_str = new JavaScriptSerializer().Serialize(Query);
                return return_str;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }  public static string GetAllLuckCollectItemDataJSON(string colectId)
        {
            try
            {
                //Security Check
            
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();


                var query = dc.LuckCollectItems
                    .Where(c => c.Active && c.LucyCollectId == colectId)
                    .OrderByDescending(c => c.CreatedOn)
                    .Select(c => new
                    {
                        c.LucyCollectId,
                        c.LuckCollecttemID,
                        c.ItemID,
                        c.UnitID,
                        c.Price,
                        c.Qty,
                        c.DefaultUnitQty,
                        c.TotalQty,
                        c.FOCQty,
                        c.Cost,
                        c.Percentage,
                        c.PercentageValue,
                        c.GetQty,
                        c.InvoiceItemId
                    })
                    .ToList();
                dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

                foreach (var row in query)
                {
                    EMR_ItemUOMView rd = (dc_mst.EMR_ItemUOMViews
                    .Where(c => c.Active==true && c.ItemUOMID == row.UnitID).Select(c => c)).FirstOrDefault();
                    dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                    the_record.LucyCollectId = row.LucyCollectId;

                    the_record.LuckCollecttemID = row.LuckCollecttemID;
                    the_record.ItemID = rd.ItemID;
                    the_record.ItemName = rd.ItemName;
                    the_record.Price = row.Price;
                    the_record.UnitId = rd.UomLabel;
                    the_record.Qty = row.Qty;
                    the_record.DefaultUnitQty = row.DefaultUnitQty;
                    the_record.TotalQty = row.TotalQty;
                    the_record.FOCQty = row.FOCQty;
                    the_record.Cost = row.Cost;
                    the_record.Percentage = row.Percentage;
                    the_record.PercentageValue = row.PercentageValue;
                    the_record.GetQty = row.GetQty;
                    the_record.InvoiceItemId=row.InvoiceItemId;


                    lists.Add(the_record);
                }
                return lists.ToString();
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLuckCollectJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.LuckCollectViews
                         where

                            (((search_period == "true" && c.LucyCollectDate.Value.Date >= from_date_search.Date && c.LucyCollectDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.LucyCollectDate.Value.Date == from_date_search.Date)))
                         && c.Active == true


                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LucyCollectId = row.LucyCollectId;
                the_record.LucyCollectNo = row.LucyCollectNo;
                the_record.LucyCollectDate = row.LucyCollectDate;
                the_record.Status = row.Status;
                the_record.LocationName = row.LocationName;
                the_record.LocationID = row.LocationID;
                the_record.TotalCost = row.TotalCost;
               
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
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                List<string> the_records = (from c in dc.LuckCollects
                                            where
                           (
                            c.LucyCollectNo.Contains(search_text)
                             || c.Status.Contains(search_text)
                        

                           )
                                && c.Active == true
                                            select c.LucyCollectId).ToList();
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

 
       
    }
}
 