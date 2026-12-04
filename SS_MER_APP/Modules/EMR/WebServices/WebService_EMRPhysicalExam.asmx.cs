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
    /// Summary description for WebService_EMRPhysicalExam
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRPhysicalExam : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_PhysicalExamView> GetAllPhysicalExam(string visit_id)
        {
            return Controller_EMRPhysicalExam.GetAllPhysicalExam(visit_id);
        }

        [WebMethod]
        public EMR_PhysicalExamView GetPhysicalExamDetail(string phy_id, string RequestID)
        {
            return Controller_EMRPhysicalExam.GetPhysicalExamDetail(phy_id,RequestID);
        }

        [WebMethod]
        public string DeletePhysicalExam(string phy_id, string user_id, string RequestID)
        {
            return Controller_EMRPhysicalExam.DeletePhysicalExam(phy_id, user_id, RequestID);
        }

        [WebMethod]
        public string SavePhysicalExam(
          string phy_id,
          string user_id,
          string visit_id,
          string phy_exam_on,
          string desc,
          string RequestID)
        {
            return Controller_EMRPhysicalExam.SavePhysicalExam(phy_id, user_id, visit_id, phy_exam_on,desc,RequestID);
        }

        [WebMethod]
        public string GetAllphysicalExamDataJSON(string visit_id)
        {
            return Controller_EMRPhysicalExam.GetAllphysicalExamDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllPhysicalExamJSON(string RequestID)
        {
            return Controller_EMRPhysicalExam.GetAllPhysicalExamJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRPhysicalExam.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetAllPhysicalExamDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRPhysicalExam.GetAllPhysicalExamDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
