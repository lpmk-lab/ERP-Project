using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysSetting
    {
        static string AccessProgramCode = "SYSTEM";

        public static string Save_Setting(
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
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysSetting the_record = new SysSetting();
                if (setting_id == "" || setting_id == null)
                {
                    the_record = (from c in dc.SysSettings where c.SettingID == setting_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new SysSetting()
                        {
                            
                            SettingID = Guid.NewGuid().ToString(),
                            
                        };
                        dc.SysSettings.InsertOnSubmit(the_record);
                        setting_id = the_record.SettingID;
                    }
                    else return "Error~Duplicate Setting ID";
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.SysSettings where c.SettingID == setting_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                DateTime cdate = DateTime.Today;
                DateTime.TryParseExact(close_date, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out cdate);
                if (cdate == DateTime.Today && cdate != null)
                {
                    cdate = Convert.ToDateTime(cdate); // null
                }

                the_record.CloseDate = cdate;

                the_record.SoftwareName = software_name;
                the_record.UpdatePath = string.IsNullOrEmpty(update_path) ? "" : update_path.Replace("%27", ""); ;
                the_record.DBBackupLocation = bk_location;
                the_record.DBBackupDatabaseName = bk_database;
                the_record.DBBackupConnectionString = bk_connection;
 
                the_record.Version = string.IsNullOrEmpty(version) ? 0 : Convert.ToDecimal(version);
                the_record.WarningRowCount = string.IsNullOrEmpty(warn_row) ? 0 : Convert.ToDecimal(warn_row);
                the_record.WarningDBSize = string.IsNullOrEmpty(warn_size) ? 0 : Convert.ToDecimal(warn_size);
                the_record.ActualRowCount = string.IsNullOrEmpty(actual_row) ? 0 : Convert.ToDecimal(actual_row);
                the_record.ActualDBSize = string.IsNullOrEmpty(actual_size) ? 0 : Convert.ToDecimal(actual_size);

                the_record.ForceUpdate = Convert.ToBoolean(force_update);
                the_record.EnableUpdate = Convert.ToBoolean(enable_update);
                the_record.IsDBSizeLimit = Convert.ToBoolean(db_size);
                the_record.IsRowSizeLimit = Convert.ToBoolean(row_size);
                the_record.IsCloseDateLimit = Convert.ToBoolean(chkclose_date);
                the_record.UseCloudService = Convert.ToBoolean(cloudservice);
                the_record.ExcelUpload24HourFormat = Convert.ToBoolean(excelupload);

                dc.SubmitChanges();
                return "Success~" + the_record.SettingID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

      

        public static SysSetting GetSetting(string setting_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysSettings where c.SettingID == setting_id  select c).FirstOrDefault();
        }


        public static SysSetting GetAllSettingJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysSettings select c).FirstOrDefault();
          

        }


    }
}
