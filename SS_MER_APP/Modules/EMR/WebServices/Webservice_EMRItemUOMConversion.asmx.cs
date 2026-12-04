using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_EMRItemUOMConversion
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Webservice_EMRItemUOMConversion : System.Web.Services.WebService
    {


        [WebMethod]
        public List<EMR_ItemUOMConversionView> GetAllUOMCoverstion(string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.GetAllUOMCoverstion(RequestID);
        }

        [WebMethod]
        public EMR_ItemUOMConversionView GetUOMCoverstion(string uom_cov_id, string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.GetUOMCoverstion(uom_cov_id, RequestID);
        }

        [WebMethod]
        public string DeleteUOMConvertion(string uom_cov_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.DeleteUOMConverstion(uom_cov_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveUOMConverstion(string uom_cov_id, string user_id, string item_id, string fromuom, string touom, string conversion, string status, string seq, string name, string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.SaveUOMConverstion(uom_cov_id, user_id, item_id, fromuom, touom, conversion, status, seq, name, RequestID);
        }

        [WebMethod]
        public string GetAllUOMCovDataJSON(string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.GetAllUOMCovDataJSON(RequestID);
        }



        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public  string GetAllUOMCovDataJSONbyUOMID(string uom_id, string item_id,string RequestID)
        {
            return Controllers.Controller_EMRItemUOMConversion.GetAllUOMCovDataJSONbyUOMID(uom_id,item_id, RequestID);

        }

        [WebMethod]
        public string GetUOMCovByUOM(string uom_id)
        {
            return Controllers.Controller_EMRItemUOMConversion.GetUOMCovByUOM(uom_id);

        }
    }
}
