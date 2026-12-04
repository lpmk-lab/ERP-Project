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
    /// Summary description for WebService_EMRPastMedicalHistory
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRPastMedicalHistory : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_PastMedicalHistoryView> GetAllPastMedicalHistory(string visit_id)
        {
            return Controller_EMRPastMedicalHistory.GetAllPastMedicalHistory(visit_id);
        }

        [WebMethod]
        public EMR_PastMedicalHistoryView GetPastMedicalHistoryDetail(string past_history_id, string RequestID)
        {
            return Controller_EMRPastMedicalHistory.GetPastMedicalHistoryDetail(past_history_id, RequestID);
        }

        [WebMethod]
        public string DeletePastMedicalHistory(string past_history_id, string user_id, string RequestID)
        {
            return Controller_EMRPastMedicalHistory.DeletePastMedicalHistory(past_history_id, user_id, RequestID);
        }

        [WebMethod]
        public string SavePastMedicalHistory(
          string past_history_id,
          string user_id,
          string visit_id,
          string note_on,
          string history,
          string RequestID)
        {
            return Controller_EMRPastMedicalHistory.SavePastMedicalHistory(past_history_id, user_id, visit_id, note_on, history, RequestID);
        }

        [WebMethod]
        public string GetAllPastMedicalHistoryDataJSON(string visit_id)
        {
            return Controller_EMRPastMedicalHistory.GetAllPastMedicalHistoryDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllPastMedicalHistoryJSON(string RequestID)
        {
            return Controller_EMRPastMedicalHistory.GetAllPastMedicalHistoryJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRPastMedicalHistory.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllPastMedicalHistoryDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRPastMedicalHistory.GetAllPastMedicalHistoryDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
