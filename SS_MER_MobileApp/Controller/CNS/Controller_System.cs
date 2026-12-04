using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_MobileApp.Controller.MasterController;
using SS_MER_MobileApp.LINQ;
using static SS_MER_MobileApp.Models.Model;

namespace SS_MER_MobileApp.Controller.CNS
{
    public class Controller_System
    {
        public static string ChangePassword(string userCode, string oldPassword, string Password, string sign)
        {

            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {               

                JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                LINQ_SystemDataContext dc_sys = new LINQ_SystemDataContext();
                Sys_User check_exist = new Sys_User();

                string encryptpassword = Controller_TextEncryption.Encrypt(oldPassword, "");
                LINQ_SystemDataContext dc1 = new LINQ_SystemDataContext();

                Sys_User currentuser = (from c in dc1.Sys_Users
                                        where (c.UserCode.ToLower() == userCode.ToLower()) && c.Active == true
                                              && c.Password == encryptpassword select c).FirstOrDefault();

                if (currentuser != null)
                {
                    string old_DB_Password = Controller_TextEncryption.Decrypt(currentuser.Password, "");
                    if (old_DB_Password == oldPassword)
                    {
                        currentuser.Password = Controller_TextEncryption.Encrypt(Password, "");
                        currentuser.ModifiedOn = DateTime.Now;
                        currentuser.ModifiedBy = "1";
                        currentuser.LastAction = Guid.NewGuid().ToString();
                        dc1.SubmitChanges();

                        str = new JavaScriptSerializer().Serialize("");
                        responseInfo = Controller_Common.getMessage("0", "Success");
                        return_data = Controller_Common.getResponse(str, responseInfo);
                        return return_data;
                    }
                    else
                    {
                        str = new JavaScriptSerializer().Serialize("");
                        responseInfo = Controller_Common.getMessage("205", "Invalid old password");
                        return_data = Controller_Common.getResponse(str, responseInfo);
                        return return_data;
                    }
                }
                else
                {
                    str = new JavaScriptSerializer().Serialize("");
                    responseInfo = Controller_Common.getMessage("205", "Record not found");
                    return_data = Controller_Common.getResponse(str, responseInfo);
                    return return_data;
                }
            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", "General database error.." + ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

        public static string DoSignIn(string usercode, string password, string sign , string deviceName)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {
               
                LINQ_SystemDataContext dc_sys = new LINQ_SystemDataContext();
                Return_login return_login = new Return_login();

                string encryptpassword = Controller_TextEncryption.Encrypt(password, "");
                var the_userview = (from c in dc_sys.Sys_UserViews
                                    where c.Password == encryptpassword && (c.UserCode.ToLower() == usercode.ToLower()) &&
                               c.Active == true select c).FirstOrDefault();                                        

               if (the_userview == null) //throw new Exception("Invalid User");
                {
                    responseInfo = Controller_Common.getMessage("107", "Invalid username or password");
                    return_data = Controller_Common.getResponse(str, responseInfo);
                    return return_data;
                }
               else
                {
                    if (the_userview.IsLogIn == true)
                    {
                        if (deviceName != null && deviceName != "")
                        {
                            if (the_userview.DeviceName != deviceName)
                            {
                                responseInfo = Controller_Common.getMessage("107", "User already login!");
                                return_data = Controller_Common.getResponse(str, responseInfo);
                                return return_data;
                            }
                        }
                        else
                        {
                            responseInfo = Controller_Common.getMessage("107", "User already login!");
                            return_data = Controller_Common.getResponse(str, responseInfo);
                            return return_data;
                        }

                    }
                    else
                    {
                        Sys_User user = new Sys_User();
                        user = (from c in dc_sys.Sys_Users
                                where c.Password == encryptpassword && (c.UserCode.ToLower() == usercode.ToLower()) &&
                                c.Active == true
                                select c).FirstOrDefault();

                        user.IsLogIn = true;
                        user.DeviceType = "mobile login";
                        user.DeviceName = deviceName;
                        dc_sys.SubmitChanges();

                    }
                }

                var roleName = "";
                roleName = the_userview.RoleName;

                var the_programList = (from c in dc_sys.Sys_NewUserRoleProgramViews
                                where c.RoleID == the_userview.RoleID && c.UserID == the_userview.UserID && c.Active == true
                                select c).ToList();


                // return_login.user_data = the_userview;
                return_login.UserID = the_userview.UserID;
                return_login.UserCode = the_userview.UserCode;
                return_login.UserName = the_userview.UserName;
                return_login.LastLogin = the_userview.LastLogin.ToString();
                return_login.Password = the_userview.Password;
                return_login.Note = the_userview.Note;
                return_login.CreatedBy = the_userview.CreatedBy;
                return_login.ModifiedBy = the_userview.ModifiedBy;
                return_login.DepartmentCode = the_userview.DepartmentCode;
                return_login.ModifiedByName = the_userview.ModifiedByName;
                return_login.DepartmentID = the_userview.DepartmentID;
                return_login.DepartmentName = the_userview.DepartmentName;
                return_login.RoleID = the_userview.RoleID;
                return_login.RoleName = the_userview.RoleName;
                return_login.Email = the_userview.Email;
                return_login.PositionName = the_userview.PositionName;
                return_login.PositionID = the_userview.PositionID;
                return_login.StationID = the_userview.StationID;

                List<UserRoleProgram> list = new List<UserRoleProgram>();

                foreach(var record in the_programList)
                {
                    UserRoleProgram program = new UserRoleProgram();
                    program.SysProgramId = record.SysProgramID;
                    program.ProgramCode = record.ProgramCode;
                    program.ProgramName = record.ProgramName;
                    program.SystemgroupID = record.SystemGroupID;
                    list.Add(program);

                }

                return_login.ProgramList = list;

                str = new JavaScriptSerializer().Serialize(return_login);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);

                return return_data;
            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

        public static string DoSignOut(string usercode, string password, string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {

                LINQ_SystemDataContext dc_sys = new LINQ_SystemDataContext();
                Return_login return_login = new Return_login();

                string encryptpassword = Controller_TextEncryption.Encrypt(password, "");
                var the_userview = (from c in dc_sys.Sys_UserViews
                                    where (c.UserCode.ToLower() == usercode.ToLower()) &&
                                    c.Password == encryptpassword &&
                               c.Active == true
                                    select c).FirstOrDefault();

                if (the_userview == null) //throw new Exception("Invalid User");
                {
                    responseInfo = Controller_Common.getMessage("107", "Invalid username or password");
                    return_data = Controller_Common.getResponse(str, responseInfo);
                    return return_data;
                }
                else
                {
                    Sys_User user = new Sys_User();
                    user = (from c in dc_sys.Sys_Users
                            where c.Password == encryptpassword &&
                             (c.UserCode.ToLower() == usercode.ToLower()) && c.Active == true
                            select c).FirstOrDefault();

                    user.IsLogIn = false;
                    user.DeviceType = "";
                    dc_sys.SubmitChanges();
                }

                str = new JavaScriptSerializer().Serialize("");
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);

                return return_data;
            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

    }
}