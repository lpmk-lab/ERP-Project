using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_TONOTest
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMREyeTest : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllEyeTestJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_EyeTest.GetAllEyeTestJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public EMR_EyeTestView GetEyeTest(string eyetest_id, string RequestID)
        {
            return Controller_EMR_EyeTest.GetEyeTest(eyetest_id, RequestID);
        }

        [WebMethod]
        public string GetAllEyeTestJSONByTestNo(string RequestID, string eyetest_id)
        {
            return Controller_EMR_EyeTest.GetAllEyeTestJSONByTestNo(RequestID, eyetest_id);
        }

        [WebMethod]
        public string DeleteEyeTest(string eyetest_id, string RequestID)
        {
            return Controller_EMR_EyeTest.DeleteEyeTest(eyetest_id, RequestID);
        }

        [WebMethod]
        public string SaveEyeTest(
         string eyetest_id,
         string visit_id,
        // string patient_id,
         string l_result,
         string r_result,
         string ud,
         string cyl,
         string remark,
         string teston,
         string recom,
         string RequestID)
        {
            return Controller_EMR_EyeTest.SaveEyeTest(eyetest_id, visit_id, l_result, r_result, ud, cyl, remark, teston, recom, RequestID);
        }
        [WebMethod]
        public  string GetVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controller_EMR_EyeTest.GetVitalJSONByVisitNo(RequestID,visit_id);
        }
        [WebMethod]
        public  string GetEyeTestIDByVisitID(string visit_id, string RequestID)
        {
            return Controller_EMR_EyeTest.GetEyeTestIDByVisitID(visit_id, RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_EyeTest.do_single_search(search_text, RequestID);

        }
        [WebMethod]
        public EMR_EyeTestView GetEyeTestJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controller_EMR_EyeTest.GetEyeTestJSONByVisitNo(RequestID, visit_id);
        }
    }
}
