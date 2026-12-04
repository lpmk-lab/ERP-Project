using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;



namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_EmailTemplate
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EmailTemplate : System.Web.Services.WebService
    {
        [WebMethod]
        public string Save_EmailTemplate(string email_id, string user_id, string email_no, string title, string status, string email_body, string remark, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_EmailTemplate.Save_EmailTemplate(email_id, user_id, email_no, title, status, email_body, remark, RequestID);
        }

        [WebMethod]
        public string Delete_EmailTemplate(string email_id, string user_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_EmailTemplate.Delete_EmailTemplate(email_id, user_id, RequestID);
        }

        [WebMethod]
        public string GetAllEmailTemplateJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_EmailTemplate.GetAllEmailTemplateJSON(RequestID);
        }

        [WebMethod]
        public SysEmailTemplateView getEmailTemplate(string email_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_EmailTemplate.getEmailTemplate(email_id, RequestID);
        }


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EmailTemplate.do_single_search(search_text, RequestID);

        }



    }
}
