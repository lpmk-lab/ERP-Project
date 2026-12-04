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
    /// Summary description for WebService_Supports
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Supports : System.Web.Services.WebService
    {

        [WebMethod]
        public List<TIC_SupportView> GetAllTeamSupport(string RequestID)
        {
            return Controllers.Controller_Supports.GetAllTeamSupport(RequestID);
        }
        [WebMethod]
        public TIC_SupportView GetTeamSupport(string support_id, string RequestID)
        {

            return Controllers.Controller_Supports.GetTeamSupport(support_id, RequestID);
        }
        [WebMethod]
        public string DeleteTeamSupport(string support_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Supports.DeleteTeamSupport(support_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveTeamSupport(string support_id,
             string user_id,
            string support_no,
            string support_date,
            string project_id,
            string request_by_info,
            string support_by_id,
            string module,
            string support_type,
            string is_remote,
            string is_site_visit,
            string duration,
            string support_desc,
            string support_status,
            string remark,
            string approved_by_id,
            string approved_on,
            string RequestID)
        {
            return Controllers.Controller_Supports.SaveTeamSupport(support_id, user_id, support_no, support_date, project_id, request_by_info, support_by_id, module, support_type, is_remote, is_site_visit, duration, support_desc, support_status, remark, approved_by_id, approved_on, RequestID);
        }
        [WebMethod]
        public string GetAllTeamSupportJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //GetAllTeamSupportJSON(string RequestID,string from_date, string to_date,string search_period)
            return Controllers.Controller_Supports.GetAllTeamSupportJSON(RequestID, from_date, to_date, search_period);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Supports.do_single_search(search_text, RequestID);

        }

    }
}
