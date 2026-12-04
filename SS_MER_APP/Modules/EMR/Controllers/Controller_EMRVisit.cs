using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.DynamicData;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRVisit
    {
        static string AccessProgramCode = "EMR";
        public static List<EMR_VisitView> GetAllVisit(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_VisitViews
                    where c.Active == true
                    orderby c.VisitNo ascending
                    select c).ToList();
        }

        public static EMR_VisitView GetVisitDetail(string visit_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_VisitViews where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteVisit(string visit_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Visit schedule = new EMR_Visit();
                schedule = (from c in dc.EMR_Visits where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveVisit(
           string visit_id,
           string user_id,
           string patient_id,
           string visit_on,
           string visit_no,
           string remark,
           string status,
           string location_id,
           string doctor_id,
           string special_id,
           string visit_type,
           string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Visit the_record = new EMR_Visit();

                if (visit_id == "" || visit_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Visit()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            VisitID = Guid.NewGuid().ToString(),
                            VisitNo = Controller_RunningNo.GetNewRunningCode("VisitNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Visits.InsertOnSubmit(the_record);
                        visit_id = the_record.VisitID;
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Visits where c.VisitID == visit_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                the_record.Remark = remark.Replace("%27", "'");
                the_record.Status = status;
                DateTime visit_date = DateTime.Today;
                DateTime.TryParseExact(visit_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out visit_date);
                the_record.VisitOn = visit_date;

                the_record.LocationID = location_id;
                the_record.DoctorID = doctor_id == "null" ? "" : doctor_id;
                the_record.SpecialityID = special_id;
                the_record.VisitType = visit_type;

                //Save Vital Sign
                if (the_record.Status != "New" && the_record.Status != "")
                {
                    EMR_VitalSign vital_sign = (from c in dc.EMR_VitalSigns where c.VisitID == the_record.VisitID && c.Active == true select c).FirstOrDefault();
                    EMR_VitalSign the_sign = new EMR_VitalSign();
                    if (vital_sign == null)
                    {
                        the_sign.VitalSignID = Guid.NewGuid().ToString();
                        the_sign.VisitID = the_record.VisitID;
                        the_sign.Status = "New";
                        the_sign.Weight = "";
                        the_sign.Height = "";
                        the_sign.BMI = "";
                        the_sign.BSA = "";
                        the_sign.Temperature = "";
                        the_sign.Pulse = "";
                        the_sign.Respiratory = "";
                        the_sign.Systolic = "";
                        the_sign.Diastolic = "";
                        the_sign.Waist = "";
                        the_sign.Oxygen = "";
                        the_sign.Pain = "";
                        the_sign.CreatedBy = user_id;
                        the_sign.CreatedOn = DateTime.Now;
                        the_sign.Active = true;
                        the_sign.ModifiedBy = user_id;
                        the_sign.ModifiedOn = DateTime.Now;
                        the_sign.LastAction = Guid.NewGuid().ToString();
                        dc.EMR_VitalSigns.InsertOnSubmit(the_sign);
                    }
                }

                #region update the log for Brand

                EMR_Visit log_obj = dc.GetChangeSet().Updates.OfType<EMR_Visit>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Visits.GetModifiedMembers(log_obj).ToList(), visit_id, user_id, "Visit- " + the_record.VisitNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.VisitID + "~" + the_record.VisitNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllServiceTypeDataJSONbyUOMID(string visit_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_VisitViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_VisitView
                         {
                             VisitID = c.VisitID
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static string GetAllVisitDataJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_VisitViews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.VisitNo.Contains(searchText)
                         || c.CustomerName.Contains(searchText)
                      || c.VisitType.ToString().Contains(searchText))

                       )

                         select c).OrderByDescending(c => c.VisitOn).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.PatientID = row.PatientID;
                the_record.PatientNo = row.CustomerCode;
                the_record.PatientName = row.CustomerName;
                the_record.Remark = row.Remark;
                the_record.Status = row.Status;
                the_record.LocationName = row.LocationName;
                the_record.DoctorName = row.DoctorName;
                the_record.DateOfBirth = CalculateAgeYear(Convert.ToDateTime(row.DOB));
                the_record.SpecialityTitle = row.SpecialityTitle;
                the_record.VisitType = row.VisitType;
                the_record.VisitOn = row.VisitOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string CalculateAgeYear(DateTime Dob)
        {
            DateTime Now = DateTime.Now;
            int Years = new DateTime(DateTime.Now.Subtract(Dob).Ticks).Year - 1;

            return String.Format(" {0} Year(s)  ",
            Years);

        }
        public static string GetAllVisitJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.EMR_VisitViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date)))

                         orderby c.VisitNo descending
                         select c).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.PatientNo = row.CustomerCode;
                the_record.PatientName = row.CustomerName;
                the_record.Remark = row.Remark;
                the_record.Status = row.Status;
                the_record.LocationName = row.LocationName;
                the_record.DoctorName = row.DoctorName;
                the_record.SpecialityTitle = row.SpecialityTitle;
                the_record.VisitType = row.VisitType;
                the_record.VisitOn = row.VisitOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetVisitDailyDataJSON(string startdate, string enddate, string visit_status, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (startdate != "" || startdate != null)
            {
                search_from_date = DateTime.ParseExact(startdate, "yyyy-MM-dd", culture);
            }
            if (enddate != "" || enddate != null)
            {
                search_to_date = DateTime.ParseExact(enddate, "yyyy-MM-dd", culture);
            }
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            if (visit_status == "All")
            {

                List<Daily_Patient_VisitResult> result_list = dc.Daily_Patient_Visit(search_from_date, search_to_date).ToList();

                List<visit_list_count> visit_list_Counts = new List<visit_list_count>();

                foreach (var row in result_list)
                {
                    var check_day = (from c in visit_list_Counts where c.day == row.VisitOn.Value.ToString("dd") select c).FirstOrDefault();
                    if (check_day == null)
                    {
                        visit_list_count visit = new visit_list_count();
                        visit.day = row.VisitOn.Value.ToString("dd");
                        visit.count = row.VisitCount.ToString();
                        visit_list_Counts.Add(visit);
                    }
                    else
                    {
                        check_day.count = (Convert.ToInt16(row.VisitCount) + Convert.ToInt16(check_day.count)).ToString();

                    }
                }

                foreach (var row in visit_list_Counts)
                {
                    dynamic record = new Newtonsoft.Json.Linq.JObject();
                    record.day = row.day;
                    record.val = Convert.ToInt16(row.count);
                    //record.ticketdate = row.TicketStatusOn.ToString("dd-MM-yyyy");

                    lists.Add(record);
                }
            }
            else
            {
                List<Daily_Patient_Visit_By_StatusResult> result_list = dc.Daily_Patient_Visit_By_Status(search_from_date, search_to_date, visit_status).ToList();

                List<visit_list_count> visit_list_Counts = new List<visit_list_count>();

                foreach (var row in result_list)
                {
                    var check_day = (from c in visit_list_Counts where c.day == row.VisitOn.Value.ToString("dd") select c).FirstOrDefault();
                    if (check_day == null)
                    {
                        visit_list_count visit = new visit_list_count();
                        visit.day = row.VisitOn.Value.ToString("dd");
                        visit.count = row.VisitCount.ToString();
                        visit_list_Counts.Add(visit);
                    }
                    else
                    {
                        check_day.count = (Convert.ToInt16(row.VisitCount) + Convert.ToInt16(check_day.count)).ToString();

                    }
                }

                foreach (var row in visit_list_Counts)
                {
                    dynamic record = new Newtonsoft.Json.Linq.JObject();
                    record.day = row.day;
                    record.val = Convert.ToInt16(row.count);

                    lists.Add(record);
                }
            }

            return lists.ToString();

        }


        public class visit_list_count
        {
            public string day { get; set; }
            public string count { get; set; }
        }

        public static string GetAllVisitDailyJSON(string visit_date, string visit_status, string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                DateTime visitdate = DateTime.Today;

                if (visit_date != "")
                {
                    DateTime.TryParseExact(visit_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out visitdate);

                }
                var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
                //Add into Query Statment
                if (visit_status == "All")
                {
                    var Query_daily = (from c in dc.EMR_VisitViews
                                       where c.Active == true && c.VisitOn.Value.Date == visitdate.Date
                                       orderby c.VisitOn descending

                                       select new EMR_VisitView
                                       {
                                           VisitID = c.VisitID,
                                           VisitNo = c.VisitNo,
                                           CustomerCode = c.CustomerCode,
                                           CustomerName = c.CustomerName,
                                           Remark = c.Remark,
                                           Status = c.Status,
                                           LocationName = c.LocationName,
                                           DoctorName = c.DoctorName,
                                           SpecialityTitle = c.SpecialityTitle,
                                           VisitType = c.VisitType,
                                           VisitOn = c.VisitOn
                                       }).ToList();


                    foreach (var row in Query_daily)
                    {
                        dynamic record = new Newtonsoft.Json.Linq.JObject();

                        record.VisitID = row.VisitID;
                        record.VisitNo = row.VisitNo;
                        record.PatientNo = row.CustomerCode;
                        record.PatientName = row.CustomerName;
                        record.Remark = row.Remark;
                        record.Status = row.Status;
                        record.LocationName = row.LocationName;
                        record.VisitType = row.VisitType;
                        record.DoctorName = row.DoctorName;
                        record.SpecialityTitle = row.SpecialityTitle;
                        record.VisitOn = row.VisitOn;
                        lists.Add(record);
                    }
                }
                else
                {
                    var Query_daily = (from c in dc.EMR_VisitViews
                                       where c.Active == true && c.VisitOn.Value.Date == visitdate.Date && c.Status == visit_status
                                       orderby c.VisitOn ascending

                                       select new EMR_VisitView
                                       {
                                           VisitID = c.VisitID,
                                           VisitNo = c.VisitNo,
                                           CustomerCode = c.CustomerCode,
                                           CustomerName = c.CustomerName,
                                           Remark = c.Remark,
                                           Status = c.Status,
                                           LocationName = c.LocationName,
                                           DoctorName = c.DoctorName,
                                           SpecialityTitle = c.SpecialityTitle,
                                           VisitType = c.VisitType,
                                           VisitOn = c.VisitOn
                                       }).ToList();



                    foreach (var row in Query_daily)
                    {
                        dynamic record = new Newtonsoft.Json.Linq.JObject();

                        record.VisitID = row.VisitID;
                        record.VisitNo = row.VisitNo;
                        record.PatientNo = row.CustomerCode;
                        record.PatientName = row.CustomerName;
                        record.Remark = row.Remark;
                        record.Status = row.Status;
                        record.LocationName = row.LocationName;
                        record.VisitType = row.VisitType;
                        record.DoctorName = row.DoctorName;
                        record.SpecialityTitle = row.SpecialityTitle;
                        record.VisitOn = row.VisitOn;
                        lists.Add(record);
                    }
                }
                return lists.ToString();
            }
            catch (Exception e) { return e.Message; }
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_Visits
                                        where
                       (
                        c.VisitNo.Contains(search_text)
                         || c.Status.Contains(search_text)
                         || c.Remark.Contains(search_text)
                      || c.VisitType.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.VisitID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetMedicalCertificate(string visitID)
        {
            LINQ_BillingDataContext bdc = new LINQ_BillingDataContext();
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            EMR_VisitView the_visit = (from c in dc.EMR_VisitViews where c.VisitID == visitID select c).FirstOrDefault();
            if (the_visit != null)
            {
                MedicalCertificateReportObject the_result = new MedicalCertificateReportObject();
                the_result.VisitID = the_visit.VisitID;
                the_result.VisitNo = the_visit.VisitNo;
                the_result.InvoiceNo = the_visit.ClinicVoucherNo;
                the_result.PatientName = the_visit.CustomerName;
                the_result.Contact = the_visit.Address;
                the_result.PatientContactNo = the_visit.ContactPerson;
                the_result.Age = CalculateAge(Convert.ToDateTime(the_visit.DOB));
                the_result.VisitOn = the_visit.VisitOn.Value.ToString("dd/MM/yyyy hh:mm tt");
   
                if(the_visit.VoucherDate==null)
                {
                    the_result.InvoiceOn = DateTime.Now.ToString("dd/MM/yyyy hh:mm tt");
                }
                else
                the_result.InvoiceOn = the_visit.VoucherDate.Value.ToString("dd/MM/yyyy hh:mm tt");
                the_result.Status = the_visit.InvoiceStatus;
                the_result.PaitentNo = the_visit.CustomerCode;
                the_result.DoctorNo = the_visit.DoctorNo;
                the_result.DoctorContact = the_visit.EmergencyContact;

                Mst_CustomerView patient = (from c in dc_mst.Mst_CustomerViews where c.CustomerID == the_visit.PatientID select c).FirstOrDefault();
                the_result.Sex = "Male";
           
                the_result.Contact = patient.ContactInfo;
                the_result.dob = patient.DOB.Value.ToString("dd/MM/yyyy");
                //the_result.PassportNo=patient.Pas
                EMR_Invoice the_Invoice = (from c in bdc.EMR_Invoices where c.VisitID == the_visit.VisitID && c.Active==true select c).FirstOrDefault();
                if (the_Invoice != null){
                    var LastInvoicedate = Convert.ToString(the_Invoice.LastAction).Split('~');

                    if (LastInvoicedate.Length == 1)
                    {
                        the_result.FinalInvoiceDate = "";
                    }
                    else
                    {
                        the_result.FinalInvoiceDate = LastInvoicedate[1];
                    }
                }
                #region vital sign 
                EMR_VitalSign vitalsign = (from c in dc.EMR_VitalSigns where c.VisitID == visitID select c).FirstOrDefault();
                the_result.height = vitalsign.Height;
                the_result.Weight = vitalsign.Weight;
                the_result.Bp = vitalsign.Systolic;
                the_result.Pulse = vitalsign.Pulse;
                the_result.Temperature = vitalsign.Temperature;
                the_result.Respiratory = vitalsign.Respiratory;
                the_result.Oxygen = vitalsign.Oxygen;
                the_result.Pain = vitalsign.Pain;
                the_result.VitalsingID = vitalsign.VitalSignID;

                #endregion

                #region Complaint
                string complaint_text = "";
                List<EMR_Complaint> the_complains = (from c in dc.EMR_Complaints
                                                     where
                         c.VisitID == visitID
                         && c.Active == true
                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_Complaint the_complain in the_complains)
                {
                    complaint_text = complaint_text + "<li>" + the_complain.ComplaintDescription + "</li>";
                }
                the_result.Complaints = "<ul>" + complaint_text + "</ul>";
                #endregion
                #region Diagnosis
                string diagnosis_text = "";
                List<EMR_Diagnosi> the_diagnosis = (from c in dc.EMR_Diagnosis
                                                    where
                         c.VisitID == visitID
                         && c.Active == true
                                                    select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_Diagnosi the_diagnosi in the_diagnosis)
                {
                    diagnosis_text = diagnosis_text + "<li>" + the_diagnosi.DiagnosisNote + "</li>";
                }
                the_result.Diagnosis = "<ul>" + diagnosis_text + "</ul>";
                #endregion

                #region DocComm
                string docComm_text = "";
                List<EMR_DocComment> the_docComms = (from c in dc.EMR_DocComments
                                                     where
                          c.VisitID == visitID
                          && c.Active == true
                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_DocComment the_docComm in the_docComms)
                {
                    docComm_text = docComm_text + "<li>" + the_docComm.Commnet + "</li>";
                }
                the_result.DocComment = "<ul>" + docComm_text + "</ul>";
                #endregion
                #region Pys_Exam
                string pys_Exam = "";
                List<EMR_PhysicalExam> the_pys_exams = (from c in dc.EMR_PhysicalExams
                                                        where
                         c.VisitID == visitID
                         && c.Active == true
                                                        select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_PhysicalExam the_pys_exam in the_pys_exams)
                {
                    pys_Exam = pys_Exam + "<li>" + the_pys_exam.ExamDescription + "</li>";
                }
                the_result.PysicalExam = "<ul>" + pys_Exam + "</ul>";
                #endregion 
                #region ProgressNote
                string progress_note = "";
                List<EMR_ProgressNote> the_progress_notes = (from c in dc.EMR_ProgressNotes
                                                             where
                             c.VisitID == visitID
                             && c.Active == true
                                                             select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_ProgressNote the_progress_note in the_progress_notes)
                {
                    progress_note = progress_note + "<li>" + the_progress_note.Progress + "</li>";
                }
                the_result.ProgressNote = "<ul>" + progress_note + "</ul>";
                #endregion
                #region FamilyHistory
                string family_history = "";
                List<EMR_FamilyHistory> the_family_historys = (from c in dc.EMR_FamilyHistories
                                                               where
                             c.VisitID == visitID
                             && c.Active == true
                                                               select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_FamilyHistory the_family_history in the_family_historys)
                {
                    family_history = family_history + "<li>" + the_family_history.FamilyHistory + "</li>";
                }
                the_result.FamilyHistory = "<ul>" + family_history + "</ul>";
                #endregion
                #region SocialHistory
                string social_history = "";
                List<EMR_SocialHistory> the_social_historys = (from c in dc.EMR_SocialHistories
                                                               where
                             c.VisitID == visitID
                             && c.Active == true
                                                               select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_SocialHistory the_social_history in the_social_historys)
                {
                    social_history = social_history + "<li>" + the_social_history.SocialHistory + "</li>";
                }
                the_result.SocialHistory = "<ul>" + social_history + "</ul>";
                #endregion     
                #region Allergies
                string allergies = "";
                List<EMR_AllergyView> the_allergies = (from c in dc.EMR_AllergyViews
                                                       where
                             c.VisitID == visitID
                             && c.Active == true
                                                   select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_AllergyView the_allergie in the_allergies)
                {
                    allergies = allergies + the_allergie.AllergyTypeName + ",";
                }
                the_result.Allergies = allergies;
                #endregion    
                #region Medical_history
                string medical_history = "";
                List<EMR_PastMedicalHistory> the_medical_historys = (from c in dc.EMR_PastMedicalHistories
                                                                     where
                            c.VisitID == visitID
                            && c.Active == true
                                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_PastMedicalHistory the_medical_history in the_medical_historys)
                {
                    medical_history = medical_history + "<li>" + the_medical_history.MedicalHistory + "</li>";
                }
                the_result.MedicalHistory = "<ul>" + medical_history + "</ul>";
                #endregion

                #region Medical_history(,)
                string medical_history1 = "";
                List<EMR_PastMedicalHistory> the_medical_history1s = (from c in dc.EMR_PastMedicalHistories
                                                                     where
                            c.VisitID == visitID
                            && c.Active == true
                                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_PastMedicalHistory the_medical_history1 in the_medical_history1s)
                {
                    medical_history1 = medical_history1 + "," + the_medical_history1.MedicalHistory + ",";
                }
                the_result.MedicalHistory1 = "" + medical_history1 + "";
                #endregion

                #region MedicationOld
                //string medication_text = "";
                //var Order = (from c in bdc.EMR_OrderViews where c.Active == true && c.ReferenceID == visitID select c).FirstOrDefault();

                //if (Order != null)
                //{
                //    List<EMR_OrderItemView> the_medications = (from c in bdc.EMR_OrderItemViews
                //                                               where
                //             c.OrderID == Order.OrderID && c.itemGroupType == "Medical Treatment"
                //             && c.Active == true
                //                                               select c).OrderBy(c => c.CreatedOn).ToList();
                //    foreach (EMR_OrderItemView the_medication in the_medications)
                //    {
                //        medication_text = medication_text + "<div class='col-md-12 row'><li ><div class='col-md-3 ItemFrame'>" + the_medication.ItemName + "</div><div class='col-md-1 padding'>" + the_medication.Qty + "</div><div class='col-md-2 uom'>" + the_medication.UomLabel + "</div></li></div>";
                //    }
                //}
                //the_result.Medication = "<ul>" + medication_text + "</ul>";
                the_result.DoctorName = the_visit.DoctorName;
                #endregion

                #region Medication clinic invoice
                //string INVclinic_medication = "";
                //var INV = (from c in bdc.EMR_ClinicItemViews where c.Active == true && c.VisitID == visitID select c).FirstOrDefault();
                //if (INV != null)
                //{
                //    List<EMR_ClinicItemView> the_clinicMedications = (from c in bdc.EMR_ClinicItemViews
                //                                                     where
                //              c.VisitID == INV.VisitID
                //              && c.Active == true
                //                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                //    foreach (EMR_ClinicItemView the_clinicMedication in the_clinicMedications)
                //    {
                //        INVclinic_medication = INVclinic_medication + "<div class='col-md-12 row'><li ><div class='col-md-3 ItemFrame'>" + the_clinicMedication.ItemName + "</div></li></div>";
                //    }
                //}

                //the_result.Medication = "<ul>" + INVclinic_medication + "</ul>";//For Medication 

                #endregion

                #region Treatment clinic invoice
                string INVclinic_treat = "";
                var CLN = (from c in bdc.EMR_ClinicViews where c.Active == true && c.VisitID == visitID select c).FirstOrDefault();
                if (CLN != null)
                {
                    List<EMR_ClinicServicesView> the_clinicTreats = (from c in bdc.EMR_ClinicServicesViews
                                                                    where
                             c.VisitID == CLN.VisitID
                             && c.Active == true
                                                               select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_ClinicServicesView the_clinicTreat in the_clinicTreats)
                    {
                        INVclinic_treat = INVclinic_treat + "<div class='col-md-12 row'><li ><div class='col-md-3 ItemFrame'>" + the_clinicTreat.ServiceTypeName + "</div><div class='col-md-2'>" +"("+ the_clinicTreat.ServiceTypeSubName + ")" +"</div></li></div>";
                    }
                }

                the_result.Treatment = "<ul>" + INVclinic_treat + "</ul>";//For Treatment 
              //  the_result.DoctorName = the_visit.DoctorName;
                #endregion
                #region TreatmentOld
                //string Treatment_text = "";

                //if (Order != null)
                //{
                //    List<EMR_OrderItemView> the_treatments = (from c in bdc.EMR_OrderItemViews
                //                                              where
                //            c.OrderID == Order.OrderID && c.itemGroupType != "Medical Treatment"
                //            && c.Active == true
                //                                              select c).OrderBy(c => c.CreatedOn).ToList();
                //    foreach (EMR_OrderItemView the_treatment in the_treatments)
                //    {
                //        Treatment_text = Treatment_text + "<div class='col-md-12 row'><li ><div '>" + the_treatment.ItemName + "</li></div>";
                //    }
                //}
                //the_result.Treatment = "<ul>" + Treatment_text + "</ul>";

                #endregion
                #region  Passport No
                EMR_Patient_ID patient_passport = (from c in dc.EMR_Patient_IDs where c.PatientID == the_visit.PatientID  && c.Active==true && c.IDtype== "Passport No" select c).FirstOrDefault();
                if (patient_passport == null)
                {
                    the_result.PassportNo = "";
                }
                else
                {
                    the_result.PassportNo = patient_passport.IDNo;
                }
                #endregion

                #region MedicalRecord_ServiceType
                string emrServiceType_medication = "";
                var EMR = (from c in dc.EMR_ServiceTypeViews where c.Active == true && c.VisitID == visitID select c).FirstOrDefault();
                if (EMR != null)
                {
                    List<EMR_ServiceTypeView> MR_ServiceTypes = (from c in dc.EMR_ServiceTypeViews
                                                                       where
                               c.VisitID == EMR.VisitID
                               && c.Active == true
                                                                      select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_ServiceTypeView MR_ServiceType in MR_ServiceTypes)
                    {
                        emrServiceType_medication = emrServiceType_medication + "<div class='col-md-12 row'><li ><div class='col-md-3 ItemFrame'>" + MR_ServiceType.ServiceTypeName + "</div></li></div>";
                    }
                }

                the_result.Medication = "<ul>" + emrServiceType_medication + "</ul>";//For Medication 

                #endregion

                #region MedicalRecord_MedicineItem
                string emr_Medicine = "";
                var EMI = (from c in dc_mst.EMR_MedicineItemViews where c.Active == true && c.VisitID == visitID select c).FirstOrDefault();
                if (EMI != null)
                {
                    List<EMR_MedicineItemView> EMR_MedicineItems = (from c in dc_mst.EMR_MedicineItemViews
                                                                    where
                              c.VisitID == EMI.VisitID
                              && c.Active == true
                                                                     select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_MedicineItemView EMR_MedicineItem in EMR_MedicineItems)
                    {
                        emr_Medicine = emr_Medicine + "<div class='col-md-12 row'><li ><div class='col-md-3 ItemFrame'>" + EMR_MedicineItem.ItemName + "</div></li></div>";
                    }
                }

                the_result.Treatment = "<ul>" + emr_Medicine + "</ul>";//For Treatment 
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.VisitID = the_result.VisitID;
                record.VisitNo = the_result.VisitNo;
                record.PatientName = the_result.PatientName;
                record.Complaints = the_result.Complaints;
                record.Age = the_result.Age;
                record.VisitOn = the_result.VisitOn;
                record.InvoiceNo = the_result.InvoiceNo;
                record.InvoiceOn = the_result.InvoiceOn;
                record.Status = the_result.Status;
                record.Diagnosis = the_result.Diagnosis;
                record.DocComment = the_result.DocComment;
                record.Medication = the_result.Medication;
                record.PysicalExam = the_result.PysicalExam;
                record.ProgressNote = the_result.ProgressNote;
                record.FamilyHistory = the_result.FamilyHistory;
                record.SocialHistory = the_result.SocialHistory;
                record.Allergies = the_result.Allergies;
                record.MedicalHistory = the_result.MedicalHistory;
                record.PaitentNo = the_result.PaitentNo;
                record.DoctorName = the_result.DoctorName;
                record.dob = the_result.dob;
                record.Sex = the_result.Sex;
                record.height = the_result.height;
                record.Weight = the_result.Weight;
                record.Bp = the_result.Bp;
                record.Pulse = the_result.Pulse;
                record.Temperature = the_result.Temperature;
                record.Oxygen = the_result.Oxygen;
                record.Pain = the_result.Pain;
                record.Respiratory = the_result.Respiratory;
                record.Treatment = the_result.Treatment;
                record.VitalsingID = the_result.VitalsingID;
                record.Contact = the_result.Contact;
                record.PatientContactNo = the_result.PatientContactNo;
                record.DoctorNo = the_result.DoctorNo;
                record.DoctorContact = the_result.DoctorContact;
                record.MedicalHistory1 = the_result.MedicalHistory1;
                record.PassportNo = the_result.PassportNo;
                record.FinalInvoiceDate = the_result.FinalInvoiceDate;
                return record.ToString();

            }
            else
            {
                return "";
            }


        }
        public static string CalculateAge(DateTime Dob)
        {
            DateTime Now = DateTime.Now;
            int Years = new DateTime(DateTime.Now.Subtract(Dob).Ticks).Year - 1;
            DateTime PastYearDate = Dob.AddYears(Years);
            int Months = 0;
            for (int i = 1; i <= 12; i++)
            {
                if (PastYearDate.AddMonths(i) == Now)
                {
                    Months = i;
                    break;
                }
                else if (PastYearDate.AddMonths(i) >= Now)
                {
                    Months = i - 1;
                    break;
                }
            }
            int Days = Now.Subtract(PastYearDate.AddMonths(Months)).Days;

            return String.Format(" {0} Year(s) {1} Month(s) {2} Day(s) ",
            Years, Months, Days);
        }
    }

    public class MedicalCertificateReportObject
    {
        public string VisitID { get; set; }
        public string PaitentNo { get; set; }

        public string VisitNo { get; set; }
        public string PatientName { get; set; }
        public string Age { get; set; }
        public string VisitOn { get; set; }
        public string InvoiceOn { get; set; }
        public string InvoiceNo { get; set; }
        public string Status { get; set; }
        public string Complaints { get; set; }
        public string Diagnosis { get; set; }
        public string DocComment { get; set; }
        public string PysicalExam { get; set; }
        public string ProgressNote { get; set; }
        public string Medication { get; set; }
        public string Treatment { get; set; }
        public string FamilyHistory { get; set; }
        public string SocialHistory { get; set; }
        public string Allergies { get; set; }
        public string MedicalHistory { get; set; }
        public string DoctorName { get; set; }
        public string Sex { get; set; }
        public string dob { get; set; }
        public string Department { get; set; }
        public string height { get; set; }
        public string Weight { get; set; }
        public string Bp { get; set; }
        public string Pulse { get; set; }
        public string Temperature { get; set; }
        public string Oxygen { get; set; }
        public string Pain { get; set; }
        public string Respiratory { get; set; }
        public string VitalsingID { get; set; }
        public string PassportNo  { get; set; }
        public string Contact  { get; set; }
        public string DoctorNo { get; set; }
        public string DoctorContact { get; set; }
        public string MedicalHistory1 { get; set; }
        public string FinalInvoiceDate { get; set; }
        public string PatientContactNo { get; set; }





    }

}