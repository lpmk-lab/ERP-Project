using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstItem : System.Web.Services.WebService
    {

       

        [WebMethod]
        public List<Mst_ItemView> GetAllItem(string RequestID)
        {
            return Master.Controllers.Controller_MstItem.GetAllItem(RequestID);
        }
        [WebMethod]
        public Mst_ItemView GetItem(string Item_id, string RequestID)
        {

            return Master.Controllers.Controller_MstItem.GetItem(Item_id, RequestID);
        }
        [WebMethod]
        public string DeleteItem(string Item_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstItem.DeleteItem(Item_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveItem(
            string Item_id,
            string user_id,
            string Item_name,
            string unit,
            string price,
            string ItemGroup_id,
            string seq,
            string search_code,
            string note,
            string joint_key,
            string RequestID)
        {
            return Master.Controllers.Controller_MstItem.SaveItem(Item_id, user_id, Item_name, unit, price, ItemGroup_id, seq, search_code, note, joint_key, RequestID);
        }

        [WebMethod]
        public string GetAllItemJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstItem.GetAllItemJSON(RequestID);

        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstItem.do_single_search(search_text, RequestID);
        }
    }
}
