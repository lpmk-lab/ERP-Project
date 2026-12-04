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
    public class WebService_TONOTest : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllTonoJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_TONOTest.GetAllTonoJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public TONODataView GetToNoTest(string tonotest_id, string RequestID)
        {
            return Controller_EMR_TONOTest.GetToNoTest(tonotest_id, RequestID);
        }
        [WebMethod]
        public string GetTONOIDByVisitID(string visit_id, string RequestID)
        {
            return Controller_EMR_TONOTest.GetTONOIDByVisitID(visit_id, RequestID);
        }

        [WebMethod]
        public string GetAllTONOJSONByTestNo(string RequestID, string tonotest_id)
        {
            return Controller_EMR_TONOTest.GetAllTONOJSONByTestNo(RequestID, tonotest_id);
        }

        [WebMethod]
        public string DeleteTONO(string tonotest_id, string RequestID)
        {
            return Controller_EMR_TONOTest.DeleteTONO(tonotest_id, RequestID);
        }

        [WebMethod]
        public string SaveTONO(
         string tonotest_id,
         string visit_id,
        // string patient_id,
         string rfirst,
         string rSecond,
         string rAvg,
         string rResult,
         string lfirst,
         string lSecond,
         string lAvg,
         string lResult,
         string remark,
         string teston,
         string RequestID)
        {
            return Controller_EMR_TONOTest.SaveTONO(tonotest_id, visit_id,rfirst, rSecond, rAvg, rResult, lfirst, lSecond, lAvg, lResult, remark, teston,RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_TONOTest.do_single_search(search_text, RequestID);

        }    [WebMethod]
        public  TONODataView GetTONOJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controller_EMR_TONOTest.GetTONOJSONByVisitNo(RequestID, visit_id);
        }
    }
}
