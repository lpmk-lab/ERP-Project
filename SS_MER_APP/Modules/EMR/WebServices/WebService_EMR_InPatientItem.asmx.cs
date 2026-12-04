using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_InPatientItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_InPatientItem : System.Web.Services.WebService
    {
        [WebMethod]
        public EMR_InPatientItemView GetItem(string item_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientItem.GetItem(item_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllInPatientItemDataJSONbyOrder(string Inpatient_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientItem.GetAllInPatientItemDataJSONbyOrder(Inpatient_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllInPatientItemDataJSONbyOTID(string Inpatient_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientItem.GetAllInPatientItemDataJSONbyOTID(Inpatient_id, RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetInPatientItemDetailByItemID(string item_id)
        {
            return Controllers.Controller_EMR_InpatientItem.GetInPatientItemDetailByItemID(item_id);
        }

        /* for delete OT data  */
        [WebMethod]
        public string DeleteInPatientItem(string Inpatient_item_id, string Inpatient_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_InpatientItem.DeleteInPatientItem(Inpatient_item_id, Inpatient_id, user_id, RequestID);
        }

        /* for Save OT data  */
        [WebMethod]
        public string SaveInPatientItem(string Inpatient_item_id, string user_id, string Inpatient_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID,string itemExpireSavePackage, string foc_qty, string foc_unit, string is_foc)
        {
            return Controllers.Controller_EMR_InpatientItem.SaveInPatientItem(Inpatient_item_id, user_id, Inpatient_id, item_id, unit_id, price, qty, cost, discount, dis_per, dis_value, remark, totalcost, addby, addon, addtype, unit_qty, total_qty, RequestID, itemExpireSavePackage,  foc_qty,  foc_unit, is_foc);
        }
    }
}
