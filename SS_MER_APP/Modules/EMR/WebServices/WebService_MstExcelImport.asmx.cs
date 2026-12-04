using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstExcelImport
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    // [System.Web.Script.Services.ScriptService]
    public class WebService_MstExcelImport : System.Web.Services.WebService
    {
        [WebMethod]
        public string Do_Attendance_Excel_Import(string ExcelRowData, string companyid, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.ExcelImportAllDataSTD(ExcelRowData, companyid, RequestID);
        }

        [WebMethod]
        public string Do_Attendance_StockIn_Excel_Import(string ExcelRowData, string companyid, string RequestID)
        {
            return EMR.Controllers.Controller_INVStockInItem.ExcelImportAllData(ExcelRowData, companyid, RequestID);
        }

        [WebMethod]
        public string Do_Attendance_Customer_Excel_Import(string ExcelRowData, string companyid, string RequestID)
        {
            return EMR.Controllers.Controller_MstCustomer.ExcelImportAllData(ExcelRowData, companyid, RequestID);
        }
    }
}
