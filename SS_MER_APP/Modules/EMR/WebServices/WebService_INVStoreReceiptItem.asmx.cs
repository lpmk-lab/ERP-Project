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
    /// Summary description for WebService_INVStoreReceiptItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_INVStoreReceiptItem : System.Web.Services.WebService
    {
        /* for get all store receive item data */
        [WebMethod]
        public string GetAllReceiptItemDataJSON(string receipt_id)
        {
            return Controller_INVStoreReceiptItem.GetAllReceiptItemDataJSON(receipt_id);
        }

        /* for get one store receive item */
        [WebMethod]
        public  INV_StoreReceiptItemView GetReceiptItem(string item_id, string RequestID)
        {
            return Controller_INVStoreReceiptItem.GetReceiptItem(item_id,RequestID);
        }

        /* for delete store receive item*/
        [WebMethod]
        public string DeleteReceiptItem(string receipt_item_id, string user_id, string RequestID)
        {
            return Controller_INVStoreReceiptItem.DeleteReceiptItem(receipt_item_id, user_id, RequestID);
        }

        /* for save stock in item */
        [WebMethod]
        public string SaveReceiptItem(string receipt_item_id, string user_id, string receipt_id, string generic_id,string item_id, string unit_id, string ref_qty, string receipt_qty, string unit_qty, string total_qty, string location_id, string remark, string RequestID)
        {
            return Controller_INVStoreReceiptItem.SaveReceiptItem(receipt_item_id, user_id, receipt_id, generic_id,item_id, unit_id,ref_qty, receipt_qty, unit_qty,total_qty, location_id,remark,RequestID);
        }

        [WebMethod]
        public  string ReceiveAllItems(string receipt_id, string request_id)
        {
            return Controller_INVStoreReceiptItem.ReceiveAllItems(receipt_id, request_id);
        }
    }
}
