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
    /// Summary description for WebService_EMR_Visit
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Visit : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_VisitView> GetAllVisit(string RequestID)
        {
            return Controllers.Controller_EMRVisit.GetAllVisit(RequestID);
        }

        [WebMethod]
        public EMR_VisitView GetVisitDetail(string visit_id, string RequestID)
        {
            return Controller_EMRVisit.GetVisitDetail(visit_id, RequestID);
        }

        [WebMethod]
        public string DeleteVisit(string visit_id, string user_id, string RequestID)
        {
            return Controller_EMRVisit.DeleteVisit(visit_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveVisit(
           string visit_id,
           string user_id,
           string patient_id,
           string visit_on,
           string visit_no,
           string remark,
           string status,
           string location_id,
           string doctor_id,
           string special_id,
           string visit_type,
           string RequestID)
        {
            return Controller_EMRVisit.SaveVisit(visit_id, user_id, patient_id, visit_on, visit_no, remark, status, location_id, doctor_id, special_id, visit_type, RequestID);
        }

        [WebMethod]
        public string GetAllVisitDataJSON(string RequestID, string searchText)
        {
            return Controller_EMRVisit.GetAllVisitDataJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllServiceTypeDataJSONbyUOMID(string visit_id, string RequestID)
        {
            return GetAllServiceTypeDataJSONbyUOMID( visit_id,  RequestID);
        }

        [WebMethod]
        public string GetAllVisitDataJSONData(string RequestID)
        {
            return GetAllVisitDataJSON(RequestID, "ALL");
        }

        [WebMethod]
        public string GetAllVisitJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRVisit.GetAllVisitJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string GetVisitDailyDataJSON(string startdate, string enddate, string visit_status, string RequestID)
        {
            return Controller_EMRVisit.GetVisitDailyDataJSON(startdate, enddate, visit_status, RequestID);
        }

        [WebMethod]
        public string GetAllVisitDailyJSON(string visit_date, string visit_status, string RequestID)
        {
            return Controller_EMRVisit.GetAllVisitDailyJSON(visit_date, visit_status, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRVisit.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetMedicalCertificate(string visitID)
        {
            return Controller_EMRVisit.GetMedicalCertificate(visitID);
        }

    }
}
