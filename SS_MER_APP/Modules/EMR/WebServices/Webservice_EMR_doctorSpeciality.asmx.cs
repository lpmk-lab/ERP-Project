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
    /// Summary description for Webservice_EMR_doctorSpeciality
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Webservice_EMR_doctorSpeciality : System.Web.Services.WebService
    {

       
        [WebMethod]
        public string SavedoctorSpeciality(string doc_spe_id, string user_id, string doc_id, string spe_id, string RequestID)
        {
            return Controller_EMR_doctorSpeciality.SavedoctorSpeciality(doc_spe_id, user_id, doc_id, spe_id, RequestID);
        }
        [WebMethod]
        public string DeletedoctorSpeciality(string doc_spe_id, string user_id, string RequestID)
        {
            return Controller_EMR_doctorSpeciality.DeletedoctorSpeciality(doc_spe_id, user_id, RequestID);
        }
    
        [WebMethod]
        public string GetAlldoctorSpecialityDataJSONbyUOMID(string doc_id, string RequestID)
        {
            return Controller_EMR_doctorSpeciality.GetAlldoctorSpecialityDataJSONbyUOMID(doc_id, RequestID);
        }
        [WebMethod]
        public  List<EMR_SpecialityView> GetAllSpeciality(string RequestID)
        {
            return Controller_EMR_doctorSpeciality.GetAllSpeciality(RequestID);
        }
    }
}
