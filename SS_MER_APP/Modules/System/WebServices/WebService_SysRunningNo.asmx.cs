using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysRunningNo
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysRunningNo : System.Web.Services.WebService
    {
        [WebMethod]
        public string Save_RunNo(string run_id, string user_id, string run_code, string seq, string seq_length, string prefix, string seq_word, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_RunningNo.Save_RunNo(run_id, user_id, run_code, seq, seq_length, prefix, seq_word, RequestID);
        }

        [WebMethod]
        public string Delete_RunNo(string run_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_RunningNo.Delete_RunNo(run_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllSysRunningNoJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_RunningNo.GetAllSysRunningNoJSON(RequestID);
        }

        [WebMethod]
        public SysRunningView getRunningNo(string run_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_RunningNo.getRunningNo(run_id, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_RunningNo.do_single_search(search_text, RequestID);

        }
    }
}
