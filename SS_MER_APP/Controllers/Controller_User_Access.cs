using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using static SS_MER_APP.Controllers.model;

namespace SS_MER_APP.Controllers
{
    public static class Controller_User_Access
    {
        public static bool CheckProgramAccess(string programCode, string requestID, string accessType)
        {
            try
            {
                //LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                //SysUser the_user = (from c in dc.SysUsers where c.UserID == requestID where c.Active == true select c).FirstOrDefault();
                ////if (the_user == null) throw new Exception("System cannot find the user");

                //Sys_UserRoleProgramView the_access = (from c in dc.Sys_UserRoleProgramViews where c.ProgramCode == programCode && c.RoleID == the_user.RoleID select c).FirstOrDefault();
                //if (the_access == null) throw new Exception("System cannot find the access");


                //switch (accessType)
                //{
                //    case "read":
                //        if (the_access.AllowView)
                //            return true;
                //        break;

                //    case "delete":
                //        if (the_access.AllowDelete)
                //            return true;
                //        break;

                //    case "update":
                //        if (the_access.AllowUpdate)
                //            return true;
                //        break;

                //    case "create":
                //        if (the_access.AllowCreate)
                //            return true;
                //        break;



                //    default:
                //        return false;

                //}


                //return false;

                return true;

            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public static bool Controller_Check_Login(string device_id)
        {
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            Return_login return_login = new Return_login();

            var the_userview = (from c in dc.SysUserViews
                                where c.Active == true&& c.DeviceName == device_id && c.IsLogIn == true select c).FirstOrDefault();
            return_login.user_data = the_userview;

            if (the_userview != null)
                return false;
            else
                return true;
        }
    }
}