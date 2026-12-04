using SS_MER_APP.Controllers;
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
    public class Controller_SysProgram
    {
        static string AccessProgramCode = "SYSTEM";

        public static string Save_Program(
           string program_id,
           string user_id,
           string program_code,
           string program_name,
           string group_id,
           string remark,
           string RequestID)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                 SysProgram the_record = new SysProgram();
                if (program_id == "" || program_id == null)
                {
                    the_record = (from c in dc.SysPrograms where c.SysProgramID == program_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";

                        the_record = new SysProgram()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            SysProgramID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.SysPrograms.InsertOnSubmit(the_record);
                        program_id = the_record.SysProgramID;
                    }
                    else return "Error~Duplicate Program ID";
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.SysPrograms where c.SysProgramID == program_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();


                the_record.ProgramCode = program_code;
                the_record.ProgramName = program_name;
                the_record.SystemGroupID =string.IsNullOrEmpty(group_id) ? "" : group_id;
                the_record.Note = remark;

                #region update the log for Bot_Promotion

                SysProgram log_obj = dc.GetChangeSet().Updates.OfType<SysProgram>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysPrograms.GetModifiedMembers(log_obj).ToList(), program_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.SysProgramID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Delete_Program(string program_id, string user_id, string RequestID)
        {
            //Security Check
           

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";
                SysProgram schedule = new SysProgram();
                schedule = (from c in dc.SysPrograms where c.SysProgramID == program_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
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

        public static SysProgramView GetProgram(string program_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysProgramViews where c.SysProgramID == program_id && c.Active == true select c).FirstOrDefault();
        }

        public static string GetAllProgramJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysProgramViews
                         where c.Active == true
                         orderby c.ModifiedOn ascending
                         select new SysProgramView
                         {
                             SysProgramID = c.SysProgramID,
                             ProgramName = c.ProgramName,
                             SystemGroupID = c.SystemGroupID,
                             ProgramCode = c.ProgramCode,
                             Note = c.Note,
                             GroupName = c.GroupName,

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic program = new Newtonsoft.Json.Linq.JObject();

                program.SysProgramID = row.SysProgramID;
                program.ProgramName = row.ProgramName;
                program.ProgramCode = row.ProgramCode;
                program.SystemGroupID = row.SystemGroupID;
                program.Note = row.Note;
                program.GroupName = row.GroupName;
                lists.Add(program);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //  if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysPrograms
                                        where (c.ProgramCode.Contains(search_text) || c.ProgramName.Contains(search_text))
                                        && c.Active == true
                                        select c.SysProgramID).ToList();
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