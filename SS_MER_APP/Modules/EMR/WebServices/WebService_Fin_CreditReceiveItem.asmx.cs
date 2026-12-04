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
    /// Summary description for WebService_Fin_CreditReceiveItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_CreditReceiveItem : System.Web.Services.WebService
    {
        /* for get all Credit Receive data  */
        [WebMethod]
        public string GetCreditReceiveItem(string receive_id, string RequestID)
        {
            return Controller_Fin_CreditReceiveItem.GetCreditReceiveItem(receive_id,RequestID);
        }

        /* for delete Credit Receive*/
        [WebMethod]
        public string DeleteCreditReceiveItem(string receiveitem_id, string RequestID)
        {
            return Controller_Fin_CreditReceiveItem.DeleteCreditReceiveItem(receiveitem_id, RequestID);
        }

        /* for save Credit Receive */
        [WebMethod]
        public string SaveCreditReceiveItem(
            string receiveitem_id,
            string receive_id,
            string ref_id,
            string remain_amt,
            string voucher_amt,
               string deposit_amt,
            string remark,
            string RequestID)
        {
            return Controller_Fin_CreditReceiveItem.SaveCreditReceiveItem(receiveitem_id, receive_id,ref_id, remain_amt,voucher_amt, deposit_amt, remark, RequestID);
        }
    }
}
