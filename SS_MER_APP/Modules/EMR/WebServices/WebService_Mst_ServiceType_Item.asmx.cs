using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Mst_ServiceType_Item
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Mst_ServiceType_Item : System.Web.Services.WebService
    {


        [WebMethod]
        public List<Mst_ServiceTypeItemView> GetAllServiceTypeItem(string serviceitem_id)
        {
            return Controllers.Controller_Mst_ServiceType_Item.GetAllServiceTypeItem(serviceitem_id);
        }
        [WebMethod]
        public string GetAllServiceTypeItem_forAutoComplete(string RequestID, string servicetype_id)
        {
            return Controllers.Controller_Mst_ServiceType_Item.GetAllServiceTypeItem_forAutoComplete( RequestID,  servicetype_id);
        }
        [WebMethod]
        public string GetAllServiceTypeItem(string RequestID, string servicetype_id, string searchText)
        {
            return Controllers.Controller_Mst_ServiceType_Item.GetAllServiceTypeItem( RequestID,  servicetype_id,  searchText);
        }
        [WebMethod]
        public Mst_ServiceTypeItemView GetServiceTypeitem(string serviceitem_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Item.GetServiceTypeitem( serviceitem_id,  RequestID);
        }

        [WebMethod]
        public string DeleteServiceTypeItem(string serviceitem_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Item.DeleteServiceTypeItem( serviceitem_id,  user_id,  RequestID);
        }

        [WebMethod]
        public string SaveServiceTypeItem(string serviceitem_id, string user_id, string service_type_id, string itemid, string qty, string price, string cost, string UnitId, string DefaultQTY, string Total, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Item.SaveServiceTypeItem(serviceitem_id, user_id, service_type_id, itemid, qty, price, cost, UnitId, DefaultQTY, Total, RequestID);
        }



        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Item.do_single_search(search_text, RequestID);
        }
    }
}
