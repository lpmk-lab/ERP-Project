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
    /// Summary description for WebService_EMR_Payment
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Payment : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_PaymentView> GetAllPayment(string RequestID)
        {
            return Controller_EMR_Payment.GetAllPayment(RequestID);
        }

        [WebMethod]
        public EMR_PaymentView GetPayment(string payment_id, string RequestID)
        {
            return Controller_EMR_Payment.GetPayment(payment_id,RequestID);
        }

        [WebMethod]
        public string DeletePayment(string payment_id, string invoice_id, string user_id, string RequestID)
        {
            return Controller_EMR_Payment.DeletePayment(payment_id, invoice_id, user_id,RequestID);
        }

        [WebMethod]
        public string SavePayment(
            string payment_id,
            string user_id,            
            string invoice_id,           
            string payment_on,         
            string amount,
            string remark,
            string currency,
            string RequestID)
        {
            return Controller_EMR_Payment.SavePayment(payment_id, user_id, invoice_id,payment_on, amount,remark, currency,RequestID);
        }

        [WebMethod]
        public string SearchAllPaymentJSON(string RequestID, string searchText, string invoice_id)
        {
            return Controller_EMR_Payment.SearchAllPaymentJSON(RequestID, searchText, invoice_id);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_Payment.do_single_search(search_text, RequestID);
        }
    }
}
