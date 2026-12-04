using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.EMR.Controllers;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_Insurance
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    
    public class WebService_EMR_Insurance : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_InsuranceView> GetAllInsurance(string RequestID)
        {
            return Controller_EMRInsurance.GetAllInsurance(RequestID);
        }

        [WebMethod]
        public EMR_InsuranceView GetInsurance(string insurance_id, string RequestID)
        {
            return Controller_EMRInsurance.GetInsurance(insurance_id, RequestID);
        }

        [WebMethod]
        public string DeleteInsurance(string insurance_id, string RequestID)
        {
            return Controller_EMRInsurance.DeleteInsurance(insurance_id, RequestID);
        }

        [WebMethod]
        public string SaveInsurance(
            string insurance_id,
            string insurance_code,
            string insurance_name,
            string dis_medicine,
            string person,
            string info,
            string email,
            string status,
            string remark,
            string RequestID)
        {
            return Controller_EMRInsurance.SaveInsurance(
                insurance_id,
                 insurance_code,
                 insurance_name,
                 dis_medicine,
                 person,
                 info,
                 email,
                 status,
                 remark,
                 RequestID
                );
        }

        [WebMethod]
        public string GetAllInsuranceDataJSON(string RequestID)
        {
            return Controller_EMRInsurance.GetAllInsuranceDataJSON(RequestID);
        }

        [WebMethod]
        public string SearchAllInsuranceDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMRInsurance.SearchAllInsuranceDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllInsuranceJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRInsurance.GetAllInsuranceJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRInsurance.do_single_search(search_text, RequestID);
        }
    }
}
