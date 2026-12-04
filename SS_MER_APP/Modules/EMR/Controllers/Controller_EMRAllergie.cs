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
    public class Controller_EMRAllergie
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_AllergyView> GetAllAllergie(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_AllergyViews
                    where c.Active == true && c.VisitID == visit_id
                    orderby c.VisitNo ascending
                    select c).ToList();
        }

        public static EMR_AllergyView GetAllergieDetail(string allergie_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_AllergyViews where c.Allergies == allergie_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteAllergie(string allergie_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Allergy schedule = new EMR_Allergy();
                schedule = (from c in dc.EMR_Allergies where c.AllegriesID == allergie_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveAllergie(
          string allergie_id,
          string user_id,
          string visit_id,
          string note_on,
          string allergy_type_id,
          string allergie,
          string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Allergy the_record = new EMR_Allergy();

                if (allergie_id == "" || allergie_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Allergy()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            AllegriesID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Allergies.InsertOnSubmit(the_record);
                        allergie_id = the_record.AllegriesID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Allergies where c.AllegriesID == allergie_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                the_record.AllergyTypeID = allergy_type_id;
                the_record.Allergies = allergie == "undefined" ? "" : allergie;

                DateTime note_date = DateTime.Now;
                if (note_on != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(note_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out note_date);
                }
                the_record.NoteOn = note_date;


                #region update the log for Brand

                EMR_Allergy log_obj = dc.GetChangeSet().Updates.OfType<EMR_Allergy>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Allergies.GetModifiedMembers(log_obj).ToList(), allergie_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.AllegriesID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllAllergieDataJSON(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_AllergyView
                         {
                             VisitID = c.VisitID,
                             VisitNo = c.VisitNo,
                             AllegriesID = c.AllegriesID,
                             NoteOn = c.NoteOn,
                             AllergyTypeID = c.AllergyTypeID,
                             AllergyTypeName = c.AllergyTypeName,
                             Allergies = c.Allergies,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllAllergieJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_AllergyView
                         {
                             VisitID = c.VisitID,
                             VisitNo = c.VisitNo,
                             AllegriesID = c.AllegriesID,
                             NoteOn = c.NoteOn,
                             AllergyTypeID = c.AllergyTypeID,
                             AllergyTypeName = c.AllergyTypeName,
                             Allergies = c.Allergies,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_Allergies
                                        where
                       (
                        c.Allergies.Contains(search_text)
                       )
                            && c.Active == true
                                        select c.AllegriesID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }

        public static string GetAllAllergiesDataJSONbyVisitID(string visit_id, string RequestID)
        {
            //Security Check
           // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_AllergyViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_AllergyView
                         {
                             VisitID = c.VisitID,
                             VisitNo = c.VisitNo,
                             AllegriesID = c.AllegriesID,
                             NoteOn = c.NoteOn,
                             AllergyTypeID = c.AllergyTypeID,
                             AllergyTypeName = c.AllergyTypeName,
                             Allergies = c.Allergies

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.AllegriesID = row.AllegriesID;
                the_record.NoteOn = row.NoteOn;
                the_record.AllergyTypeID = row.AllergyTypeID;
                the_record.AllergyTypeName = row.AllergyTypeName;
                the_record.Allergies = row.Allergies;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}