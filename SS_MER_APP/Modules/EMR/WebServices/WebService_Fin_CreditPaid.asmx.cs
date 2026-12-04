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
    /// Summary description for WebService_Fin_CreditPaid
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_CreditPaid : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllCreditPaidJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            return Controller_Fin_CreditPaid.GetAllCreditPaidJSON(RequestID, from_date, to_date, search_period);
        }

        [WebMethod]
        public Fin_CreditPaidView GetCreditPaid(string paid_id, string RequestID)
        {
            return Controller_Fin_CreditPaid.GetCreditPaid(paid_id, RequestID);
        }

        [WebMethod]
        public string SaveCreditPaid(
            string paid_id,
            string paid_date,
            string supplier_id,
            string voucher_amt,
            string other1,
            string other1_amt,
            string paid_amt,
            string remark,
            string status,
            string RequestID)
        {
            return Controller_Fin_CreditPaid.SaveCreditPaid(paid_id, paid_date, supplier_id, voucher_amt, other1, other1_amt, paid_amt, remark, status, RequestID);
        }

        [WebMethod]
        public string DeleteCreditPaid(string paid_id, string RequestID)
        {
            return Controller_Fin_CreditPaid.DeleteCreditPaid(paid_id, RequestID);
        }

        /* for search history*/
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_Fin_CreditPaid.do_single_search(search_text, RequestID);
        }
    }
}
