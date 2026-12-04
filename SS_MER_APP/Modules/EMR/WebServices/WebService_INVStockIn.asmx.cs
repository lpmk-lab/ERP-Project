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
    /// Summary description for WebService_INVStockIn
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockIn : System.Web.Services.WebService
    {
        /* for get all stock in  */
        [WebMethod]
        public string GetAllStockInJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_INVStockIn.GetAllStockInJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        /* for get one stock in data */
        [WebMethod]
        public INV_StockInView GetStockInDetail(string stockIn_id, string RequestID)
        {
            return Controllers.Controller_INVStockIn.GetStockInDetail(stockIn_id, RequestID);
        }

        /* for delete stock in */
        [WebMethod]
        public string DeleteStockIn(string stockIn_id, string user_id, string RequestID)
        {
            return Controllers.Controller_INVStockIn.DeleteStockIn(stockIn_id, user_id, RequestID);
        }

        /* for save stock in */
        [WebMethod]
        public string SaveStockIn(
           string stockIn_id,
           string user_id,
           string stockIn_no,
           string invoice_no,
           string ref_no,
           string stockIn_on,
           string status,
           string location_id,
           string supplier_id,
           string stock_in_supplier_id,
           string country_id,
           string remark,
           string RequestID)
        {
            return Controllers.Controller_INVStockIn.SaveStockIn(stockIn_id, user_id, stockIn_no, invoice_no, ref_no, stockIn_on, status, location_id, supplier_id, stock_in_supplier_id, country_id, remark, RequestID);
        }

        /* for stock in advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_INVStockIn.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetAllStockINExpireDataJSON(string RequestID, string stockin_id)
        {
            return Controllers.Controller_INVStockIn.GetAllStockINExpireDataJSON(RequestID, stockin_id);
        }
    }
}
