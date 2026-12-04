using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INVStockBalance
    {
        static string AccessProgramCode = "STOCK-BALANCE";

        /* for get stock balance summary list */
        public static string GetStockBalanceSummary(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string show_all, string show_no_stock,string less_warning_qty, string isCS,string supplierID, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;

            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_from_date);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_to_date);
            dc.CommandTimeout = (3 * 60);

            //bool isShowAllLocation = show_all_location == "true";

            List<INV_Stock_Flow_Summary_By_ItemResult> Query = dc.INV_Stock_Flow_Summary_By_Item(search_from_date.Date, search_to_date.Date,
            selected_item_id, selected_location_id, selected_location_group).ToList();        
            if(less_warning_qty=="true")
            {
                Query = (from c in Query
                         where
                            (c.Closing < c.WarningLevelQuantity && c.Closing >= 0)               
                         select c).ToList();
            }
            
           else if (show_all == "false" && show_no_stock == "false")
            {
                Query = (from c in Query
                         where
                          (c.Opening > 0 || c.inqty > 0 || c.outQty > 0 || c.Closing > 0) 
                         select c).ToList();
            }
          
            else if (show_no_stock == "true" && show_all == "false")
            {
                Query = (from c in Query
                         where (show_all == "false" && show_no_stock == "true") &&
                            (c.Closing <= 0) && c.isStockCount == false
                         select c).ToList();
            }

            else if (show_all == "true" && show_no_stock == "true")
            {
                Query = (from c in Query
                         where (show_all == "true" || show_no_stock == "true") && c.isStockCount == false
                         select c).ToList();
            }
            else if (show_all == "true")
            {
                Query = (from c in Query
                         where (show_all == "true" || show_no_stock == "true") && c.isStockCount == false
                         select c).ToList();
            }
           
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
              

                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
              
                the_record.Opening_Label = row.Opening_Label;
               
                the_record.In_Label = row.In_Label;
                the_record.Out_Label = row.Out_Label;
                the_record.GenericName = row.GenericName;
              
                the_record.Closing_label = row.Closing_label;
                the_record.ShortCode = row.ShortCode;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.ItemNo = row.ItemNo;
                EMR_ItemUOM smallest_UOM = (from c in dc_mst.EMR_ItemUOMs where c.ItemID == row.ItemID && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                string uomNew = "";
                if (smallest_UOM == null)
                {
                    the_record.smallest_UOM = "";
                    uomNew = "";
                }
                else{
                    the_record.smallest_UOM = smallest_UOM.UomLabel;
                    uomNew = smallest_UOM.UomLabel;
                }
                var opeining = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID,Convert.ToDecimal( row.Opening), uomNew);
                var inQty = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID, Convert.ToDecimal(row.inqty), uomNew);
                var outQty = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID, Convert.ToDecimal(row.outQty), uomNew);
                var closing = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID, Convert.ToDecimal(row.Closing_label), uomNew);
                decimal qtyOpeining = opeining;
                decimal qtyIn = inQty;
                decimal qtyOut = outQty;
                decimal closingQty = closing;
            
                //the_record.smallest_UOM = uom;
                the_record.Opening = qtyOpeining;
                the_record.inqty = qtyIn;
                the_record.outQty = qtyOut;
                the_record.Closing_label = closingQty;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        /* for get stock balance by item list */
        public static string GetStockBalanceSummaryByItem(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;

            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_from_date);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_to_date);
            dc.CommandTimeout = (3 * 60);
            List<INV_Stock_Flow_Summary_By_ItemResult> Query = dc.INV_Stock_Flow_Summary_By_Item(search_from_date.Date, search_to_date.Date,
            selected_item_id, selected_location_id, selected_location_group).ToList();
          
            Query = (from c in Query
                     where
    (
     (c.Opening > 0 || c.inqty > 0 || c.outQty > 0 || c.Closing > 0)
     )

                     select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Opening = row.Opening;
                the_record.Opening_Label = row.Opening_Label;
                the_record.inqty = row.inqty;
                the_record.In_Label = row.In_Label;
                the_record.Out_Label = row.Out_Label;
                the_record.GenericName = row.GenericName;
                the_record.outQty = row.outQty;
                the_record.Closing_label = row.Closing_label;
                the_record.ShortCode = row.ShortCode;
                the_record.ItemNo = row.ItemNo;
                EMR_ItemUOM smallest_UOM = (from c in dc_mst.EMR_ItemUOMs where c.ItemID == row.ItemID && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                string uomNew = "";
                if (smallest_UOM == null)
                {
                    the_record.smallest_UOM = "";
                    uomNew = "";
                }
                else
                {
                    the_record.smallest_UOM = smallest_UOM.UomLabel;
                    uomNew = smallest_UOM.UomLabel;
                }
                var inQty = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID, Convert.ToDecimal(row.inqty), uomNew);
                var outQty = Controller_Sale_Report.getUomReportUnitDecimal(row.ItemID, Convert.ToDecimal(row.outQty), uomNew);


                decimal qtyIn = inQty;
                decimal qtyOut = outQty;

                //string uom = inQty["UomName"].ToString();
                //the_record.smallest_UOM = uom;

                the_record.inqty = qtyIn;
                the_record.outQty = qtyOut;
                the_record.In_Label = qtyIn;
                the_record.Out_Label = qtyOut;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        /* for get stock balance detail */
        public static string GetStockBalanceDetail(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;

            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_from_date);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_to_date);
            dc.CommandTimeout = (3 * 60);
            List<INV_Stock_Flow_Detail_By_ItemResult> Query = dc.INV_Stock_Flow_Detail_By_Item(search_from_date.Date, search_to_date.Date,
            selected_item_id, selected_location_id, selected_location_group).ToList();


            Query = (from c in Query
                     where
                         ( (c.InQty > 0 || c.OutQty > 0) )
                     select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;


            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.RefDate = row.RefDate;
                the_record.RefID = row.RefID;
                the_record.RefType = row.RefType;
                the_record.RefNo = row.RefNo;
                the_record.SubRefType = row.SubRefType;
                the_record.SubRefID = row.SubRefID;
                the_record.FlowType = row.FlowType;
                the_record.itemid = row.itemid;
                the_record.FlowTitle = row.FlowTitle;
               
                the_record.ItemName = row.ItemName;
                the_record.GenericName = row.GenericName;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.LocationName = row.LocationName;
                the_record.ShortCode = row.ShortCode;
                the_record.ItemNo = row.ItemNo;
                EMR_ItemUOM smallest_UOM = (from c in dc_mst.EMR_ItemUOMs where c.ItemID == row.itemid && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                string uomNew = "";
                if (smallest_UOM == null)
                {
                    the_record.smallest_UOM = "";
                    uomNew = "";
                }
                else
                {
                    the_record.smallest_UOM = smallest_UOM.UomLabel;
                    uomNew = smallest_UOM.UomLabel;
                }
                var inQty = Controller_Sale_Report.getUomReportUnitDecimal(row.itemid, Convert.ToDecimal(row.InQty), uomNew);
                var outQty = Controller_Sale_Report.getUomReportUnitDecimal(row.itemid, Convert.ToDecimal(row.OutQty), uomNew);


                decimal qtyIn = inQty;
                decimal qtyOut = outQty;

                //string uom = inQty["UomName"].ToString();
                //the_record.smallest_UOM = uom;
                the_record.InQty = qtyIn;
                the_record.In_Label = qtyIn;
                the_record.OutQty = qtyOut;
                the_record.Out_Label = qtyOut;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}