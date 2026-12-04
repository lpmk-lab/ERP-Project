using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Globalization;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;
using System.Data.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRVitalSign
    {
        static string AccessProgramCode = "EMR";
        public static EMR_VitalSignView GetVitalSign(string sign_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_VitalSignViews where c.VitalSignID == sign_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteVitalSign(string sign_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_VitalSign schedule = new EMR_VitalSign();
                schedule = (from c in dc.EMR_VitalSigns where c.VitalSignID == sign_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = sign_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveVitalSign(
           string sign_id,
           string visit_id,
           string weight,
           string height,
           string bmi,
           string bsa,
           string temperature,
           string pulse,
           string respiratory,
           string systolic,
           string diastolic,
           string waist,
           string oxygen,
           string pain,
           string status, 
           string vital_date,
           string short_index,
           string map,
           string pulse_pressure,
           string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_VitalSign the_record = new EMR_VitalSign();

                if (sign_id == "" || sign_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_VitalSign()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            VitalSignID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_VitalSigns.InsertOnSubmit(the_record);
                        sign_id = the_record.VitalSignID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_VitalSigns where c.VitalSignID == sign_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                the_record.Weight = weight;
                the_record.Height = height;
                the_record.BMI = bmi;
                the_record.BSA = bsa;
                the_record.Temperature = temperature;
                the_record.Pulse = pulse;
                the_record.Respiratory = respiratory;
                the_record.Systolic = systolic;
                the_record.Diastolic = diastolic;
                the_record.Status = status;              
                the_record.Waist = waist;
                the_record.ShortIndex = short_index;
                the_record.MeanArterialPressure = map;
                the_record.PulsePressure = pulse_pressure;
                the_record.Oxygen = oxygen;
                the_record.Pain = pain;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime vital_Date = DateTime.Today;
                DateTime.TryParseExact(vital_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out vital_Date);
                the_record.VitalSignOn = vital_Date;
                #region update the log for Brand

                EMR_VitalSign log_obj = dc.GetChangeSet().Updates.OfType<EMR_VitalSign>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_VitalSigns.GetModifiedMembers(log_obj).ToList(), sign_id, RequestID, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.VitalSignID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetAllVitalJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();

            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.EMR_VitalSignViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date)))

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.VitalSignID = row.VitalSignID;
                the_record.VisitNo = row.VisitNo;
                the_record.Weight = row.Weight;
                the_record.Height = row.Height;
                the_record.BMI = row.BMI;
                the_record.BSA = row.BSA;
                the_record.Temperature = row.Temperature;
                the_record.Pulse = row.Pulse;
                the_record.Respiratory = row.Respiratory;
                the_record.Systolic = row.Systolic;
                the_record.Diastolic = row.Diastolic;
                the_record.Waist = row.Waist;
                the_record.Oxygen = row.Oxygen;
                the_record.Pain = row.Pain;
                the_record.VisitType = row.VisitType;
                the_record.Status = row.Status;
                the_record.PatientName = row.CustomerName;
                the_record.PatientNo = row.CustomerCode;
                the_record.DateOfBirth = row.DOB;
                the_record.VisitStatus = row.VisitStatus;
                the_record.ShortIndex = row.ShortIndex;
                the_record.MeanArterialPressure = row.MeanArterialPressure;
                the_record.PulsePressure = row.PulsePressure;
                the_record.VitalSignOn = row.VitalSignOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();

           
            //Add into Query Statment
            var Query = (from c in dc.EMR_VitalSignViews
                         where c.Active == true
                         && c.VisitID== visit_id

                         select c).OrderByDescending(c => c.CreatedOn).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.VitalSignID = row.VitalSignID;
                the_record.VisitNo = row.VisitNo;
                the_record.Weight = row.Weight;
                the_record.Height = row.Height;
                the_record.BMI = row.BMI;
                the_record.BSA = row.BSA;
                the_record.Temperature = row.Temperature;
                the_record.Pulse = row.Pulse;
                the_record.Respiratory = row.Respiratory;
                the_record.Systolic = row.Systolic;
                the_record.Diastolic = row.Diastolic;
                the_record.Waist = row.Waist;
                the_record.Oxygen = row.Oxygen;
                the_record.Pain = row.Pain;
                the_record.VisitType = row.VisitType;
                the_record.Status = row.Status;
                the_record.PatientName = row.CustomerName;
                the_record.PatientNo = row.CustomerCode;
                the_record.DateOfBirth = row.DOB;
                the_record.VisitStatus = row.VisitStatus;
                the_record.ShortIndex = row.ShortIndex;
                the_record.MeanArterialPressure = row.MeanArterialPressure;
                the_record.PulsePressure = row.PulsePressure;
                the_record.VitalSignOn = row.VitalSignOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static EMR_VitalSignView GetVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();


            //Add into Query Statment
            EMR_VitalSignView row = (from c in dc.EMR_VitalSignViews
                         where c.Active == true
                         && c.VisitID == visit_id

                         select c).OrderByDescending(c => c.CreatedOn).FirstOrDefault();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
      
                return row;
            }
        
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_VitalSignViews
                                        where
                       (
                        c.VisitNo.Contains(search_text)
                         || c.Weight.Contains(search_text)
                         || c.Height.Contains(search_text)
                      || c.VisitType.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.VitalSignID).ToList();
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
