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
    /// Summary description for WebService_INVLocationMoveItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_INVLocationMoveItem : System.Web.Services.WebService
    {
        [WebMethod]
        public string DeleteLocationMoveItem(string stockMove_item_id, string user_id, string RequestID)
        {
            return Controllers.Controller_INVLocationMoveItem.DeleteLocationMoveItem(stockMove_item_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveLocationMoveItem(string stockMove_item_id, string user_id, string locationMove_id,string generic_id, string item_id, string move_qty, string unit, string unit_qty, string total_qty, string remark, string RequestID,string itemExpireSavePackage)
        {
            return Controllers.Controller_INVLocationMoveItem.SaveLocationMoveItem(stockMove_item_id, user_id,locationMove_id, generic_id,item_id, move_qty,unit,unit_qty,total_qty,remark, RequestID, itemExpireSavePackage);
        }

        [WebMethod]
        public INV_LocationMoveItemView GetItem(string item_id, string RequestID)
        {
            return Controllers.Controller_INVLocationMoveItem.GetItem(item_id, RequestID);
        }

        [WebMethod]
        public string GetAllLocationMoveItemDataJSON(string locationMove_id, string RequestID)
        {
            return Controllers.Controller_INVLocationMoveItem.GetAllLocationMoveItemDataJSON(locationMove_id,RequestID);
        }
    }
}
