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
    //static string AccessProgramCode = "MASTER";
    public class Controller_MstDoctor
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_DoctorView> GetAllDoctor(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_DoctorViews
                    where c.Active == true
                    orderby c.DoctorName ascending
                    select c).ToList();
        }

        public static Mst_DoctorView GetDoctor(string doctor_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_DoctorViews where c.DoctorID == doctor_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteDoctor(string doctor_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Doctor schedule = new Mst_Doctor();
                schedule = (from c in dc.Mst_Doctors where c.DoctorID == doctor_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveDoctor(string doctor_id, string user_id, string doctor_name, string doctor_eng,  string doctor_no, string DOB, string contact, string emer_contact,string address,string email, string title,string speciality, string qualification, string gender, string remark,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Doctor the_record = new Mst_Doctor();
                Mst_Doctor check_name = new Mst_Doctor();

                if (doctor_id == "" || doctor_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Mst_Doctor()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            DoctorID = Guid.NewGuid().ToString(),
                            DoctorNo = Controller_RunningNo.GetNewRunningCode("DoctorNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Mst_Doctors.InsertOnSubmit(the_record);
                        doctor_id = the_record.DoctorID;
                    }
                    check_name = (from c in dc.Mst_Doctors where c.DoctorName == doctor_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Doctors where c.DoctorID == doctor_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_Doctors where c.DoctorName == doctor_name && c.DoctorID != doctor_id && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = doctor_name;
                    string NameOnly = doctor_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Doctors where c.DoctorName == resultCustName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                            resultCustName = tempCustName;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    doctor_name = resultCustName;
                }
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.DoctorName = doctor_name.Replace("%27", "'");
                the_record.DoctorNameEnglish = doctor_eng;

                DateTime dob = DateTime.Today;
                DateTime.TryParseExact(DOB, "yyyy/MM/dd", enUS, DateTimeStyles.None, out dob);
                the_record.DateOfBirth = dob;                    
                the_record.ContactInfo = contact;
                the_record.EmergencyContact = emer_contact;               
                the_record.Email = string.IsNullOrEmpty(email) ? "" : email;
                the_record.Address = address.Replace("%27", "'");
                the_record.Title = title;
                the_record.Speciality = speciality;
                the_record.Qualification = qualification;
                the_record.Gender = gender;
                the_record.Remark = remark;                                        
                #region update the log for Brand

                Mst_Doctor log_obj = dc.GetChangeSet().Updates.OfType<Mst_Doctor>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Doctors.GetModifiedMembers(log_obj).ToList(), doctor_id, user_id, "Doctor- " + the_record.DoctorNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                              
                return "Success~" + the_record.DoctorID +"~"+ the_record.DoctorNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllDoctorDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_DoctorViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Mst_DoctorView
                         {
                             DoctorID = c.DoctorID,
                             DoctorName = c.DoctorName,
                             DoctorNo=c.DoctorNo,
                             DoctorNameEnglish = c.DoctorNameEnglish,   
                             Remark=c.Remark,
                             Title = c.Title,                         
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllDoctorJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_DoctorViews
                         where c.Active == true
                         orderby c.DoctorName descending
                         select new Mst_DoctorView
                         {
                             DoctorID = c.DoctorID,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             DoctorNameEnglish = c.DoctorNameEnglish,
                             ContactInfo = c.ContactInfo,
                             Email = c.Email,
                             Title = c.Title,
                             CreatedByCode = c.CreatedByCode,
                             Remark = c.Remark

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllDoctorDataJSONAutoComplete(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_DoctorViews
                         where c.Active == true
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.DoctorID = row.DoctorID;
                the_record.DoctorName = row.DoctorName;
             


                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllDoctorDataJSONAuto(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_DoctorViews
                         where c.Active == true && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.DoctorName.Contains(searchText)
                                    || c.DoctorNameEnglish.Contains(searchText)
                                    || c.DoctorNo.Contains(searchText)
                                    || c.ContactInfo.Contains(searchText)
                                    || c.Email.Contains(searchText)
                                    || c.EmergencyContact.Contains(searchText)
                                    || c.Title.Contains(searchText)
                                )
                            )
                         )
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.DoctorID = row.DoctorID;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorNo = row.DoctorNo;
                the_record.DoctorNameEnglish = row.DoctorNameEnglish;
                the_record.ContactInfo = row.ContactInfo;
                the_record.Email = row.Email;
                the_record.Title = row.Title;
                       


                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string SearchAllDoctorDataJSON(string RequestID,string searchText/*,string speciality_id*/)
        {
            //Security Check
           // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_DoctorViews
                         where c.Active == true /*&& ((speciality_id == "") || (speciality_id!="" && c.SpecialityID== speciality_id))*/
                            && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.DoctorName.Contains(searchText)
                                    || c.DoctorNameEnglish.Contains(searchText)
                                    || c.DoctorNo.Contains(searchText)
                                    || c.ContactInfo.Contains(searchText)
                                    || c.Email.Contains(searchText)
                                    || c.EmergencyContact.Contains(searchText)
                                    || c.Title.Contains(searchText)
                                )
                            )
                         )
                         orderby c.DoctorName descending
                         select new Mst_DoctorView
                         {
                             DoctorID = c.DoctorID,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             DoctorNameEnglish = c.DoctorNameEnglish,
                             ContactInfo = c.ContactInfo,
                             Email = c.Email,
                             Title = c.Title,
                             CreatedByCode = c.CreatedByCode,
                            

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Doctors
                                        where
                       (
                        c.DoctorName.Contains(search_text)
                      || c.DoctorNameEnglish.Contains(search_text)
                      || c.Title.Contains(search_text)
                      || c.ContactInfo.Contains(search_text)
                      || c.Email.Contains(search_text)
                      || c.EmergencyContact.Contains(search_text)
                      || c.Address.Contains(search_text)
                      || c.Remark.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.DoctorID).ToList();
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