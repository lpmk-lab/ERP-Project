using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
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
        public  List<Mst_ItemGroupView> GetAllItemGroup(string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.GetAllItemGroup(RequestID);
        }
        [WebMethod]
        public  Mst_ItemGroupView GetItemGroup(string ItemGroup_id, string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.GetItemGroup(ItemGroup_id, RequestID);
        }
        [WebMethod]
        public  string DeleteItemGroup(string ItemGroup_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.DeleteItemGroup(ItemGroup_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveItemGroup(string ItemGroup_id, string user_id, string ItemGroup_code, string ItemGroup_name, string seq, string note, string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.SaveItemGroup(ItemGroup_id, user_id, ItemGroup_code, ItemGroup_name, seq, note, RequestID);
        }
        [WebMethod]
        public  string GetAllItemGroupJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.GetAllItemGroupJSON(RequestID);

        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstItemGroup.do_single_search(search_text, RequestID);
        }
    }
}
