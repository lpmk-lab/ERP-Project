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
    /// Summary description for WebService_EMRSocialHistory
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRSocialHistory : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_SocialHistoryView> GetAllSocialHistory(string visit_id)
        {
            return Controller_EMRSocialHistory.GetAllSocialHistory(visit_id);
        }

        [WebMethod]
        public EMR_SocialHistoryView GetSocialHistoryDetail(string social_history_id, string RequestID)
        {
            return Controller_EMRSocialHistory.GetSocialHistoryDetail(social_history_id, RequestID);
        }

        [WebMethod]
        public string DeleteSocialHistory(string social_history_id, string user_id, string RequestID)
        {
            return Controller_EMRSocialHistory.DeleteSocialHistory(social_history_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveSocialHistory(
          string social_history_id,
          string user_id,
          string visit_id,
          string note_on,
          string social_history,
          string RequestID)
        {
            return Controller_EMRSocialHistory.SaveSocialHistory(social_history_id, user_id, visit_id, note_on, social_history,RequestID);
        }

        [WebMethod]
        public string GetAllSocialHistoryDataJSON(string visit_id)
        {
            return Controller_EMRSocialHistory.GetAllSocialHistoryDataJSON( visit_id);
        }

        [WebMethod]
        public string GetAllSocialHistoryJSON(string RequestID)
        {
            return Controller_EMRSocialHistory.GetAllSocialHistoryJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRSocialHistory.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllSocialHistoryDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRSocialHistory.GetAllSocialHistoryDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
