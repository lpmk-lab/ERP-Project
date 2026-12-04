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
    /// Summary description for WebService_INV_MR
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_INV_MR : System.Web.Services.WebService
    {
        /* for get all MR data  */
        [WebMethod]
        public string GetAllMRJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            return Controller_INV_MR.GetAllMRJSON(RequestID, from_date, to_date, search_period);
        }
        
        /* for get all MR data  */
        [WebMethod]
        public string GetAllMRDataJSON(string RequestID)
        {
            return Controller_INV_MR.GetAllMRDataJSON(RequestID);
        }

        /* for get one MR data */
        [WebMethod]
        public INV_MRVIew GetMR(string mr_id, string RequestID)
        {
            return Controller_INV_MR.GetMR(mr_id, RequestID);
        }

        /* for delete MR*/
        [WebMethod]
        public string DeleteMR(string mr_id, string RequestID)
        {
            return Controller_INV_MR.DeleteMR(mr_id, RequestID);
        }

        /* for save MR */
        [WebMethod]
        public string SaveMR(
                string mr_id,
            string mr_date,
            string mr_type,
            string requestby_user,
            string requestto_user,
            string location,
            string approvedby_user,
           string superApprovedby_user,
             string status,
            string remark, string stsremark,
            string RequestID)
        {
            return Controller_INV_MR.SaveMR(
                mr_id,
                 mr_date,
                 mr_type,
                 requestby_user,
                 requestto_user,
                 location,
                 approvedby_user,
                 superApprovedby_user,
                 status,
                 remark, stsremark,
                 RequestID
                );
        }

        /* for MR advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_INV_MR.do_single_search(search_text, RequestID);
        }
    }
}
