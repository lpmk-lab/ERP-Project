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

    public class Controller_EMRPatientDetail
    {
        static string AccessProgramCode = "EMR";
        public static List<EMR_PatientDetailView> GetAllPatientDetail(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_PatientDetailViews
                    where c.Active == true

                    select c).OrderByDescending(c => c.PatientName).ToList();
        }

        public static EMR_PatientDetailView GetPatientDetail(string patient_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_PatientDetailViews where c.PatientID == patient_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeletePatientDetail(string patient_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_PatientDetail schedule = new EMR_PatientDetail();
                schedule = (from c in dc.EMR_PatientDetails where c.PatientID == patient_id && c.Active == true select c).FirstOrDefault();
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

        public static string SavePatientDetail(
            string patient_id,
            string user_id,
            string patient_no,
            string mrd_type,
            string f_name,
            string m_name,
            string l_name,
            string guardian,
            string gender,
            string DOB,
            string IsDOBapproxi,
            string buddish_date,
            string dob_dd,
            string dob_mm,
            string dob_yyyy,
            string IsVip,
            string vip_patient_type,
            string IsAnony,
            string title,
            string blood,
            string nation,
            string language,
            string IsInter_req,
            string occupation,
            string patientType,
            string religion,
            string addressNo,
            string building,
            string lane,
            string road,
            string area,
            string township,
            string district,
            string district_edit,
            string state,
            string country,
            string c_code,
            string residential_ph,
            string phone,
            string email,
            string receive_new,
            string national_id,
            string active_from,
            string active_to,
            string reg_on,
            string reg_by,
            string location_id,
            string reg_status,
            string insurance_id,
            string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_PatientDetail the_record = new EMR_PatientDetail();

                if (patient_id == "" || patient_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_PatientDetail()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            PatientID = Guid.NewGuid().ToString(),
                            PatientNo = Controller_RunningNo.GetNewRunningCode("PatientNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_PatientDetails.InsertOnSubmit(the_record);
                        patient_id = the_record.PatientID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_PatientDetails where c.PatientID == patient_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.MRDType = mrd_type;
                the_record.FirstName = f_name.Replace("%27", "'");
                the_record.MiddleName = m_name.Replace("%27", "'");
                the_record.LastName = l_name;
                the_record.Guardian = guardian;
                the_record.Gender = gender;
                string Dob = "";
                if (dob_yyyy != "" && dob_mm != "" && dob_dd != "")
                {
                    Dob = dob_yyyy + "/" +
     (Convert.ToInt32(dob_mm) < 10 ? "0" : "") + (Convert.ToInt32(dob_mm)).ToString() + "/" + (Convert.ToInt32(dob_dd) < 10 ? "0" : "") + (Convert.ToInt32(dob_dd)).ToString();

                }
                else
                {
                    Dob += dob_yyyy == "" ? "1920": dob_yyyy;
                    Dob+= "/"+  (dob_mm == "" ? "01" : (Convert.ToInt32(dob_mm) < 10 ? "0" : "") + (Convert.ToInt32(dob_mm)).ToString());
                    Dob+= "/"+  (dob_dd == "" ? "01" : (Convert.ToInt32(dob_dd) < 10 ? "0" : "") + (Convert.ToInt32(dob_dd)).ToString());
                }
                DateTime dob = DateTime.Today;

                DateTime.TryParseExact(Dob, "yyyy/MM/dd", enUS, DateTimeStyles.None, out dob);
                the_record.DateOfBirth = dob;


                the_record.IsDOBApproximate = Convert.ToBoolean(IsDOBapproxi);

                the_record.BuddhistDate = Convert.ToBoolean(buddish_date);

                the_record.DOB_DD = dob_dd;
                the_record.DOB_MM = dob_mm;
                the_record.DOB_YYYY = dob_yyyy;
                the_record.IsVIP = Convert.ToBoolean(IsVip);
                the_record.VIPPatientType = vip_patient_type;
                the_record.IsAnonymous = Convert.ToBoolean(IsAnony);
                the_record.Tilte = title;
                the_record.BloodGroup = blood;
                the_record.Nationality = nation;
                the_record.PreferredLanguage = language;
                the_record.InterpreterRequired = Convert.ToBoolean(IsInter_req);
                the_record.Occupation = occupation;
                the_record.PatientType = patientType;
                the_record.Religion = religion;
                the_record.AddressNo = addressNo;
                the_record.Building = building;
                the_record.Lane = lane;
                the_record.Road = road;
                the_record.Area = area;
                the_record.City = township;
                the_record.District = district;
                the_record.DistrictEdit = Convert.ToBoolean(district_edit);
                the_record.State = state;
                the_record.Country = country;
                the_record.ZipCode = c_code;
                the_record.ResidentailPhone = residential_ph;
                the_record.MobileNo = string.IsNullOrEmpty(phone) ? "" : phone;
                the_record.Email = string.IsNullOrEmpty(email) ? "" : email;
                the_record.ReceivedHostpitalNews = receive_new;
                the_record.NationalID = national_id;
                the_record.InsuranceID = insurance_id;
                DateTime reg_date = DateTime.Today;
                DateTime.TryParseExact(reg_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out reg_date);
                the_record.RegistrationOn = reg_date;
                the_record.RegisterBy = reg_by;
                the_record.LocationID = location_id;
                the_record.RegisterationStatus = reg_status;

                if (m_name == null)
                    the_record.PatientName = title + " " + f_name + " " + l_name;
                else
                    the_record.PatientName = title + " " + f_name + " " + m_name + " " + l_name;

                DateTime from = DateTime.Today;
                DateTime.TryParseExact(active_from, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out from);
                the_record.AciveFrom = from;

                DateTime to = DateTime.Today;
                DateTime.TryParseExact(active_to, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out to);
                the_record.AciveFrom = to;

                #region update the log for Brand

                EMR_PatientDetail log_obj = dc.GetChangeSet().Updates.OfType<EMR_PatientDetail>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_PatientDetails.GetModifiedMembers(log_obj).ToList(), patient_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.PatientID + "~" + the_record.PatientNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllPatientDetailDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_PatientDetailViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_PatientDetailView
                         {
                             PatientID = c.PatientID,
                             PatientName = c.PatientName,
                             PatientNo = c.PatientNo,
                             PatientType = c.PatientType,
                             NationalID = c.NationalID,
                             InsuranceID = c.InsuranceID,
                             InsuranceName = c.InsuranceName,
                             RegisterBy = c.RegisterBy,
                             Gender = c.Gender,
                             MobileNo = c.MobileNo,
                             Email = c.Email,
                             CreatedByCode = c.CreatedByCode,
                             CreatedOn = c.CreatedOn

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string SearchAllPatientDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.EMR_PatientDetailViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.PatientName.Contains(searchText)
                                    || c.PatientNo.Contains(searchText)
                                     || c.NationalID.Contains(searchText)
                                      || c.City.Contains(searchText)
                                    || c.MobileNo.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.PatientName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.PatientID = row.PatientID;
                the_record.PatientNo = row.PatientNo;
                the_record.CustomerCode = row.CustomerCode;
                the_record.CustomerName = row.CustomerName;
                the_record.MRDType = row.MRDType;
                the_record.PatientName = row.PatientName;
                the_record.Guardian = row.Guardian;
                the_record.PatientType = row.PatientType;
                the_record.NationalID = row.NationalID;
                the_record.Gender = row.Gender;
                the_record.MobileNo = row.MobileNo;
                the_record.Email = row.Email;
                the_record.DateOfBirth = row.DateOfBirth;
                the_record.City = row.City;
                the_record.BuddhistDate = row.BuddhistDate;
                the_record.CreatedOn = row.CreatedOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllPatientDetailJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.EMR_PatientDetailViews
                         where c.Active == true
                         &&
                         (
                            (search_date == "false") ||
                            (search_date == "true" &&
                                (
                                    (search_period == "true" && c.RegistrationOn.Value.Date >= from_date_search.Date && c.RegistrationOn.Value.Date <= to_date_search.Date)
                                    || (search_period == "false" && c.RegistrationOn.Value.Date == from_date_search.Date)
                                )
                            )
                         )
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.PatientName.Contains(searchText)
                                    || c.PatientNo.Contains(searchText)
                                      || c.MobileNo.Contains(searchText)
                                       || c.City.Contains(searchText)
                                        || c.NationalID.Contains(searchText)
                                )
                            )
                         )
                         select c).Take(200).OrderByDescending(c => c.PatientName).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.PatientID = row.PatientID;
                the_record.PatientNo = row.PatientNo;
                the_record.MRDType = row.MRDType;
                the_record.PatientName = row.PatientName;
                the_record.Guardian = row.Guardian;
                the_record.PatientType = row.PatientType;
                the_record.NationalID = row.NationalID;
                the_record.Gender = row.Gender;
                the_record.MobileNo = row.MobileNo;
                the_record.Email = row.Email;
                the_record.BuddhistDate = row.BuddhistDate;
                the_record.CreatedOn = row.CreatedOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_PatientDetails
                                        where
                       (
                        c.FirstName.Contains(search_text)
                         || c.MiddleName.Contains(search_text)
                         || c.LastName.Contains(search_text)
                      || c.RegisterBy.ToString().Contains(search_text)
                      || c.Country.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.PatientID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetPatientHistory(string patientID, string from_date, string to_date, string search_all)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
            Mst_CustomerView the_patient = (from c in dc_mst.Mst_CustomerViews where c.CustomerID == patientID && c.Active == true select c).FirstOrDefault();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out to_date_search);
            if (the_patient != null)
            {
                PatientHistoryReportObject the_result = new PatientHistoryReportObject();
                the_result.PatientName = the_patient.CustomerName;
                the_result.PatientNo = the_patient.CustomerCode;
                the_result.MRDType = the_patient.Description;
                the_result.RegistrationOn = the_patient.CreatedOn.ToString("dd/MM/yyyy hh:mm tt");
                the_result.AddressNo = the_patient.ContactInfo;
                the_result.MobileNo = the_patient.ContactPerson;
                the_result.CreatedByCode = the_patient.CreatedByCode;

                #region visit
                string visit_no = "";
                List<EMR_VisitView> visits = (from c in dc.EMR_VisitViews
                                              where
                                              c.CustomerID == patientID
                                              && c.Active == true
                                               && ((search_all == "false" && (c.VisitOn.Value.Date >= from_date_search.Date && c.VisitOn.Value.Date <= to_date_search.Date))
                                               || search_all == "true")
                                              select c).OrderBy(c => c.CreatedOn).ToList();
                List<PatientHistoryReportObject> return_dataList = new List<PatientHistoryReportObject>();
                foreach (EMR_VisitView the_visit in visits)
                {
                    visit_no =  the_visit.VisitNo + " When " + the_visit.VisitOn ;

                    #region Complaint
                    string complaint_text = "";
                    List<EMR_ComplaintView> the_complains = (from c in dc.EMR_ComplaintViews
                                                             where
                                 c.VisitID == the_visit.VisitID
                                 && c.Active == true
                                   && ((search_all == "false" && (c.ComplaintOn.Value.Date >= from_date_search.Date && c.ComplaintOn.Value.Date <= to_date_search.Date))
                                                            || search_all == "true")
                                                             select c).OrderBy(c => c.CreatedOn).ToList();
                  
                    foreach (EMR_ComplaintView the_complain in the_complains)
                    {
                        complaint_text = complaint_text + "<li>" + the_complain.ComplaintDescription + ", " + the_complain.CreatedByCode + ", " + the_complain.ComplaintOn + "</li>";
                    }
                    the_result.Complaints =  complaint_text + "</ul> ";
                    #endregion

                    #region Physical Exam
                    string physical_exam = "";
                    List<EMR_PhysicalExamView> the_exams = (from c in dc.EMR_PhysicalExamViews
                                                            where
                              c.VisitID == the_visit.VisitID
                             && c.Active == true
                              && ((search_all == "false" && (c.ExamOn.Value.Date >= from_date_search.Date && c.ExamOn.Value.Date <= to_date_search.Date))
                                                      || search_all == "true")
                                                            select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_PhysicalExamView the_exam in the_exams)
                    {
                        physical_exam = physical_exam + "<li>" + the_exam.ExamDescription + ", " + the_exam.CreatedByCode + ", " + the_exam.ExamOn + "</li>";
                    }
                    the_result.PhysicalExams =  physical_exam + "</ul>";
                    #endregion

                    #region Vital Sign
                    string vital_sign = "";
                    List<EMR_VitalSignView> the_vitals = (from c in dc.EMR_VitalSignViews
                                                         where
                              c.VisitID == the_visit.VisitID
                             && c.Active == true
                              && ((search_all == "false" && (c.VitalSignOn.Value.Date >= from_date_search.Date && c.VitalSignOn.Value.Date <= to_date_search.Date))
                                                      || search_all == "true")
                                                            select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_VitalSignView the_vital in the_vitals)
                    {
                        vital_sign = vital_sign + "<li>" + the_vital.Status + ", " + the_vital.CreatedByCode + ", " + the_vital.VitalSignOn + "</li>";
                    }
                    the_result.VitalSign = vital_sign + "</ul>";
                    #endregion

                    #region Tono Data
                    string tono_data = "";
                    List<TONODataView> the_tonodatas = (from c in dc.TONODataViews
                                                        where
                               c.TONOTestID == the_visit.VisitID
                              && c.Active == true
                               && ((search_all == "false" && (c.TestOn.Value.Date >= from_date_search.Date && c.TestOn.Value.Date <= to_date_search.Date))
                                                       || search_all == "true")
                                                          select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (TONODataView the_tonodata in the_tonodatas)
                    {
                        tono_data = tono_data + "<li>" + the_tonodata.Remark + ", " + the_tonodata.CreatedByCode + ", " + the_tonodata.TestOn + "</li>";
                    }
                    the_result.TonoData = tono_data + "</ul>";
                    #endregion

                    #region Doctor Comment
                    string doctor_com = "";
                    List<EMR_DocCommentView> doc_comments = (from c in dc.EMR_DocCommentViews
                                                             where
                                 c.VisitID == the_visit.VisitID
                                && c.Active == true
                                 && ((search_all == "false" && (c.CommentOn.Value.Date >= from_date_search.Date && c.CommentOn.Value.Date <= to_date_search.Date))
                                                     || search_all == "true")
                                                             select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_DocCommentView doc_comment in doc_comments)
                    {
                        doctor_com = doctor_com + "<li>" + doc_comment.Commnet + "</li>";
                    }
                    the_result.DoctorComments =  doctor_com + "</ul>";
                    #endregion

                    #region Progress Note
                    string progress_note = "";
                    List<EMR_ProgressNoteView> the_prog_notes = (from c in dc.EMR_ProgressNoteViews
                                                                 where
                                   c.VisitID == the_visit.VisitID
                                  && c.Active == true
                                   && ((search_all == "false" && (c.ProgressOn.Value.Date >= from_date_search.Date && c.ProgressOn.Value.Date <= to_date_search.Date))
                                                                  || search_all == "true")
                                                                 select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_ProgressNoteView the_prog_note in the_prog_notes)
                    {
                        progress_note = progress_note + "<li>" + the_prog_note.Progress + ", " + the_prog_note.CreatedByCode + ", " + the_prog_note.ProgressOn + "</li>";
                    }
                    the_result.ProgressNotes =  progress_note + "</ul>";
                    #endregion

                    #region Family History
                    string famaily_history = "";
                    List<EMR_FamilyHistoryView> family_history_notes = (from c in dc.EMR_FamilyHistoryViews
                                                                        where
                                      c.VisitID == the_visit.VisitID
                                  && c.Active == true
                                   && ((search_all == "false" && (c.NoteOn.Value.Date >= from_date_search.Date && c.NoteOn.Value.Date <= to_date_search.Date))
                                     || search_all == "true")
                                                                        select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_FamilyHistoryView family_history_note in family_history_notes)
                    {
                        famaily_history = famaily_history + "<li>" + family_history_note.FamilyHistory + ", " + family_history_note.CreatedByCode + ", " + family_history_note.NoteOn + "</li>";
                    }
                    the_result.FamilyHistories = famaily_history + "</ul>";
                    #endregion

                    #region Social History
                    string social_history = "";
                    List<EMR_SocialHistoryView> social_history_notes = (from c in dc.EMR_SocialHistoryViews
                                                                        where
                                  c.VisitID == the_visit.VisitID
                                  && c.Active == true
                                    && ((search_all == "false" && (c.NoteOn.Value.Date >= from_date_search.Date && c.NoteOn.Value.Date <= to_date_search.Date))
                                      || search_all == "true")
                                                                        select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_SocialHistoryView social_history_note in social_history_notes)
                    {
                        social_history = social_history + "<li>" + social_history_note.SocialHistory + ", " + social_history_note.CreatedByCode + ", " + social_history_note.NoteOn + "</li>";
                    }
                    the_result.SocialHistories =  social_history + "</ul>";
                    #endregion

                    #region Diagnosis
                    string diagnosis_note = "";
                    List<EMR_DiagnosisView> diagnosiss = (from c in dc.EMR_DiagnosisViews
                                                          where
                                   c.VisitID == the_visit.VisitID
                                   && c.Active == true
                                     && ((search_all == "false" && (c.NoteOn.Value.Date >= from_date_search.Date && c.NoteOn.Value.Date <= to_date_search.Date))
                                       || search_all == "true")
                                                          select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_DiagnosisView diagnosis in diagnosiss)
                    {
                        diagnosis_note = diagnosis_note + "<li>" + diagnosis.DiagnosisNote + ", " + diagnosis.CreatedByCode + ", " + diagnosis.NoteOn + "</li>";
                    }
                    the_result.Diagnosis =  diagnosis_note + "</ul>";
                    #endregion

                    #region Allergies
                    string allergies_note = "";
                    List<EMR_AllergyView> allergies = (from c in dc.EMR_AllergyViews
                                                       where
                                  c.VisitID == the_visit.VisitID
                                   && c.Active == true
                                     && ((search_all == "false" && (c.NoteOn.Value.Date >= from_date_search.Date && c.NoteOn.Value.Date <= to_date_search.Date))
                                       || search_all == "true")
                                                       select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_AllergyView allergie in allergies)
                    {
                        allergies_note = allergies_note + "<li>" + allergie.Allergies + ", " + allergie.CreatedByCode + ", " + allergie.NoteOn + "</li>";
                    }
                    the_result.Allergies = allergies_note + "</ul>";
                    #endregion

                    #region Medical History
                    string medical_history_note = "";
                    List<EMR_PastMedicalHistoryView> medical_histories = (from c in dc.EMR_PastMedicalHistoryViews
                                                                          where
                                           c.VisitID == the_visit.VisitID
                                           && c.Active == true
                                             && ((search_all == "false" && (c.NoteOn.Value.Date >= from_date_search.Date && c.NoteOn.Value.Date <= to_date_search.Date))
                                                                           || search_all == "true")
                                                                          select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_PastMedicalHistoryView medical_history in medical_histories)
                    {
                        medical_history_note = medical_history_note + "<li>" + medical_history.MedicalHistory + ", " + medical_history.CreatedByCode + ", " + medical_history.NoteOn + "</li>";
                    }
                    the_result.MedicalHistories =  medical_history_note + "</ul>";
                    #endregion

                    #region MedicationTreatment
                    string order_item = "";
                    List<EMR_ClinicItemView> order_items = (from c in dc_bil.EMR_ClinicItemViews
                                                             where
                                 c.VisitID == the_visit.VisitID
                                && c.Active == true select c).OrderBy(c => c.CreatedOn).ToList();
                    foreach (EMR_ClinicItemView item in order_items)
                    {
                        order_item = order_item + "<li>" + item.ItemName + "</li>";
                    }
                    the_result.MedicationTreatment =  order_item ;//For Medication 
                    #endregion

                    //#region MedicationTreatment
                    //string order_item = "";
                    //var INV = (from c in dc_bil.EMR_ClinicItemViews where c.Active == true && c.VisitID == the_visit.VisitID select c).FirstOrDefault();
                    //if (INV != null)
                    //{
                    //    List<EMR_ClinicItemView> order_items = (from c in dc_bil.EMR_ClinicItemViews
                    //                                                      where
                    //               c.VisitID == INV.VisitID
                    //               && c.Active == true
                    //                                                      select c).OrderBy(c => c.CreatedOn).ToList();
                    //    foreach (EMR_ClinicItemView item in order_items)
                    //    {
                    //        order_item =   "<li>" + item.ItemName + "</div></li></div>";
                    //    }
                    //}
                    //the_result.MedicationTreatment =  "<ul>"+order_item + "</ul>";
                    //#endregion

                    the_result.VisitNo =  visit_no ;                 

                    PatientHistoryReportObject record = new PatientHistoryReportObject();

                    record.PatientName = the_result.PatientName;
                    record.PatientNo = the_result.PatientNo;
                    record.CustomerCode = the_result.PatientNo;
                    record.CustomerName = the_result.PatientName;
                    record.Description = the_result.MRDType;
                    record.ContactInfo = the_result.AddressNo;
                    record.ContactPerson = the_result.MobileNo;
                    record.RegistrationOn = the_result.RegistrationOn;
                    record.VisitNo = the_result.VisitNo;
                    record.Complaints = the_result.Complaints;
                    record.PhysicalExams = the_result.PhysicalExams;
                    record.DoctorComments = the_result.DoctorComments;
                    record.ProgressNotes = the_result.ProgressNotes;
                    record.FamilyHistories = the_result.FamilyHistories;
                    record.SocialHistories = the_result.SocialHistories;
                    record.Diagnosis = the_result.Diagnosis;
                    record.Allergies = the_result.Allergies;
                    record.MedicalHistories = the_result.MedicalHistories;
                    record.MedicationTreatment = the_result.MedicationTreatment;
                    record.CreatedByCode = the_result.CreatedByCode;
                    record.VitalSign = the_result.VitalSign;
                    record.TonoData = the_result.TonoData;
                    return_dataList.Add(record);
                    
                }
                var sd = new JavaScriptSerializer().Serialize(return_dataList);
                return new JavaScriptSerializer().Serialize(return_dataList);
                #endregion                                   
            }
            else
            {
                return "";
            }

        }

        public class PatientHistoryReportObject
        {
            public string PatientName { get; set; }
            public string PatientNo { get; set; }
            public string CustomerCode { get; set; }
            public string CustomerName { get; set; }
            public string MRDType { get; set; }
            public string Description { get; set; }
            public string ContactPerson { get; set; }
            public string ContactInfo { get; set; }
            public string CreatedByCode { get; set; }
            public string AddressNo { get; set; }
            public string MobileNo { get; set; }
            public string RegistrationOn { get; set; }
            public string VisitNo { get; set; }
            public string Complaints { get; set; }
            public string PhysicalExams { get; set; }
            public string DoctorComments { get; set; }
            public string ProgressNotes { get; set; }
            public string FamilyHistories { get; set; }
            public string SocialHistories { get; set; }
            public string Diagnosis { get; set; }
            public string Allergies { get; set; }
            public string MedicalHistories { get; set; }
            public string MedicationTreatment { get; set; }
            public string VitalSign { get; set; }
            public string TonoData { get; set; }
        }
    }
}