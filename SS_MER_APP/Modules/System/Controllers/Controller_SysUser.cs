using SS_MER_APP.Controllers;
//using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.SYSTEM.LINQS;

//using SS_MER_APP.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysUser
    {

        static string AccessProgramCode = "SYSTEM";

        public static string Save_User(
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
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUser the_record = new SysUser(); 

                the_record = (from c in dc.SysUsers where c.UserID == sysuser_id && c.Active == true select c).FirstOrDefault(); 

                if (sysuser_id == "" || sysuser_id == null )
                {
                   
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                        string encryptpassword = Controller_TextEncryption.Encrypt(password, "");
                       

                        the_record = new SysUser()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            UserID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            Password = encryptpassword

                        };
                        
                        dc.SysUsers.InsertOnSubmit(the_record); 
                        sysuser_id = the_record.UserID; 
                    }
                    else return "Error~Duplicate User Code";
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";
                    if (the_record == null) throw new Exception("System cannot find the record");
                   
                }
   
               

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Email = string.IsNullOrEmpty(email) ? "" : email;
                the_record.RoleID = role_id;
                the_record.UserCode = sysuser_code;
                the_record.UserName = sysuser_name;
                the_record.DepartmentID = dept_id;
                the_record.StationID = station_id;
                the_record.Note = remark;
                the_record.LastLogin = DateTime.Now;
                the_record.EnableTouch = true;
                the_record.LandingPage = "";
                the_record.AllowBlackList = true;
                the_record.AllowArrival = true;
                the_record.AllowDeparture = true;
                the_record.AllowInterpol = true;
                the_record.AllowCenter = true;
                the_record.IsLogIn = false;
                the_record.DeviceType = "";


                #region update the log for Bot_Promotion

                SysUser log_obj = dc.GetChangeSet().Updates.OfType<SysUser>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysUsers.GetModifiedMembers(log_obj).ToList(), sysuser_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges(); 
                return "Success~" + the_record.UserID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Delete_User(string sysuser_id, string user_id, string RequestID)
        {
            //Security Check
            

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext(); 
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";
                SysUser schedule = new SysUser(); 
                schedule = (from c in dc.SysUsers where c.UserID == sysuser_id && c.Active == true select c).FirstOrDefault();
                 
                if (schedule == null  )
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
              
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static SysUserView GetUser(string sysuser_id, string RequestID)
        {
          
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
                {
                    throw new Exception("No Access.");
                }
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                return (from c in dc.SysUserViews where c.UserID == sysuser_id && c.Active == true select c).FirstOrDefault();
           
        }

        public static string GetAllUserBySearchText(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();

            //Add into Query Statment
            var Query = (from c in dc.SysUserViews
                         where c.Active == true &&

                          ((searchText == "ALL") || (
                        c.UserName.Contains(searchText)
                      || c.UserCode.Contains(searchText)
                     
                      ))
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic user = new Newtonsoft.Json.Linq.JObject();

                user.UserID = row.UserID;
                user.UserName = row.UserName;
                user.UserCode = row.UserCode;
                user.DepartmentID = row.DepartmentID;
                user.Note = row.Note;
                user.DepartmentName = row.DepartmentName;
                user.StationID = row.StationID;
                user.StationName = row.StationName;
                lists.Add(user);
            }
            return lists.ToString();
        }
        public static string GetAllUserJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysUserViews
                         where c.Active == true 
                         orderby c.UserName
                         select new SysUserView
                         {
                             UserID = c.UserID,
                             UserName = c.UserName,
                             DepartmentID = c.DepartmentID,
                             UserCode = c.UserCode,
                             Note = c.Note,
                             DepartmentName = c.DepartmentName,
                             StationID = c.StationID,
                             StationName = c.StationName

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic user = new Newtonsoft.Json.Linq.JObject();

                user.UserID = row.UserID;
                user.UserName = row.UserName;
                user.UserCode = row.UserCode;
                user.DepartmentID = row.DepartmentID;
                user.Note = row.Note;
                user.DepartmentName = row.DepartmentName;
                user.StationID = row.StationID;
                user.StationName = row.StationName;
                lists.Add(user);
            }

            return lists.ToString();

        }

        public static string GetAllUserDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysUserViews
                         where c.Active == true
                         orderby c.UserName
                         select new SysUserView
                         {
                             UserID = c.UserID,
                             UserName = c.UserName,
                             DepartmentID = c.DepartmentID,
                             UserCode = c.UserCode,
                             Note = c.Note,
                             DepartmentName = c.DepartmentName,
                             StationID = c.StationID,
                             StationName = c.StationName

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic user = new Newtonsoft.Json.Linq.JObject();

                user.UserID = row.UserID;
                user.UserName = row.UserName;
                user.UserCode = row.UserCode;
                user.DepartmentID = row.DepartmentID;
                user.Note = row.Note;
                user.DepartmentName = row.DepartmentName;
                user.StationID = row.StationID;
                user.StationName = row.StationName;
                lists.Add(user);
            }

            return lists.ToString();

        }

        public static string GetAllDepartmentJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysUserDepartmentViews
                         where c.Active == true
                         select new SysUserDepartmentView
                         {                       
                             DepartmentID = c.DepartmentID,
                             DepartmentCode = c.DepartmentCode,
                             Note = c.Note,
                             DepartmentName = c.DepartmentName,

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic user = new Newtonsoft.Json.Linq.JObject();

           
                user.DepartmentID = row.DepartmentID;
                user.DepartmentCode = row.DepartmentCode;
                user.Note = row.Note;
                user.DepartmentName = row.DepartmentName;
                lists.Add(user);
            }

            return lists.ToString();

        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysUsers
                                        where (c.UserCode.Contains(search_text) || c.UserName.Contains(search_text))
                                        && c.Active == true
                                        select c.UserID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }


        }
    }
}