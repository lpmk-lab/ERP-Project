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
    /// Summary description for WebService_Fin_POItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_POItem : System.Web.Services.WebService
    {

        /* for get all PO item data */
        [WebMethod]
        public string GetAllPOItemDataJSON(string po_id)
        {
            return Controllers.Controller_Fin_POItem.GetAllPOItemDataJSON(po_id);
        }

        /* for get one PO item */
        [WebMethod]
        public Fin_POItemView GetPOItem(string po_item_id, string RequestID)
        {
            return Controllers.Controller_Fin_POItem.GetPOItem(po_item_id, RequestID);
        }

        /* for delete PO item*/
        [WebMethod]
        public string DeletePOItem(string po_item_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Fin_POItem.DeletePOItem(po_item_id, user_id, RequestID);
        }

        /* for save PO item */
        [WebMethod]
        public string SavePOItem(string po_item_id, string user_id, string po_id, string generic_id, string item_id, string po_qty, string unit, string unit_qty, string total_qty, string price, string currency, string total_cost, string remark, string foc_qty, string discount, string discount_percent, string balance_item, string final_price, string RequestID)
        {
            return Controllers.Controller_Fin_POItem.SavePOItem(po_item_id, user_id, po_id, generic_id, item_id, po_qty, unit, unit_qty, total_qty, price, currency, total_cost, remark, foc_qty,discount,discount_percent,balance_item,final_price, RequestID);
        }
    }
}
