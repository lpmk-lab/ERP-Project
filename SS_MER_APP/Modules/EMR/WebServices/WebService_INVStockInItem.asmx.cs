using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVStockInItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockInItem : System.Web.Services.WebService
    {
        /* for get all stock in item data */
        [WebMethod]
        public string GetAllStockInItemDataJSON(string stockIn_id)
        {
            return Controllers.Controller_INVStockInItem.GetAllStockInItemDataJSON(stockIn_id);
        }

        /* for get one stock in item */
        [WebMethod]
        public INV_StockInItemView GetStockInItem(string item_id, string RequestID)
        {
            return Controllers.Controller_INVStockInItem.GetStockInItem(item_id, RequestID);
        }

        /* for delete stock in item*/
        [WebMethod]
        public string DeleteStockInItem(string stockIn_item_id, string user_id, string RequestID)
        {
            return Controllers.Controller_INVStockInItem.DeleteStockInItem(stockIn_item_id, user_id, RequestID);
        }

        /* for save stock in item */
        [WebMethod]
        public string SaveStockInItem(string stockIn_item_id, string user_id, string stockIn_id, string generic_id, string item_id, string in_qty, string unit, string manufacture_id, string country_id, string unit_qty, string total_qty, string price, string currency, string total_cost, string remark, string RequestID)
        {
            return Controllers.Controller_INVStockInItem.SaveStockInItem(stockIn_item_id, user_id, stockIn_id, generic_id, item_id,in_qty,unit, manufacture_id, country_id, unit_qty, total_qty,price,currency,total_cost,remark, RequestID);
        }
    }
}
