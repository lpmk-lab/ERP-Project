using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_Patient_ID
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Patient_ID : System.Web.Services.WebService
    {

        [WebMethod]
        public string SavePatientID(
               string patient_ID_id,
      string user_id,
      string patient_id,
      string id_no,
      string id_type,
      string active_from,
      string active_to,
      string RequestID)
        {
            return Controllers.ContController_EMR_Patient_ID.SavePatientID    
        ( patient_ID_id,
       user_id,
       patient_id,
       id_no,
       id_type,
       active_from,
       active_to,
       RequestID);
        }
        [WebMethod]
        public string GetAllPatientIDDataJSONbyPatientID(string visit_id, string RequestID)
        {
            return Controllers.ContController_EMR_Patient_ID.GetAllPatientIDDataJSONbyPatientID(visit_id, RequestID);
        }

        [WebMethod]
        public string DeletePatientID(string patient_id, string user_id, string RequestID)
        {
            return Controllers.ContController_EMR_Patient_ID.DeletePatientID(patient_id, user_id, RequestID);
        }
    }
}
