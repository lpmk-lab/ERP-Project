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
    /// Summary description for WebService_INVStockRequestBalance
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockRequestBalance : System.Web.Services.WebService
    {
        [WebMethod]
        public  string GetStockRequestBalanceSummary(string from_date, string to_date, string selected_item_id, string selected_station_id, string selected_location_id, string locationgroup, string RequestID)
        {
            return Controllers.Controller_INVStockRequestBalance.GetStockRequestBalanceSummary(from_date,to_date,selected_item_id,selected_station_id,selected_location_id, locationgroup,RequestID);
        }

        [WebMethod]
        public  string GetStockRequestBalanceDetail(string from_date, string to_date, string selected_item_id, string selected_station_id, string selected_location_id, string locationgroup, string RequestID)
        {
            return Controllers.Controller_INVStockRequestBalance.GetStockRequestBalanceDetail(from_date,to_date,selected_item_id,selected_location_id, selected_station_id, locationgroup,RequestID);
        }
    }
}
