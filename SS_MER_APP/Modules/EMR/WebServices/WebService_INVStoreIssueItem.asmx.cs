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
    /// Summary description for WebService_INVStoreIssueItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStoreIssueItem : System.Web.Services.WebService
    {
        /* for get all issue item data */
        [WebMethod]
        public string GetAllIssueItemDataJSON(string issue_id, string RequestID)
        {
            return Controller_INVStoreIssueItem.GetAllIssueItemDataJSON(issue_id, RequestID);
        }

        /* for get one issue item */
        [WebMethod]
        public INV_StoreIssueItemView GetItem(string item_id, string ref_id, string RequestID)
        {
            return Controller_INVStoreIssueItem.GetItem(item_id, ref_id, RequestID);
        }

        /* for save issue item */
        [WebMethod]
        public string SaveIssueItem(string issue_item_id, string refId, string user_id, string issue_id, string generic_id, string item_id,string issue_qty, string issue_barcode, string issue_uom, string unit_qty, string total_qty, string remark, string RequestID)
        {
            return Controller_INVStoreIssueItem.SaveIssueItem(issue_item_id, refId,user_id, issue_id, generic_id, item_id, issue_qty, issue_barcode, issue_uom, unit_qty, total_qty, remark, RequestID);
        }           
    }
}
