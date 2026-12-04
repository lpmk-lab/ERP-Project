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
    /// Summary description for WebService_EMRComplaint
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRComplaint : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<EMR_ComplaintView> GetAllComplaint(string visit_id)
        {
            return Controller_EMRComplaint.GetAllComplaint(visit_id);
        }

        [WebMethod]
        public EMR_ComplaintView GetComplaintDetail(string complaint_id, string RequestID)
        {
            return Controller_EMRComplaint.GetComplaintDetail(complaint_id,RequestID);
        }

        [WebMethod]
        public  string DeleteComplaint(string complaint_id, string user_id, string RequestID)
        {
            return Controller_EMRComplaint.DeleteComplaint(complaint_id,user_id,RequestID);
        }

        [WebMethod]
        public string SaveComplaint(
          string complaint_id,
          string user_id,
          string visit_id,
          string complaint_on,
          string desc,
          string RequestID)
        {
            return Controller_EMRComplaint.SaveComplaint(complaint_id,user_id,visit_id,complaint_on,desc,RequestID);
        }

        [WebMethod]
        public string GetAllComplaintDataJSON(string visit_id)
        {
            return Controller_EMRComplaint.GetAllComplaintDataJSON(visit_id);
        }
               
        [WebMethod]
        public string GetAllComplaintJSON(string RequestID)
        {
            return Controller_EMRComplaint.GetAllComplaintJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRComplaint.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllComplaintDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRComplaint.GetAllComplaintDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
