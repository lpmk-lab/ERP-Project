using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.Controllers
{
    public class Controller_Job_Vacancy
    {
        static string AccessProgramCode = "UserControl";
        public static List<Job_VacancyView> GetAllJobVacancy(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_VacancyViews
                    where c.Active == true
                    orderby c.VacancyOn
                    select c).ToList();
        }

        public static Job_VacancyView GetJobVacancy(string vacancy_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_VacancyViews where c.VacancyID == vacancy_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteJobVacancy(string vacancy_id, string user_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            try
            {
                Job_Vacancy JobVacancy = new Job_Vacancy();
                JobVacancy = (from c in dc.Job_Vacancies where c.VacancyID == vacancy_id && c.Active == true select c).FirstOrDefault();
                if (JobVacancy == null)
                    return "Error~We can't find";
                JobVacancy.Active = false;
                JobVacancy.ModifiedOn = DateTime.Now;
                JobVacancy.ModifiedBy = user_id;
                JobVacancy.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string SaveJobVacancy(string vacancy_id,
            string user_id,
            string vacancy_no,
            string title,
            string vacancy_on,
            string status,
            string exp_on,
            string com_id,
            string desc,
            string requirement,
            string salary,
            string salary_min,
            string salary_max,
            string exp_year,
            string exp_ymin,
            string exp_ymax,
            string apply,
            string remark,           
            string RequestID)
        {
            try
            {

                LINQ_JobDataContext dc = new LINQ_JobDataContext();
                Job_Vacancy the_record = new Job_Vacancy();
                if (vacancy_id == "" || vacancy_id == null)
                {
                    the_record = (from c in dc.Job_Vacancies where (c.VacancyNo == vacancy_no) && c.Active == true && ((vacancy_id == "") || (vacancy_id != "" && c.VacancyID != vacancy_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Job_Vacancy()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            VacancyID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            VacancyNo = Controllers.Controller_RunningNo.GetNewRunningCode("VacancyNo", user_id)
                        };
                        dc.Job_Vacancies.InsertOnSubmit(the_record);
                        vacancy_id = the_record.VacancyID;
                    }

                    else
                    {
                        if (the_record.VacancyNo == vacancy_no)
                        {
                            return "Error~Duplicate Vacancy No";
                        }
                        else
                        {
                            return "Error1~Duplicate Title";
                        }
                    }


                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Job_Vacancies where c.VacancyID == vacancy_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Title = title;

                DateTime vacancy_date = DateTime.Today;
                DateTime.TryParseExact(vacancy_on, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out vacancy_date);

                if (vacancy_date == DateTime.Today && vacancy_date != null)
                {
                    vacancy_date = Convert.ToDateTime(vacancy_on); // null
                }
                the_record.VacancyOn = vacancy_date;

                the_record.VacancyStatus = status;

                DateTime exp_date = DateTime.Today;
                DateTime.TryParseExact(exp_on, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out exp_date);

                if (exp_date == DateTime.Today && exp_date != null)
                {
                    exp_date = Convert.ToDateTime(exp_on); // null
                }
                the_record.VacancyExipryDate = exp_date;

                the_record.JobCompanyID = com_id;
                the_record.Description = desc;                               
                the_record.Requirement = requirement;
                the_record.Salary = salary;

                decimal s_min = 0;
                decimal.TryParse(salary_min, out s_min);
                the_record.Salary_Min = s_min;

                decimal s_max = 0;
                decimal.TryParse(salary_max, out s_max);
                the_record.Salary_Max = s_max;

                the_record.ExperienceYear = exp_year;

                int exp_min = 0;
                int.TryParse(exp_ymin, out exp_min);
                the_record.ExperienceYear_Min = exp_min;

                int exp_max = 0;
                int.TryParse(exp_ymax, out exp_max);
                the_record.ExperienceYear_Max = exp_max;
                
                the_record.HowToApply = apply;
                the_record.Remark = remark;
               
                dc.SubmitChanges();

                return "Success~" + the_record.VacancyID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllJobVacancyJSON(string RequestID, string from_date, string to_date, string search_period, string view)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            List<Job_VacancyView> the_JobVacancy_list = new List<Job_VacancyView>();

            //Get current user info          
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);

            DateTime f_date = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out f_date);

            DateTime to = DateTime.Today;
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to);


            //Add into Query Statment
            the_JobVacancy_list = (from c in dc.Job_VacancyViews
                                   where c.Active == true &&
                                       ((search_period == "true" && c.CreatedOn.Date >= f_date && c.CreatedOn <= to)
                                        || (search_period == "false" && c.CreatedOn.Date == f_date))
                                   orderby c.VacancyNo
                                   select c
                                                     ).ToList();



            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in the_JobVacancy_list)
            {
                dynamic vacancy = new Newtonsoft.Json.Linq.JObject();

                vacancy.VacancyID = row.VacancyID;
                vacancy.VacancyNo = row.VacancyNo;
                vacancy.Title = row.Title;
                vacancy.VacancyOn = row.VacancyOn.ToShortDateString();
                vacancy.VacancyStatus = row.VacancyStatus;
                vacancy.VacancyExipryDate = row.VacancyExipryDate.ToShortDateString();
                vacancy.CompanyName = row.CompanyName;
                vacancy.Description = row.Description;
                vacancy.Requirement = row.Requirement;
                vacancy.Salary = row.Salary;
                vacancy.Salary_Min = row.Salary_Min;
                vacancy.Salary_Max = row.Salary_Max;
                vacancy.ExperienceYear = row.ExperienceYear;
                vacancy.ExperienceYear_Min = row.ExperienceYear_Min;
                vacancy.ExperienceYear_Max = row.ExperienceYear_Max;
                vacancy.HowToApply = row.HowToApply;
                vacancy.Remark = row.Remark;
               
                lists.Add(vacancy);
            }

            return lists.ToString();

        }
    }
}