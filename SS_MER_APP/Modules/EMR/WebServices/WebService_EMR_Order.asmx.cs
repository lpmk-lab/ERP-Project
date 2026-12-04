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
    /// Summary description for WebService_EMR_Order
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_Order : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_OrderView> GetAllOrder(string RequestID)
        {
            return Controller_EMR_Order.GetAllOrder(RequestID);
        }

        [WebMethod]
        public EMR_OrderView GetOrder(string order_id, string RequestID)
        {
            return Controller_EMR_Order.GetOrder(order_id, RequestID);
        }

        [WebMethod]
        public string DeleteOrder(string order_id, string user_id, string RequestID)
        {
            return Controller_EMR_Order.DeleteOrder(order_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveOrder(string order_id, string user_id, string patient_id, string start_on, string status, string re_type, string re_id, string staff, string delivery_date, string RequestID, string from_location_id,
           string to_location_id)
        {
            return Controller_EMR_Order.SaveOrder( order_id,  user_id,  patient_id,  start_on,  status,  re_type,  re_id, staff, delivery_date, RequestID, from_location_id,to_location_id);
        }

        [WebMethod]
        public string SaveOrderFromVisitForm(string visit_id, string RequestID)
        {
            return Controller_EMR_Order.SaveOrderFromVisitForm(visit_id, RequestID);
        }

        [WebMethod]
        public string GetAllOrderDataJSON(string visit_id)
        {
            return Controller_EMR_Order.GetAllOrderDataJSON(visit_id);
        }

        [WebMethod]
        public string GetOrderbyCustomerDataJSON(string customer_id, string searchText)
        {
            return Controller_EMR_Order.GetOrderbyCustomerDataJSON(customer_id,searchText);
        }

        //[WebMethod]
        //public string GetAllOrderJSON(string RequestID)
        //{
        //    return Controller_EMR_Order.GetAllOrderJSON(RequestID);
        //}

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_Order.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllOrderJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_Order.GetAllOrderJSON(RequestID, from_date, to_date, search_date, search_period);
        }
    }
}
