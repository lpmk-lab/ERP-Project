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
    /// Summary description for WebService_Fin_PO
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_PO : System.Web.Services.WebService
    {

        /* for get all PO data  */
        [WebMethod]
        public string GetAllPOJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            return Controller_Fin_PO.GetAllPOJSON(RequestID, from_date, to_date, search_period);
        }
        [WebMethod]
        public string GetAllPOItemJSON(string RequestID, string from_date, string to_date, string ItemID, string SupplierID)
        {
            return Controller_Fin_PO.GetAllPOItemJSON(RequestID, from_date, to_date, ItemID, SupplierID);
        }

        /* for get all PO data  */
        [WebMethod]
        public string GetAllPODataJSON(string RequestID)
        {
            return Controller_Fin_PO.GetAllPODataJSON(RequestID);
        }

        /* for get one PO data */
        [WebMethod]
        public Fin_POView GetPO(string po_id, string RequestID)
        {
            return Controller_Fin_PO.GetPO(po_id, RequestID);
        }

        /* for delete PO*/
        [WebMethod]
        public string DeletePO(string po_id, string RequestID)
        {
            return Controller_Fin_PO.DeletePO(po_id, RequestID);
        }

        /* for save PO */
        [WebMethod]
        public string SavePO(
            string po_id,
            string po_date,
            string CreditDueDate,
            string DueDate,
            string supplier_id,
            string InternalPONo,
            string Status,
            string Type,
            string TotalItemCost,
            string Other1Title,
            string Other1Amount,
            string Other2Title,
            string Other2Amount,
            string Currency,
            string TotalCost,
            string CommercialTaxPercent,
            string CommercialTax,
            string TotalDiscountPercent,
            string TotalDiscount,
            string VoucherPayAmount,
            string CreditPaidAmount,
            string Balance,
            string PaymentStatus,
            string remark,
            string approve_by,
            string customer_id,
            string RequestID)
        {
            return Controller_Fin_PO.SavePO(
             po_id,
             po_date,
             CreditDueDate,
             DueDate,
             supplier_id,
             InternalPONo,
             Status,
             Type,
             TotalItemCost,
             Other1Title,
             Other1Amount,
             Other2Title,
             Other2Amount,
             Currency,
             TotalCost,
            CommercialTaxPercent,
             CommercialTax,
             TotalDiscountPercent,
             TotalDiscount,
             VoucherPayAmount,
             CreditPaidAmount,
             Balance,
             PaymentStatus,
             remark,
             approve_by,
             customer_id,
             RequestID);
        }

        /* for PO advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_Fin_PO.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string SearchAllCreditPaidJSON(string RequestID, string searchText, string supplier_id)
        {
            return Controller_Fin_PO.SearchAllCreditPaidJSON(RequestID, searchText, supplier_id);
        }

        [WebMethod]
        public string GetAllPONoJSON(string RequestID, string supplier_id)
        {
            return Controller_Fin_PO.GetAllPONoJSON(RequestID, supplier_id);
        }

        [WebMethod]
        public string GetAllCrediPaidRemainJSON(string RequestID, string from_date, string to_date, string search_period,string tmr_due_date)
        {
            return Controller_Fin_PO.GetAllCrediPaidRemainJSON(RequestID,from_date, to_date, search_period, tmr_due_date);
        }

        [WebMethod]
        public string GetPOReport(string POVoucher_id)
        {
            return Controller_Fin_PO.GetPOReport(POVoucher_id);
        }

        [WebMethod]
        public string SearchAllVoucherJSON(string RequestID, string searchText)
        {
            return Controller_Fin_PO.SearchAllVoucherJSON(RequestID, searchText);
        }

    }
}
