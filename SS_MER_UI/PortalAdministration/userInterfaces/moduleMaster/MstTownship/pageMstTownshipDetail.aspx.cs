using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleMaster.MstTownship
{
    public partial class pageMstTownshipDetail : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }
        protected void Page_PreInit(object sender, EventArgs e)
        {
            if (HttpContext.Current.Session["main_portal"] != null && HttpContext.Current.Session["main_portal"].ToString() == "csit")
            {
                this.MasterPageFile = "~/PortalAdministration/userInterfaces/moduleCSit/CSitMasterPage/FullFrameMaster_CSitMaster.master";
            }
        }
    }
}