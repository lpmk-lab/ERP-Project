using SS_MER_APP.Modules.EMR.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Fin_CreditPaidItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_CreditPaidItem : System.Web.Services.WebService
    {
        /* for get all Credit Paid data  */
        [WebMethod]
        public string GetCreditPaidItem(string paid_id, string RequestID)
        {
            return Controller_Fin_CreditPaidItem.GetCreditPaidItem(paid_id, RequestID);
        }

        /* for delete Credit Paid*/
        [WebMethod]
        public string DeleteCreditPaidItem(string paiditem_id, string RequestID)
        {
            return Controller_Fin_CreditPaidItem.DeleteCreditPaidItem(paiditem_id, RequestID);
        }

        /* for save Credit Paid */
        [WebMethod]
        public string SaveCreditPaidItem(
            string paiditem_id,
            string paid_id,
            string ref_id,
            string remain_amt,
            string voucher_amt,
            string remark,
            string RequestID)
        {
            return Controller_Fin_CreditPaidItem.SaveCreditPaidItem(paiditem_id, paid_id, ref_id,remain_amt, voucher_amt, remark, RequestID);
        }

    }
}
