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
    /// Summary description for WebService_EMR_OTItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_OTItem : System.Web.Services.WebService
    {
        /* for get all OT Item data  */
        [WebMethod]
        public EMR_OTItemView GetItem(string item_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTItem.GetItem(item_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllOTItemDataJSONbyOrder(string ot_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTItem.GetAllOTItemDataJSONbyOrder(ot_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllOTItemDataJSONbyOTID(string ot_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTItem.GetAllOTItemDataJSONbyOTID(ot_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetOTItemDetailByItemID(string item_id)
        {
            return Controllers.Controller_EMR_OTItem.GetOTItemDetailByItemID(item_id);
        }

        /* for delete OT data  */
        [WebMethod]
        public string DeleteOTItem(string ot_item_id, string ot_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTItem.DeleteOTItem(ot_item_id, ot_id, user_id,RequestID);
        }

        /* for Save OT data  */
        [WebMethod]
        public string SaveOTItem(string ot_item_id, string user_id, string ot_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string itemExpireSavePackage, string RequestID)
        {
            return Controllers.Controller_EMR_OTItem.SaveOTItem(ot_item_id,user_id,ot_id, item_id, unit_id,price,qty,cost,discount,dis_per,dis_value,remark,totalcost,addby, addon,addtype,unit_qty,total_qty, itemExpireSavePackage, RequestID);
        }
    }
}
