using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_UserRole
    {
        static string AccessProgramCode = "SYSTEM";
        public static string SaveUserRole(string record_id, string user_id, string role_name, string role_code, string RequestID)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUserRole the_record = new SysUserRole();
                if (record_id == "" || record_id == null)
                {
                    the_record = (from c in dc.SysUserRoles where c.RoleCode == role_code && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";

                        the_record = new SysUserRole()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            RoleID = Guid.NewGuid().ToString(),
                            RoleMenu = "",
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.SysUserRoles.InsertOnSubmit(the_record);
                    }
                    else return "Error~Duplicate Country Code";
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.SysUserRoles where c.RoleID == record_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.RoleName = role_name;
                the_record.RoleCode = role_code;
                the_record.RoleMenu = " ";

                #region update the log for Airline

                SysUserRole log_obj = dc.GetChangeSet().Updates.OfType<SysUserRole>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysUserRoles.GetModifiedMembers(log_obj).ToList(), record_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion




                dc.SubmitChanges();
                return "Success~" + the_record.RoleID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static List<SYS_GetProgramRoleResult> GetProgramUserRole(string roleid, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error: You don't have permission to view this record.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return dc.SYS_GetProgramRole(roleid).ToList();
        }

        public static string SetProgramRoles(string role_id, string program_id, string type, string data, string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess("USER-ROLE", RequestID, "update")) return "Error : You don't have permission to update this record.";

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                Sys_UserRoleProgram the_record = (from c in dc.Sys_UserRolePrograms where c.RoleID == role_id && c.ProgramID == program_id select c).FirstOrDefault();
                if (the_record == null)
                {
                  
                    the_record = new Sys_UserRoleProgram()
                    {
                        RoleProgramID = Guid.NewGuid().ToString(),
                        RoleID = role_id,
                        ProgramID = program_id,
                    };
                    dc.Sys_UserRolePrograms.InsertOnSubmit(the_record);
                }
                if (type == "create")
                {
                    if (data == "true") the_record.AllowCreate = true;
                    else the_record.AllowCreate = false;
                }
                else if (type == "view")
                {
                    if (data == "true") the_record.AllowView = true;
                    else the_record.AllowView = false;
                }
                else if (type == "update")
                {
                    if (data == "true") the_record.AllowUpdate = true;
                    else the_record.AllowUpdate = false;
                }
                else if (type == "delete")
                {
                    if (data == "true") the_record.AllowDelete = true;
                    else the_record.AllowDelete = false;
                }

                dc.SubmitChanges();
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAllUserRole(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to get this record.";


            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            var Query = (from c in dc.SysUserRoleViews
                         where c.Active == true

                         orderby c.RoleName
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic user = new Newtonsoft.Json.Linq.JObject();

                user.RoleID = row.RoleID;
                user.RoleName = row.RoleName;
                user.RoleCode = row.RoleCode;

                lists.Add(user);
            }

            return lists.ToString();
        }

        public static SysUserRoleView GetUserRole(string record_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysUserRoleViews where c.RoleID == record_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteUserRole(string record_id, string user_id, string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUserRole the_record = (from c in dc.SysUserRoles where c.RoleID == record_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = user_id;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges();
                return "Success~";
            }
            catch(Exception e)
            {
                return "Error~" + e.Message;
            }

        }
        public static string do_single_search(string search_text, string RequestID)
        {
            
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysUserRoles
                                        where
                                        (
                                             c.RoleCode.Contains(search_text)
                                                || c.RoleName.Contains(search_text)
                                        )
                                           && c.Active == true
                                        select c.RoleID).ToList();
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