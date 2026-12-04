using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_Mst_StockIn_Supplier
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Webservice_Mst_StockIn_Supplier : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Mst_SupplierView> GetAllSupplier(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.GetAllSupplier(RequestID);
        }
        [WebMethod]
        public Mst_SupplierView GetSupplier(string Supplier_id, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.GetSupplier(Supplier_id, RequestID);
        }
        [WebMethod]
        public string DeleteSupplier(string Supplier_id, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.DeleteSupplier(Supplier_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveSupplier(
            string Supplier_id,
            string user_id,
            string Supplier_code,
            string Supplier_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string start_date,
            string description,
            string isCS,
            string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.SaveSupplier(Supplier_id, user_id, Supplier_code, Supplier_name, email, contact_info, contact_person, source, start_date, description, isCS,RequestID);
        }
        [WebMethod]
        public string GetAllSupplierJSON(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.GetAllSupplierJSON(RequestID);
        }
        [WebMethod]
        public string GetAllSupplierDataJSON(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.GetAllSupplierDataJSON(RequestID);
        }
        [WebMethod]
        public string GetAllSupplierDataJSONOnlyConsigment(string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.GetAllSupplierDataJSONOnlyConsigment(RequestID);
        }
        
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_Mst_StockIn_Supplier.do_single_search(search_text, RequestID);
        }


    }
}
