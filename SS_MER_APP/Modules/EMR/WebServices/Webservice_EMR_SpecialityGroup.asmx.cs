using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_EMR_SpecialityGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Webservice_EMR_SpecialityGroup : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_SpecialityGroupView> GetAllSpecialityGroup(string spe_group_id)
        {
            return Controller_EMR_SpecialityGroup.GetAllSpecialityGroup(spe_group_id);
        }
        [WebMethod]
        public EMR_SpecialityGroupView GetSpecialityGroup(string spe_group_id, string RequestID)
        {
            return Controller_EMR_SpecialityGroup.GetSpecialityGroup(spe_group_id, RequestID);
        }
        [WebMethod]
        public string SaveSpecialityGroup(string spe_group_id, string user_id, string spe_group_name, string show_seq, string desc, string status, string RequestID)
        {
            return Controller_EMR_SpecialityGroup.SaveSpecialityGroup(spe_group_id, user_id, spe_group_name, show_seq, desc, status, RequestID);
        }
        [WebMethod]
        public string DeleteUOM(string spe_group_id, string user_id, string RequestID)
        {
            return Controller_EMR_SpecialityGroup.DeleteUOM(spe_group_id, user_id, RequestID);
        }
        [WebMethod]
        public string GetAllSpecialityGroupJSON(string RequestID)
        {
            return Controller_EMR_SpecialityGroup.GetAllSpecialityGroupJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_SpecialityGroup.do_single_search(search_text,RequestID);
        }
        [WebMethod]
        public string SearchAllSpecialityGroupDetailJSON(string RequestID, string search_text)
        {
            return Controller_EMR_SpecialityGroup.SearchAllSpecialityGroupDetailJSON(RequestID, search_text);
        }
    }
}
