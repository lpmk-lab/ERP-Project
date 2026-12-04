using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVStockBalance
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockBalance : System.Web.Services.WebService
    {
        /* for get stock balance summary list */
        [WebMethod]
        public  string GetStockBalanceSummary(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string show_all, string show_no_stock, string less_warning_qty, string isCS, string supplierID, string RequestID)
        {
            return Controllers.Controller_INVStockBalance.GetStockBalanceSummary(from_date,to_date,selected_item_id,selected_location_id, selected_location_group, show_all, show_no_stock, less_warning_qty,isCS,supplierID,RequestID);
        }

        /* for get stock balance by item list */
        [WebMethod]
        public string GetStockBalanceSummaryByItem(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string RequestID)
        {
            return Controllers.Controller_INVStockBalance.GetStockBalanceSummaryByItem(from_date,to_date,selected_item_id,selected_location_id, selected_location_group,RequestID);
        }

        /* for get stock balance detail */
        [WebMethod]
        public string GetStockBalanceDetail(string from_date, string to_date, string selected_item_id, string selected_location_id, string selected_location_group, string RequestID)
        {
            return Controllers.Controller_INVStockBalance.GetStockBalanceDetail(from_date,to_date,selected_item_id,selected_location_id, selected_location_group,RequestID);
        }
    }
}
