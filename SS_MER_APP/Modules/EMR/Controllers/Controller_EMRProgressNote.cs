using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRProgressNote
    {
        public static List<EMR_ProgressNoteView> GetAllProgressNote(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_ProgressNoteViews
                    where c.Active == true && c.VisitID == visit_id
                    orderby c.VisitNo ascending
                    select c).ToList();
        }

        public static EMR_ProgressNoteView GetProgressNoteDetail(string prog_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_ProgressNoteViews where c.ProgressID == prog_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteProgressNote(string prog_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_ProgressNote schedule = new EMR_ProgressNote();
                schedule = (from c in dc.EMR_ProgressNotes where c.ProgressID == prog_id && c.Active == true select c).FirstOrDefault();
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
                return "Error~" + ex.Message;
            }
        }

        public static string SaveProgressNote(
          string prog_id,
          string user_id,
          string visit_id,
          string prog_on,
          string progress,
          string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_ProgressNote the_record = new EMR_ProgressNote();

                if (prog_id == "" || prog_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_ProgressNote()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ProgressID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ProgressNotes.InsertOnSubmit(the_record);
                        prog_id = the_record.ProgressID;
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_ProgressNotes where c.ProgressID == prog_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                the_record.Progress = progress == "undefined" ? "" : progress;

                DateTime prog_date = DateTime.Now;
                if (prog_on != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(prog_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out prog_date);
                }
                the_record.ProgressOn = prog_date;


                #region update the log for Brand

                EMR_ProgressNote log_obj = dc.GetChangeSet().Updates.OfType<EMR_ProgressNote>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ProgressNotes.GetModifiedMembers(log_obj).ToList(), prog_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ProgressID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllProgressNoteDataJSON(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ProgressNoteViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_ProgressNoteView
                         {
                             VisitID = c.VisitID,
                             ProgressID = c.ProgressID,
                             ProgressOn = c.ProgressOn,
                             Progress = c.Progress,
                             VisitNo = c.VisitNo,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllProgressNoteJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ProgressNoteViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_ProgressNoteView
                         {
                             VisitID = c.VisitID,
                             ProgressID = c.ProgressID,
                             ProgressOn = c.ProgressOn,
                             Progress = c.Progress,
                             VisitNo = c.VisitNo,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_ProgressNotes
                                        where
                       (
                        c.Progress.Contains(search_text)
                       )
                            && c.Active == true
                                        select c.ProgressID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetAllProgressNoteDataJSONbyVisitID(string visit_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ProgressNoteViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_ProgressNoteView
                         {
                             VisitID = c.VisitID,
                             ProgressID = c.ProgressID,
                             ProgressOn = c.ProgressOn,
                             Progress = c.Progress,
                             VisitNo = c.VisitNo

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.ProgressID = row.ProgressID;
                the_record.ProgressOn = row.ProgressOn;
                the_record.Progress = row.Progress;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}