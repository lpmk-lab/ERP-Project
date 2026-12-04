using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstItemUnit
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstItemUnit : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_ItemUnitView> GetAllItemUnit(string RequestID)
        {
            return Master.Controllers.Controller_MstItemUnit.GetAllItemUnit(RequestID);
        }
        [WebMethod]
        public  Mst_ItemUnitView GetItemUnit(string unit_id, string RequestID)
        {
            return Master.Controllers.Controller_MstItemUnit.GetItemUnit(unit_id, RequestID);
        }
        [WebMethod]
        public  string DeleteItemUnit(string unit_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstItemUnit.DeleteItemUnit(unit_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveItemUnit(
            string unit_id,
            string user_id,
            string item_id,
            string unit_code,
            string unit_des,
            string unit_qty,
            string unit_price,
            string is_default_unit,
            string remark,

            string RequestID)
        {
            return Master.Controllers.Controller_MstItemUnit.SaveItemUnit(unit_id, user_id, item_id, unit_code, unit_des, unit_qty, unit_price, is_default_unit, remark, RequestID);
        }
        [WebMethod]
        public  string GetAllItemUnitJSON(string RequestID, string item_id)
        {
            return Master.Controllers.Controller_MstItemUnit.GetAllItemUnitJSON(RequestID, item_id);
        }
        [WebMethod]
        public  string do_single_search(string search_text, string RequestID)
        {

            return Master.Controllers.Controller_MstItemUnit.do_single_search(search_text, RequestID);

        }
    }
}
