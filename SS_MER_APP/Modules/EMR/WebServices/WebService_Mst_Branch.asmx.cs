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
    /// Summary description for WebService_Mst_Branch
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_Mst_Branch : System.Web.Services.WebService
    {


        [WebMethod]
        public string GetAllBranchJSON(string RequestID, string search_period, string quick_search)
        {
            return Controller_Mst_Branch.GetAllBranchJSON(RequestID, search_period, quick_search);
        }

        [WebMethod]
        public string GetAllBranchJSONWithPrefix(string RequestID, string Prefix)
        {
            return Controller_Mst_Branch.GetAllBranchJSONWithPrefix(RequestID, Prefix);
        }

        /* for get all item*/
        [WebMethod]
        public List<Mst_BranchView> GetAllBranch(string RequestID)
        {
            return Controller_Mst_Branch.GetAllBranch(RequestID);
        }

        /* for get one Item */
        [WebMethod]
        public Mst_BranchView GetBranch(string branch_id, string RequestID)
        {
            return Controller_Mst_Branch.GetBranch(branch_id, RequestID);
        }
        [WebMethod]
        public Mst_BranchView GetBranchByName(string branch_Name, string RequestID)
        {
            return Controller_Mst_Branch.GetBranchByName(branch_Name, RequestID);
        }
        [WebMethod]
        public string SaveBranch(string branch_id, string branch_no, string branch_name, string address, string phone, string email, string fax, string RequestID)//string location_id,
        {
            return Controller_Mst_Branch.SaveBranch(branch_id, branch_no, branch_name, address, phone, email, fax, RequestID);//location_id
        }
        [WebMethod]
        public string DeleteBranch(string branch_id, string user_id, string RequestID)
        {
            return Controller_Mst_Branch.DeleteBranch(branch_id, user_id, RequestID);
        }

        /* for item advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_Mst_Branch.do_single_search(search_text, RequestID);
        }
        /* for item advance search */
        [WebMethod]
        public string GetAllBranchBySearchText(string RequestID, string searchText)
        {
            return Controller_Mst_Branch.GetAllBranchBySearchText(RequestID, searchText);
        }

        [WebMethod]
        public string GetAllBranchAutoCompleteJSON(string RequestID)
        {
            return Controller_Mst_Branch.GetAllBranchAutoCompleteJSON(RequestID);
        }

       

    }
}
