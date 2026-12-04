using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_Country
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Country : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_CountryView> GetAllCountry(string RequestID)
        {
            return Controller_EMR__Country.GetAllCountry(RequestID);
        }

        [WebMethod]
        public EMR_CountryView GetCountry(string country_id, string RequestID)
        {
            return Controller_EMR__Country.GetCountry(country_id, RequestID);
        }

        [WebMethod]
        public string DeleteCountry(string country_id, string user_id, string RequestID)
        {
            return Controller_EMR__Country.DeleteCountry(country_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveCountry(string country_id, string user_id, string country_title, string remark, string code, string RequestID)
        {
            return Controller_EMR__Country.SaveCountry(country_id, user_id, country_title, remark,code, RequestID);
        }

        [WebMethod]
        public string SearchAllCountryDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMR__Country.SearchAllCountryDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllCountryJSON(string RequestID)
        {
            return Controller_EMR__Country.GetAllCountryJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR__Country.do_single_search(search_text, RequestID);
        }
    }
}
