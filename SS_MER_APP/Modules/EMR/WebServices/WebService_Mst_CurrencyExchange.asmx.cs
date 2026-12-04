using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Mst_CurrencyExchange
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Mst_CurrencyExchange : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Mst_CurrencyExchangeView> GetAllCurrencyExchange(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.GetAllCurrencyExchange(RequestID);
        }

        [WebMethod]
        public Mst_CurrencyExchangeView GetCurrency(string currency_id, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.GetCurrency(currency_id, RequestID);
        }

        [WebMethod]
        public string DeleteCurrency(string currency_id, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.DeleteCurrency(currency_id, RequestID);
        }

        [WebMethod]
        public string SaveCurrency(
            string currency_id,
            string currency_code,
            string currency_name,
            string currency_rate,
            string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.SaveCurrency(
               currency_id,
             currency_code,
             currency_name,
             currency_rate,
             RequestID);
        }

        [WebMethod]
        public string GetAllCurrencyDataJSON(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.GetAllCurrencyDataJSON(RequestID);
        }

        [WebMethod]
        public string SearchAllCurrencyDetailJSON(string RequestID, string searchText)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.SearchAllCurrencyDetailJSON(RequestID, searchText);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllCurrencyExchangeJSON(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_CurrencyExchange.GetAllCurrencyExchangeJSON(RequestID);
        }
    }
}
