using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVStockExceptionItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockExceptionItem : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllStockExceptionItemJson(string exception_id, string RequestID)
        {
            return Controllers.Controller_INVStockExceptionItem.GetAllStockExceptionItemJson(exception_id,RequestID);
        }

        [WebMethod]
        public string SaveStockExceptionItem(string exception_item_id, string exception_id,string generic_id, string item_id, string unit, string qty, string price, string cost, string remark, string RequestID, string itemExpireSavePackage)
        {
            return Controllers.Controller_INVStockExceptionItem.SaveStockExceptionItem(exception_item_id, exception_id, generic_id, item_id, unit, qty, price, cost, remark, RequestID, itemExpireSavePackage);
        }

        [WebMethod]
        public INV_StockExceptionItemView GetStockExceptionItem(string exception_id, string RequestID)
        {
            return Controllers.Controller_INVStockExceptionItem.GetStockExceptionItem(exception_id, RequestID);
        }

        [WebMethod]
        public string DeleteStockExceptionItem(string exception_id, string RequestID)
        {
            return Controllers.Controller_INVStockExceptionItem.DeleteStockExceptionItem(exception_id, RequestID);
        }
    }
}
