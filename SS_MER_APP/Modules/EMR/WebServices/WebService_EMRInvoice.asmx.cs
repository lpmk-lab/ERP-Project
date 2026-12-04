using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System.Collections.Generic;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRInvoice
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRInvoice : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_InvoiceView> GetAllInvoice(string RequestID)
        {
            return Controller_EMRInvoice.GetAllInvoice(RequestID);
        }

        [WebMethod]
        public EMR_InvoiceView GetOrderInvoice(string order_id, string RequestID)
        {
            return Controller_EMRInvoice.GetOrderInvoice(order_id, RequestID);
        }
        [WebMethod]
        public EMR_InvoiceView GetInvoice(string invoice_id, string RequestID)
        {
            return Controller_EMRInvoice.GetInvoice(invoice_id, RequestID);
        }

        [WebMethod]
        public string DeleteInvoice(string invoice_id, string user_id, string RequestID)
        {
            return Controller_EMRInvoice.DeleteInvoice(invoice_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveInvoice(
            string invoice_id,
            string user_id,
            string invoice_no,
            string visit_id,
            string patient_id,
            string invoice_on,
            string status,
            string payment,
            string total_cost,
            string disc_per,
            string disc,
            string balance,
            string other1,
            string other1_amount,
            string other2,
            string other2_amount,
            string remark,
            string currency,
            string location_id,
            string prepaid,
            string doctor_id,
            string doctor_per,
            string doctor_amt,
            string tech_id,
            string tech_per,
            string tech_amt,
            string radio_id,
            string radio_per,
            string radio_amt,
            string voucher_type,
            string creditpaid,
            string due_date,
            string patient_sub_name,
            string RequestID,
            string patient_age,
            string tax,
            string tax_percent,
            string balance_item,
            string staffBy_id,
        
            string use_clinicFee)
        {
            return Controller_EMRInvoice.SaveInvoice(
                invoice_id, 
                user_id, 
                invoice_no, 
                visit_id, 
                patient_id, 
                invoice_on, 
                status, 
                payment, 
                total_cost, 
                disc_per, 
                disc, 
                balance, 
                other1, 
                other1_amount, 
                other2, 
                other2_amount, 
                remark, 
                currency, 
                location_id, 
                prepaid, 
                doctor_id, 
                doctor_per, 
                doctor_amt,  
                tech_id,
                tech_per,
                tech_amt,
                radio_id,
                radio_per,
                radio_amt, 
                voucher_type, 
                creditpaid,
                due_date, 
                patient_sub_name, 
                RequestID, 
                patient_age,
                tax,
                tax_percent,
                balance_item,
                staffBy_id,
                use_clinicFee);
        }

        [WebMethod]
        public string GetOrderItem(string customer_id, string order_no, string user_id, string invoice_id, string RequestID)
        {
            return Controller_EMRInvoice.GetOrderItem(customer_id, order_no, user_id, invoice_id, RequestID);
        }

        [WebMethod]
        public string GetAllInvoiceDataJSON(string visit_id)
        {
            return Controller_EMRInvoice.GetAllInvoiceDataJSON(visit_id);
        }

        [WebMethod]
        public string GetInvoiceReport(string invoice_id, string ishowLocation)
        {
            return Controller_EMRInvoice.GetInvoiceReport(invoice_id, ishowLocation);
        }


        [WebMethod]
        public string SearchAllInvoiceJSON(string RequestID, string searchText)
        {
            return Controller_EMRInvoice.SearchAllInvoiceJSON(RequestID, searchText);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRInvoice.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetAllInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAllInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string GetAllInvoiceByPatientJSON(string RequestID, string patient_id)
        {
            return Controller_EMRInvoice.GetAllInvoiceByPatientJSON(RequestID, patient_id);
        }

        [WebMethod]
        public string GetAllPharmacyInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAllPharmacyInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string GetAlLabInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAlLabInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }
        [WebMethod]
        public string GetAlLabResultInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAlLabResultInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }
         [WebMethod]
        public string GetAllXrayInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAllXrayInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }
         [WebMethod]
        public string GetAllUltraSoundInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetAllUltraSoundInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string GetAllCreditInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period ,string tmr_due_date)
        {
            return Controller_EMRInvoice.GetAllCreditInvoiceJSON(RequestID, searchText, from_date, to_date, search_date, search_period,tmr_due_date);
        }

        [WebMethod]
        public string SearchAllCreditInvoiceJSON(string RequestID, string searchText, string customer_id)
        {
            return Controller_EMRInvoice.SearchAllCreditInvoiceJSON(RequestID, searchText, customer_id);
        }
        [WebMethod]
        public  string GetDoctoerIncentive(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInvoice.GetDoctoerIncentive( RequestID,  searchText,  from_date,  to_date,  search_date,  search_period);
        }
    }
}
