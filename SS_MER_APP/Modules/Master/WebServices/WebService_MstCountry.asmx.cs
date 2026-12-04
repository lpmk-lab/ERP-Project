using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstCountry
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstCountry : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_CountryView> GetAllCountry(string RequestID)
        {
            return Master.Controllers.Controller_MstCountry.GetAllCountry(RequestID);
        }
        [WebMethod]
        public  Mst_CountryView GetCountry(string Country_id, string RequestID)
        {

            return Master.Controllers.Controller_MstCountry.GetCountry(Country_id, RequestID);
        }
        [WebMethod]
        public  string DeleteCountry(string Country_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstCountry.DeleteCountry(Country_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveCountry(string Country_id, string user_id, string Country_code, string Country_name, string description, string RequestID)
        {
            return Master.Controllers.Controller_MstCountry.SaveCountry(Country_id, user_id, Country_code, Country_name, description, RequestID);

        }
        [WebMethod]
        public  string GetAllCountryJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstCountry.GetAllCountryJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstCountry.do_single_search(search_text, RequestID);
        }
    }
}
