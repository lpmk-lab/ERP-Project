using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstCurrency
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstCurrency : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_CurrencyView> GetAllCurrency(string RequestID)
        {
            return Master.Controllers.Controller_MstCurrency.GetAllCurrency(RequestID);
        }
        [WebMethod]
        public Mst_CurrencyView GetCurrency(string Currency_id, string RequestID)
        {

            return Master.Controllers.Controller_MstCurrency.GetCurrency(Currency_id, RequestID);
        }
        [WebMethod]
        public string DeleteCurrency(string Currency_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstCurrency.DeleteCurrency(Currency_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveCurrency(string Currency_id, string user_id, string Currency_code, string Currency_name, string Currency_sign, string description, string RequestID)
        {
            return Master.Controllers.Controller_MstCurrency.SaveCurrency(Currency_id, user_id, Currency_code, Currency_name, Currency_sign, description, RequestID);
        }
        [WebMethod]
        public string GetAllCurrencyJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstCurrency.GetAllCurrencyJSON(RequestID);
        }

        [WebMethod]
        public string  do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstCurrency.do_single_search(search_text, RequestID);
}
    }
}
