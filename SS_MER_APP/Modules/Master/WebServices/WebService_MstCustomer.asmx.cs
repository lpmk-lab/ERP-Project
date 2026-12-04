using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;


namespace SS_MER_APP.Modules.Master.WebServices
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
        public  List<Mst_CustomerView> GetAllCustomer(string RequestID)
        {
            return Master.Controllers.Controller_MstCustomer.GetAllCustomer(RequestID);
        }
        [WebMethod]
        public  Mst_CustomerView GetCustomer(string Customer_id, string RequestID)
        {

            return Master.Controllers.Controller_MstCustomer.GetCustomer(Customer_id, RequestID);
        }
        [WebMethod]
        public  string DeleteCustomer(string Customer_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstCustomer.DeleteCustomer(Customer_id, user_id, RequestID);
        }
        [WebMethod]
        public  string SaveCustomer(string Customer_id, string user_id,string  customer_code, string Customer_name, string Customer_eng, string Township_id,string phone, string description, string note, string email, string address, string RequestID)
        {
            return Master.Controllers.Controller_MstCustomer.SaveCustomer(Customer_id, user_id, customer_code, Customer_name, Customer_eng, Township_id, phone, description, note, email, address, RequestID);
        }
        [WebMethod]
        public  string GetAllCustomerJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstCustomer.GetAllCustomerJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstCustomer.do_single_search(search_text, RequestID);
        }
    }
}
