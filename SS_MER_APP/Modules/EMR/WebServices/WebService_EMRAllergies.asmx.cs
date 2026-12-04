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
    /// Summary description for WebService_EMRAllergies
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRAllergies : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_AllergyView> GetAllAllergie(string visit_id)
        {
            return Controller_EMRAllergie.GetAllAllergie(visit_id);
        }

        [WebMethod]
        public EMR_AllergyView GetAllergieDetail(string allergie_id, string RequestID)
        {
            return Controller_EMRAllergie.GetAllergieDetail(allergie_id, RequestID);
        }

        [WebMethod]
        public string DeleteAllergie(string allergie_id, string user_id, string RequestID)
        {
            return Controller_EMRAllergie.DeleteAllergie(allergie_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveAllergie(
          string allergie_id,
          string user_id,
          string visit_id,
          string note_on,
          string allergy_type_id,
          string allergie,
          string RequestID)
        {
            return Controller_EMRAllergie.SaveAllergie(allergie_id, user_id, visit_id, note_on, allergy_type_id,allergie, RequestID);
        }

        [WebMethod]
        public string GetAllAllergieDataJSON(string visit_id)
        {
            return Controller_EMRAllergie.GetAllAllergieDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllAllergieJSON(string RequestID)
        {
            return Controller_EMRAllergie.GetAllAllergieJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRAllergie.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllAllergiesDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRAllergie.GetAllAllergiesDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
