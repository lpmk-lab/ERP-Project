using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_InPatient
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_InPatient : System.Web.Services.WebService
    {

        /* for get all OT data  */
        [WebMethod]
        public List<EMR_InPatientView> GetAllInPatient(string RequestID)
        {
            return Controllers.Controller_EMR_Inpatient.GetAllInPatient(RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllInPatientJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_EMR_Inpatient.GetAllInPatientJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        /* for get one OT data */
        [WebMethod]
        public EMR_InPatientView GetInpatient(string inpatient_id, string RequestID)
        {
            return Controllers.Controller_EMR_Inpatient.GetInpatient(inpatient_id, RequestID);
        }

        [WebMethod]
        public string SearchAllInpatientInvoiceJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_EMR_Inpatient.SearchAllInpatientInvoiceJSON(RequestID, searchText);
        }
        

        /* for get one OT data */
        [WebMethod]
        public EMR_InPatientView GetOTInovice(string ot_id, string RequestID)
        {
            return Controllers.Controller_EMR_Inpatient.GetOTInovice(ot_id, RequestID);
        }

        /* for delete OT*/
        [WebMethod]
        public string DeleteInPatient(string inpatient_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_Inpatient.DeleteInPatient(inpatient_id, user_id, RequestID);
        }

        /* for save OT*/
        [WebMethod]
        public string SaveInpatient(string inpatient_id
          , string user_id
          , string patient_id
          , string start_on
          , string admission_on
          , string status
          , string totalcost
          , string deposit
          , string Payment
          , string Remain
          , string RequestID,
          string location_id,
          string remark ,
          string ot_voucherId,
          string ot_amount,
          string final_amount,
          string staffBy_id,
          string use_deposit,
          string tax_amount,
          string tax_percent,
          string disc_amount,
          string disc_percent)
        {
            return Controllers.Controller_EMR_Inpatient.SaveInpatient(inpatient_id, user_id, patient_id, start_on, admission_on, status, totalcost, deposit, Payment, Remain, RequestID, location_id, remark, ot_voucherId, ot_amount, final_amount, staffBy_id, use_deposit, tax_amount, tax_percent, disc_amount, disc_percent);
        }

        /* for search history OT*/
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMR_Inpatient.do_single_search(search_text, RequestID);
        }     

        [WebMethod]
        public string GetInpatientReport(string invoice_id)
        {
            return Controllers.Controller_EMR_Inpatient.GetInpatientReport(invoice_id);
        }

    }
}
