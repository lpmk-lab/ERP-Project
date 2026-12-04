using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Services;
using System.Web.Services;
using SS_MER_MobileApp.Controller.CNS;
using SS_MER_MobileApp.Controller.MasterController;

namespace SS_MER_MobileApp.WebService
{
    /// <summary>
    /// Summary description for WebService_CNSMobile
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_CNSMobile : System.Web.Services.WebService
    {    

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string ForgotPassword(string to_mail, string sign)
        {
            return Controller_CNSMobile.ForgotPassword(to_mail, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Get_INV_ItemList(string name, string sign)
        {
            return Controller_CNSMobile.Get_INV_ItemList(name, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Get_INV_ItemDetail(string barcode, string sign)
        {
            return Controller_CNSMobile.Get_INV_ItemDetail(barcode, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string GetAll_Items(string sign ,string modifiedOn)
        {
            return Controller_CNSMobile.GetAll_Items(sign, modifiedOn);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string GetAll_Generic(string sign , string modifiedOn)
        {
            return Controller_CNSMobile.GetAll_Generic(sign, modifiedOn);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string GetAll_ItemsUnit(string sign , string modifiedOn)
        {
            return Controller_CNSMobile.GetAll_ItemsUnit(sign, modifiedOn);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Save_MR_Request(string info, string sign)
        {
            return Controller_CNSMobile.Save_MR_Request(info, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Save_MR_RequestItem(string info, string sign)
        {
            return Controller_CNSMobile.Save_MR_RequestItem(info, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Delete_MR_RequestItem(string info, string sign)
        {
            return Controller_CNSMobile.Delete_MR_RequestItem(info, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Get_ApprovedByUser(string sign)
        {
            return Controller_SysUser.GetAllUserJSON(sign);
        }


        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string GetAll_Station(string searchText, string sign)
        {
            return Controller_CNSMobile.SearchAllStationJSON(searchText, sign);
        }

        [WebMethod]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
        public string Get_MR_ByMRNo(string sign,string requestNo)
        {
            return Controller_CNSMobile.Get_MR_ByMRNo(sign, requestNo);
        }
        
    }
}
