using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.WebServices
{
    /// <summary>
    /// Summary description for WebService_Job_Company
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Job_Company : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Job_CompanyView> GetAllJobCompany(string RequestID)
        {
            return Controllers.Controller_Job_Company.GetAllJobCompany(RequestID);
        }

        [WebMethod]
        public Job_CompanyView GetJobCompany(string jcom_id, string RequestID)
        {
            return Controllers.Controller_Job_Company.GetJobCompany(jcom_id, RequestID);
        }

        [WebMethod]
        public string DeleteJobCompany(string jcom_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Job_Company.DeleteJobCompany(jcom_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveJobCompany(string jcom_id,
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
            return Controllers.Controller_Job_Company.SaveJobCompany(jcom_id, user_id, com_no, ind_type_id, facebook_page, com_name, com_size, working_hour, dress_code, benefit, company_overview, why_join_us, address, contact_no, email, city_id, com_found_year, com_status, RequestID);
        }

        [WebMethod]
        public string GetAllJobCompanyJSON(string RequestID, string from_date, string to_date, string search_period, string view)
        {
            return Controllers.Controller_Job_Company.GetAllJobCompanyJSON(RequestID, from_date, to_date, search_period, view);

        }
    }
}
