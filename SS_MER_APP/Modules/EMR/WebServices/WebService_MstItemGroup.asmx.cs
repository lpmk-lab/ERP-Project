using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstItemGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstItemGroup : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_ItemGroupView> GetAllItemGroup(string RequestID)
        {
            return Controllers.Controller_MstItemGroup.GetAllItemGroup(RequestID);
        }

        [WebMethod]
        public Mst_ItemGroupView GetItemGroup(string itemgp_id, string RequestID)
        {
            return Controllers.Controller_MstItemGroup.GetItemGroup(itemgp_id, RequestID);
        }

        [WebMethod]
        public string DeleteItemGroup(string itemgp_id, string user_id, string RequestID)
        {
            return Controllers.Controller_MstItemGroup.DeleteItemGroup(itemgp_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveItemGroup(string itemgp_id, string itemgp_name, string remark, string parent_id, string is_parent, string seq, string stock_type,string itemgroup_type, string user_id, string RequestID)
        {
            return Controllers.Controller_MstItemGroup.SaveItemGroup( itemgp_id,  itemgp_name,  remark,  parent_id,  is_parent,  seq,  stock_type,itemgroup_type,  user_id,  RequestID);
        }

        [WebMethod]
        public string GetAllItemGroupJSON_forAutoComplete(string RequestID)
        {
            return Controllers.Controller_MstItemGroup.GetAllItemGroupJSON_forAutoComplete(RequestID);
        }

        [WebMethod]
        public string GetAllItemGroupDataJSON(string RequestID)
        {
            return Controllers.Controller_MstItemGroup.GetAllItemGroupDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllItemGroupJSON(string RequestID, string from_date, string to_date, string search_date, string search_period, string search_all)
        {
            return Controllers.Controller_MstItemGroup.GetAllItemGroupJSON(RequestID, from_date, to_date, search_date, search_period, search_all);
        }
        
        [WebMethod]
        public string GetAllGroupDataJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_MstItemGroup.GetAllGroupDataJSON(RequestID, searchText);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID,string device_id)
        {
            return Controllers.Controller_MstItemGroup.do_single_search(search_text, RequestID,device_id);
        }
    }
}
