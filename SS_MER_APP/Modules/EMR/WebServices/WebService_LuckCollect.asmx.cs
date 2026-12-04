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
    /// Summary description for WebService_LuckCollect
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
   [System.Web.Script.Services.ScriptService]
    public class WebService_LuckCollect : System.Web.Services.WebService
    {

        [WebMethod]
        public List<LuckCollectView> GetAllLuckCollect(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return ControllerLuckCollect.GetAllLuckCollect(RequestID, from_date, to_date, search_date, search_period);
        }
        [WebMethod]
        public LuckCollectView GetLuckCollectDetail(string move_id, string RequestID)
        {
            return ControllerLuckCollect.GetLuckCollectDetail(move_id, RequestID);
        }
        [WebMethod]
        public LuckCollectItem GetLuckCollectItemDetail(string move_id, string RequestID)
        {
            return ControllerLuckCollect.GetLuckCollectItemDetail(move_id, RequestID);
        }
        [WebMethod]
        public string DeleteLuckCollect(string move_id, string user_id, string RequestID)
        {
            return ControllerLuckCollect.DeleteLuckCollect(move_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveLuckCollect(
           string move_id,
           string user_id,
           string move_no,
           string status,
           string location_id,
           string generic_id,
           string RequestID)
        {
            return ControllerLuckCollect.SaveLuckCollect(move_id, user_id, move_no, status, location_id,generic_id,RequestID);
        }      
        [WebMethod]
        public string AddFocQty(string luckCollecttemID, string focqty)
        {
            return ControllerLuckCollect.AddFocQty(luckCollecttemID, focqty);
        }        
        [WebMethod]
        public string SaveCollectId(string id, string NewItemID, string qty, string user_id, string foc, string per)
        {
            return ControllerLuckCollect.SaveCollectId( id,  NewItemID,  qty,  user_id,  foc,  per);
        }   
        [WebMethod]
        public string GetAllLuckCollectDataJSON(string RequestID)
        {
            return ControllerLuckCollect.GetAllLuckCollectDataJSON(RequestID);
        }
        [WebMethod]
        public string GetAllLuckCollectItemDataJSON(string colectId)
        {
            return ControllerLuckCollect.GetAllLuckCollectItemDataJSON(colectId);
        }   
        [WebMethod]
        public string GetAllLuckCollectJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return ControllerLuckCollect.GetAllLuckCollectJSON(RequestID,   from_date,   to_date,   search_date,   search_period);
        }         
        [WebMethod]
        public string do_single_search(string search_text, string RequestID, string device_id)
        {
            return ControllerLuckCollect.do_single_search(search_text, RequestID, device_id);
        }
         
    }
}
