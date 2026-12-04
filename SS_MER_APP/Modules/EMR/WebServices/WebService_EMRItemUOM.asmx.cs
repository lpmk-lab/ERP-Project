using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRItemUOM
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_EMRItemUOM : System.Web.Services.WebService
    {


        [WebMethod]
        public List<EMR_ItemUOMView> GetAllUOM(string item_id)
        {
            return Controllers.ControllerINV_MRItem.GetAllUOM(item_id);
        }
        [WebMethod]
        public List<EMR_ItemUOMView> GetAllUOMWithoutFromUOM(string item_id , string fromuom_id)
        {
            return Controllers.ControllerINV_MRItem.GetAllUOMWithoutFromUOM(item_id, fromuom_id);
        }
        [WebMethod]
        public EMR_ItemUOMView GetUOM(string uom_id, string RequestID)
        {
            return Controllers.ControllerINV_MRItem.GetUOM(uom_id, RequestID);
        }

        [WebMethod]
        public string DeleteUOM(string uom_id, string user_id, string RequestID)
        {
            return Controllers.ControllerINV_MRItem.DeleteUOM(uom_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveUOM(string uom_id, string user_id, string uom_label, string status, string seq, string item_id, string RequestID)
        {
            return Controllers.ControllerINV_MRItem.SaveUOM(uom_id, user_id, uom_label, status, seq, item_id, RequestID);
        }

        [WebMethod]
        public string GetAllUOMDataJSON(string item_id)
        {
            return Controllers.ControllerINV_MRItem.GetAllUOMDataJSON(item_id);
        }



        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.ControllerINV_MRItem.do_single_search(search_text, RequestID);
        }
    }
}
