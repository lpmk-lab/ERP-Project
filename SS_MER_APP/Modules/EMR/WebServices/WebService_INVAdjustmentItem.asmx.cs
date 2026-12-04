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
    /// Summary description for WebService_INVAdjustmentItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVAdjustmentItem : System.Web.Services.WebService
    {   /* for get all stock adjustement item data */
        [WebMethod]
        public string GetAllAdjustmentItemDataJSON(string adjustment_id)
        {
            return Controller_INVAdjustmentItem.GetAllAdjustmentItemDataJSON(adjustment_id);
        }

        /* for get one stock adjustement item */
        [WebMethod]
        public INV_AdjustmentItemView GetItem(string item_id, string RequestID)
        {
            return Controller_INVAdjustmentItem.GetItem(item_id, RequestID);
        }

        /* for delete stock adjustement item*/
        [WebMethod]
        public string DeleteAdjustmentItem(string adjustment_item_id, string user_id, string RequestID)
        {
            return Controller_INVAdjustmentItem.DeleteAdjustmentItem(adjustment_item_id, user_id, RequestID);
        }

        /* for save stock adjustement item */
        [WebMethod]
        public string SaveAdjustmentItem(string adjustment_item_id, string user_id, string adjustment_id, string item_id, string actual_qty, string system_qty, string adjust_qty, string remark, string RequestID)
        {
            return Controller_INVAdjustmentItem.SaveAdjustmentItem(adjustment_item_id, user_id, adjustment_id,item_id,actual_qty,system_qty,adjust_qty,remark,RequestID);
        }     
    }
}
