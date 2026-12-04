using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class ControllerEMR_LetterType
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_LetterTypeView> GetAllLetterType(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_LetterTypeViews
                    where c.Active == true
                    orderby c.LetterTypeName descending
                    select c).ToList();
        }

        public static EMR_LetterTypeView GetLetterType(string letter_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_LetterTypeViews where c.LetterTypeID == letter_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteLetterType(string letter_id, string user_id, string RequestID)
        {

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();

            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_LetterType schedule = new EMR_LetterType();
                schedule = (from c in dc.EMR_LetterTypes where c.LetterTypeID == letter_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveLetterType(
            string letter_id,
            string user_id,
            string name,
            string title,
            string body,
            string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_LetterType the_record = new EMR_LetterType();
                if (letter_id == "" || letter_id == null)
                {
                    the_record = (from c in dc.EMR_LetterTypes where (c.LetterTypeName == name) && c.Active == true && ((letter_id == "") || (letter_id != "" && c.LetterTypeID != letter_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new EMR_LetterType()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LetterTypeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.EMR_LetterTypes.InsertOnSubmit(the_record);
                        letter_id = the_record.LetterTypeID;
                    }
                    else
                    {
                        if (the_record.LetterTypeName == name)
                        {
                            return "Error~Duplicate Letter Type Name";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_LetterTypes where c.LetterTypeID == letter_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.LetterTypeName = name;
                the_record.LetterTitle = title;
                the_record.LetterBody = body;


                #region update the log for Brand
                EMR_LetterType log_obj = dc.GetChangeSet().Updates.OfType<EMR_LetterType>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_LetterTypes.GetModifiedMembers(log_obj).ToList(), letter_id, user_id,"Letter Type- " + the_record.LetterTypeName) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.LetterTypeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLetterTypeDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_LetterTypeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_LetterTypeView
                         {
                             LetterTypeID = c.LetterTypeID,
                             LetterTitle = c.LetterTitle,
                             LetterBody = c.LetterBody,
                             LetterTypeName = c.LetterTypeName,

                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllLetterTypeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //    SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_LetterTypeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_LetterTypeView
                         {
                             LetterTypeID = c.LetterTypeID,
                             LetterTitle = c.LetterTitle,
                             LetterBody = c.LetterBody,
                             LetterTypeName = c.LetterTypeName,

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
            List<string> the_records = (from c in dc.EMR_LetterTypes
                                        where
                       (
                        c.LetterTypeName.Contains(search_text)
                      || c.LetterTitle.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.LetterTypeID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }

        public static string GenerateLetterType(
        string letter_id,
        string user_id,
        string visit_id,
        string letter_type,
        string status,
        string aprroved_id,
        string aprroved_on,
        string aprroved_Remark,
        string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_PatientLetter the_record = new EMR_PatientLetter();
                if (letter_id == "" || letter_id == null)
                {

                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                    the_record = new EMR_PatientLetter()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        LetterID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        ModifiedBy = user_id,
                        ModifiedOn = DateTime.Now,
                    };
                    dc.EMR_PatientLetters.InsertOnSubmit(the_record);
                    letter_id = the_record.LetterID;


                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_PatientLetters where c.LetterID == letter_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.VisitiID = visit_id;
                EMR_LetterType letterType_Record = (from c in dc.EMR_LetterTypes where c.LetterTypeID == letter_type && c.Active == true select c).FirstOrDefault();
                the_record.LetterTypeID = letter_type;
                the_record.Title = letterType_Record.LetterTitle;

                EMR_VisitView visit_Record = (from c in dc.EMR_VisitViews where c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
                string[] genratedbody = Convert.ToString(letterType_Record.LetterBody).Split('|');
                the_record.ApprovalRemark = aprroved_Remark;
                the_record.ApprovedByID = aprroved_id;
                DateTime aprroved_On = DateTime.Today;
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime.TryParseExact(aprroved_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out aprroved_On);
                the_record.ApprovedOn = aprroved_On;
                dc.SubmitChanges();
                EMR_PatientLetterView Query = (from c in dc.EMR_PatientLetterViews
                                               where c.Active == true && c.LetterID == letter_id
                                               select c).FirstOrDefault();
                Mst_CustomerView Patient_Query = (from c in dc_mst.Mst_CustomerViews
                                                  where c.Active == true && c.CustomerID == visit_Record.PatientID
                                                   select c).FirstOrDefault();
               
                LINQ_BillingDataContext bdc = new LINQ_BillingDataContext();
                EMR_Invoice the_Invoice = (from c in bdc.EMR_Invoices where c.VisitID == visit_Record.VisitID select c).FirstOrDefault();
                #region Diagnosis
                string diagnosis_text = "";
                List<EMR_Diagnosi> the_diagnosis = (from c in dc.EMR_Diagnosis
                                                    where
                         c.VisitID == visit_Record.VisitID
                         && c.Active == true
                                                    select c).OrderBy(c => c.CreatedOn).ToList();
                foreach (EMR_Diagnosi the_diagnosi in the_diagnosis)
                {
                    diagnosis_text = diagnosis_text == "" ? "" : diagnosis_text + ",";
                    diagnosis_text = diagnosis_text + the_diagnosi.DiagnosisNote;
                }

                #endregion
                if (letterType_Record.LetterTypeName != "QR") {
                    string Finalbody = "";
                    foreach (string body in genratedbody)
                    {
                        switch (body.ToLower())
                        {
                            case "name":
                                Finalbody += visit_Record.CustomerName;
                                break;
                            case "age":
                                Finalbody += (visit_Record.DOB).Value.ToString("dd/MM/yyyy") + " (" + CalculateAgeYear(Convert.ToDateTime(visit_Record.DOB)) + ")";
                                break;
                            case "sex":
                                Finalbody += "";
                                break;
                            case "doctorname":
                                Finalbody += visit_Record.DoctorName;
                                break;
                            case "patientno":
                                Finalbody += visit_Record.CustomerCode;
                                break;
                            case "visiton":
                                Finalbody += visit_Record.VisitOn.Value.ToString("dd/MM/yyyy");
                                break;
                            case "visitend":
                                if (the_Invoice != null)
                                {
                                    var LastInvoicedate = Convert.ToString(the_Invoice.LastAction).Split('~');

                                    if (LastInvoicedate.Length == 1)
                                    {
                                        Finalbody += Query.ApprovedOn.Value.ToString("dd/MM/yyyy");
                                    }
                                    else
                                    {
                                        Finalbody += LastInvoicedate[1].Split(' ')[0];
                                    }
                                }

                                else
                                {
                                    Finalbody += Query.ApprovedOn.Value.ToString("dd/MM/yyyy");
                                }
                                break;
                            case "approvename":
                                Finalbody += Query.ApprovedByCode;
                                break;
                            case "speciality":
                                Finalbody += visit_Record.SpecialityTitle;
                                break;
                            case "approveon":
                                Finalbody += Query.ApprovedOn.Value.ToString("dd/MM/yyyy");
                                break;
                            case "address":

                                Finalbody += Patient_Query.ContactInfo == "" ? " " : (Patient_Query.ContactInfo + ",");
                                //Finalbody += Patient_Query.Building == "" ? " " : (Patient_Query.Building + " Building ,");
                                //Finalbody += Patient_Query.Lane == "" ? " " : (Patient_Query.Lane + " Street  ,");
                                //Finalbody += Patient_Query.City == "" ? " " : (Patient_Query.City + " City  ,");
                                //Finalbody += Patient_Query.Country == "" ? " " : (Patient_Query.Country);
                                break;
                            case "nationalid":
                                //Finalbody += Patient_Query.NationalID;
                                break;
                            case "date":
                                Finalbody += Query.ApprovedOn.Value.ToString("dd/MM/yyyy");
                                break;
                            case "religion":
                                //Finalbody += Patient_Query.Nationality + "/" + Patient_Query.Religion + "/" + Patient_Query.Occupation;
                                //Finalbody += Patient_Query.Nationality == "" ? " " : (Patient_Query.Nationality + "/");
                                //Finalbody += Patient_Query.Religion == "" ? " " : (Patient_Query.Religion + "/");
                                //Finalbody += Patient_Query.Occupation == "" ? " " : (Patient_Query.Occupation);
                                break;
                            case "diagnosis":
                                Finalbody += diagnosis_text;
                                break;                            
                            default:
                                Finalbody += body;
                                break;
                        }

                    }
                    the_record.Body = Finalbody;
                }
                else
                {
                    the_record.Body ="QR~"+ visit_Record.VisitNo + "~" + visit_Record.CustomerCode;
                }
         
                #region update the log for Brand
                EMR_PatientLetter log_obj = dc.GetChangeSet().Updates.OfType<EMR_PatientLetter>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_PatientLetters.GetModifiedMembers(log_obj).ToList(), letter_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.LetterID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string CalculateAgeYear(DateTime Dob)
        {
            DateTime Now = DateTime.Now;
            int Years = new DateTime(DateTime.Now.Subtract(Dob).Ticks).Year - 1;

            return String.Format(" {0} Years ",
            Years);

        }

        public static string GetLetterJSON(string RequestID, string letterid)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //    SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_PatientLetterViews
                         where c.Active == true && c.LetterID == letterid
                         orderby c.CreatedOn descending
                         select new EMR_PatientLetterView
                         {
                             Body = c.Body,
                             VisitiID=c.VisitiID,
                             Title = c.Title,
                             LetterTypeID = c.LetterTypeID,
                             LetterTypeName = c.LetterTypeName,
                             Status = c.Status,
                             CreatedByCode = c.CreatedByCode,


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllLetterDataJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_PatientLetterViews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.VisitNo.Contains(searchText)
                         || c.LetterTypeName.Contains(searchText)
                      || c.ApprovedByCode.ToString().Contains(searchText))

                       )

                         select c).OrderByDescending(c => c.ApprovedOn).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.VisitID = row.VisitiID;
                the_record.VisitNo = row.VisitNo;
                the_record.LetterID = row.LetterID;
                the_record.LetterTypeID = row.LetterTypeID;
                the_record.LetterTypeName = row.LetterTypeName;
                the_record.Title = row.Title;
                the_record.Status = row.Status;
                the_record.ApprovedOn = row.ApprovedOn;
                the_record.ApprovedByCode = row.ApprovedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

    }

}