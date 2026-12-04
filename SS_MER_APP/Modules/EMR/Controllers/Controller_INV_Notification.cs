using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_INV_Notification
    {
        public static string ShowNotification(string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime search_date = DateTime.Today;
            List<INV_NotiResult> value = dc.INV_Noti().ToList();
            string return_str = new JavaScriptSerializer().Serialize(value);
            return return_str;
        }
    }
}