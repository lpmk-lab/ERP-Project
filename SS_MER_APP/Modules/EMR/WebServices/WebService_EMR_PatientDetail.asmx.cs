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
    /// Summary description for WebService_EMR_PatientDetail
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_PatientDetail : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_PatientDetailView> GetAllPatientDetail(string RequestID)
        {
            return Controller_EMRPatientDetail.GetAllPatientDetail(RequestID);
        }

        [WebMethod]
        public EMR_PatientDetailView GetPatientDetail(string patient_id, string RequestID)
        {
            return Controller_EMRPatientDetail.GetPatientDetail(patient_id, RequestID);
        }

        [WebMethod]
        public string DeletePatientDetail(string patient_id, string user_id, string RequestID)
        {
            return Controller_EMRPatientDetail.DeletePatientDetail(patient_id, user_id, RequestID);
        }

        [WebMethod]
        public string SavePatientDetail(
            string patient_id,
            string user_id,
            string patient_no,
            string mrd_type,
            string f_name,
            string m_name,
            string l_name,
            string guardian,
            string gender,
            string DOB,
            string IsDOBapproxi,
            string buddish_date,
            string dob_dd,
            string dob_mm,
            string dob_yyyy,
            string IsVip,
            string vip_patient_type,
            string IsAnony,
            string title,
            string blood,
            string nation,
            string language,
            string IsInter_req,
            string occupation,
            string patientType,
            string religion,
            string addressNo,
            string building,
            string lane,
            string road,
            string area,
            string township,
            string district,
            string district_edit,
            string state,
            string country,
            string c_code,
            string residential_ph,
            string phone,
            string email,
            string receive_new,
            string national_id,
            string active_from,
            string active_to,
            string reg_on,
            string reg_by,
            string location_id,
            string reg_status,
            string insurance_id,
            string RequestID)
        {
            return Controller_EMRPatientDetail.SavePatientDetail(patient_id, user_id, patient_no, mrd_type, f_name, m_name, l_name, guardian, gender, DOB, IsDOBapproxi, buddish_date, dob_dd,dob_mm,dob_yyyy,
                IsVip, vip_patient_type, IsAnony, title, blood, nation, language, IsInter_req, occupation, patientType, religion, addressNo, building, lane, road, area, township, district, district_edit, state,
                country, c_code, residential_ph, phone, email, receive_new, national_id, active_from, active_to, reg_on, reg_by,location_id, reg_status, insurance_id, RequestID);
        }

        [WebMethod]
        public string GetAllPatientDetailDataJSON(string RequestID)
        {
            return Controller_EMRPatientDetail.GetAllPatientDetailDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllPatientDetailJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRPatientDetail.GetAllPatientDetailJSON(RequestID, searchText, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string SearchAllPatientDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMRPatientDetail.SearchAllPatientDetailJSON(RequestID, searchText);
        }


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRPatientDetail.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetPatientHistory(string patientID, string from_date, string to_date,string search_all)
        {
            return Controller_EMRPatientDetail.GetPatientHistory(patientID,from_date, to_date, search_all);
        }
    }
}
