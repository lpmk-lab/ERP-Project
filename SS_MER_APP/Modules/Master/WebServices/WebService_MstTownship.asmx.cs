using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;


namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstTownship
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstTownship : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_TownshipView> GetAllTownship(string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.GetAllTownship(RequestID);

        }
        [WebMethod]
        public  Mst_TownshipView GetTownship(string Township_id, string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.GetTownship(Township_id, RequestID);
          
        }
        [WebMethod]
        public  string DeleteTownship(string Township_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.DeleteTownship(Township_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveTownship(string Township_id, string user_id, string Township_code, string Township_name, string Township_name2, string City_id, string note, string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.SaveTownship(Township_id, user_id, Township_code, Township_name, Township_name2, City_id, note, RequestID);
        }
        [WebMethod]
        public  string GetAllTownshipJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.GetAllTownshipJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstTownship.do_single_search(search_text, RequestID);
        }
    }
}
