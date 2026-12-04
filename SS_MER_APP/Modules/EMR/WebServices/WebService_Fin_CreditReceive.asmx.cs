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
    /// Summary description for WebService_Fin_CreditReceive
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_CreditReceive : System.Web.Services.WebService
    {
        /* for get all CreditReceive data  */
        [WebMethod]
        public string GetAllCreditReceiveJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            return Controller_Fin_CreditReceive.GetAllCreditReceiveJSON(RequestID, from_date, to_date, search_period);
        }

        /* for get all Credit Receive data  */       
        [WebMethod]
        public string GetAllCreditReceiveDataJSON(string RequestID)
        {
            return Controller_Fin_CreditReceive.GetAllCreditReceiveDataJSON(RequestID);
        }

        /* for get one Credit Receive data */
        [WebMethod]
        public Fin_CreditReceiveView GetCreditReceive(string receive_id, string RequestID)
        {
            return Controller_Fin_CreditReceive.GetCreditReceive(receive_id,RequestID);
        }

        /* for delete Credit Receive*/
        [WebMethod]
        public string DeleteCreditReceive(string receive_id, string RequestID)
        {
            return Controller_Fin_CreditReceive.DeleteCreditReceive(receive_id,RequestID);
        }

        /* for save Credit Receive */
        [WebMethod]
        public string SaveCreditReceive(
            string receive_id,
            string receive_date,
            string customer_id,
            string voucher_amt,
            string other1,
            string other1_amt,
            string receive_amt,
            string remark,
            string status,
            string RequestID)
        {
            return Controller_Fin_CreditReceive.SaveCreditReceive(receive_id,receive_date,customer_id,voucher_amt,other1,other1_amt,receive_amt,remark, status,RequestID);
        }

        /* for search history*/
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_Fin_CreditReceive.do_single_search(search_text, RequestID);
        }
    }
}
