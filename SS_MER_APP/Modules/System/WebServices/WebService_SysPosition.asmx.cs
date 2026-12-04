using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysPosition
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysPosition : System.Web.Services.WebService
    {

        [WebMethod]
        public string SavePosition(string position_id, string user_id, string position_name, string position_code, string description, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysPosition.SavePosition(position_id, user_id, position_name, position_code, description, RequestID);
        }

        [WebMethod]
        public string DeletePosition(string position_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysPosition.DeletePosition(position_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllPositionJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysPosition.GetAllPositionJSON(RequestID);
        }

        [WebMethod]
        public SysUserPositionView GetPosition(string position_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysPosition.GetPosition(position_id, RequestID);
        }


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysPosition.do_single_search(search_text, RequestID);

        }
    }
}
