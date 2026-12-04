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
    /// Summary description for WebService_MstStaff
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstStaff : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Mst_StaffView> GetAllStaff(string RequestID)
        {
            return Controller_MstStaff.GetAllStaff(RequestID);
        }

        [WebMethod]
        public Mst_StaffView GetStaff(string Staff_id, string RequestID)
        {

            return Controller_MstStaff.GetStaff(Staff_id, RequestID);
        }

        [WebMethod]
        public string DeleteStaff(string Staff_id, string user_id, string RequestID)
        {
            return Controller_MstStaff.DeleteStaff(Staff_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveStaff(
            string Staff_id,
            string Staff_Code,
            string Staff_Name,
            string Staff_ContactNo,
            string Address,
            string Staff_Gender,
            string Staff_Department,
            string sys_user_id,
            string Branch_ID,
            string session_note,
            string email,
            string vault_id,
            string RequestID
            )
        {
            return Controller_MstStaff.SaveStaff(Staff_id, Staff_Code,
            Staff_Name, Staff_ContactNo, Address, Staff_Gender,
            Staff_Department, sys_user_id, Branch_ID,
            session_note, email, vault_id, RequestID);
        }

        [WebMethod]
        public string GetAllStaffDataJSON(string RequestID, string quick_search)
        {
            return Controller_MstStaff.GetAllStaffDataJSON(RequestID, quick_search);
        }
        [WebMethod]
        public string GetAllStaff_ApproveByDataJSON(string RequestID)
        {
            return Controller_MstStaff.GetAllStaff_ApproveByDataJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_MstStaff.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetAllStaffDetailJSONByCompleted(string RequestID)
        {
            return Controller_MstStaff.GetAllStaffDetailJSONByCompleted(RequestID);
        }

        [WebMethod]
        public List<Mst_StaffView> GetAllStaffByBranch(string branch_id, string RequestID)
        {
            return Controller_MstStaff.GetAllStaffByBranch(branch_id, RequestID);
        }
        [WebMethod]
        public string GetAllStaffJSONByVault(string RequestID, string vault_id)
        {
            return Controller_MstStaff.GetAllStaffJSONByVault(RequestID, vault_id);
        }
        /*Get LoginID Bind By RequestBy,FinanceBy,ReceiveBy*/
        [WebMethod]
        public Mst_StaffView GetIssueByID(string RequestID)
        {
            return Controller_MstStaff.GetIssueByID(RequestID);
        }
        [WebMethod]
        public Mst_Staff GetCurrentStaffID(string received_id, string RequestID)
        {
            return Controller_MstStaff.GetCurrentStaffID(received_id, RequestID);
        }

        [WebMethod]
        public Mst_Staff GetLoginStaffID(string RequestID)
        {
            return Controller_MstStaff.GetLoginStaffID(RequestID);
        }
    }

}
