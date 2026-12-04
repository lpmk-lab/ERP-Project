using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysProgramGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysProgramGroup : System.Web.Services.WebService
    {

        [WebMethod]
        public string Save_SysProgramGroup(string progroup_id, string user_id, string progroup_code, string name, string seq, string allow_use, string note, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgramGroup.Save_SysProgramGroup(progroup_id, user_id, progroup_code, name, seq, allow_use, note, RequestID);
        }

        [WebMethod]
        public string Delete_SysProgramGroup(string progroup_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgramGroup.Delete_SysProgramGroup(progroup_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllProgramgroupJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgramGroup.GetAllProgramgroupJSON(RequestID);
        }

        [WebMethod]
        public SysProgramGroupView getSysProgramGroup(string progroup_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgramGroup.getSysProgramGroup(progroup_id, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgramGroup.do_single_search(search_text, RequestID);

        }
    }
}
