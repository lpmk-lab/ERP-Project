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
    /// Summary description for WebService_MstAllergyType
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstAllergyType : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_AllergyTypeView> GetAllAllergyType(string RequestID)
        {
            return Controller_MstAllergyType.GetAllAllergyType(RequestID);
        }

        [WebMethod]
        public EMR_AllergyTypeView GetAllergyType(string allergy_id, string RequestID)
        {
            return Controller_MstAllergyType.GetAllergyType(allergy_id, RequestID);
        }

        [WebMethod]
        public string DeleteAllergyType(string allergy_id, string user_id, string RequestID)
        {
            return Controller_MstAllergyType.DeleteAllergyType(allergy_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveAllergyType(string allergy_id, string user_id, string allergy_title, string allergy_group_id, string desc, string RequestID)
        {
            return Controller_MstAllergyType.SaveAllergyType(allergy_id, user_id, allergy_title, allergy_group_id, desc, RequestID);
        }

        [WebMethod]
        public string SearchAllAllergyTypeDetailJSON(string RequestID, string searchText)
        {
            return Controller_MstAllergyType.SearchAllAllergyTypeDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllAllergyTypeJSON(string RequestID)
        {
            return Controller_MstAllergyType.GetAllAllergyTypeJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_MstAllergyType.do_single_search(search_text, RequestID);
        }
    }
}
