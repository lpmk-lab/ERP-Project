using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;


namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstCity
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstCity : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_CityView> GetAllCity(string RequestID)
        {
            return Master.Controllers.Controller_MstCity.GetAllCity(RequestID);
        }
        [WebMethod]
        public  Mst_CityView GetCity(string City_id, string RequestID)
        {

            return Master.Controllers.Controller_MstCity.GetCity(City_id, RequestID);
           
        }
        [WebMethod]
        public  string DeleteCity(string City_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstCity.DeleteCity(City_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveCity(string City_id, string user_id, string City_code, string City_name,string stage_id, string note, string RequestID)
        {
            return Master.Controllers.Controller_MstCity.SaveCity(City_id, user_id, City_code, City_name, stage_id, note, RequestID);
        }
        [WebMethod]
        public  string GetAllCityJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstCity.GetAllCityJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstCity.do_single_search(search_text, RequestID);
        }
    }
}
