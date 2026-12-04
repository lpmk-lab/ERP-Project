using SS_MER_APP.Modules.SYSTEM.LINQS;
using SS_MER_APP.Modules.SYSTEM.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;


namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_Projects
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Projects : System.Web.Services.WebService
    {

        [WebMethod]
        public List<TIC_ProjectView> GetAllProject(string RequestID)
        {
            return Controllers.Controller_Projects.GetAllProject(RequestID);
        }

        [WebMethod]
        public TIC_ProjectView GetProject(string pro_id, string RequestID)
        {
            return Controllers.Controller_Projects.GetProject(pro_id, RequestID);
        }

        [WebMethod]
        public string DeleteProject(string pro_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Projects.DeleteProject(pro_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveProject(string pro_id,
            string user_id,
            string title,
            string code,
            string start_on,
            string end_on,
            string company_id,
            string pro_type,
            string pro_status,
            string desc,
            string remark,
            string RequestID)
        {
            return Controllers.Controller_Projects.SaveProject(pro_id, user_id, title, code, start_on, end_on, company_id, pro_type, pro_status, desc, remark, RequestID);
        }

        [WebMethod]
        public string GetAllProjectJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            return Controllers.Controller_Projects.GetAllProjectJSON(RequestID, from_date, to_date, search_period, search_date);

        }

        [WebMethod]
        public string GetAllProjectDataJSON(string RequestID)
        {
            return Controllers.Controller_Projects.GetAllProjectDataJSON(RequestID);

        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Projects.do_single_search(search_text, RequestID);

        }

    }
}
