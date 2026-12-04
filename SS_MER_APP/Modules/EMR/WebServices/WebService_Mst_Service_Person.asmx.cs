using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Mst_Service_Person
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_Mst_Service_Person : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_ServiceTypePersonView> GetAllServiceTypePerson(string serviceperson_id)
        {
            return Controllers.Controller_Mst_ServiceType_Person.GetAllServiceTypePerson(serviceperson_id);
        }
        [WebMethod]
        public string GetAllServiceTypePerson_forAutoComplete(string RequestID, string servicetype_id)
        {
            return Controllers.Controller_Mst_ServiceType_Person.GetAllServiceTypePerson_forAutoComplete( RequestID,  servicetype_id);
        }
        [WebMethod]
        public string GetAllServiceTypePerson(string RequestID, string servicetype_id, string searchText)
        {
            return Controllers.Controller_Mst_ServiceType_Person.GetAllServiceTypePerson( RequestID,  servicetype_id, searchText);
        }
        [WebMethod]
        public Mst_ServiceTypePersonView GetServiceTypePerson(string serviceperson_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Person.GetServiceTypePerson(serviceperson_id, RequestID);
        }

        [WebMethod]
        public string DeleteServiceTypePerson(string serviceperson_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Person.DeleteServiceTypePerson(serviceperson_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveServiceTypePerson(string serviceperson_id, string user_id, string service_type_id, string personid, string price, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Person.SaveServiceTypePerson(serviceperson_id, user_id, service_type_id, personid, price, RequestID);
        }



        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType_Person.do_single_search(search_text, RequestID);
        }
    }
}
