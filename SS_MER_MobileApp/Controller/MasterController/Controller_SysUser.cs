using SS_MER_MobileApp.LINQ;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_MobileApp.Controller.MasterController
{
    public class Controller_SysUser
    {
        public static string GetAllUserJSON(string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {
                LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
                List<Sys_UserView> the_records = new List<Sys_UserView>();
                List<Sys_UserView> the_return_records = new List<Sys_UserView>();

                the_records = (from c in dc.Sys_UserViews
                             where c.Active == true
                             orderby c.ModifiedOn descending
                             select c ).ToList();            

                str = new JavaScriptSerializer().Serialize(the_records);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }

    }
}