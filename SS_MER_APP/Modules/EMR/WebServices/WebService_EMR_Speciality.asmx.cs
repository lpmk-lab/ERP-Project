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
    /// Summary description for WebService_EMR_Speciality
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Speciality : System.Web.Services.WebService
    {


        [WebMethod]
        public List<EMR_SpecialityView> GetAllSpeciality(string RequestID)
        {
            return Controller_EMR_Speciality.GetAllSpeciality(RequestID);
        }
        [WebMethod]
        public EMR_SpecialityView GetSpeciality(string special_id, string RequestID)
        {
            return Controller_EMR_Speciality.GetSpeciality(special_id, RequestID);
        }
        [WebMethod]
        public string SaveSpeciality(string special_id, string user_id, string special_group_id, string status, string seq, string desc, string special_title, string RequestID)
        {
            return Controller_EMR_Speciality.SaveSpeciality(special_id, user_id, special_group_id, status, seq, desc, special_title, RequestID);
        }
        [WebMethod]
        public string DeleteSpeciality(string special_id, string user_id, string RequestID)
        {
            return Controller_EMR_Speciality.DeleteSpeciality(special_id, user_id, RequestID);
        }
        [WebMethod]
        public string SearchAllSpecialityDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMR_Speciality.SearchAllSpecialityDetailJSON(RequestID, searchText);
        }
        [WebMethod]
        public string GetAllSpecialityJSON(string RequestID)
        {
            return Controller_EMR_Speciality.GetAllSpecialityJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_Speciality.do_single_search(search_text, RequestID);
        }
    }
}
