
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysProgram
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysProgram : System.Web.Services.WebService
    {

        [WebMethod]
        public string Save_Program(
           string program_id,
           string user_id,
           string program_code,
           string program_name,
           string group_id,
           string remark,
           string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgram.Save_Program(program_id, user_id, program_code, program_name, group_id, remark, RequestID);
        }

        [WebMethod]
        public string Delete_Program(string program_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgram.Delete_Program(program_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllProgramJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgram.GetAllProgramJSON(RequestID);
        }

        [WebMethod]
        public SysProgramView GetProgram(string program_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgram.GetProgram(program_id, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysProgram.do_single_search(search_text, RequestID);

        }

    }
}
