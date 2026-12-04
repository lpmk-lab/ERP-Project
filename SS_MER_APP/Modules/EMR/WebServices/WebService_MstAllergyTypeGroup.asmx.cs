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
    /// Summary description for WebService_MstAllergyTypeGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstAllergyTypeGroup : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_AllergyTypeGroupView> GetAllAllergyTypeGroup(string RequestID)
        {
            return Controller_MstAllergyTypeGroup.GetAllAllergyTypeGroup(RequestID);
        }

        [WebMethod]
        public EMR_AllergyTypeGroupView GetAllergyTypeGroup(string allergy_group_id, string RequestID)
        {
            return Controller_MstAllergyTypeGroup.GetAllergyTypeGroup(allergy_group_id,RequestID);
        }

        [WebMethod]
        public string DeleteAllergyTypeGroup(string allergy_group_id, string user_id, string RequestID)
        {
            return Controller_MstAllergyTypeGroup.DeleteAllergyTypeGroup(allergy_group_id,user_id, RequestID);
        }

        [WebMethod]
        public string SaveAllergyTypeGroup(string allergy_group_id, string user_id, string allergy_group_title, string desc, string RequestID)
        {
            return Controller_MstAllergyTypeGroup.SaveAllergyTypeGroup(allergy_group_id,user_id, allergy_group_title, desc, RequestID);
        }

        [WebMethod]
        public string SearchAllAllergyTypeGroupDetailJSON(string RequestID, string searchText)
        {
            return Controller_MstAllergyTypeGroup.SearchAllAllergyTypeGroupDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllAllergyTypeGroupJSON(string RequestID)
        {
            return Controller_MstAllergyTypeGroup.GetAllAllergyTypeGroupJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_MstAllergyTypeGroup.do_single_search(search_text,RequestID);
        }
    }
}
