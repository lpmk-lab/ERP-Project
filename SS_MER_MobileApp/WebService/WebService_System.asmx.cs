using SS_MER_MobileApp.Controller.CNS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Services;
using System.Web.Services;

namespace SS_MER_MobileApp.WebService
{
    /// <summary>
    /// Summary description for WebService_System
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_System : System.Web.Services.WebService
    {
       
        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string ChangePassword(string userCode, string oldPassword, string Password, string sign)
        {
            return Controller_System.ChangePassword(userCode, oldPassword, Password, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string DoSignIn(string usercode, string password, string sign , string deviceName)
        {
            return Controller_System.DoSignIn(usercode, password, sign , deviceName);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string DoSignOut(string usercode, string password, string sign)
        {
            return Controller_System.DoSignOut(usercode, password, sign);
        }

    }
}
