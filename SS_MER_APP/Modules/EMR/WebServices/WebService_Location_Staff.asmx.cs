using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Location_Staff
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    // [System.Web.Script.Services.ScriptService]
    public class WebService_Location_Staff : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllLocationAccessItem(string staff_id, string RequestID)
        {
            return Controllers.Controller_Location_Staff.GetAllLocationAccessItem(staff_id, RequestID);
        }
        [WebMethod]
        public string SaveLocationAccessItem(string access_item_id, string user_id, string staff_id, string location_id, string RequestID)
        {
            return Controllers.Controller_Location_Staff.SaveLocationAccessItem(access_item_id, user_id, staff_id, location_id, RequestID);
        }
        [WebMethod]
        public string DeleteLocationAccessItem(string access_item_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Location_Staff.DeleteLocationAccessItem(access_item_id, user_id, RequestID);
        }
        [WebMethod]
        public string GetLocationAccessItem(string access_item_id, string RequestID)
        {
            return Controllers.Controller_Location_Staff.GetLocationAccessItem(access_item_id, RequestID);
        }
    }
}
