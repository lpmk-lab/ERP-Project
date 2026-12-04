using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Master.LINQS;

namespace SS_MER_APP.Modules.Master.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstCar
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstCar : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_CarView> GetAllCar(string RequestID)
        {
            return Master.Controllers.Controller_MstCar.GetAllCar(RequestID);
        }
        [WebMethod]
        public  Mst_CarView GetCar(string car_id, string RequestID)
        {

            return Master.Controllers.Controller_MstCar.GetCar(car_id, RequestID);
        }
        [WebMethod]
        public  string DeleteCar(string car_id, string user_id, string RequestID)
        {
            return Master.Controllers.Controller_MstCar.DeleteCar(car_id, user_id, RequestID);

        }
        [WebMethod]
        public  string SaveCar(string car_id, string user_id, string car_no, string car_code, string driver_name, string driver_code, string sale_name, string sale_code, string helper_name, string helper_code, string vehicle_name, string vehicle_code, string RequestID)
        {
            return Master.Controllers.Controller_MstCar.SaveCar(car_id, user_id, car_no, car_code, driver_name, driver_code, sale_name, sale_code, helper_name, helper_code, vehicle_name, vehicle_code, RequestID);
        }
        [WebMethod]
        public  string GetAllCarJSON(string RequestID)
        {
            return Master.Controllers.Controller_MstCar.GetAllCarJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Master.Controllers.Controller_MstCar.do_single_search(search_text, RequestID);
        }
    }
}
