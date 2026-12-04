using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{ 
    public class Controller_INVStockRequestBalance
    {
        static string AccessProgramCode = "REQUEST-BALANCE";

        public static string GetStockRequestBalanceSummary(string from_date, string to_date, string selected_item_id, string selected_station_id, string selected_location_id, string locationgroup, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this Page.";
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;

            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_from_date);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_to_date);

            List<INV_Stock_Request_Summary_By_ItemResult> Query = dc.INV_Stock_Request_Summary_By_Item(search_from_date.Date, search_to_date.Date,
            selected_item_id, selected_station_id, selected_location_id, locationgroup).ToList();

            Query = (from c in Query
                     where
                      (c.TotalRequest > 0 || c.RemainQty > 0)
                     select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.TotalRequest = row.TotalRequest;
                the_record.RemainQty = row.RemainQty;              
                the_record.GenericName = row.GenericName;
                the_record.TotalRequestQty = row.TotalRequestQty;
                the_record.Remain = row.Remain;
                the_record.Closing = row.Closing;
                the_record.ClosingQty = row.ClosingQty;
                the_record.ShortCode = row.ShortCode;
                the_record.EstimateRemain = row.EstimateRemain;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        public static string GetStockRequestBalanceDetail(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_station_id, string locationgroup, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;

            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_from_date);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out search_to_date);

            List<INV_Stock_Request_Detail_By_ItemResult> Query = dc.INV_Stock_Request_Detail_By_Item(search_from_date.Date, search_to_date.Date,
            selected_item_id, selected_location_id, selected_station_id, locationgroup).ToList();
                     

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
                the_record.RequestTitle = row.RequestTitle;
                the_record.itemid = row.itemid;            
                the_record.RequestQty = row.RequestQty;
                the_record.IssueQty = row.IssueQty;
                the_record.RemainQty = row.RemainQty;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.GenericName = row.GenericName;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
              
                the_record.ShortCode = row.ShortCode;
                the_record.StationName = row.StationName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}