using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstBrand
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_MstBrand : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Mst_BrandView> GetAllBrand(string RequestID)
        {
            return EMR.Controllers.Controller_MstBrand.GetAllBrand(RequestID);
        }
        [WebMethod]
        public Mst_BrandView GetBrand(string Brand_id, string RequestID)
        {

            return EMR.Controllers.Controller_MstBrand.GetBrand(Brand_id, RequestID);
        }
        [WebMethod]
        public string DeleteBrand(string Brand_id, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstBrand.DeleteBrand(Brand_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveBrand(string Brand_id, string user_id, string Brand_code, string Brand_name, string description, string RequestID)
        {
            return EMR.Controllers.Controller_MstBrand.SaveBrand(Brand_id, user_id, Brand_code, Brand_name, description, RequestID);
        }
        [WebMethod]
        public string GetAllBrandJSON(string RequestID)
        {
            return EMR.Controllers.Controller_MstBrand.GetAllBrandJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_MstBrand.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string SearchBrandDetailJSON(string RequestID, string searchText)
        {
            return EMR.Controllers.Controller_MstBrand.SearchBrandDetailJSON(RequestID, searchText);
        }
    }
}
