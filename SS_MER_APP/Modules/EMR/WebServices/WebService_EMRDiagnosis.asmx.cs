using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRDiagnosis
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRDiagnosis : System.Web.Services.WebService
    {
        [WebMethod]
        public  List<EMR_DiagnosisView> GetAllDiagnosis(string visit_id)
        {
            return Controller_EMRDiagnosis.GetAllDiagnosis(visit_id);
        }

        [WebMethod]
        public EMR_DiagnosisView GetDiagnosisDetail(string diagnosis_id, string RequestID)
        {
            return Controller_EMRDiagnosis.GetDiagnosisDetail(diagnosis_id, RequestID);
        }

        [WebMethod]
        public string DeleteDiagnosis(string diagnosis_id, string user_id, string RequestID)
        {
            return Controller_EMRDiagnosis.DeleteDiagnosis(diagnosis_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveDiagnosis(
          string diagnosis_id,
          string user_id,
          string visit_id,
          string note_on,
          string note,
          string RequestID)
        {
            return Controller_EMRDiagnosis.SaveDiagnosis(diagnosis_id, user_id, visit_id, note_on, note, RequestID);
        }

        [WebMethod]
        public string GetAllDiagnosisDataJSON(string visit_id)
        {
            return Controller_EMRDiagnosis.GetAllDiagnosisDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllDiagnosisJSON(string RequestID)
        {
            return Controller_EMRDiagnosis.GetAllDiagnosisJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRDiagnosis.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllDiagnosisDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRDiagnosis.GetAllDiagnosisDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
