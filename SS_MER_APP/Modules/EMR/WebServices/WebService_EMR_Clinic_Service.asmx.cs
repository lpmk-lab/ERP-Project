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
    /// Summary description for WebService_EMR_Clinic_Service
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Clinic_Service : System.Web.Services.WebService
    {

        [WebMethod]
        public EMR_ClinicServicesView GetClinicServices(string clinic_service_id, string RequestID)
        {
            return Controller_EMR_Clinic_Service.GetClinicServices(clinic_service_id, RequestID);
        }

        [WebMethod]
        public string GetServiceType(string servicetype_id)
        {
            return Controller_EMR_Clinic_Service.GetServiceType(servicetype_id);
        }

        [WebMethod]
        public string GetServicePersonType(string servicetype_id, string service_person_id)
        {
            return Controller_EMR_Clinic_Service.GetServicePersonType(servicetype_id, service_person_id);
        }

        [WebMethod]
        public string DeleteClinicServices(string clinic_service_id, string clinic_id, string user_id, string RequestID)
        {
            return Controller_EMR_Clinic_Service.DeleteClinicServices(clinic_service_id, clinic_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveClinicServices(
            string clinic_service_id,
            string user_id,
            string clinic_id,
            string servicetype_id,
            string price,
            string time,
            string service_person_id,
            string service_type_sub_name,
            string totalcost,
            string service_price,
            string is_service_type_foc,
            string is_service_price_foc,
            string discount_percent,
            string balance_item,
            string disc_amount,
            string RequestID)
        {
            return Controller_EMR_Clinic_Service.SaveClinicServices(
                clinic_service_id,
                user_id,
                clinic_id,
                servicetype_id,
                price,
                time,
                service_person_id,
                service_type_sub_name,
                totalcost,
                service_price,
                is_service_type_foc,
                is_service_price_foc,
                discount_percent,
                balance_item,
                disc_amount,
                RequestID);
        }

        [WebMethod]
        public string GetAllClinicServicesDataJSONbyOrder(string clinic_id, string RequestID)
        {
            return Controller_EMR_Clinic_Service.GetAllClinicServicesDataJSONbyOrder(clinic_id, RequestID);
        }

        [WebMethod]
        public string GetClinicServicesDetailByClinic(string clinic_id, string RequestID)
        {
            return Controller_EMR_Clinic_Service.GetAllClinicServicesDataJSONbyOrder(clinic_id, RequestID);
        }

        [WebMethod]
        public string GetClinicServicesDetailByItemID(string clinic_service_id)
        {
            return Controller_EMR_Clinic_Service.GetClinicServicesDetailByItemID(clinic_service_id);
        }
    }
}
