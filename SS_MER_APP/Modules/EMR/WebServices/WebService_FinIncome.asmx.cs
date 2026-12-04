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
    /// Summary description for WebService_FinIncome
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_FinIncome : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Fin_IncomeView> GetAllIncome(string RequestID)
        {
            return Controller_FinIncome.GetAllIncome(RequestID);
        }

        [WebMethod]
        public Fin_IncomeView GetIncome(string income_id, string RequestID)
        {
            return Controller_FinIncome.GetIncome(income_id, RequestID);
        }

        [WebMethod]
        public string DeleteIncome(string income_id, string user_id, string RequestID)
        {
            return Controller_FinIncome.DeleteIncome(income_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveIncome(string income_id, string user_id, string code, string income_on, string desc, string income_no, string session_id, string operator_id, string customer_id, string supplier_id, string status, string note, string seq, string key, string amount,string RequestID)
        { 
            return Controller_FinIncome.SaveIncome(income_id, user_id, code, income_on, desc, income_no, session_id, operator_id, customer_id, supplier_id, status, note, seq, key, amount,RequestID);
        }

        [WebMethod]
        public string GetAllIncomeDataJSON(string RequestID)
        {
            return Controller_FinIncome.GetAllIncomeDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllIncomeJSON(string RequestID)
        {
            return Controller_FinIncome.GetAllIncomeJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_FinIncome.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllIncomeJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_FinIncome.GetAllIncomeJSON(RequestID, from_date, to_date, search_date, search_period);
        }
        [WebMethod]
        public string GetAllIncomeBySessionJSON(string RequestID, string from_date, string to_date, string session)
        {
            return Controller_FinIncome.GetAllIncomeBySessionJSON(RequestID, from_date, to_date, session);
        }
        [WebMethod]
        public string GetAllAdjustIncomeBySessionJSON(string RequestID, string from_date, string to_date, string session)
        {
            return Controller_FinIncome.GetAllAdjustIncomeBySessionJSON(RequestID, from_date, to_date, session);
        }
    }
}
