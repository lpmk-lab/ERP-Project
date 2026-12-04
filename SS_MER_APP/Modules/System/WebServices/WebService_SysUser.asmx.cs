using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Controllers;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysUser
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysUser : System.Web.Services.WebService
    {

        [WebMethod]
        public string Save_User(
           string sysuser_id,
           string user_id,
           string sysuser_code,
           string sysuser_name,
           string dept_id,
           string station_id,
           string role_id,
           string password,
           string email,
           string remark,
           string RequestID,
           string Addition_ID,
           string warehouse,
           string mobile,
           string is_login,
           string device_type)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.Save_User(sysuser_id, user_id, sysuser_code, sysuser_name, dept_id, station_id, role_id,password,email,remark, RequestID, Addition_ID,warehouse,mobile, is_login, device_type);
        }

        [WebMethod]
        public string Delete_User(string sysuser_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.Delete_User(sysuser_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllUserJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.GetAllUserJSON(RequestID);
        }
        [WebMethod]
        public string   GetAllUserBySearchText(string RequestID, string searchText)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.GetAllUserBySearchText(RequestID,searchText);
        }
        [WebMethod]
        public string GetAllUserDataJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.GetAllUserDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllDepartmentJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.GetAllDepartmentJSON(RequestID);
        }
        
      
        [WebMethod]
        public SysUserView GetUser(string sysuser_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.GetUser(sysuser_id, RequestID);
        }
       

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysUser.do_single_search(search_text, RequestID);

        }

        [WebMethod]
        public string Encrypt(string s, string key)
        {
            return Controller_TextEncryption.Encrypt(s, key);
        }

        [WebMethod]
        public string Decrypt(string s, string key)
        {
            return Controller_TextEncryption.Decrypt(s, key);
        }
    }
}
