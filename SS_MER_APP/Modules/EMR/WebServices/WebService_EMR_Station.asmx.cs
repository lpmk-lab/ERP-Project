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
    /// Summary description for WebService_EMR_Station
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Station : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_StationView> GetAllStation(string RequestID)
        {
            return Controller_EMR_Station.GetAllStation(RequestID);
        }

        [WebMethod]
        public EMR_StationView GetStation(string station_id, string RequestID)
        {
            return Controller_EMR_Station.GetStation(station_id, RequestID);
        }

        [WebMethod]
        public string DeleteStation(string station_id, string user_id, string RequestID)
        {
            return Controller_EMR_Station.DeleteStation(station_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveStation(string station_id, string user_id, string station_title, string remark, string address, string code, string RequestID)
        {
            return Controller_EMR_Station.SaveStation(station_id, user_id, station_title, remark, address,code, RequestID);
        }

        [WebMethod]
        public string SearchAllStationDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMR_Station.SearchAllStationDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllStationJSON(string RequestID)
        {
            return Controller_EMR_Station.GetAllStationJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_Station.do_single_search(search_text, RequestID);
        }
    }
}
