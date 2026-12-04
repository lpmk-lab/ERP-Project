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
    /// Summary description for WebService_EMRInvoiceItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_EMRInvoiceItem : System.Web.Services.WebService
    {
        [WebMethod]
        public EMR_InvoiceItemView GetItem(string item_id, string RequestID)
        {
            return Controller_EMRInvoiceItem.GetItem(item_id, RequestID);
        }

        [WebMethod]
        public string DeleteInvoiceItem(string invoice_item_id,string invoice_id, string user_id, string RequestID)
        {
            return Controller_EMRInvoiceItem.DeleteInvoiceItem(invoice_item_id, invoice_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveInvoiceItem(string invoice_item_id, string user_id, string invoice_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID,string itemExpireSavePackage, string isNotIncentive, string foc_qty, string foc_unit, string is_foc,string isLuckydraw,string locationId,string comPercent, string comAmt)
        {
            return Controller_EMRInvoiceItem.SaveInvoiceItem(invoice_item_id, user_id,invoice_id,item_id,unit_id,price,qty,cost,discount,dis_per,dis_value,remark,totalcost,addby,addon,addtype, unit_qty, total_qty, RequestID, itemExpireSavePackage, isNotIncentive, foc_qty,  foc_unit, is_foc, isLuckydraw, locationId, comPercent,comAmt);
        }

        [WebMethod]
        public string SaveClinicFee(string user_id, string invoice_id,string useClinicFee)
        {
            return Controller_EMRInvoiceItem.SaveClinicFee(user_id,invoice_id, useClinicFee);
        }
        [WebMethod]
        public string SaveInvoiceResultItem(string ResultID, string user_id, string Result, string Reference,string isNotIncentive)
        {
            return Controller_EMRInvoiceItem.SaveInvoiceResultItem( ResultID,  user_id,  Result, Reference, isNotIncentive);
        }

        [WebMethod]
        public string GetAllInvoiceItemDataJSONbyOrder(string invoice_id, string RequestID)
        {
            return Controller_EMRInvoiceItem.GetAllInvoiceItemDataJSONbyOrder(invoice_id, RequestID);
        }
        [WebMethod]
        public string GetAllInvoiceResultDataJSONbyOrder(string invoice_id, string RequestID)
        {
            return Controller_EMRInvoiceItem.GetAllInvoiceResultDataJSONbyOrder(invoice_id, RequestID);
        }

        [WebMethod]
        public string GetAllInvoiceItemDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRInvoiceItem.GetAllInvoiceItemDataJSONbyVisitID(visit_id, RequestID);
        }
       
        [WebMethod]
        public string GetInvoiceItemDetailByItemID(string item_id)
        {
            return Controller_EMRInvoiceItem.GetInvoiceItemDetailByItemID(item_id);
        }
    }
}
