using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using System.Data.Linq;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysProgramGroup
    {
        static string AccessProgramCode = "SYSTEM";


        public static SysProgramGroupView getSysProgramGroup(string progroup_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysProgramGroupViews where c.SystemGroupID == progroup_id && c.Active == true select c).FirstOrDefault();
        }

        public static string Delete_SysProgramGroup(string progroup_id, string user_id, string RequestID)
        {
            //Security Check
            

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                SysProgramGroup schedule = new SysProgramGroup();
                schedule = (from c in dc.SysProgramGroups where c.SystemGroupID == progroup_id && c.Active == true select c).FirstOrDefault();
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

        public static string Save_SysProgramGroup(string progroup_id, string user_id, string progroup_code, string name, string seq, string allow_use, string note, string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysProgramGroup the_record = new SysProgramGroup();
                if (progroup_id == "" || progroup_id == null)
                {
                    the_record = (from c in dc.SysProgramGroups where c.SystemGroupID == progroup_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new SysProgramGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            SystemGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),


                        };
                        dc.SysProgramGroups.InsertOnSubmit(the_record);
                        progroup_id = the_record.SystemGroupID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.SysProgramGroups where c.SystemGroupID == progroup_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.GroupCode = string.IsNullOrEmpty(progroup_code) ? "" : progroup_code.Replace("%27", "");
                the_record.GroupName = string.IsNullOrEmpty(name) ? "" : name.Replace("%27", "");
          
                if (seq != "" && seq != null && seq != "undefined")
                {
                    the_record.GroupSeq = Convert.ToInt32(seq);
                }
                else
                {
                    the_record.GroupSeq = 0;
                }

                the_record.AllowUse = Convert.ToBoolean(allow_use);
                the_record.Note = string.IsNullOrEmpty(note) ? "" : note.Replace("%27", "");

                #region update the log for Bot_Promotion

                SysProgramGroup log_obj = dc.GetChangeSet().Updates.OfType<SysProgramGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysProgramGroups.GetModifiedMembers(log_obj).ToList(), progroup_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.SystemGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllProgramgroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysProgramGroupViews
                         where c.Active == true
                         orderby c.GroupSeq ascending
                         select new SysProgramGroupView
                         {
                             SystemGroupID = c.SystemGroupID,
                             GroupCode = c.GroupCode,
                             GroupName = c.GroupName,
                             GroupSeq = c.GroupSeq,
                             AllowUse = c.AllowUse,
                             Note = c.Note

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic prog = new Newtonsoft.Json.Linq.JObject();

                prog.SystemGroupID = row.SystemGroupID;
                prog.GroupCode = row.GroupCode;
                prog.GroupName = row.GroupName;
                prog.GroupSeq = row.GroupSeq;
                prog.AllowUse = row.AllowUse;
                prog.Note = row.Note;
                lists.Add(prog);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysProgramGroupViews
                                        where (c.GroupName.Contains(search_text) || c.GroupCode.Contains(search_text) || c.GroupSeq.ToString().Contains(search_text))
                                        && c.Active == true
                                        select c.SystemGroupID).ToList();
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