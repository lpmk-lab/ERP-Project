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
    /// Summary description for WebService_EMR_ServiceType
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_ServiceType : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllServiceTypeDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMR_ServiceType.GetAllServiceTypeDataJSONbyVisitID(visit_id, RequestID);
        }
        [WebMethod]
        public string SaveServiceType(
        string emr_serviceType_id,
        string serviceType_id,
        string user_id,
        string visit_id,
        string RequestID)
        {
            return Controller_EMR_ServiceType.SaveServiceType(emr_serviceType_id,serviceType_id, user_id, visit_id, RequestID);
        }
        [WebMethod]
        public string DeleteServiceType(string emr_serviceType_id, string user_id, string RequestID)
        {
            return Controller_EMR_ServiceType.DeleteServiceType(emr_serviceType_id, user_id, RequestID);
        }
    }
}
