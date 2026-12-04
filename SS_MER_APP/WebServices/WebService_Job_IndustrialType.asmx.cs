using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.WebServices
{
    /// <summary>
    /// Summary description for WebService_Job_IndustrialType
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Job_IndustrialType : System.Web.Services.WebService
    {
        [WebMethod]
        public List<Job_IndustrialTypeView> GetAllIndustrialType(string RequestID)
        {
            return Controllers.Controller_Job_IndustrialType.GetAllIndustrialType(RequestID);
        }

        [WebMethod]
        public Job_IndustrialTypeView GetIndustrialType(string industrial_id, string RequestID)
        {
            return Controllers.Controller_Job_IndustrialType.GetIndustrialType(industrial_id, RequestID);
        }

        [WebMethod]
        public  string DeleteIndustrialType(string industrial_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Job_IndustrialType.DeleteIndustrialType(industrial_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveIndustrialType(string industrial_id,
            string user_id,
            string name_mm,
            string name_eng,
            string protocol,
            string about,           
            string status,
            string remark,
            string RequestID)
        {
            return Controllers.Controller_Job_IndustrialType.SaveIndustrialType(industrial_id, user_id, name_mm, name_eng, protocol, about, status, remark, RequestID);
        }

        [WebMethod]
        public string GetAllIndustrialTypeJSON(string RequestID)
        {
            return Controllers.Controller_Job_IndustrialType.GetAllIndustrialTypeJSON(RequestID);
        }
    }
}
