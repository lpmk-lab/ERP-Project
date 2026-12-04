using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;


namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysCompany
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysCompany : System.Web.Services.WebService
    {


        [WebMethod]
        public string Save_Company(
           string company_id,
           string user_id,
           string company_code,
           string company_name,
           string branch_info,
           string contact_info,
           string tax,
           string remark,
           string email_client,
           string email_port,
           string email_addr,
           string email_ccAddr,
           string email_pwd,
           string facebook,
           string website,
           string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysCompany.Save_Company(company_id, user_id, company_code, company_name, branch_info, contact_info, tax, remark, email_client, email_port, email_addr, email_ccAddr, email_pwd, facebook, website, RequestID);
        }

        [WebMethod]
        public SysCompanyView GetCompany(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysCompany.GetCompany(RequestID);
        }

        [WebMethod]
        public string GetAllcompanyJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysCompany.GetAllcompanyJSON(RequestID);
        }

    }
}
