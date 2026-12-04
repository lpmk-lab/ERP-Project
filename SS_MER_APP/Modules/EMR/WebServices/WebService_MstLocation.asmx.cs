using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstLocation
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstLocation : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_LocationView> GetAllLocation(string RequestID)
        {
            return Controllers.Controller_MstLocation.GetAllLocation(RequestID);
        }

        [WebMethod]
        public Mst_LocationView GetLocation(string locationid, string RequestID)
        {
            return Controllers.Controller_MstLocation.GetLocation(locationid, RequestID);
        }

        [WebMethod]
        public string DeleteLocation(string locationid, string user_id, string RequestID)
        {
            return Controllers.Controller_MstLocation.DeleteLocation(locationid, user_id, RequestID);
        }

        [WebMethod]
        public string SaveLocation(string locationid, string location_code, string locationtype, string locationgroup, string desc, string status, string location_name, string user_id, string RequestID,string branch_id)
        {
            return Controllers.Controller_MstLocation.SaveLocation(locationid, location_code, location_name, locationtype, locationgroup, desc, status, user_id, RequestID, branch_id);
        }

        [WebMethod]
        public string GetAllLocationDataJSON(string RequestID)
        {
            return Controllers.Controller_MstLocation.GetAllLocationDataJSON(RequestID);
        }        

        [WebMethod]
        public string GetAllLocationJSON_forAutoComplete(string RequestID)
        {
            return Controllers.Controller_MstLocation.GetAllLocationJSON_forAutoComplete(RequestID);
        }

        [WebMethod]
        public string GetAllLocationToJSON_forAutoComplete(string RequestID)
        {
            return Controllers.Controller_MstLocation.GetAllLocationToJSON_forAutoComplete(RequestID);
        }
        
        [WebMethod]
        public string GetAllLocationJSON(string RequestID, string from_date, string to_date, string search_date, string search_period, string search_all)
        {
            return Controllers.Controller_MstLocation.GetAllLocationJSON(RequestID, from_date, to_date, search_date, search_period, search_all);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_MstLocation.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string SearchAllLocationDetailJSON(string RequestID, string searchText, string location_type)
        {
            return Controllers.Controller_MstLocation.SearchAllLocationDetailJSON(RequestID, searchText, location_type);
        }

        [WebMethod]
        public string SearchStockLocationDetailJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_MstLocation.SearchStockLocationDetailJSON(RequestID, searchText);
        }
        [WebMethod]
        public string SearchStockLocationToDetailJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_MstLocation.SearchStockLocationToDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string SearchPatientLocationDetailJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_MstLocation.SearchPatientLocationDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllLocationJSON_BranchMulti(string RequestID)
        {
            return Controllers.Controller_MstLocation.GetAllLocationJSON_BranchMulti(RequestID);
        }

    }
}
