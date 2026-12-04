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
    /// Summary description for WebService_FinIncomeSession
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_FinIncomeSession : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Fin_IncomeSessionView> GetAllIncomeSession(string RequestID)
        {
            return Controller_FinIncomeSession.GetAllIncomeSession(RequestID);
        }

        [WebMethod]
        public Fin_IncomeSessionView GetIncomeSession(string session_id, string RequestID)
        {
            return Controller_FinIncomeSession.GetIncomeSession(session_id, RequestID);
        }

        [WebMethod]
        public string DeleteIncomeSession(string session_id, string user_id, string RequestID)
        {
            return Controller_FinIncomeSession.DeleteIncomeSession(session_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveIncomeSession(string session_id, string user_id, string code, string title, string desc, string acc_code, string seq, string search, string RequestID)
        {
            return Controller_FinIncomeSession.SaveIncomeSession(session_id, user_id, code, title, desc, acc_code, seq, search, RequestID);
        }

        [WebMethod]
        public string GetAllIncomeSessionDataJSON(string RequestID)
        {
            return Controller_FinIncomeSession.GetAllIncomeSessionDataJSON(RequestID);
        }


        [WebMethod]
        public string GetAllIncomeSessionJSON(string RequestID)
        {
            return Controller_FinIncomeSession.GetAllIncomeSessionJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_FinIncomeSession.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string SearchAllSessionDetailJSON(string RequestID, string searchText)
        {
            return Controller_FinIncomeSession.SearchAllSessionDetailJSON(RequestID, searchText);
        }
    }
}
