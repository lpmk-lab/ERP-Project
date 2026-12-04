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
    /// Summary description for WebService_FinExpense
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_FinExpense : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Fin_ExpenseView> GetAllExpense(string RequestID)
        {
            return Controller_FinExpense.GetAllExpense(RequestID);
        }

        [WebMethod]
        public Fin_ExpenseView GetExpense(string expense_id, string RequestID)
        {
            return Controller_FinExpense.GetExpense(expense_id,RequestID);
        }

        [WebMethod]
        public string DeleteExpense(string expense_id, string user_id, string RequestID)
        {
            return Controller_FinExpense.DeleteExpense(expense_id, user_id,RequestID);
        }

        [WebMethod]
        public  string SaveExpense(string expense_id, string user_id, string code, string expense_on, string desc, string expense_no, string session_id, string operator_id, string customer_id, string supplier_id, string status, string note, string seq, string key, string amount,string RequestID)
        {
            return Controller_FinExpense.SaveExpense(expense_id, user_id,code,expense_on,desc,expense_no,session_id,operator_id,customer_id,supplier_id,status,note,seq,key, amount,RequestID);
        }

        [WebMethod]
        public string GetAllExpenseDataJSON(string RequestID)
        {
            return Controller_FinExpense.GetAllExpenseDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllExpenseJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_FinExpense.GetAllExpenseJSON(RequestID, from_date, to_date,search_date,search_period);
        }
        [WebMethod]
        public string GetAllExpenseJSONBySession(string RequestID, string from_date, string to_date, string session)
        {
            return Controller_FinExpense.GetAllExpenseJSONBySession(RequestID, from_date, to_date, session);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_FinExpense.do_single_search(search_text,RequestID);
        }
    }
}
