using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstCustomer
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
 [System.Web.Script.Services.ScriptService]
    public class WebService_MstCustomer : System.Web.Services.WebService
    {


        [WebMethod]
        public List<Mst_CustomerView> GetAllCustomer(string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.GetAllCustomer(RequestID);
        }
        [WebMethod]
        public Mst_CustomerView GetCustomer(string Customer_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.GetCustomer(Customer_id, RequestID);
        }
        [WebMethod]
        public string DeleteCustomer(string Customer_id, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.DeleteCustomer(Customer_id, user_id, RequestID);
        }
        [WebMethod]
        public  string checkPhoNo(string PhoNo, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.checkPhoNo(PhoNo, user_id, RequestID);
        }
            [WebMethod]
        public string SaveNewCustomer(string Customer_id,
            string user_id,
            string Customer_code,
            string Customer_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string description,
            string dob,
            string creditLimit,
            string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.SaveNewCustomer(Customer_id, user_id, Customer_code, Customer_name, email, contact_info, contact_person, source, description, dob,creditLimit, RequestID);
        }
        //[WebMethod]
        //public string SaveCustomer(
        //    string Customer_id,
        //    string user_id,
        //    string Customer_code,
        //    string Customer_name,
        //    string email,
        //    string contact_info,
        //    string contact_person,
        //    string source,
        //    string description,
        //    string dob, 
        //    string YPL,
        //    string KPL,
        //    string TPL,
        //    string BPL,
        //    string PK,
        //    string KK,
        //    string SYK,
        //    string LPPL,
        //    string LPYH,
        //    string YHNKAK,
        //    string KMAS,
        //    string DMK,
        //    string TAM,
        //    string JPL,
        //    string LMPL,
        //    string LST,
        //    string LAW,
        //    string LPMK,
        //    string APBM,
        //    string STH,
        //    string GSMK,
        //    string RequestID)
        //{
        //    return EMR.Controllers.Controller_MstCustomer.SaveCustomer(Customer_id,user_id,Customer_code,Customer_name,email,contact_info,contact_person,source,description,dob,YPL,KPL,TPL,BPL,PK,KK,SYK,LPPL,LPYH,YHNKAK,KMAS,DMK,TAM,JPL,LMPL,LST,LAW,LPMK,APBM,STH,GSMK,RequestID);
        //}
        [WebMethod]
        public string SaveCustomer(
            string Customer_id,
            string user_id,
            string Customer_code,
            string Customer_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string description,
            string dob,
            string nrc_no,
            string occuption,
            string gender,
              string creditLimit,
            string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.SaveCustomer(Customer_id, user_id, Customer_code, Customer_name, email, contact_info, contact_person, source, description, dob, nrc_no,occuption,gender,  creditLimit, RequestID);
        }

        [WebMethod]
        public string GetAllCustomerJSON(string RequestID, string search_period)
        {
            return EMR.Controllers.Controller_MstCustomer.GetAllCustomerJSON(RequestID,  search_period);
        }
        [WebMethod]
        public string GetAllCustomerDataJSON(string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.GetAllCustomerDataJSON(RequestID);
        }
        [WebMethod]
        public string GetAllCustomerJSON_forAutoComplete(string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.GetAllCustomerJSON_forAutoComplete(RequestID);
        } 
        [WebMethod]
        public string SearchAllCustomerDetailJSON(string RequestID, string searchText)
        {
            return EMR.Controllers.Controller_MstCustomer.SearchAllCustomerDetailJSON(RequestID, searchText);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public  string GetPatientCreditBalanceStatus(string customerId)
        {
            return EMR.Controllers.Controller_MstCustomer.GetPatientCreditBalanceStatus(customerId);
        }
        //[WebMethod]
        //public string CreateAppApprovalRule(string ReferenceTitle, string ReferenceType, string ReferenceID, string StaffIDs, string CaseURL, string RequestID)
        //{
        //    return EMR.Controllers.Controller_MstCustomer.CreateAppApprovalRule(ReferenceTitle, ReferenceType, ReferenceID, StaffIDs, CaseURL, RequestID);
        //}
    }
}
