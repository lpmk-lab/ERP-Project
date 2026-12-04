using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRClinic
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRClinic : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllClinicJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_EMR_Clinic.GetAllClinicJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public EMR_ClinicView GetClinic(string clinic_id, string RequestID)
        {
            return Controllers.Controller_EMR_Clinic.GetClinic(clinic_id, RequestID);
        }

        [WebMethod]
        public string DeleteClinic(string clinic_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_Clinic.DeleteClinic(clinic_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveClinic(string clinic_id
            , string user_id
            , string patient_id
            , string start_on
            , string status
            , string totalcost
            , string Payment
            , string Remain
            , string RequestID,
            string location_id,string remark    ,  string deposit,
            string visit_id,
            string staffBy_id,
          string use_deposit,
          string use_clinicFee,
          string tax_amount,
          string tax_percent,
          string disc_amount,
          string disc_percent
            )
        {
            return Controllers.Controller_EMR_Clinic.SaveClinic( clinic_id
            ,  user_id
            ,  patient_id
            ,  start_on
            ,  status
            ,  totalcost
            ,  Payment
            ,  Remain
            ,  RequestID,
             location_id,
             remark,
             deposit,
             visit_id,
             staffBy_id,
             use_deposit,
             use_clinicFee,
             tax_amount,
             tax_percent,
             disc_amount,
             disc_percent
             );
        }

        //[WebMethod]
        //public string GetAllClinicJSON(string RequestID)
        //{
        //    return Controllers.Controller_EMR_Clinic.GetAllClinicJSON(RequestID);
        //}
        [WebMethod]
        public string GetClinicByVisitID(string visit_id, string RequestID)
        {
            return Controllers.Controller_EMR_Clinic.GetClinicByVisitID(visit_id, RequestID);
        }
        [WebMethod]
        public EMR_ClinicView GetClinicJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controllers.Controller_EMR_Clinic.GetClinicJSONByVisitNo(RequestID, visit_id);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMR_Clinic.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string SearchAllInvoiceJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_EMR_Clinic.SearchAllInvoiceJSON(RequestID, searchText);
        }
        [WebMethod]
        public string GetInpatientReport(string invoice_id)
        {
            return Controllers.Controller_EMR_Clinic.GetInpatientReport(invoice_id);
        }
    }
}
