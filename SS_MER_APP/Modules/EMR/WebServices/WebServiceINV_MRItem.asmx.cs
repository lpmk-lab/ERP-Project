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
    /// Summary description for WebServiceINV_MRItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebServiceINV_MRItem : System.Web.Services.WebService
    {
        /* for get all MR item data */
        [WebMethod]
        public string GetAllMRItemDataJSON(string mr_id)
        {
            return Controller_INV_MRItem.GetAllMRItemDataJSON(mr_id);
        }

        /* for get one MR item */
        [WebMethod]
        public INV_MRItemView GetItem(string item_id, string RequestID)
        {
            return Controller_INV_MRItem.GetItem(item_id, RequestID);
        }

        /* for delete MR item*/
        [WebMethod]
        public string DeleteMRItem(string mritem_id, string user_id, string RequestID)
        {
            return Controller_INV_MRItem.DeleteMRItem(mritem_id, user_id, RequestID);
        }

        /* for save MR item */
        [WebMethod]
        public string SaveMRItem(string mritem_id, string user_id, string mr_id, string generic_id, string item_id, string request_qty, string unit,string issue_qty, string remain_qty, string total_remain, string remark, string RequestID)
        {
            return Controller_INV_MRItem.SaveMRItem(mritem_id, user_id, mr_id, generic_id, item_id, request_qty, unit, issue_qty, remain_qty, total_remain, remark,RequestID);
        }
    }
}
