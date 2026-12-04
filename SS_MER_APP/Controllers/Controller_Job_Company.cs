using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.Controllers
{
    public class Controller_Job_Company
    {
        static string AccessProgramCode = "UserControl";
        public static List<Job_CompanyView> GetAllJobCompany(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_CompanyViews
                    where c.Active == true
                    orderby c.CompanyNo
                    select c).ToList();
        }

        public static Job_CompanyView GetJobCompany(string jcom_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_CompanyViews where c.JobCompanyID == jcom_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteJobCompany(string jcom_id, string user_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            try
            {
                Job_Company JobCompany = new Job_Company();
                JobCompany = (from c in dc.Job_Companies where c.JobCompanyID == jcom_id && c.Active == true select c).FirstOrDefault();
                if (JobCompany == null)
                    return "Error~We can't find";
                JobCompany.Active = false;
                JobCompany.ModifiedOn = DateTime.Now;
                JobCompany.ModifiedBy = user_id;
                JobCompany.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string SaveJobCompany(string jcom_id,
            string user_id,
            string com_no,
            string ind_type_id,
            string facebook_page,
            string com_name,
            string com_size,
            string working_hour,
            string dress_code,
            string benefit,
            string company_overview,
            string why_join_us,
            string address,
            string contact_no,
            string email,
            string city_id,
            string com_found_year,
            string com_status,          
            string RequestID)
        {
            try
            {

                LINQ_JobDataContext dc = new LINQ_JobDataContext();
                Job_Company the_record = new Job_Company();
                if (jcom_id == "" || jcom_id == null)
                {
                    the_record = (from c in dc.Job_Companies where (c.CompanyNo == com_no) && c.Active == true && ((jcom_id == "") || (jcom_id != "" && c.JobCompanyID != jcom_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Job_Company()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            JobCompanyID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            CompanyNo = Controllers.Controller_RunningNo.GetNewRunningCode("CompanyNo", user_id)
                        };
                        dc.Job_Companies.InsertOnSubmit(the_record);
                        jcom_id = the_record.JobCompanyID;
                    }

                    else
                    {
                        if (the_record.CompanyNo == com_no)
                        {
                            return "Error~Duplicate Company No";
                        }
                        else
                        {
                            return "Error1~Duplicate Company Name";
                        }
                    }


                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Job_Companies where c.JobCompanyID == jcom_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.IndustrialTypeID =ind_type_id;
                the_record.FacebookPage = facebook_page;
                the_record.CompanyName = com_name;
                the_record.CompanySize = com_size;
                the_record.WorkingHours = working_hour;
                the_record.DressCode = dress_code;
                the_record.Benefits = benefit;
                the_record.CompanyOverview = company_overview;
                the_record.WhyJoinUs = why_join_us;
                the_record.Address = address;
                the_record.ContactNo = contact_no;
                the_record.Email = email;
                the_record.CityID = city_id;
                int found_year = 0;
                int.TryParse(com_found_year, out found_year);
                the_record.CompanyFoundYear = found_year;
                the_record.CompanyStatus = com_status;

                dc.SubmitChanges();
                return "Success~" + the_record.JobCompanyID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllJobCompanyJSON(string RequestID, string from_date, string to_date, string search_period, string view)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            List<Job_CompanyView> the_JobCompany_list = new List<Job_CompanyView>();

            //Get current user info          
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);

            DateTime f_date = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out f_date);

            DateTime to = DateTime.Today;
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to);


            //Add into Query Statment
            the_JobCompany_list = (from c in dc.Job_CompanyViews
                                   where c.Active == true &&
                                    ((search_period == "true" && c.CreatedOn.Date >= f_date && c.CreatedOn <= to)
                                     || (search_period == "false" && c.CreatedOn.Date == f_date))
                                   orderby c.CompanyNo
                                   select c
                                    ).ToList();
            

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in the_JobCompany_list)
            {
                dynamic jobCompany = new Newtonsoft.Json.Linq.JObject();

                jobCompany.JobCompanyID = row.JobCompanyID;
                jobCompany.CompanyNo = row.CompanyNo;
                jobCompany.IndustrialTypeName_EN = row.IndustrialTypeName_EN;
                jobCompany.FacebookPage = row.FacebookPage;
                jobCompany.CompanyName = row.CompanyName;
                jobCompany.CompanySize = row.CompanySize;
                jobCompany.WorkingHours = row.WorkingHours;
                jobCompany.DressCode = row.DressCode;
                jobCompany.Benefits = row.Benefits;
                jobCompany.CompanyOverview = row.CompanyOverview;
                jobCompany.WhyJoinUs = row.WhyJoinUs;
                jobCompany.Address = row.Address;
                jobCompany.ContactNo = row.ContactNo;
                jobCompany.Email = row.Email;
                jobCompany.CityName = row.CityName;
                jobCompany.CompanyFoundYear = row.CompanyFoundYear;
                jobCompany.CompanyStatus = row.CompanyStatus;               

                lists.Add(jobCompany);
            }

            return lists.ToString();

        }
    }
}