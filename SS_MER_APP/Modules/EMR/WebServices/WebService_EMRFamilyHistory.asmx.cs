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
    /// Summary description for WebService_EMRFamilyHistory
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRFamilyHistory : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_FamilyHistoryView> GetAllFamilyHistory(string visit_id)
        {
            return Controller_EMRFamilyHistory.GetAllFamilyHistory(visit_id);
        }

        [WebMethod]
        public EMR_FamilyHistoryView GetFamilyHistoryDetail(string fam_history_id, string RequestID)
        {
            return Controller_EMRFamilyHistory.GetFamilyHistoryDetail(fam_history_id, RequestID);
        }

        [WebMethod]
        public string DeleteFamilyHistory(string fam_history_id, string user_id, string RequestID)
        {
            return Controller_EMRFamilyHistory.DeleteFamilyHistory(fam_history_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveFamilyHistory(
          string fam_history_id,
          string user_id,
          string visit_id,
          string note_on,
          string fam_history,
          string RequestID)
        {
            return Controller_EMRFamilyHistory.SaveFamilyHistory(fam_history_id, user_id, visit_id, note_on, fam_history, RequestID);
        }

        [WebMethod]
        public string GetAllFamilyHistoryDataJSON(string visit_id)
        {
            return Controller_EMRFamilyHistory.GetAllFamilyHistoryDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllFamilyHistoryJSON(string RequestID)
        {
            return Controller_EMRFamilyHistory.GetAllFamilyHistoryJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRFamilyHistory.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllFamilyHistoryDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRFamilyHistory.GetAllFamilyHistoryDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
