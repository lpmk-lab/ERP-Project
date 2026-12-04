using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_Mst_ServiceType
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Webservice_Mst_ServiceType : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_ServiceTypeView> GetAllServiceType(string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.GetAllServiceType(RequestID);
        }

        [WebMethod]
        public Mst_ServiceTypeView GetServiceType(string service_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.GetServiceType(service_id, RequestID);
        }

        [WebMethod]
        public string DeleteServiceType(string service_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.DeleteServiceType(service_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveServiceType(string service_id, string user_id, string servicename, string service_price, string is_show_voucher,string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.SaveServiceType( service_id, user_id, servicename, service_price, is_show_voucher, RequestID);
        }

        [WebMethod]
        public string GetAllServiceTypeDataJSON(string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.GetAllServiceTypeDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllServiceTypeJSON(string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.GetAllServiceTypeJSON(RequestID);
        }

        //[WebMethod]
        //public string SearchAllDoctorDataJSON(string RequestID, string searchText, string speciality_id)
        //{
        //    return Controllers.Mst_Controller_Mst_ServiceType.SearchAllDoctorDataJSON(RequestID, searchText, speciality_id);
        //}

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Mst_ServiceType.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetAllServiceDataJSONAutoComplete(string RequestID, string searchText)
        {
            return Controllers.Controller_Mst_ServiceType.GetAllServiceDataJSONAutoComplete(RequestID, searchText);
        }
    }
}
