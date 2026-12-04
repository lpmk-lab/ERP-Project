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
    public class WebService_EMREyeTestRight : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllEyeTestRightJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_EyeTestRight.GetAllEyeTestRightJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public EMR_EyeTestRightView GetEyeTestRight(string eyetestright_id, string RequestID)
        {
            return Controller_EMR_EyeTestRight.GetEyeTestRight(eyetestright_id, RequestID);
        }

        [WebMethod]
        public string GetAllEyeTestRightJSONByTestNo(string RequestID, string eyetestright_id)
        {
            return Controller_EMR_EyeTestRight.GetAllEyeTestRightJSONByTestNo(RequestID, eyetestright_id);
        }

        [WebMethod]
        public string DeleteEyeTestRight(string eyetestright_id, string RequestID)
        {
            return Controller_EMR_EyeTestRight.DeleteEyeTestRight(eyetestright_id, RequestID);
        }

        [WebMethod]
        public string SaveEyeTestRight(
         string eyetestright_id,
        // string patient_id,
         string distance,
         string s_test,
         string c_test,
         string a_test,
         string remark,
         string RequestID)
        {
            return Controller_EMR_EyeTestRight.SaveEyeTestRight(eyetestright_id, distance, s_test, c_test, a_test, remark, RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_EyeTestRight.do_single_search(search_text, RequestID);

        }
    }
}
