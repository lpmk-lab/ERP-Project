using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Controllers;
using System.Net.Mail;
using System.Net;


namespace SS_MER_APP.WebServices
{
    /// <summary>
    /// Summary description for Webservice_EmailHelper
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Webservice_EmailHelper : System.Web.Services.WebService
    {

        [WebMethod]
        public string WebMailEnquiry(string name, string reply_email, string subject, string phone_no, string message)
        {
            Controllers.Controller_EmailHelper.SendEmail("notify@systematic-solution.com", "CheckIn Form Enquiry " + name, "Name : " + name + "<br/>Reply email : " + reply_email + "<br/>Subject : " + subject + "<br/>Phone :" + phone_no + "<hr/>" + message, null, "");
            return "success";
        }

        [WebMethod]
        public string WebEcomMailEnquiry(string name, string reply_email, string subject, string phone_no, string message)
        {
            Controllers.Controller_EmailHelper.SendEmail("notify@systematic-solution.com", "Ecom Form Enquiry " + name, "Name : " + name + "<br/>Reply email : " + reply_email + "<br/>Subject : " + subject + "<br/>Phone :" + phone_no + "<hr/>" + message, null, "");
            return "success";
        }
        [WebMethod]
        public  string Decrypt(string s, string key)
        {
            return Controllers.Controller_TextEncryption.Decrypt(s, key);
        }

    }
}
