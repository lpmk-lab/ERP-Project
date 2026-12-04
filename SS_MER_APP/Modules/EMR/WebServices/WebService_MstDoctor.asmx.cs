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
    /// Summary description for WebService_MstDoctor
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstDoctor : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Mst_DoctorView> GetAllDoctor(string RequestID)
        {
            return Controllers.Controller_MstDoctor.GetAllDoctor(RequestID);
        }

        [WebMethod]
        public Mst_DoctorView GetDoctor(string doctor_id, string RequestID)
        {
            return Controllers.Controller_MstDoctor.GetDoctor(doctor_id, RequestID);
        }

        [WebMethod]
        public  string DeleteDoctor(string doctor_id, string user_id, string RequestID)
        {
            return Controllers.Controller_MstDoctor.DeleteDoctor(doctor_id, user_id, RequestID);
        }

        [WebMethod]
        public  string SaveDoctor(string doctor_id, string user_id, string doctor_name, string doctor_eng, string doctor_no, string DOB, string contact, string emer_contact, string address, string email, string title, string speciality, string qualification, string gender, string remark, string RequestID)
        {
            return Controllers.Controller_MstDoctor.SaveDoctor(doctor_id, user_id, doctor_name, doctor_eng, doctor_no, DOB, contact, emer_contact, address, email, title, speciality, qualification, gender, remark, RequestID);
        }

        [WebMethod]
        public string GetAllDoctorDataJSON(string RequestID)
        {
            return Controllers.Controller_MstDoctor.GetAllDoctorDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllDoctorJSON(string RequestID)
        {
            return Controllers.Controller_MstDoctor.GetAllDoctorJSON(RequestID);
        }

        [WebMethod]
        public string SearchAllDoctorDataJSON(string RequestID, string searchText/*,string speciality_id*/)
        {
            return Controllers.Controller_MstDoctor.SearchAllDoctorDataJSON(RequestID, searchText/*, speciality_id*/);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_MstDoctor.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllDoctorDataJSONAutoComplete(string RequestID, string searchText)
        {
            return Controllers.Controller_MstDoctor.GetAllDoctorDataJSONAutoComplete(RequestID, searchText);
        }
        [WebMethod]
        public string GetAllDoctorDataJSONAuto(string RequestID, string searchText)
        {
            return Controllers.Controller_MstDoctor.GetAllDoctorDataJSONAuto(RequestID, searchText);
        }
    }
}
