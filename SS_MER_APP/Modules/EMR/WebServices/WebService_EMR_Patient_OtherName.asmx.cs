using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_Patient_OtherName
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Patient_OtherName : System.Web.Services.WebService
    {
        [WebMethod]
        public string SavePatientOtherName(
     string patient_otherName_id,
      string user_id,
      string patient_id,
      string aliastype,
      string f_name,
      string m_name,
      string l_name,
       string title,
      string RequestID)
        {
            return Controllers.Controller_EMR_Patient_OtherName.SavePatientOtherName
        (patient_otherName_id,
       user_id,
       patient_id,
       aliastype,
       f_name,
       m_name,
       l_name,
       title,
       RequestID);
        }
        [WebMethod]
        public string GetAllPatientOtherNameDataJSONbyPatientID(string patient_id, string RequestID)
        {
            return Controllers.Controller_EMR_Patient_OtherName.GetAllPatientOtherNameDataJSONbyPatientID(patient_id, RequestID);
        }

        [WebMethod]
        public string DeletePatientOtherName(string patient_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_Patient_OtherName.DeletePatientOtherName(patient_id, user_id, RequestID);
        }
    }
}
