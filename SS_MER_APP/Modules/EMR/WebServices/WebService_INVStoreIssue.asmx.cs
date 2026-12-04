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
    /// Summary description for WebService_INVStoreIssue
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INVStoreIssue : System.Web.Services.WebService
    {
        /* for get all store issue data*/
        [WebMethod]
        public string GetAllIssueJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_INVStoreIssue.GetAllIssueJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        /* for get one sore issue data */
        [WebMethod]
        public INV_StoreIssueView GetIssueDetail(string issue_id, string RequestID)
        {
            return Controller_INVStoreIssue.GetIssueDetail(issue_id, RequestID);
        }

        /* for delete store issue */
        [WebMethod]
        public string DeleteIssue(string issue_id, string user_id, string RequestID)
        {
            return Controller_INVStoreIssue.DeleteIssue(issue_id, user_id, RequestID);
        }

        /* for reset store issue qty to zero */
        [WebMethod]
        public string ResetIssueItemAndMrItem(string issue_id, string Issue_item_id, string RequestID)
        {
            return Controller_INVStoreIssue.ResetIssueItemAndMrItem(issue_id, Issue_item_id, RequestID);
        }

        /* for save store issue */
        [WebMethod]
        public string SaveIssue(
            string issue_id,
           string user_id,
           string issue_no,
           string mr_id,
           string issue_on,
           string status,
           string issue_by,
           string location_id,
           string station,
           string remark,
           string RequestID)
        {
            return Controller_INVStoreIssue.SaveIssue(issue_id, user_id, issue_no, mr_id, issue_on, status, issue_by, location_id, station, remark, RequestID);
        }
        
        /* for store issue advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_INVStoreIssue.do_single_search(search_text, RequestID);
        }
      
    }
}
