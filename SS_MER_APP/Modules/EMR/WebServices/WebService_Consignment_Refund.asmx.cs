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
    /// Summary description for WebService_Fin_Consignment_Refund
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Consignment_Refund : System.Web.Services.WebService
    {
        [WebMethod]
        public string SaveConsignmentRefund(
            string con_refund_id,
            string start_day,
            string end_day,
            string voucher_date,
            string supplier_id,
            string amt,
            string remark,
            string status,
            string RequestID)
        {
            return Controller_Fin_Consignment_Refund.SaveConsignmentRefund(con_refund_id, start_day, end_day,voucher_date, supplier_id, amt, remark, status, RequestID);
        }
        
        [WebMethod]
        public Fin_ConsignmentRefundView GetConRefund(string con_refund_id, string RequestID)
        {
            return Controller_Fin_Consignment_Refund.GetConRefund(con_refund_id, RequestID);
        }

        [WebMethod]
        public string DeleteConRefund(string con_refund_id, string user_id, string RequestID)
        {
            return Controller_Fin_Consignment_Refund.DeleteConRefund(con_refund_id, user_id, RequestID);
        }
        [WebMethod]
        public string  GetAllConsignmentRefundJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_Fin_Consignment_Refund.GetAllConsignmentRefundJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_Fin_Consignment_Refund.do_single_search(search_text, RequestID);
        }
    }
}
