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
    /// Summary description for WebService_FinExpenseSession
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_FinExpenseSession : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Fin_ExpenseSessionView> GetAllExpenseSession(string RequestID)
        {
            return Controller_FinExpenseSession.GetAllExpenseSession(RequestID);
        }

        [WebMethod]
        public Fin_ExpenseSessionView GetExpenseSession(string session_id, string RequestID)
        {
            return Controller_FinExpenseSession.GetExpenseSession(session_id,RequestID);
        }

        [WebMethod]
        public string DeleteExpenseSession(string session_id, string user_id, string RequestID)
        {
            return Controller_FinExpenseSession.DeleteExpenseSession(session_id, user_id,RequestID);
        }

        [WebMethod]
        public string SaveExpenseSession(string session_id, string user_id, string code, string title, string desc, string acc_code, string seq, string search, string RequestID)
        {
            return Controller_FinExpenseSession.SaveExpenseSession(session_id, user_id, code,title,desc,acc_code,seq,search,RequestID);
        }

        [WebMethod]
        public string GetAllExpenseSessionDataJSON(string RequestID)
        {
            return Controller_FinExpenseSession.GetAllExpenseSessionDataJSON(RequestID);
        }
        

        [WebMethod]
        public string GetAllExpenseSessionJSON(string RequestID)
        {
            return Controller_FinExpenseSession.GetAllExpenseSessionJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_FinExpenseSession.do_single_search(search_text,RequestID);
        }
        [WebMethod]
        public string SearchAllSessionDetailJSON(string RequestID, string searchText)
        {
            return Controller_FinExpenseSession.SearchAllSessionDetailJSON(RequestID, searchText);
        }

    }
}
