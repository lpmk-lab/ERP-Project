using SS_MER_APP.Modules.SYSTEM.Controllers;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysMenu
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysMenu : System.Web.Services.WebService
    {
        [WebMethod]
        public string Save_Menu(
           string sysmenu_id,
            string menu_name,
           string menu_nameMM,
           string sub_menu_name,
           string sub_menu_nameMM,
           string menu_logo,
           string is_header,
           string seq,
           string headerMenu_id,
           string descrption,
           string menu_code,
           string menu_header_code,
           string link_page,
           string RequestID)
        {
            return Controller_SysMenu.Save_Menu(sysmenu_id, menu_name, menu_nameMM, sub_menu_name, sub_menu_nameMM, menu_logo, is_header, seq, headerMenu_id, descrption, menu_code, menu_header_code, link_page, RequestID);
        }

        [WebMethod]
        public string Delete_Menu(string sysmenu_id, string RequestID)
        {
            return Controller_SysMenu.Delete_Menu(sysmenu_id, RequestID);
        }

        [WebMethod]
        public Sys_MenuView GetMenu(string sysmenu_id, string RequestID)
        {
            return Controller_SysMenu.GetMenu(sysmenu_id, RequestID);
        }

        [WebMethod]
        public string GetAllIsHeaderMenuJSON(string RequestID)
        {
            return Controller_SysMenu.GetAllIsHeaderMenuJSON(RequestID);
        }

        [WebMethod]
        public string GetAllMenuDataJSON(string RequestID)
        {
            return Controller_SysMenu.GetAllMenuDataJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_SysMenu.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public List<SYS_GetMenuRoleResult> GetUserRoleMenu(string roleid, string RequestID)
        {
            return Controller_SysMenu.GetUserRoleMenu(roleid, RequestID);
        }

        [WebMethod]
        public string SetMenuRoles(string role_id, string menu_id, string type, string data, string RequestID)
        {
            return Controller_SysMenu.SetMenuRoles(role_id, menu_id, type, data, RequestID);
        }

        [WebMethod]
        public string QuickJumpPage(string Search, string RequestID)
        {
            return Controller_SysMenu.QuickJumpPage(Search, RequestID);
        }

    }
}
