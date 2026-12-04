using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.UI;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_LuckDraw
    {

        public static string GetAllLuckyDraw(string RequestID, string invoice_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.EMR_InvoiceLuckyDraws
                         where c.Active == true && c.InvoiceID == invoice_id
                  

                         select c).ToList().OrderByDescending(c => c.Title);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LuckDrawID = row.LuckDrawID;
                the_record.Title = row.Title;
                the_record.TotalQty = row.TotalQty;
                the_record.Price = row.Price;
                the_record.TotalCost = row.TotalCost;
                the_record.InvoiceID = row.InvoiceID;
                the_record.Percentage = row.Percentage;
                the_record.CreatedOn = row.CreatedOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllLuckyDrawJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceLuckyDrawView > Query = (from c in dc.EMR_InvoiceLuckyDrawViews
                                           where c.Active == true && c.IsCollected==false
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                           
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceLuckyDrawView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
 
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.CustomerName = row.CustomerName;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Title = row.Title;
                the_record.TotalQty = row.TotalQty;
                the_record.TotalQty = row.TotalQty;
                the_record.Price = row.Price;
                the_record.TotalCost = row.TotalCost;
                the_record.LuckDrawID = row.LuckDrawID;
                the_record.Percentage = row.Percentage;
           
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllLuckyDrawItemJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceItemView> Query = (from c in dc.EMR_InvoiceItemViews
                                                    where c.Active == true && c.IsLuckyDraw==true
                                                       &&
                                                       (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                         <= to_date_search.Date)
                                                    || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                                    && (
                                                       (searchText == "") ||
                                                       (
                                                           searchText != "" &&
                                                           (
                                                               

                                                                   c.InvoiceNo.Contains(searchText)
                                                           )
                                                       )
                                                    )

                                                    select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceItemView row in Query)
            {
               EMR_InvoiceView schedule = (from c in dc.EMR_InvoiceViews where c.InvoiceID == row.InvoiceID && c.Active == true select c).FirstOrDefault();
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;

                the_record.InvoiceNo = row.InvoiceNo;
                the_record.CustomerName = schedule.CustomerName;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Title = row.ItemName;
                the_record.TotalQty = row.TotalQty;
                the_record.TotalQty = row.TotalQty;
           
                decimal cost = 0;
                InvoiceItemCost itemcost = (from c in dc.InvoiceItemCosts where c.InvoiceItemID == row.InvoiceItemID select c).FirstOrDefault();
                if (itemcost != null)
                {
                    StockLedger stockLedger = (from c in dc.StockLedgers where c.StockLedgerID == itemcost.StockLedgerID select c).FirstOrDefault();
                    if (stockLedger != null)
                    {
                        cost = stockLedger.UnitCost.Value * row.TotalQty.Value;

                    }
                }
                if (row.IsItemLuckDraw==true)
                {
                    the_record.Price = cost;
                    the_record.Cost = row.Price;
                }
                else
                {
                    the_record.Price = row.Price;
                    the_record.Cost = cost;
                }
                the_record.TotalCost = row.TotalCost;
                the_record.LuckDrawID = row.InvoiceItemID;
                the_record.IsCollected = row.IsCollected;
           
                the_record.Cost = cost;

                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static EMR_InvoiceLuckyDraw GetLuckyDraw(string LuckyDraw_id, string RequestID)
        {
       
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InvoiceLuckyDraws where c.LuckDrawID == LuckyDraw_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteLuckyDraw(string LuckyDraw_id, string invoice_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            try
            {
              
                EMR_InvoiceLuckyDraw schedule = new EMR_InvoiceLuckyDraw();
                schedule = (from c in dc.EMR_InvoiceLuckyDraws where c.LuckDrawID == LuckyDraw_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";


                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (invoice != null)
                {
                    if (invoice.Status == "Completed") return "Error~Voucher Have Been Completed";
                }
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();

             
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                CalculateInvoiceAmount(schedule.InvoiceID);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string SaveLuckyDrawForCollect(
                   string LuckyDraw_id,
                   string user_id,
                   string invoice_id,
                   string title,
                   string qty,
                   string Price,
                   string amount,
                   string percentage,
                   string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_InvoiceLuckyDraw the_record = new EMR_InvoiceLuckyDraw();
                EMR_InvoiceLuckyDraw check_name = new EMR_InvoiceLuckyDraw();
                decimal invoice_LuckyDraw = 0;
                decimal totalQty = 0;
                decimal totalPrice = 0;
                decimal percentageAmt = 0;
                decimal.TryParse(amount, out invoice_LuckyDraw);
                decimal.TryParse(qty, out totalQty);
                decimal.TryParse(Price, out totalPrice);
                decimal.TryParse(percentage, out percentageAmt);
      
                if (LuckyDraw_id == "" || LuckyDraw_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InvoiceLuckyDraw()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            TotalCost = 0,
                            LuckDrawID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            IsCollected = true,
                            ShopPercentage = 0,
                            Percentage = 0,
                        };
                        dc.EMR_InvoiceLuckyDraws.InsertOnSubmit(the_record);
                        LuckyDraw_id = the_record.LuckDrawID;

                    }
                }
                else
                {

                    the_record = (from c in dc.EMR_InvoiceLuckyDraws where c.LuckDrawID == LuckyDraw_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.InvoiceID = invoice_id;
                DateTime LuckyDraw_date = DateTime.Today;

                the_record.Title = title == "undefined" ? "" : title;



                the_record.TotalCost = invoice_LuckyDraw;
                the_record.Price = totalPrice;
                the_record.TotalQty = totalQty;
                the_record.Percentage = percentageAmt;
                #region update the log for Brand

                EMR_InvoiceLuckyDraw log_obj = dc.GetChangeSet().Updates.OfType<EMR_InvoiceLuckyDraw>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InvoiceLuckyDraws.GetModifiedMembers(log_obj).ToList(), LuckyDraw_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                CalculateInvoiceAmountForCollect(the_record.InvoiceID);

                return "Success~" + the_record.LuckDrawID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string SaveLuckyDraw(
            string LuckyDraw_id,
            string user_id,
            string invoice_id,
            string title,
            string qty,
            string Price,
            string amount,
            string percentage,
            string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_InvoiceLuckyDraw the_record = new EMR_InvoiceLuckyDraw();
                EMR_InvoiceLuckyDraw check_name = new EMR_InvoiceLuckyDraw();
                decimal invoice_LuckyDraw = 0;
                decimal totalQty = 0;
                decimal totalPrice = 0;
                decimal percentageAmt = 0;
                decimal.TryParse(amount, out invoice_LuckyDraw);
                decimal.TryParse(qty, out totalQty);
                decimal.TryParse(Price, out totalPrice);
                decimal.TryParse(percentage, out percentageAmt);
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (invoice != null)
                {
                    if (invoice.Status == "Completed") return "Error~Voucher Have Been Completed";
                    decimal totalLuckyDraw = 0;
                    if((from c in dc.EMR_InvoiceLuckyDraws where c.InvoiceID == invoice_id && c.LuckDrawID != LuckyDraw_id && c.Active == true select c.TotalCost).ToList().Count() > 0)
                    {
                        decimal.TryParse((from c in dc.EMR_InvoiceLuckyDraws where c.InvoiceID == invoice_id && c.LuckDrawID != LuckyDraw_id && c.Active == true select c.TotalCost).Sum().ToString(), out totalLuckyDraw);
                         
                    }

                    //totalLuckyDraw=(from c in dc.EMR_InvoiceLuckyDraws where c.InvoiceID == invoice_id && c.LuckyDrawID != LuckyDraw_id && c.Active == true select c.LuckyDrawAmount).Sum().ToString();
                    if ((invoice.TotalCost+invoice.TaxAmount-invoice.TotalDiscount+invoice.Other1Amount+invoice.Other2Amount-invoice.CreditReceivedAmount-invoice.LuckDrawAmount) < invoice_LuckyDraw + totalLuckyDraw) return "Error~ Total LuckyDraw is more than  Voucher Remain Balance! ";


                }
                if (LuckyDraw_id == "" || LuckyDraw_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InvoiceLuckyDraw()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            TotalCost = 0,
                            LuckDrawID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            IsCollected=false,
                            ShopPercentage = 0,
                            Percentage = 0,
                        };
                        dc.EMR_InvoiceLuckyDraws.InsertOnSubmit(the_record);
                        LuckyDraw_id = the_record.LuckDrawID;

                    }
                }
                else
                {
               
                    the_record = (from c in dc.EMR_InvoiceLuckyDraws where c.LuckDrawID == LuckyDraw_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.InvoiceID = invoice_id;
                DateTime LuckyDraw_date = DateTime.Today;

                the_record.Title = title == "undefined" ? "" : title;
              
                
          
                the_record.TotalCost = invoice_LuckyDraw;
                the_record.Price = totalPrice;
                the_record.TotalQty = totalQty;
                the_record.Percentage = percentageAmt;
                #region update the log for Brand

                EMR_InvoiceLuckyDraw log_obj = dc.GetChangeSet().Updates.OfType<EMR_InvoiceLuckyDraw>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InvoiceLuckyDraws.GetModifiedMembers(log_obj).ToList(), LuckyDraw_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                CalculateInvoiceAmount(the_record.InvoiceID);

                return "Success~" + the_record.LuckDrawID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        private static void CalculateInvoiceAmount(string InvoiceID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<EMR_InvoiceLuckyDraw> payementList = (from c in dc.EMR_InvoiceLuckyDraws where c.InvoiceID == InvoiceID && c.Active == true select c).ToList();
            EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == InvoiceID && c.Active == true select c).FirstOrDefault();
            decimal LuckyDrawamt = 0;
            if (invoice != null)
            {
                foreach (EMR_InvoiceLuckyDraw row in payementList)
                {
                    LuckyDrawamt += row.TotalCost.Value;


                }
                invoice.LuckDrawAmount = LuckyDrawamt;
                invoice.Balance = invoice.TotalCost - invoice.TotalDiscount + invoice.TaxAmount + invoice.Other1Amount + invoice.Other2Amount - invoice.InvoicePayment- LuckyDrawamt;
                dc.SubmitChanges();
            }

        }
        private static void CalculateInvoiceAmountForCollect(string InvoiceID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<EMR_InvoiceLuckyDraw> payementList = (from c in dc.EMR_InvoiceLuckyDraws where c.InvoiceID == InvoiceID && c.Active == true select c).ToList();
            LuckCollect invoice = (from c in dc.LuckCollects where c.LucyCollectId == InvoiceID && c.Active == true select c).FirstOrDefault();
            decimal LuckyDrawamt = 0;
            if (invoice != null)
            {
                foreach (EMR_InvoiceLuckyDraw row in payementList)
                {
                    LuckyDrawamt += row.TotalCost.Value;


                }
                invoice.TotalCost = LuckyDrawamt;
             
                dc.SubmitChanges();
            }

        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_InvoiceLuckyDraws
                                        where
                       (
                        c.InvoiceID.Contains(search_text)
                      || c.LuckDrawID.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.LuckDrawID.ToString()).ToList();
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