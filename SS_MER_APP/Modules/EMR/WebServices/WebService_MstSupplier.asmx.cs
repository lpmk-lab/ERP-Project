using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstSupplier
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstSupplier : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Mst_ManufacturerView> GetAllSupplier(string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.GetAllSupplier(RequestID);
        }
        [WebMethod]
        public Mst_ManufacturerView GetSupplier(string Supplier_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.GetSupplier(Supplier_id, RequestID);
        }
        [WebMethod]
        public string DeleteSupplier(string Supplier_id, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.DeleteSupplier(Supplier_id, user_id, RequestID);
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
            string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.SaveSupplier(Supplier_id, user_id, Supplier_code, Supplier_name, email, contact_info, contact_person, source, start_date, description, RequestID);
        }
        [WebMethod]
        public string GetAllSupplierJSON(string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.GetAllSupplierJSON(RequestID);
        }
        [WebMethod]
        public string GetAllSupplierDataJSON(string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.GetAllSupplierDataJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_MstSupplier.do_single_search(search_text, RequestID);
        }
    }
    }

