using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysMenu
    {
        static string AccessProgramCode = "SYSTEM";
        public static string Save_Menu(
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
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                Sys_Menu the_record = new Sys_Menu();
                if (sysmenu_id == "" || sysmenu_id == null)
                {
                    //the_record = (from c in dc.Sy where (c.UserCode == sysuser_code) && c.Active == true && ((sysuser_id == "") || (sysuser_id != "" && c.UserID != sysuser_id)) select c).FirstOrDefault();
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Sys_Menu()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        SysMenuID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                    };
                    dc.Sys_Menus.InsertOnSubmit(the_record);
                    sysmenu_id = the_record.SysMenuID;

                }
                else
                {
                    //Security Check
                    // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";
                    the_record = (from c in dc.Sys_Menus where c.SysMenuID == sysmenu_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.MenuName = string.IsNullOrEmpty(menu_name) ? "" : menu_name;
                the_record.MenuNameMM = string.IsNullOrEmpty(menu_nameMM) ? "" : menu_nameMM;
                the_record.SubMenuName = string.IsNullOrEmpty(sub_menu_name) ? "" : sub_menu_name;
                the_record.SubMenuNameMM = string.IsNullOrEmpty(sub_menu_nameMM) ? "" : sub_menu_nameMM;
                the_record.MenuLogo = string.IsNullOrEmpty(menu_logo) ? "" : menu_logo;
                the_record.MenuCode = string.IsNullOrEmpty(menu_code) ? "" : menu_code;
                the_record.MenuHearderCode = string.IsNullOrEmpty(menu_header_code) ? "" : menu_header_code;
                the_record.LinkPage = string.IsNullOrEmpty(link_page) ? "" : link_page;
                if (is_header == "true")
                {
                    the_record.HeaderMenuID = sysmenu_id;
                }
                else
                {
                    the_record.HeaderMenuID = string.IsNullOrEmpty(headerMenu_id) ? "" : headerMenu_id;
                }
                the_record.Seq = string.IsNullOrEmpty(seq) ? 0 : Convert.ToInt32(seq);
                the_record.Description = string.IsNullOrEmpty(descrption) ? "" : descrption;
                if (string.IsNullOrEmpty(is_header))
                {
                    the_record.IsHeader = Convert.ToBoolean("true");
                }
                else
                {
                    the_record.IsHeader = is_header == "true" ? Convert.ToBoolean("true") : Convert.ToBoolean("false");
                }
                #region update the log

                Sys_Menu log_obj = dc.GetChangeSet().Updates.OfType<Sys_Menu>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Sys_Menus.GetModifiedMembers(log_obj).ToList(), sysmenu_id, RequestID, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.SysMenuID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Delete_Menu(string sysmenu_id, string RequestID)
        {
            //Security Check            
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";
                Sys_Menu schedule = new Sys_Menu();
                schedule = (from c in dc.Sys_Menus where c.SysMenuID == sysmenu_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = RequestID;
                schedule.LastAction = Guid.NewGuid().ToString();
              

                #region update the log

                #endregion
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static Sys_MenuView GetMenu(string sysmenu_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            #region update the log

            Sys_Menu log_obj = dc.GetChangeSet().Updates.OfType<Sys_Menu>().FirstOrDefault();
            if (log_obj != null)
            {
                if (Controller_SystemLog.WirteUpdateLog(dc.Sys_Menus.GetModifiedMembers(log_obj).ToList(), sysmenu_id, RequestID, "") == false)
                {
                    //Error fail to log.
                }
            }
            #endregion
            return (from c in dc.Sys_MenuViews where c.SysMenuID == sysmenu_id && c.Active == true select c).FirstOrDefault();

        }

        public static string GetAllIsHeaderMenuJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //Add into Query Statment
            var Query = (from c in dc.Sys_MenuViews
                         where c.Active == true && c.IsHeader == true
                         orderby c.Seq
                         select new Sys_MenuView
                         {
                             SysMenuID = c.SysMenuID,
                             MenuName = c.MenuName,
                             MenuLogo = c.MenuLogo,
                             MenuNameMM = c.MenuNameMM,
                        
                             IsHeader = c.IsHeader,
                             Seq = c.Seq,
                             Description = c.Description,
                             HeaderMenuID = c.HeaderMenuID,
                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic menu = new Newtonsoft.Json.Linq.JObject();

                menu.SysMenuID = row.SysMenuID;
                menu.MenuName = row.MenuName;
                menu.MenuLogo = row.MenuLogo;
                menu.IsHeader = row.IsHeader;
                menu.MenuNameMM = row.MenuNameMM;
                menu.HeaderMenuID = row.HeaderMenuID;
                menu.Seq = row.Seq;
                menu.Description = row.Description;
                lists.Add(menu);
            }
            return lists.ToString();
        }

        public static string GetAllMenuDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            var Query = (from c in dc.Sys_MenuViews
                         where c.Active == true
                         orderby c.MenuGroupSeq ascending, c.IsHeader descending, c.Seq ascending
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            Sys_Menu maxGradeSeq = (from c in dc.Sys_Menus
                                    where c.Active == true && c.IsHeader == true
                                    select c).OrderByDescending(c => c.Seq).FirstOrDefault();
            int maxSeq = 0;
            if (maxGradeSeq != null)
            {
                maxSeq = maxGradeSeq.Seq;
            }
            foreach (var row in Query)
            {
                dynamic menu = new Newtonsoft.Json.Linq.JObject();

                menu.SysMenuID = row.SysMenuID;
                menu.MenuName = row.MenuName;
                menu.SubMenuNameMM = row.SubMenuNameMM;
                menu.MenuNameMM = row.MenuNameMM;
                menu.SubMenuName = row.SubMenuName;
                menu.MenuLogo = row.MenuLogo;
                menu.IsHeader = row.IsHeader;
                menu.HeaderMenuID = row.HeaderMenuID;
                menu.Seq = row.Seq;
                menu.Description = row.Description;
                var space = "";
                for (int i = 1; i <= (maxSeq + 1) - row.MenuGroupSeq; i++)
                {
                    space += " ";
                }
                menu.MenuGroupName = space + row.MenuGroupName;
                lists.Add(menu);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.Sys_Menus
                                        where (c.MenuName.Contains(search_text) || c.MenuLogo.Contains(search_text) || c.Description.Contains(search_text))
                                        && c.Active == true
                                        select c.SysMenuID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }

        public static List<SYS_GetMenuRoleResult> GetUserRoleMenu(string roleid, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error: You don't have permission to view this record.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return dc.SYS_GetMenuRole(roleid).OrderBy(c => c.HSeq).ToList();
        }

        public static string GetUserRoleAllowedMiniERPMenu(string roleid)
        {
            //Security Check
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<SYS_GetMenuRoleResult> results = dc.SYS_GetMenuRole(roleid).Where(c => c.AllowView == true).OrderBy(c => c.HSeq).OrderBy(c => c.Seq).ToList();
            List<SYS_GetMenuRoleResult> headers = (from c in results where c.IsHeader == true orderby c.HSeq select c).ToList();
            // ✅ Add condition for Inventory menu
         
            string menu_full_cards = "";
            foreach (SYS_GetMenuRoleResult header in headers)
            {
                string notificationBubble = "";
                if (header.MenuCode == "menu_inventory_data")
                {
                    int notificationCount = 0;// your custom logic
                   
                        notificationBubble = "<span id='inventory_notification' class='menu-notification'>" + notificationCount + "</span>";
                    
                }
                string full_cards =
                        //"//Menu - "+ header.MenuName+
                        "<li class='' id='" + header.MenuCode + "'>" +
                            "<a href = '#' >" +
                                "<span class='iconify' data-icon='" + header.MenuLogo + "' data-inline='false'></span>" +
                                "<span class='menu-title'> " + header.MenuName + "</span>" +
                                notificationBubble+
                                "<i class='arrow'></i>" +
                                "</a>" +
                                "<!--Submenu-->" +
                                    "<ul class='collapse' id='" + header.MenuHearderCode + "'>" +
                                    //"<ul class='sub-menu-child'>" +
                                    "[subMenus]" +
                                //"</ul>" +
                                "</ul>" +
                        "</li>";
                List<SYS_GetMenuRoleResult> sub_menus = (from c in results where c.HeaderMenuID == header.SysMenuID && c.IsHeader == false orderby c.Seq select c).ToList();

                var sub_menu_groups = from menu in sub_menus group menu by menu.SubMenuName into newGroup select newGroup;

                string sub_menus_string = "";

                foreach (var menuGroup in sub_menu_groups)
                {
                    sub_menus_string = sub_menus_string + "<li class='sub-menu-title'>" + menuGroup.Key + " </li>";
                    sub_menus_string = sub_menus_string + "<ul class='sub-menu-child'>";

                    foreach (var menu in menuGroup)
                    {
                        sub_menus_string = sub_menus_string + " <li id = '" + menu.MenuCode + "' ><a href= '" + menu.linkPage + "' ><span data-translate= '' > " + menu.MenuName + " </span></a></li>";
                    }
                    sub_menus_string = sub_menus_string + "<li class='list-divider'></li></ul>";
                }

                full_cards = full_cards.Replace("[subMenus]", sub_menus_string);
                menu_full_cards = menu_full_cards + full_cards;

            }
            return menu_full_cards;
        }
        public static string GetUserRoleAllowedMiniERPMenuMM(string roleid)
        {
            //Security Check
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<SYS_GetMenuRoleResult> results = dc.SYS_GetMenuRole(roleid).Where(c => c.AllowView == true).OrderBy(c => c.HSeq).OrderBy(c => c.Seq).ToList();
            List<SYS_GetMenuRoleResult> headers = (from c in results where c.IsHeader == true orderby c.HSeq select c).ToList();

            string menu_full_cards = "";
            foreach (SYS_GetMenuRoleResult header in headers)
            {
                string full_cards =
                        //"//Menu - "+ header.MenuName+
                        "<li class='' id='" + header.MenuCode + "'>" +
                            "<a href = '#' >" +
                                "<span class='iconify' data-icon='" + header.MenuLogo + "' data-inline='false'></span>" +
                                "<span class='menu-title'> " + header.MenuNameMM + "</span>" +
                                "<i class='arrow'></i>" +
                                "</a>" +
                                "<!--Submenu-->" +
                                    "<ul class='collapse' id='" + header.MenuHearderCode + "'>" +
                                    //"<ul class='sub-menu-child'>" +
                                    "[subMenus]" +
                                //"</ul>" +
                                "</ul>" +
                        "</li>";
                List<SYS_GetMenuRoleResult> sub_menus = (from c in results where c.HeaderMenuID == header.SysMenuID && c.IsHeader == false orderby c.Seq select c).ToList();

                var sub_menu_groups = from menu in sub_menus group menu by menu.SubMenuNameMM into newGroup select newGroup;

                string sub_menus_string = "";

                foreach (var menuGroup in sub_menu_groups)
                {
                    sub_menus_string = sub_menus_string + "<li class='sub-menu-title'>" + menuGroup.Key + " </li>";
                    sub_menus_string = sub_menus_string + "<ul class='sub-menu-child'>";

                    foreach (var menu in menuGroup)
                    {
                        sub_menus_string = sub_menus_string + " <li id = '" + menu.MenuCode + "' ><a href= '" + menu.linkPage + "' ><span data-translate= '' > " + menu.MenuNameMM + " </span></a></li>";
                    }
                    sub_menus_string = sub_menus_string + "<li class='list-divider'></li></ul>";
                }

                full_cards = full_cards.Replace("[subMenus]", sub_menus_string);
                menu_full_cards = menu_full_cards + full_cards;

            }
            return menu_full_cards;
        }

        public static string SetMenuRoles(string role_id, string menu_id, string type, string data, string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess("USER-ROLE", RequestID, "update")) return "Error : You don't have permission to update this record.";

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                Sys_UserRole_Menu the_record = (from c in dc.Sys_UserRole_Menus where c.UserRoleID == role_id && c.SysMenuID == menu_id select c).FirstOrDefault();
                if (the_record == null)
                {
                    the_record = new Sys_UserRole_Menu()
                    {
                        UserRoleMenuID = Guid.NewGuid().ToString(),
                        UserRoleID = role_id,
                        SysMenuID = menu_id,
                    };
                    dc.Sys_UserRole_Menus.InsertOnSubmit(the_record);
                }
                if (type == "view")
                {
                    if (data == "true") the_record.AllowView = true;
                    else the_record.AllowView = false;
                }

                dc.SubmitChanges();
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string QuickJumpPage(string Search, string RequestID)
        {
            try
            {
                if (Search.Trim() == "") return "Succes~";
                Search = Search.ToLower();

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();

                string roleid = (from c in dc.SysUsers where c.UserID == RequestID select c.RoleID).FirstOrDefault();

                List<SYS_GetMenuRoleResult> results = dc.SYS_GetMenuRole(roleid).Where(c => c.AllowView == true).OrderBy(c => c.HSeq).OrderBy(c => c.Seq).ToList();
                SYS_GetMenuRoleResult TopMenu = (from c in results where c.IsHeader == false && c.MenuName.ToLower().Contains(Search) orderby c.HSeq select c).FirstOrDefault();


                if (TopMenu != null)
                    return "Success~" + TopMenu.linkPage;
                else
                    return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
    }

}