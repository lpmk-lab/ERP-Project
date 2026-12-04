using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.WebServices
{
    /// <summary>
    /// Summary description for WebService_Job_Vacancy
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Job_Vacancy : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Job_VacancyView> GetAllJobVacancy(string RequestID)
        {
            return Controllers.Controller_Job_Vacancy.GetAllJobVacancy(RequestID);
        }

        [WebMethod]
        public Job_VacancyView GetJobVacancy(string vacancy_id, string RequestID)
        {
            return Controllers.Controller_Job_Vacancy.GetJobVacancy(vacancy_id, RequestID);
        }

        [WebMethod]
        public string DeleteJobVacancy(string vacancy_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Job_Vacancy.DeleteJobVacancy(vacancy_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveJobVacancy(string vacancy_id,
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
            return Controllers.Controller_Job_Vacancy.SaveJobVacancy(vacancy_id, user_id, vacancy_no, title, vacancy_on, status, exp_on, com_id, desc, requirement, salary, salary_min, salary_max, exp_year, exp_ymin, exp_ymax, apply, remark, RequestID);
        }

        [WebMethod]
        public string GetAllJobVacancyJSON(string RequestID, string from_date, string to_date, string search_period, string view)
        {
            return Controllers.Controller_Job_Vacancy.GetAllJobVacancyJSON(RequestID, from_date, to_date, search_period, view);

        }
    }
}
