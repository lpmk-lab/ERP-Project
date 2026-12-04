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
    /// Summary description for WebService_EMR_Clinic_Item
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Clinic_Item : System.Web.Services.WebService
    {

        [WebMethod]
        public EMR_ClinicItemView GetItem(string item_id, string RequestID)
        {
            return Controller_EMR_Clinic_Item.GetItem(item_id, RequestID);
        }

        [WebMethod]
        public string DeleteClinicItem(string clinic_item_id, string clinic_id, string user_id, string RequestID)
        {
            return Controller_EMR_Clinic_Item.DeleteClinicItem( clinic_item_id,  clinic_id,  user_id,  RequestID);
        }

        [WebMethod]
        public string SaveClinicItem(string clinic_item_id, string user_id, string clinic_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID,string itemExpireSavePackage, string foc_qty, string foc_unit, string is_foc)
        {
            return Controller_EMR_Clinic_Item.SaveClinicItem(clinic_item_id, user_id, clinic_id, item_id, unit_id, price, qty, cost, discount, dis_per, dis_value, remark, totalcost, addby, addon, addtype, unit_qty, total_qty, RequestID, itemExpireSavePackage,foc_qty,foc_unit, is_foc);
        }

        [WebMethod]
        public string GetAllClinicItemDataJSONbyOrder(string clinic_id, string RequestID)
        {
            return Controller_EMR_Clinic_Item.GetAllClinicItemDataJSONbyOrder(clinic_id, RequestID);
        }

        [WebMethod]
        public string GetAllClinicItemDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMR_Clinic_Item.GetAllClinicItemDataJSONbyVisitID(visit_id, RequestID);
        }

        [WebMethod]
        public string GetClinicItemDetailByItemID(string item_id)
        {
            return Controller_EMR_Clinic_Item.GetClinicItemDetailByItemID(item_id);
        }

        [WebMethod]
        public string SaveClinicFee(string user_id, string invoice_id, string useClinicFee)
        {
            return Controller_EMR_Clinic_Item.SaveClinicFee(user_id, invoice_id, useClinicFee);
        }

    }
}
