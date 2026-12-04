using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_InPatientService
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_InPatientService : System.Web.Services.WebService
    {

        /* for get all OT Service data  */
        [WebMethod]
        public EMR_InPatientServiceView GetInpatientServices(string inpatient_service_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientService.GetInpatientServices(inpatient_service_id, RequestID);
        }

        /* for get all OT Service data  */
        [WebMethod]
        public string GetAllInPatientServicesDataJSONbyOT(string inpatient_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientService.GetAllInPatientServicesDataJSONbyOT(inpatient_id, RequestID);
        }

        /* for get all OT Service data  atuto complete*/
        [WebMethod]
        public string GetAllInPatientServicesDataJSONbyComplete(string inpatient_id, string RequestID, string searchText)
        {
            return Controllers.Controller_EMR_InpatientService.GetAllInPatientServicesDataJSONbyComplete(inpatient_id, RequestID, searchText);
        }

        /* for get all OT Service data  atuto complete*/
        [WebMethod]
        public string GetInpatientServicesDetailByItemID(string inpatient_service_id)
        {
            return Controllers.Controller_EMR_InpatientService.GetInpatientServicesDetailByItemID(inpatient_service_id);
        }

        /* for delete OT Service*/
        [WebMethod]
        public string DeleteInPatientServices(string inpatient_service_id, string inpatient_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientService.DeleteInPatientServices(inpatient_service_id, inpatient_id, user_id, RequestID);
        }

        /* for save OT Service*/
        [WebMethod]
        public string SaveInpatientServices(string inpatient_service_id, string user_id, string inpatient_id, string servicetype_id, string price, string time, string service_person_id, string service_type_sub_name, string totalcost, string service_price, string RequestID, string Is_STFOC, string Is_SPFOC, string discount_percent, string balance_item, string disc_amount)
        {
            return Controllers.Controller_EMR_InpatientService.SaveInpatientServices(inpatient_service_id, user_id, inpatient_id, servicetype_id, price, time, service_person_id, service_type_sub_name, totalcost, service_price, RequestID, Is_STFOC, Is_SPFOC, discount_percent, balance_item, disc_amount);
        }
    }
}
