using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVConsignmentItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVConsignmentItem : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllConsignmentItemDataJSON(string cs_id)
        {
            return Controllers.Controller_INVConsignmentItem.GetAllConsignmentItemDataJSON(cs_id);
        }

        [WebMethod]
        public INV_ConsignmentItemView GetConsignmentItem(string cs_item_id, string request_id)
        {
            return Controllers.Controller_INVConsignmentItem.GetConsignmentItem(cs_item_id, request_id);
        }

        [WebMethod]
        public string DeleteConsignmentItem(string cs_item_id, string user_id, string request_id)
        {
            return Controllers.Controller_INVConsignmentItem.DeleteConsignmentItem(cs_item_id, user_id, request_id);
        }

        [WebMethod]
        public string SaveConsignmentItem(string cs_item_id, string user_id, string cs_id, string item_id, string in_qty,string def_qty,string total_qty, string unit_id, string price, string cost, string remark, string request_id)
        {
            return Controllers.Controller_INVConsignmentItem.SaveConsignmentItem(cs_item_id, user_id, cs_id, item_id, in_qty,def_qty,total_qty, unit_id, price, cost, remark, request_id);
        }
    }
}
