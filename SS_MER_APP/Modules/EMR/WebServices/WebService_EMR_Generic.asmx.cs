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
    /// Summary description for WebService_EMR_Generic
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Generic : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_GenericView> GetAllGeneric(string RequestID)
        {
            return Controller_EMR_Generic.GetAllGeneric(RequestID);
        }

        [WebMethod]
        public EMR_GenericView GetGeneric(string generic_id, string RequestID)
        {
            return Controller_EMR_Generic.GetGeneric(generic_id, RequestID);
        }

        [WebMethod]
        public string DeleteGeneric(string generic_id, string user_id, string RequestID)
        {
            return Controller_EMR_Generic.DeleteGeneric(generic_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveGeneric(string generic_id, string user_id, string generic_name, string desc, string RequestID)
        {
            return Controller_EMR_Generic.SaveGeneric(generic_id, user_id, generic_name, desc, RequestID);
        }

        [WebMethod]
        public string SearchGenericDetailJSON(string RequestID, string searchText)
        {
            return Controller_EMR_Generic.SearchGenericDetailJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetGenericJSON(string RequestID)
        {
            return Controller_EMR_Generic.GetGenericJSON(RequestID);
        }
        

        [WebMethod]
        public string GetAllGenericDetailJSONAutoComplete(string RequestID, string searchText)
        {
            return Controller_EMR_Generic.GetAllGenericDetailJSONAutoComplete(RequestID, searchText);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_Generic.do_single_search(search_text, RequestID);
        }
    }
}
