using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVStockException
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStockException : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllStockExceptionJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_INVStockException.GetAllStockExceptionJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string SaveStockException(string exception_id, string exception_date, string exception_status, string user_name, string exception_type,
           string request_by_id, string request_on, string status_by_id, string status_on,
           string from_location_id, string to_location_id, string from_station_id, string to_station_id,
           string exception_desp, string RequestID,string supplier_id)
        {
            return Controllers.Controller_INVStockException.SaveStockException(exception_id, exception_date, exception_status, user_name, exception_type,
           request_by_id, request_on, status_by_id, status_on,
           from_location_id, to_location_id, from_station_id, to_station_id,
           exception_desp, RequestID, supplier_id);
        }

        [WebMethod]
        public INV_StockExceptionView GetStockException(string exception_id,string RequestID)
        {
            return Controllers.Controller_INVStockException.GetStockException(exception_id, RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_INVStockException.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string DeleteStockException(string exception_id,string RequestID)
        {
            return Controllers.Controller_INVStockException.DeleteStockException(exception_id, RequestID);
        }


    }
}
