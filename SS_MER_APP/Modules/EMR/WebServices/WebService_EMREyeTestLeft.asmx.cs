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
    public class WebService_EMREyeTestLeft : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllEyeTestLeftJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_EyeTestList.GetAllEyeTestLeftJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public EMR_EyeTestListView GetEyeTestLeft(string eyetestleft_id, string RequestID)
        {
            return Controller_EMR_EyeTestList.GetEyeTestLeft(eyetestleft_id, RequestID);
        }

        [WebMethod]
        public string GetAllEyeTestLeftJSONByTestNo(string RequestID, string eyetest_id)
        {
            return Controller_EMR_EyeTestList.GetAllEyeTestLeftJSONByTestNo(RequestID, eyetest_id);
        }

        [WebMethod]
        public string DeleteEyeTestLeft(string eyetestleft_id, string RequestID)
        {
            return Controller_EMR_EyeTestList.DeleteEyeTestLeft(eyetestleft_id, RequestID);
        }

        [WebMethod]
        public string SaveEyeTestLeft(
         string eyetestleft_id,
      string eyetest_id,
         string distance,
         string s_test,
         string c_test,
         string a_test,
            string type,
         string side,
         string remark,
         string RequestID)
        {
            return Controller_EMR_EyeTestList.SaveEyeTestLeft(eyetestleft_id, eyetest_id, distance, s_test, c_test, a_test,type,side, remark, RequestID);
        }
           [WebMethod]
        public string UpdateEyeTestLeft(
         string eyetestleft_id,
         string s_test,
         string c_test,
         string a_test,
         string RequestID)
        {
            return Controller_EMR_EyeTestList.UpdateEyeTestLeft(eyetestleft_id,  s_test, c_test, a_test, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_EyeTestList.do_single_search(search_text, RequestID);

        }
    }
}
