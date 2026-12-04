using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRInvoiceItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRSaleReturn : System.Web.Services.WebService
    {

        [WebMethod]
        public string SaveSaleReturn(
            string return_id,
            string user_id,
            string return_no,
            string return_date,
            string status,
            string invoice_id,
            string invoice_no,
            string reason,
            string supplier_id,
            string receive_by,
            string location_id,
            string remark,
            string return_amount,
            string discount,
            string refund_amount,
            string RequestID)
        {
            return Controllers.Controller_FinSaleReturn.SaveSaleReturn(return_id,
                user_id,
                return_no,
                return_date,
                status,
                invoice_id,
                invoice_no,
                reason,
                supplier_id,
                receive_by,
                location_id,
                remark,
                return_amount,
                discount,
                refund_amount,
                RequestID);
        }

        [WebMethod]
        public string GetAllSaleReturnDataJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            return Controllers.Controller_FinSaleReturn.GetAllSaleReturnDataJSON(RequestID, from_date, to_date, search_period);
        }

        [WebMethod]
        public Fin_SaleReturnView GetSaleReturnDetail(string return_id, string RequestID)
        {
            return Controllers.Controller_FinSaleReturn.GetSaleReturnDetail(return_id, RequestID);
        }

        [WebMethod]
        public string DeleteSaleReturn(string return_id, string request_id)
        {
            return Controllers.Controller_FinSaleReturn.DeleteSaleReturn(return_id, request_id);
        }
    }
}
