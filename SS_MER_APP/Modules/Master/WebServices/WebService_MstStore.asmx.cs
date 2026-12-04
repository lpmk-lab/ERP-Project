using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;


namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstStore
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstStore : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_StoreView> GetAllStore(string RequestID)
        {
            return Master.Controllers.Controller_MstStore.GetAllStore(RequestID);
        }
        [WebMethod]
        public  Mst_StoreView GetStore(string Store_id, string RequestID)
        {
            return Master.Controllers.Controller_MstStore.GetStore(Store_id, RequestID);
        }
        [WebMethod]
        public  string DeleteStore(string Store_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstStore.DeleteStore(Store_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveStore(string Store_id, string user_id, string Store_code, string Store_name,  string place_row, string place_column, string description, string RequestID)
        {
            return Master.Controllers.Controller_MstStore.SaveStore(Store_id, user_id, Store_code, Store_name,  place_row, place_column, description, RequestID);
        }
        [WebMethod]
        public  string GetAllStoreJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstStore.GetAllStoreJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstStore.do_single_search(search_text, RequestID);
        }
    }
}
