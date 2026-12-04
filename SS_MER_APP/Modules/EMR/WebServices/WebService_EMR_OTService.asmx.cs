using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_OTService
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_OTService : System.Web.Services.WebService
    {
        /* for get all OT Service data  */
        [WebMethod]
        public EMR_OTServicesView GetOTServices(string ot_service_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTService.GetOTServices(ot_service_id, RequestID);
        }

        /* for get all OT Service data  */
        [WebMethod]
        public string GetAllOTServicesDataJSONbyOT(string ot_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTService.GetAllOTServicesDataJSONbyOT(ot_id, RequestID);
        }

        /* for get all OT Service data  atuto complete*/
        [WebMethod]
        public string GetAllOTServicesDataJSONbyComplete(string ot_id, string RequestID, string searchText)
        {
            return Controllers.Controller_EMR_OTService.GetAllOTServicesDataJSONbyComplete(ot_id, RequestID, searchText);
        }

        /* for get all OT Service data  atuto complete*/
        [WebMethod]
        public string GetOTServicesDetailByItemID(string ot_service_id)
        {
            return Controllers.Controller_EMR_OTService.GetOTServicesDetailByItemID(ot_service_id);
        }

        /* for delete OT Service*/
        [WebMethod]
        public string DeleteOTServices(string ot_service_id, string ot_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_OTService.DeleteOTServices(ot_service_id,ot_id,user_id,RequestID);
        }

        /* for save OT Service*/
        [WebMethod]
        public string SaveOTServices(string ot_service_id, string user_id, string ot_id, string servicetype_id, string price, string time, string service_person_id, string service_type_sub_name, string totalcost, string RequestID)
        {
            return Controllers.Controller_EMR_OTService.SaveOTServices(ot_service_id, user_id, ot_id,servicetype_id,price,time,service_person_id,service_type_sub_name,totalcost,RequestID);
        }
    }
}
