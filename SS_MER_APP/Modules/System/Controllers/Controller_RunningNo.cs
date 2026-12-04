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
    public class Controller_RunningNo
    {
        static string AccessProgramCode = "SYSTEM";


        public static SysRunningView getRunningNo(string run_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception( "Error : You don't have permission to view this record.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysRunningViews where c.RunningNoID == run_id && c.Active == true select c).FirstOrDefault();
        }

        public static string Delete_RunNo(string run_id, string user_id, string RequestID)
        {
            //Security Check


            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";
                SysRunningNo schedule = new SysRunningNo();
                schedule = (from c in dc.SysRunningNos where c.RunningNoID == run_id && c.Active == true select c).FirstOrDefault();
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

        public static string Save_RunNo(string run_id, string user_id, string run_code, string seq, string seq_length, string prefix, string seq_word, string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysRunningNo the_record = new SysRunningNo();
                if (run_id == "" || run_id == null)
                {
                    the_record = (from c in dc.SysRunningNos where c.RunningNoID == run_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";

                        the_record = new SysRunningNo()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            RunningNoID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                           
                            
                        };
                        dc.SysRunningNos.InsertOnSubmit(the_record);
                        run_id = the_record.RunningNoID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.SysRunningNos where c.RunningNoID == run_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.RunningNoCode = string.IsNullOrEmpty(run_code) ? "" : run_code.Replace("%27", "");
                the_record.RunningPrefix = string.IsNullOrEmpty(prefix) ? "" : prefix.Replace("%27", "");
                the_record.RunningSequenceWord = string.IsNullOrEmpty(seq_word) ? "" : seq_word.Replace("%27", "");

                if (seq == null || seq == "" || seq == "underfied")
                {
                    the_record.RunningSequence = 0;
                }
                else
                    the_record.RunningSequence = Convert.ToInt32(seq);

                if (seq_length == null || seq_length == "" || seq_length == "underfied")
                {
                    the_record.RunningSequneceLength = 0;
                }
                else
                    the_record.RunningSequneceLength = Convert.ToInt32(seq_length);

                #region update the log for Bot_Promotion

                SysRunningNo log_obj = dc.GetChangeSet().Updates.OfType<SysRunningNo>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysRunningNos.GetModifiedMembers(log_obj).ToList(), run_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.RunningNoID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllSysRunningNoJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysRunningViews
                         where c.Active == true
                         orderby c.RunningNoCode ascending
                         select new SysRunningView
                         {
                             RunningNoID = c.RunningNoID,
                             RunningNoCode = c.RunningNoCode,
                             RunningSequence = c.RunningSequence,
                             RunningSequneceLength = c.RunningSequneceLength,
                             RunningPrefix = c.RunningPrefix,
                             RunningSequenceWord = c.RunningSequenceWord

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic run = new Newtonsoft.Json.Linq.JObject();

                run.RunningNoID = row.RunningNoID;
                run.RunningNoCode = row.RunningNoCode;
                run.RunningSequence = row.RunningSequence;
                run.RunningSequneceLength = row.RunningSequneceLength;
                run.RunningPrefix = row.RunningPrefix;
                run.RunningSequenceWord = row.RunningSequenceWord;
                lists.Add(run);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysRunningNos
                                        where (c.RunningNoCode.Contains(search_text) || c.RunningPrefix.Contains(search_text))
                                        && c.Active == true
                                        select c.RunningNoID).ToList();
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