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
    /// Summary description for WebService_StockRequest
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_StockRequest : System.Web.Services.WebService
    {
        [WebMethod]
        public  INV_StockRequest Do_Stock_RequestObject(string ref_id, string ref_type,
string ref_no, DateTime ref_date, decimal qty, decimal total_qty, decimal issue_qty, decimal total_issue, decimal remian_qty, decimal total_remain, string def_unit, string request_title, string sub_ref_id, string sub_ref_type, string itemid,string unit_id, string station_id, string location_id,string locationgroup)
        {
            return Controllers.Controller_StockRequest.Do_Stock_RequestObject(ref_id, ref_type, ref_no, ref_date, qty, total_qty, issue_qty, total_issue,remian_qty, total_remain, def_unit, request_title, sub_ref_id, sub_ref_type, itemid, unit_id, station_id, location_id,locationgroup);
        }

        [WebMethod]
        public  string update_stock_request(string requestType, string requestID)
        {
            return Controllers.Controller_StockRequest.update_stock_request(requestType, requestID);
        }
    }
}
