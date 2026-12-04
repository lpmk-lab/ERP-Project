using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRItemPrice
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRItemPrice : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_ItemPriceView> GetAllPrice(string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.GetAllPrice(RequestID);
        }

        [WebMethod]
        public EMR_ItemPriceView GetPrice(string price_id, string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.GetPrice(price_id, RequestID);
        }

        [WebMethod]
        public string DeletePrice(string price_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.DeletePrice(price_id, user_id, RequestID);
        }

        [WebMethod]
        public string SavePrice(string price_id, string user_id, string item_id, string unit_id, string price,string buyPrice, string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.SavePrice(price_id, user_id, item_id, unit_id, price, buyPrice, RequestID);
        }

        [WebMethod]
        public string GetAllPriceDataJSON(string item_id, string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.GetAllPriceDataJSON(item_id, RequestID);
        }

        [WebMethod]
        public string GetAllPriceJSON(string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.GetAllPriceJSON(RequestID);
        }
        [WebMethod]
        public string GetPriceByUOM(string uom_id)
        {
            return Controllers.Controller_EMRItemPrice.GetPriceByUOM(uom_id);
        }
              [WebMethod]
        public string GetBuyPriceByUOM(string uom_id)
        {
            return Controllers.Controller_EMRItemPrice.GetBuyPriceByUOM(uom_id);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMRItemPrice.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public EMR_ItemPriceView GetPriceByItemWithUnit(string item_id, string unit_id) { 
            return Controllers.Controller_EMRItemPrice.GetPriceByItemWithUnit(item_id, unit_id);
        } 
    }
}
