using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_Patient_OtherName
    {
        public static string GetAllPatientOtherNameDataJSONbyPatientID(string patient_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_Patient_OtherNameViews
                         where c.Active == true && c.PatientID == patient_id
                         orderby c.CreatedOn descending
                         select new EMR_Patient_OtherNameView
                         {
                             PatientOtherNameID = c.PatientOtherNameID,
                             PatientID = c.PatientID,
                             AliasType = c.AliasType,
                             FirstName = c.FirstName,
                             LastName = c.LastName,
                             PatientName = c.PatientName,
                             PatientNo = c.PatientNo,
                             MiddleName = c.MiddleName,
                             Title=c.Title

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.PatientOtherNameID = row.PatientOtherNameID;
                the_record.PatientID = row.PatientID;
                the_record.AliasType = row.AliasType;
                the_record.FirstName = row.FirstName;
                the_record.LastName = row.LastName;
                the_record.PatientName = row.PatientName;
                the_record.PatientNo = row.PatientNo;
                the_record.MiddleName = row.MiddleName;
                the_record.Title = row.Title;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SavePatientOtherName(
      string patient_otherName_id,
      string user_id,
      string patient_id,
      string aliastype,
      string f_name,
      string m_name,
      string l_name,
      string title,
      string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Patient_OtherName the_record = new EMR_Patient_OtherName();

                if (patient_otherName_id == "" || patient_otherName_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Patient_OtherName()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            PatientOtherNameID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Patient_OtherNames.InsertOnSubmit(the_record);
                        patient_otherName_id = the_record.PatientOtherNameID;
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Patient_OtherNames where c.PatientOtherNameID == patient_otherName_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
               
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                the_record.AliasType = aliastype == "undefined" ? "" : aliastype;
                the_record.FirstName = f_name == "undefined" ? "" : f_name;
                the_record.MiddleName = m_name == "undefined" ? "" : m_name;
                the_record.LastName = l_name == "undefined" ? "" : l_name;
                the_record.Title= title == "undefined" ? "" : title;





                #region update the log for Brand

                EMR_Patient_OtherName log_obj = dc.GetChangeSet().Updates.OfType<EMR_Patient_OtherName>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Patient_OtherNames.GetModifiedMembers(log_obj).ToList(), patient_otherName_id, user_id, "Patient Other Name- " + the_record.PatientID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.PatientOtherNameID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string DeletePatientOtherName(string patient_otherName_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Patient_OtherName schedule = new EMR_Patient_OtherName();
                schedule = (from c in dc.EMR_Patient_OtherNames where c.PatientOtherNameID == patient_otherName_id && c.Active == true select c).FirstOrDefault();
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
    }
}