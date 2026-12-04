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
    /// Summary description for WebService_OrderItem
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_OrderItem : System.Web.Services.WebService
    {
        [WebMethod]

        public EMR_OrderItemView GetItem(string item_id, string RequestID)
        {

            return EMR.Controllers.Controller_OrderItem.GetItem(item_id, RequestID);
        }
        [WebMethod]
        public string DeleteOrderItem(string order_item_id, string user_id, string RequestID)
        {
            return Controller_OrderItem.DeleteOrderItem(order_item_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveOrderItem(string order_item_id, string user_id, string order_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype,string RequestID)
        {
            return Controller_OrderItem.SaveOrderItem(order_item_id, user_id, order_id, item_id, unit_id, price, qty, cost, discount, dis_per, dis_value, remark, totalcost, addby, addon, addtype, RequestID);
        }

        [WebMethod]
        public string GetAllOrderItemDataJSONbyOrder(string order_id, string RequestID)
        {
            return Controller_OrderItem.GetAllOrderItemDataJSONbyOrder(order_id,RequestID);
        }

        [WebMethod]
        public string GetAllOrderItemDataJSONbyVisitID(string customer_id, string RequestID)
        {
            return Controller_OrderItem.GetAllOrderItemDataJSONbyVisitID(customer_id, RequestID);
        }
        [WebMethod]
        public string GetAllOrderItemDataJSONbyVisitIDEMR(string visit_Id, string RequestID)
        {
            return Controller_OrderItem.GetAllOrderItemDataJSONbyVisitIDEMR(visit_Id, RequestID);
        }
    }
}
