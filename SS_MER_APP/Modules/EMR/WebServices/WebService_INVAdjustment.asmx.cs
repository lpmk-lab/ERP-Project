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
    /// Summary description for WebService_INVAdjustment
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVAdjustment : System.Web.Services.WebService
    {
        /* for get all stock in adjustment  */
        [WebMethod]
        public string GetAllAdjustmentJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_INVAdjustment.GetAllAdjustmentJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        /* for get one stock adjustment data */
        [WebMethod]
        public INV_AdjustmentView GetAdjustmentDetail(string adjustment_id, string RequestID)
        {
            return Controller_INVAdjustment.GetAdjustmentDetail(adjustment_id,RequestID);
        }

        /* for delete stock adjustment*/
        [WebMethod]
        public string DeleteAdjustment(string adjustment_id, string user_id, string RequestID)
        {
            return Controller_INVAdjustment.DeleteAdjustment(adjustment_id, user_id,RequestID);
        }

        /* for save stock adjustment */
        [WebMethod]
        public string SaveAdjustment(
           string adjustment_id,
           string user_id,
           string adjustment_no,
           string adjustment_on,
           string location_id,
           string remark,
           string RequestID)
        {
            return Controller_INVAdjustment.SaveAdjustment(adjustment_id, user_id,adjustment_no,adjustment_on,location_id,remark,RequestID);
        }

        /* for load adjustment item*/
        [WebMethod]
        public string Load_Adjustment_item_list(string adjustment_id, string show_adjusted_stock)
        {
            return Controller_INVAdjustment.Load_Adjustment_item_list(adjustment_id, show_adjusted_stock);
        }

        /* for stock adjustment advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_INVAdjustment.do_single_search(search_text,RequestID);
        }
    }
}
