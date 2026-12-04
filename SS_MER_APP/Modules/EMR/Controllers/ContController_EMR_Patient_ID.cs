using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    
    public class ContController_EMR_Patient_ID

    {
        static string AccessProgramCode = "EMR";
        public static string GetAllPatientIDDataJSONbyPatientID(string patient_id, string RequestID)
        {
            //Security Check
           if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_Patient_IDViews
                         where c.Active == true && c.PatientID == patient_id
                        
                         select new EMR_Patient_IDView
                         {
                             PatientIdentifierID = c.PatientIdentifierID,
                             PatientID = c.PatientID,
                             IDNo = c.IDNo,
                             IDtype = c.IDtype,
                             ActiveFrom = c.ActiveFrom,
                             PatientName = c.PatientName,
                             PatientNo = c.PatientNo,
                             ActiveTo = c.ActiveTo,
                             CreatedOn= c.CreatedOn

                         }).OrderByDescending(c => c.CreatedOn).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.PatientIdentifierID = row.PatientIdentifierID;
                the_record.PatientID = row.PatientID;
                the_record.IDNo = row.IDNo;
                the_record.IDtype = row.IDtype;
                the_record.ActiveFrom = row.ActiveFrom;
                the_record.PatientName = row.PatientName;
                the_record.PatientNo = row.PatientNo;
                the_record.ActiveTo = row.ActiveTo;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SavePatientID(
      string patient_ID_id,
      string user_id,
      string patient_id,
      string id_no,
      string id_type,
      string active_from,
      string active_to,
      string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Patient_ID the_record = new EMR_Patient_ID();

                if (patient_ID_id == "" || patient_ID_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Patient_ID()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            PatientIdentifierID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Patient_IDs.InsertOnSubmit(the_record);
                        patient_ID_id = the_record.PatientIdentifierID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Patient_IDs where c.PatientIdentifierID == patient_ID_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                DateTime Active_from = DateTime.Today;
                DateTime.TryParseExact(active_from, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out Active_from);
                DateTime Active_to = DateTime.Today;
                DateTime.TryParseExact(active_to, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out Active_to);
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                the_record.IDNo = id_no == "undefined" ? "" : id_no;
                the_record.IDtype = id_type == "undefined" ? "" : id_type;
                the_record.ActiveFrom = Active_from;
                the_record.ActiveTo = Active_to;





                #region update the log for Brand

                EMR_Patient_ID log_obj = dc.GetChangeSet().Updates.OfType<EMR_Patient_ID>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Patient_IDs.GetModifiedMembers(log_obj).ToList(), patient_ID_id, user_id , "EMR Patient ID-" + the_record.IDNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.PatientIdentifierID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string DeletePatientID(string patient_ID_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
               if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Patient_ID schedule = new EMR_Patient_ID();
                schedule = (from c in dc.EMR_Patient_IDs where c.PatientIdentifierID == patient_ID_id && c.Active == true select c).FirstOrDefault();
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