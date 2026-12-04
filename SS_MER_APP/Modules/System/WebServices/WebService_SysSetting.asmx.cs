using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_SysSetting
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_SysSetting : System.Web.Services.WebService
    {

        [WebMethod]
        public string Save_Setting(
           string setting_id,
           string close_date,
           string software_name,
           string version,
           string update_path,
           string bk_location,
           string bk_database,
           string bk_connection,
           string bk_initial,
           string warn_row,
           string warn_size,
           string actual_row,
           string actual_size,
           string force_update,
           string enable_update,
           string db_size,
           string row_size,
           string chkclose_date,
           string cloudservice,
           string excelupload,
           string RequestID



           )
        {
            return Modules.SYSTEM.Controllers.Controller_SysSetting.Save_Setting(setting_id ,  close_date, software_name, version, update_path, bk_location, bk_database, bk_connection, bk_initial, warn_row, warn_size, actual_row, actual_size, force_update, enable_update, db_size, row_size, chkclose_date, cloudservice, excelupload, RequestID);
        }

        [WebMethod]
        public SysSetting GetSetting(string setting_id, string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysSetting.GetSetting(setting_id, RequestID);
        }

        [WebMethod]
        public SysSetting GetAllSettingJSON(string RequestID)
        {
            return Modules.SYSTEM.Controllers.Controller_SysSetting.GetAllSettingJSON(RequestID);

        }
    }
}
