using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Sale_Report
    {
        private static readonly string AccessProgramCode = "EMR";
        public static string GetReportSummryByItem(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string CounterType, string only_consigment)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<Inv_StockReportView> Query = (from c in dc.Inv_StockReportViews
                                               where  
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= search_from_date.Date && c.InvoiceDate.Value.Date
                                                <= search_to_date.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == search_from_date.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                     
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
 
            foreach (Inv_StockReportView row in Query)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                var result = row.UomLabel;
                var resultFoc = row.UomLabel;
                decimal qty = row.IsFoc != true ? (row.Qty / row.DefaultUnitQty).Value : 0;
                decimal qtyFoc =row.IsFoc==true? (row.Qty/row.DefaultUnitQty).Value: 0;
                string uom = row.UomLabel;
                record.ItemName = row.ItemName;
                record.totalQty = qty;
                record.InvoiceDate = row.ItemID;
                record.InvoiceNo = row.InvoiceNo;
                record.CustomerName = row.CustomerName;
                decimal totalcost = 0;
                if (row.IsFoc != true)
                {
                    totalcost = row.TotalCost.Value;

                }
                record.totalCost = totalcost;
                record.GenericName = row.GenericName;
                record.OperatorName = row.OperatorName;
                //record.SupplierName = row.SupplierName;
                record.totalFocQty = qtyFoc;
                record.SmallestUnit = uom;
                decimal price = 0;
                if (row.IsFoc != true)
                {
                    price = (row.UnitCost * row.DefaultUnitQty).Value;

                }
                record.Price = price;
                record.PoPrice = row.Expr6 * row.DefaultUnitQty;
                record.PoTotalCost = row.Expr6 * row.DefaultUnitQty * (row.IsFoc == true ? qtyFoc: qty);
               var profit = totalcost - ((row.Expr6 * row.DefaultUnitQty) * (row.IsFoc == true ? qtyFoc : qty));
                record.Profit = profit;
                //try
                //{
                //    record.Price = row.totalCost / (row.totalQty + row.totalFocQty);
                //}
                //catch(DivideByZeroException)
                //{
                //    record.Price = 0;

                //}
                //catch (NullReferenceException)
                //{
                //    record.Price = 0;
                //}
                //record.BranchName = row.BranchName;
                record.SalePerson = row.AddedByCode;

                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetReportSummryIncludeDamageByItem(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string CounterType, string only_consigment)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<Inv_StockReportView> Query = (from c in dc.Inv_StockReportViews
                                               where
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= search_from_date.Date && c.InvoiceDate.Value.Date
                                                <= search_to_date.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == search_from_date.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)

                                                  )
                                              )
                                           )

                                               select c).OrderByDescending(c => c.InvoiceNo).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Inv_StockReportView row in Query)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                var result = row.UomLabel;
                var resultFoc = row.UomLabel;
                decimal qty = row.IsFoc != true ? (row.Qty / row.DefaultUnitQty).Value : 0;
                decimal qtyFoc = row.IsFoc == true ? (row.Qty / row.DefaultUnitQty).Value : 0;
                string uom = row.UomLabel;
                record.ItemName = row.ItemName;
                record.totalQty = qty;
                record.InvoiceDate = row.ItemID;
                record.InvoiceNo = row.InvoiceNo;
                record.CustomerName = row.CustomerName;
                decimal totalcost = 0;
                if (row.IsFoc != true)
                {
                    totalcost = row.TotalCost.Value;

                }
                record.totalCost = totalcost;
                record.GenericName = row.GenericName;
                record.OperatorName = row.OperatorName;
                //record.SupplierName = row.SupplierName;
                record.totalFocQty = qtyFoc;
                record.SmallestUnit = uom;
                decimal price = 0;
                if (row.IsFoc != true)
                {
                    price = (row.UnitCost * row.DefaultUnitQty).Value;

                }
                record.Price = price;
                record.PoPrice = row.Expr6 * row.DefaultUnitQty;
                record.PoTotalCost = row.Expr6 * row.DefaultUnitQty * (row.IsFoc == true ? qtyFoc : qty);
                var profit = totalcost - ((row.Expr6 * row.DefaultUnitQty) * (row.IsFoc == true ? qtyFoc : qty));
                record.Profit = profit;
                //try
                //{
                //    record.Price = row.totalCost / (row.totalQty + row.totalFocQty);
                //}
                //catch(DivideByZeroException)
                //{
                //    record.Price = 0;

                //}
                //catch (NullReferenceException)
                //{
                //    record.Price = 0;
                //}
                //record.BranchName = row.BranchName;
                record.SalePerson = row.AddedByCode;

                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetReportSummryByItemQuterly(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string CounterType, string only_consigment)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<POS_REPORT_SUMMARY_BY_ITEM_QuterlyResult> result_list = dc.POS_REPORT_SUMMARY_BY_ITEM_Quterly(search_from_date, search_to_date, searchText, CounterType, search_period).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            if (only_consigment == "true")
            {
                result_list = (from c in result_list where c.isCS == true select c).ToList();

            }
            foreach (POS_REPORT_SUMMARY_BY_ITEM_QuterlyResult row in result_list)
            {
                var result = getUomReportUnit(row.ItemID,  row.totalQty.Value,row.SmallestUnit);
                var resultFoc = getUomReportUnit(row.ItemID, row.totalFocQty.Value, row.SmallestUnit);
                decimal qty = (decimal)result["ConvertedQty"];
                decimal qtyFoc = (decimal)resultFoc["ConvertedQty"];
                string uom = result["UomName"].ToString();
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.ItemName = row.ItemName;
                record.totalQty = qty;
                record.InvoiceDate = row.ItemID;
                record.totalCost = row.totalCost;
                record.GenericName = row.GenericName;
                record.SupplierName = row.SupplierName;
                record.totalFocQty = qtyFoc;
                record.SmallestUnit = row.SmallestUnit;
                record.SaleYear = row.SaleYear;
                record.QuarterNo = row.QuarterNo;
                record.Unit = uom;
               
                lists.Add(record);
            }

            return lists.ToString();

        }
        public static decimal getUomReportUnitDecimal(string item_id, decimal qty, string UomName)
        {
            decimal returnQty = qty;

            using (var dc = new LINQ_MasterDataContext())
            {
                var query = (from c in dc.EMR_ItemUOMViews
                             where (item_id == "All" || c.ItemID == item_id)
                                   && c.Active == true
                             orderby c.ShowSeq ascending
                             select c).FirstOrDefault();

                decimal divideQty = 1;

                if (query != null)
                {
                    var queryConver = (from c in dc.EMR_ItemUOMConversionViews
                                       where (item_id == "All" || c.ItemID == item_id)
                                             && c.Active == true
                                             && c.fromUOMID == query.ItemUOMID
                                       orderby c.ShowSeq descending
                                       select c).FirstOrDefault();

                    if (queryConver != null)
                    {
                        divideQty = queryConver.Conversion ?? 1;
                    }
                }

                if (divideQty <= 0)
                    return returnQty;

                decimal packs = Math.Floor(returnQty / divideQty);
                decimal remainder = returnQty % divideQty;

                // Example:
                // 15 / 12 => 1.3
                // 23 / 12 => 1.11
                // 24 / 12 => 2
                return packs + (remainder / 100);
            }
        }
        public static Dictionary<string, object> getUomReportUnit(string item_id, decimal qty,string UomName)
        {
            using (var dc = new LINQ_MasterDataContext())
            {
                var query = (from c in dc.EMR_ItemUOMViews
                             where (item_id == "All" || c.ItemID == item_id)
                                   && c.Active == true
                                   && c.isReportUnit == true
                             select c).FirstOrDefault();

                if (query == null)
                {
                    return new Dictionary<string, object>
            {
                { "ConvertedQty", qty },
                { "UomName", UomName }
            };
                }
                if(UomName== query.UomLabel)
                {
                    return new Dictionary<string, object>
            {
                { "ConvertedQty", qty },
                { "UomName", UomName }
            };

                }
                var uomConverting = (from c in dc.EMR_ItemUOMConversions
                                     where c.Active == true && c.FromUOM == query.ItemUOMID
                                     select c).FirstOrDefault();

                if (uomConverting == null || !uomConverting.Conversion.HasValue)
                {
                    return new Dictionary<string, object>
            {
                { "ConvertedQty", qty },
                { "UomName",UomName }
            };
                }
                else
                {
                    decimal convertedQty = qty / uomConverting.Conversion.Value;
                    return new Dictionary<string, object>
            {
                { "ConvertedQty", convertedQty },
                { "UomName", query.UomLabel }
            };
                }
            }
        }

        public static string GetReportSummryByItemForhtmlReport(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string CounterType, string only_consigment)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<POS_REPORT_SUMMARY_BY_ITEMResult> result_list = dc.POS_REPORT_SUMMARY_BY_ITEM(search_from_date, search_to_date, searchText, CounterType, search_period).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            if (only_consigment == "true")
            {
                result_list = (from c in result_list where c.isCS == true select c).ToList();

            }
            dynamic record = new Newtonsoft.Json.Linq.JObject();
            
            foreach (POS_REPORT_SUMMARY_BY_ITEMResult row in result_list)
            {
             
            }

            return lists.ToString();

        }
        public static string GetReportSummryByItemDetail(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string CounterType, string only_consigment)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<POS_REPORT_SUMMARY_BY_ITEMDetailResult> result_list = dc.POS_REPORT_SUMMARY_BY_ITEMDetail(search_from_date, search_to_date, searchText, CounterType, search_period).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            if (only_consigment == "true")
            {
                result_list = (from c in result_list where c.isCS == true select c).ToList();

            }
            foreach (POS_REPORT_SUMMARY_BY_ITEMDetailResult row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                var result = getUomReportUnit(row.ItemID, row.Qty.Value, row.UomLabel);
           
                decimal qty = (decimal)result["ConvertedQty"];
                string uom = result["UomName"].ToString();
                record.ItemName = row.ItemName;
                record.totalQty = row.totalQty;
                record.ItemID = row.ItemID;
                record.RefDate = row.RefDate;
                record.refID = row.refID;
                record.RefType = row.RefType;
                record.totalCost = row.totalCost;
                record.Price = row.Price;
                record.BranchName = row.BranchName;
                
                if (row.IsFOC == true)
                {
                    record.Qty = "";
                    record.UomLabel ="" ;
                    record.FOCQty = qty;
                    record.FOCUnit = uom;
                }
                else
                {
                    record.Qty = qty;
                    record.UomLabel = uom;
                    record.FOCQty = "";
                    record.FOCUnit = "";
                }
             
                record.DiscountPercentage = row.DiscountPercentage;
                record.Discount = row.Discount;
                record.DiscountValue = row.DiscountValue;
                record.ClinicVoucherNo = row.ClinicVoucherNo;
                record.Cost = row.Cost;
                record.PatientName = row.PatientName;
                record.SalePerson = row.SalePerson;

                lists.Add(record);
            }

            return lists.ToString();

        }
        public static string GetReportSummryByTotalCount(string RequestID, string searchText, string from_date, string to_date, string CounterType, string sale_person)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd HH:mm:ss", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd HH:mm:ss", culture);
            }

            List<POS_REPORT_SUMMARY_BY_TotalResult> result_list = dc.POS_REPORT_SUMMARY_BY_Total(from_date, to_date, searchText, CounterType, sale_person).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            int count = 0;
            decimal amount = 0;
            foreach (POS_REPORT_SUMMARY_BY_TotalResult row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                count++;
                record.RefID = row.RefID;
                record.SalePerson = row.SalePerson;
                record.InvoiceDate = row.InvoiceDate;
                record.Time = row.InvoiceDate.Value.ToString("HH:mm tt");
                record.totalCost = row.totalCost;
                record.InvoiceNo = row.RefNo;

                record.TotalCount = count;
                amount += Convert.ToDecimal(row.totalCost);
                lists.Add(record);
            }
            dynamic data = new Newtonsoft.Json.Linq.JObject();
            data.totalCost = count;
            data.TotalCount = amount;
            return lists.ToString() + "~" + count + "~" + amount;

        }

        public static string GetSaleSummaryBySalePerson(string fromDate, string toDate, string counterType,string totalAmount, string totalPatient, string salePerson, string userId)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            Sys_User user = (from c in dc.Sys_Users where c.UserID == userId && c.Active == true select c).FirstOrDefault();

            var user_name = "";
            string item = "";
            if (user != null)
                user_name = user.UserName;

            SaleSummary the_result = new SaleSummary
            {

                UserName = user_name,
            };

            item = "<tr><td>From Date: </td><td>" + fromDate + "</td>" +
                      "</tr><tr><td>To Date: </td><td>" + toDate + "</td>" +
                      "</tr><tr><td>Counter Type: </td><td>" + counterType + "</td>" +
                      "</tr><tr><td>Total Amount: </td><td>" + Convert.ToDecimal(totalAmount).ToString("#,##0.####") + "</td>" +
                      "</tr><tr><td>Total Patient Count: </td><td>" + Convert.ToDecimal(totalPatient).ToString("#,##0.####") + "</td>" +
                   "</tr><tr><td>Sale Person: </td><td>" + salePerson + "</tr></td>";

            the_result.Item = "<div class='row'> <table class='table table-borderless invoice-summary' > <thead> </thead>" +
                item + " </table></ div > ";
            dynamic record = new Newtonsoft.Json.Linq.JObject();
            record.UserName = the_result.UserName;
            record.Item = the_result.Item;
            return record.ToString();

        }
        public class SaleSummary
        {
            public string UserName { get; set; }
            public string Item { get; set; }
        }

        public static string GetReportSumgmryByDaily(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string BranchID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_BillingDataContext dc_bill = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<POS_REPORT_dailySaleResult> result_list = dc_bill.POS_REPORT_dailySale(search_from_date, search_to_date, BranchID, search_period).ToList();




                                              
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (POS_REPORT_dailySaleResult row in result_list)
            {

                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.Date = row.InvoiceDate.Value.Date;
                record.Time = row.InvoiceDate.Value.ToString("HH:mm ");
                record.Customer = row.Customer;
                record.VoucherNo = row.VoucherNo;
                record.Counter = row.Counter;
                record.Balance = row.Balance;
                record.SalePerson = row.SalePerson;

                lists.Add(record);
            }
            //List<EMR_InvoiceView> result_lista_Lab = (from c in dc_bill.EMR_InvoiceViews
            //                                          where c.Status == "Completed" && c.Active == true && c.VoucherType == "glasses" &&
            //                                          (((search_period == "true" && c.InvoiceDate >= search_from_date.Date && c.InvoiceDate
            //                                            <= search_to_date.Date)
            //                                       || (search_period == "false" && c.InvoiceDate.Value.Date == search_from_date.Date)))




            //                                          select c).OrderByDescending(c => c.InvoiceNo).ToList();
            //foreach (EMR_InvoiceView row in result_lista_Lab)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.InvoiceDate.Value.Date;
            //    record.Time = row.InvoiceDate.Value.ToString("HH:mm ");
            //    record.Customer = row.PatientSubName;
            //    record.VoucherNo = row.InvoiceNo;
            //    record.Counter = "Glasses";
            //    record.Balance = row.TotalCostAfterSaleReturn;
            //    record.SalePerson = row.CreatedByCode;
            //    lists.Add(record);
            //}
            //List<EMR_InvoiceView> result_list_xray = (from c in dc_bill.EMR_InvoiceViews
            //                                          where c.Status == "Completed" && c.Active == true && c.VoucherType == "Xray" &&
            //                                          (((search_period == "true" && c.InvoiceDate >= search_from_date.Date && c.InvoiceDate
            //                                            <= search_to_date.Date)
            //                                       || (search_period == "false" && c.InvoiceDate.Value.Date == search_from_date.Date)))




            //                                          select c).OrderByDescending(c => c.InvoiceNo).ToList();
            //foreach (EMR_InvoiceView row in result_list_xray)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.InvoiceDate.Value.Date;
            //    record.Time = row.InvoiceDate.Value.ToString("HH:mm ");
            //    record.Customer = row.PatientSubName;
            //    record.VoucherNo = row.InvoiceNo;
            //    record.Counter = "Xray";
            //    record.Balance = row.TotalCostAfterSaleReturn;
            //    record.SalePerson = row.CreatedByCode;
            //    lists.Add(record);
            //}
            //List<EMR_InvoiceView> result_list_UltraSound = (from c in dc_bill.EMR_InvoiceViews
            //                                                where c.Status == "Completed" && c.Active == true && c.VoucherType == "UltraSound" &&
            //                                                (((search_period == "true" && c.InvoiceDate >= search_from_date.Date && c.InvoiceDate
            //                                                  <= search_to_date.Date)
            //                                             || (search_period == "false" && c.InvoiceDate.Value.Date == search_from_date.Date)))




            //                                                select c).OrderByDescending(c => c.InvoiceNo).ToList();
            //foreach (EMR_InvoiceView row in result_list_UltraSound)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.InvoiceDate.Value.Date;
            //    record.Time = row.InvoiceDate.Value.ToString("HH:mm ");
            //    record.Customer = row.PatientSubName;
            //    record.VoucherNo = row.InvoiceNo;
            //    record.Counter = "UltraSound";
            //    record.Balance = row.TotalCostAfterSaleReturn;
            //    record.SalePerson = row.CreatedByCode;
            //    lists.Add(record);
            //}
            //List<EMR_ClinicView> result_lista_clinic = (from c in dc_bill.EMR_ClinicViews
            //                                            where c.VoucherStatus == "Completed" && c.Active == true &&
            //                                             (((search_period == "true" && c.VoucherDate >= search_from_date.Date && c.VoucherDate
            //                                               <= search_to_date.Date)
            //                                          || (search_period == "false" && c.VoucherDate.Value.Date == search_from_date.Date)))




            //                                            select c).OrderByDescending(c => c.ClinicVoucherNo).ToList();
            //foreach (EMR_ClinicView row in result_lista_clinic)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.VoucherDate.Value.Date;
            //    record.Time = row.VoucherDate.Value.ToString("HH:mm ");
            //    record.Customer = row.CustomerName;
            //    record.VoucherNo = row.ClinicVoucherNo;
            //    record.Counter = "Clinic";
            //    record.Balance = row.TotalCost;
            //    record.SalePerson = row.CreatedByCode;

            //    lists.Add(record);
            //}
            //List<EMR_OTView> result_lista_ot = (from c in dc_bill.EMR_OTViews
            //                                    where c.VoucherStatus == "Completed" && c.Active == true &&
            //                                         (((search_period == "true" && c.VoucherDate >= search_from_date.Date && c.VoucherDate
            //                                           <= search_to_date.Date)
            //                                      || (search_period == "false" && c.VoucherDate.Value.Date == search_from_date.Date)))




            //                                    select c).OrderByDescending(c => c.OTVoucherNo).ToList();
            //foreach (EMR_OTView row in result_lista_ot)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.VoucherDate.Value.Date;
            //    record.Time = row.VoucherDate.Value.ToString("HH:mm ");
            //    record.Customer = row.CustomerName;
            //    record.VoucherNo = row.OTVoucherNo;
            //    record.Counter = "Operation Voucher";
            //    record.Balance = row.TotalCost;
            //    record.SalePerson = row.CreatedByCode;

            //    lists.Add(record);
            //}
            //List<EMR_InPatientView> result_lista_inpateint = (from c in dc_bill.EMR_InPatientViews
            //                                                  where c.VoucherStatus == "Completed" && c.Active == true &&
            //                                          (((search_period == "true" && c.VoucherDate >= search_from_date.Date && c.VoucherDate
            //                                            <= search_to_date.Date)
            //                                       || (search_period == "false" && c.VoucherDate.Value.Date == search_from_date.Date)))




            //                                                  select c).OrderByDescending(c => c.InPatientVoucherNo).ToList();
            //foreach (EMR_InPatientView row in result_lista_inpateint)
            //{

            //    dynamic record = new Newtonsoft.Json.Linq.JObject();

            //    record.Date = row.VoucherDate.Value.Date;
            //    record.Time = row.VoucherDate.Value.ToString("HH:mm");
            //    record.Customer = row.CustomerName;
            //    record.VoucherNo = row.InPatientVoucherNo;
            //    record.Counter = "Inpatient Voucher";
            //    record.Balance = row.TotalCost;
            //    record.SalePerson = row.CreatedByCode;

            //    lists.Add(record);
            //}
            return lists.ToString();

        }


        public static string GetReportServiceSummryByDaily(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string BranchID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_BillingDataContext dc_bill = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            List<POS_REPORT_ServieResult> result_list = dc_bill.POS_REPORT_Servie(search_from_date, search_to_date, BranchID, search_period).ToList();
            foreach (POS_REPORT_ServieResult row in result_list)
            {

                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.Date = row.VoucherDate.Value.Date;
                record.Time = row.VoucherDate.Value.ToString("HH:mm ");
                record.Doctor = row.Doctor;
                record.ServiceTypeName = row.ServiceTypeName;
                record.ServiceTypeSubName = row.ServiceTypeSubName;
                //// Doctor Service Fee
                record.Price = row.Price;

                // record.ServicePrice = 0;

                //// Service Type Fee
                record.ServicePrice = row.ServicePrice;
                record.TotalPrice = row.Price + row.ServicePrice;
                record.VoucherNo = row.VoucherNo;
                record.Counter = row.Counter;
                record.Balance = row.TotalCost;
                record.SalePerson = row.SalePerson;

                lists.Add(record);
            }
        
            return lists.ToString();
        }
    }
}