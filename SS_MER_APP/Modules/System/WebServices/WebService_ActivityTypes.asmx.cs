using SS_MER_APP.Modules.SYSTEM.LINQS;
using SS_MER_APP.Modules.SYSTEM.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_ActivityTypes
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_ActivityTypes : System.Web.Services.WebService
    {
        
        [WebMethod]
        public TIC_ActivityTypeView GetActivityType(string activityType_id, string RequestID)
        {
            return Controllers.Controller_ActivityTypes.GetActivityType(activityType_id, RequestID);
        }

        [WebMethod]
        public string DeleteActivityType(string activityType_id, string user_id, string RequestID)
        {
            return Controllers.Controller_ActivityTypes.DeleteActivityType(activityType_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveActivityType(
            string activityType_id,
           string user_id,
            string activityTypeLabel,
            string activityTypeCode,
            string remark,
            string RequestID)
        {
            return Controllers.Controller_ActivityTypes.SaveActivityType(activityType_id, user_id, activityTypeLabel, activityTypeCode, remark, RequestID);
        }

        [WebMethod]
        public string GetAllActivityTypeJSON(string RequestID)
        {
            return Controllers.Controller_ActivityTypes.GetAllActivityTypeJSON(RequestID);

        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_ActivityTypes.do_single_search(search_text, RequestID);

        }
    }
}
