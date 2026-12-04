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
    /// Summary description for WebService_INVStoreReceipt
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStoreReceipt : System.Web.Services.WebService
    {
        /* for get all store receive  */
        [WebMethod]
        public string GetAllReceiptJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_INVStoreReceipt.GetAllReceiptJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        /* for get one store receive data */
        [WebMethod]
        public INV_StoreReceiptView GetReceiptDetail(string receipt_id, string RequestID)
        {
            return Controller_INVStoreReceipt.GetReceiptDetail(receipt_id,RequestID);
        }

        /* for delete store receive */
        [WebMethod]
        public string DeleteReceipt(string receipt_id, string user_id, string RequestID)
        {
            return Controller_INVStoreReceipt.DeleteReceipt(receipt_id, user_id,RequestID);
        }

        /* for save store receive */
        [WebMethod]
        public string SaveReceipt(
           string receipt_id,
           string user_id,
           string receipt_no,
           string receipt_on,
           string status,
           string ref_type,
           string ref_id,
           string ref_no,
           string reason,
           string supplier_id,
           string country_id,
           string receipt_by,
           string location_id,
           string remark,
           string RequestID)
        {
            return Controller_INVStoreReceipt.SaveReceipt(receipt_id, user_id,receipt_no,receipt_on,status,ref_type,ref_id,ref_no,reason,supplier_id,country_id,receipt_by, location_id,remark, RequestID);
        }
        
        /* for store receive advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_INVStoreReceipt.do_single_search(search_text,RequestID);
        }
        
        [WebMethod]
        public string GetAllReceiptExpireDataJSON(string RequestID, string receipt_id)
        {
            return Controller_INVStoreReceipt.GetAllReceiptExpireDataJSON(RequestID, receipt_id);
        }
    }
}
