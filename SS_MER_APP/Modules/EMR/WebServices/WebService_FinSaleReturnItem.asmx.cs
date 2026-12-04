using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_FinSaleReturnItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_FinSaleReturnItem : System.Web.Services.WebService
    {

        [WebMethod]
        public string SaveSaleReturnItem(
            string return_item_id,
            string user_id,
            string return_id,
            string item_id,
            string unit_id,
            string status,
            string take_qty,
            string return_qty,
            string total_qty,
            string fromlocation_id,
            string tolocation_id,
            string remark,
            string price,
            string total_cost,
            string RequestID
            )
        {
            return Controllers.Controller_FinSaleReturnItem.SaveSaleReturnItem(return_item_id, user_id, return_id, item_id, unit_id, status, take_qty, return_qty, total_qty, fromlocation_id, tolocation_id, remark, price,total_cost, RequestID);
        }

        [WebMethod]
        public string GetAllInvoiceItemDataJSONbyInvNo(string invoice_no, string RequestID,string return_id)
        {
            return Controllers.Controller_FinSaleReturnItem.GetAllInvoiceItemDataJSONbyInvNo(invoice_no, RequestID, return_id);
        }

        [WebMethod]
        public Fin_SaleReturnItemView GetReturnItemDetail(string item_id, string RequestID)
        {
            return Controllers.Controller_FinSaleReturnItem.GetReturnItemDetail(item_id, RequestID);
        }

        [WebMethod]
        public string GetSaleReturnItemsDataJSON(string return_id)
        {
            return Controllers.Controller_FinSaleReturnItem.GetSaleReturnItemsDataJSON(return_id);
        }

        [WebMethod]
        public string DeleteSaleReturnItem(string return_item_id, string request_id)
        {
            return Controllers.Controller_FinSaleReturnItem.DeleteSaleReturnItem(return_item_id, request_id);
        }
    }
}
