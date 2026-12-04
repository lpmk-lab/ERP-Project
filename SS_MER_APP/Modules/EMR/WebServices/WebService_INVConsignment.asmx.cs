using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_INVConsignment
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVConsignment : System.Web.Services.WebService
    {
        [WebMethod]
        public string GetAllConsignmentJSON(string request_id, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_INVConsignment.GetAllConsignmentJSON(request_id, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public INV_ConsignmentView GetConsignmentDetail(string cs_id, string request_id)
        {
            return Controllers.Controller_INVConsignment.GetConsignmentDetail(cs_id, request_id);
        }

        [WebMethod]
        public string DeleteConsignment(string cs_id, string user_id, string request_id)
        {
            return Controllers.Controller_INVConsignment.DeleteConsignment(cs_id, user_id, request_id);
        }

        [WebMethod]
        public string SaveConsignment(
           string cs_id,
           string user_id,
           string cs_no,
           string cs_date,
           string status,
           string location_id,
           string supplier_id,
           string remark,
           string terms,
           string request_id)
        { 
            return Controllers.Controller_INVConsignment.SaveConsignment(cs_id, user_id, cs_no, cs_date, status, location_id, supplier_id, remark,terms, request_id);
        }

        [WebMethod]
        public string do_single_search(string search_text, string request_id)
        {
            return Controllers.Controller_INVConsignment.do_single_search(search_text, request_id);
        }
    }
}
