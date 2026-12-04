using System;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Collections.Generic;
using static SS_MER_APP.Controllers.model;
using System.Web.Script.Serialization; 
using SS_MER_APP.Controllers;
using System.Net;
using SS_MER_APP.Modules.SYSTEM.Controllers;

namespace SS_MER_APP.Controllers
{
    public class Controller_SystemUser
    {     
        public static string Do_Login(string usercode, string password,string device_id)
        {            
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            Return_login return_login = new Return_login();
            string return_str = "";
            string encryptpassword = Controller_TextEncryption.Encrypt(password, "");
            string detpassword = Controller_TextEncryption.Decrypt("aSntwgfYgEi7v+SnYj88idOnG/v0fAUg", "");
            
            
            HttpRequest httpRequest = HttpContext.Current.Request;
            
            string device_type = "";
            if (httpRequest.Browser.IsMobileDevice)
            {
                device_type = "Mobile LogIn";
            }
            else
            {
                device_type = "Desktop or Laptop";
            }

            var the_userview = (from c in dc.SysUserViews
                                where (c.UserCode.ToLower() == usercode.ToLower()) && c.Active == true
                                && c.Password == encryptpassword
                                select new SysUserView
                                {
                                    UserID = c.UserID,
                                    UserCode = c.UserCode,
                                    UserName = c.UserName,
                                    DepartmentID = c.DepartmentID,
                                    DepartmentName = c.DepartmentName,
                                    IsLogIn = c.IsLogIn,
                                    DeviceType= c.DeviceType,
                                    DeviceName = c.DeviceName
                                }).FirstOrDefault();

            return_login.user_data = the_userview;

            if (the_userview != null)
            {
                //if (the_userview.IsLogIn == true && the_userview.DeviceName != device_id)
                //{
                //    return "Concurent~";
                //}
                //else
                //{
                    SysUser user = (from c in dc.SysUsers where c.UserID == the_userview.UserID && c.Active == true select c).FirstOrDefault();
                    user.IsLogIn = true;
                    user.DeviceType = device_type;
                user.DeviceName = Guid.NewGuid().ToString();

                dc.SubmitChanges();
                var the_user_view = (from c in dc.SysUserViews
                                        where (c.UserCode.ToLower() == usercode.ToLower()) && c.Active == true && c.Password == encryptpassword
                                        select new SysUserView
                                        {
                                            UserID = c.UserID,
                                            UserCode = c.UserCode,
                                            UserName = c.UserName,
                                            DepartmentID = c.DepartmentID,
                                            DepartmentName = c.DepartmentName,
                                            RoleID=c.RoleID,
                                            IsLogIn = c.IsLogIn,
                                            DeviceType = c.DeviceType,
                                            DeviceName = c.DeviceName,
                                            RoleName = c.RoleName,
                                        }).FirstOrDefault();

                    return_login.user_data = the_user_view;
                    var the_user_program = (from c in dc.Sys_UserRoleProgramViews
                                            where c.RoleID == the_user_view.RoleID && c.AllowView==true && c.ProgramCode!=null
                                            select new Sys_UserRoleProgramView
                                            {
                                                ProgramCode=c.ProgramCode
                                            }).ToList();
                    
                    return_str = new JavaScriptSerializer().Serialize(return_login);
                    string programcodes = "";
                    programcodes = new JavaScriptSerializer().Serialize(the_user_program);
                    string menu_access = Controller_SysMenu.GetUserRoleAllowedMiniERPMenu(user.RoleID);
                    string menu_accessMM = Controller_SysMenu.GetUserRoleAllowedMiniERPMenuMM(user.RoleID);

                return "Success~" + return_str + "~" + programcodes + "~" + menu_access+"~" + menu_accessMM;
                //}
            }         
            else
            {               
                return "Fail~";
            }                
        }        

        public static string do_logout(bool isclicklogout,string userid)
        {          
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUser the_user = new SysUser();
                the_user = (from u in dc.SysUsers where u.UserID == userid select u).FirstOrDefault();
                the_user.IsLogIn = false;
                dc.SubmitChanges();
                //if(isclicklogout)
                //{
                //    HttpContext.Current.Session["userid"] = string.Empty;
                //    HttpContext.Current.Session.Clear();
                //}
                              
                return "Success~";


            } catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }           
        }

         
        public static string do_signup(string fname, string lname, string orgid,string email,string password,string provider)
        {
            var result = Controllers.Controller_Common.do_verifyemail(email);
            if (result != "ok")
                return "Error~ Your email address is invalid!";

            if (IsSystemUserAlreadyExistByEmail(email))
                return "Error~ This email address is already registered!";

            try
            {
                string encryptpassword = provider =="sbs"? Controller_TextEncryption.Encrypt(password, ""):string.Empty;
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUser the_record = new SysUser
                {
                    UserID = Guid.NewGuid().ToString(),
                    UserName = fname.Trim() + " " + lname.Trim(),
                    UserCode = string.Empty,
                
                    Password = encryptpassword,
                    
                    CreatedBy = "4",
                    CreatedOn = DateTime.Now,
                    ModifiedBy = "4",
                    ModifiedOn = DateTime.Now, 
                    LastAction = Guid.NewGuid().ToString(),
                    LastLogin = DateTime.Now,
                    Active = true,
                    Note = string.Empty,
                 
                };

                dc.SysUsers.InsertOnSubmit(the_record);
                dc.SubmitChanges();

                return "Success~" + the_record.UserID;

            } catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        //public static SysUserView Do_Agent_Login(string usercode, string password)
        //{
        //    LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
        //    string encryptpassword = Controller_TextEncryption.Encrypt(password, "");
        //    return (from c in dc.SysUserViews where (c.UserCode.ToLower() == usercode.ToLower() || c.UserCode.ToLower() == usercode.ToLower()) && c.Active == true && c.Password == encryptpassword select c).FirstOrDefault();

        //}
        public static string Do_Change_Password(string userid,string companyid, string oldpassword, string newpassword)
        {

            
           
          
                LINQ_SYSTEMDataContext dc1 = new LINQ_SYSTEMDataContext();
                SysUser currentuser = (from c in dc1.SysUsers where c.UserID == userid && c.Password == Controller_TextEncryption.Encrypt(oldpassword, "") && c.Active == true select c).FirstOrDefault();
                if (currentuser != null)
                {
                    currentuser.Password = Controller_TextEncryption.Encrypt(newpassword, "");
                    currentuser.ModifiedOn = DateTime.Now;
                    currentuser.ModifiedBy = userid;
                    currentuser.LastAction = Guid.NewGuid().ToString();
                    dc1.SubmitChanges();

                    return "Success~";
                }
                else
                {
                    return "Error~Your Old Password Is Not Valid Please Chack Your Old Password And Try Again";
                }
           

        }

        private static bool IsSystemUserAlreadyExistByEmail(string email)
        {
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            SysUser result = (from c in dc.SysUsers where c.Active && c.UserCode == email select c).FirstOrDefault();
            if (result != null)
                return true;
            return false;
        }
        public static string ForgotPassword(string to_mail)
        {           

            string result = string.Empty;
            try
            {
                if (!IsSystemUserAlreadyExistByEmail(to_mail))
                {
                    result = "This email didn't register yet!";
                }
                else
                {
                    var password = Controllers.Controller_Common.GeneratePassword();
                    string encryptpassword = Controllers.Controller_TextEncryption.Encrypt(password, "");
                    SysUser user = new SysUser();
                    LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();

                    user = (from c in dc.SysUsers
                            where c.UserCode == to_mail && c.Active
                            select c).FirstOrDefault();
                    user.Password = encryptpassword;
                    user.LastAction = Guid.NewGuid().ToString();
                    user.ModifiedBy = "4";
                    user.ModifiedOn = DateTime.Now;
                    dc.SubmitChanges();

                    string EmailSubject = "Password Recovery";
                    string email_body = "Hi <UserName>,<br/><br/>Thank you for using Systematic Business Solution System.<br/<br/>You can login your account by new password <b><Password><b>.<br/<br/> Thank you. <br/><br/> ";

                    email_body = email_body.Replace("<UserName>", user.UserName).Replace("<Password>", password);

                    var result1 = Controllers.Controller_EmailHelper.SendEmail(to_mail, EmailSubject, email_body, null, null);
                    if (result1 != "success")
                        throw new Exception(result1);

                    result = "success";
                }
               
            }
            catch (Exception ex)
            {
                //Controller_SysLog.CreateSysLog("System User Forgot Password", to_mail, ex.Message, ex.Message);
                result = "Please try again!";
            }

            return result;
        }
         
     
    }
}