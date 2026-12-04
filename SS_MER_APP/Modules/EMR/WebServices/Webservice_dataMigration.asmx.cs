using SS_MER_APP.Modules.EMR.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_dataMigration
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Webservice_dataMigration : System.Web.Services.WebService
    {

        [WebMethod]
        public string Datamigrate_ServicePackage()
        {
           return Controller_dataMigration.Datamigrate_ServicePackage("1");
        }

        [WebMethod]
        public string Datamigrate_ServicePackageFee()
        {
           return Controller_dataMigration.Datamigrate_ServicePackageFee("1");
        }

        [WebMethod]
        public string Datamigrate_ServicePackagePerson()
        {
           return Controller_dataMigration.Datamigrate_ServicePackagePerson("1");
        }

        [WebMethod]
        public string Datamigrate_ServicePackageItem()
        {
           return Controller_dataMigration.Datamigrate_ServicePackageItem("1");
        }

        [WebMethod]
        public string Datamigrate_Location()
        {
           return Controller_dataMigration.Datamigrate_Location("1");
        }

        [WebMethod]
        public string Datamigrate_Customer()
        {
           return Controller_dataMigration.Datamigrate_Customer("1");
        }

        [WebMethod]
        public string Datamigrate_Brand()
        {
           return Controller_dataMigration.Datamigrate_Brand("1");
        }
        [WebMethod]
        public string Datamigrate_Item()
        {
           
           return Controller_dataMigration.Datamigrate_Item("1");
        }
    }
}
