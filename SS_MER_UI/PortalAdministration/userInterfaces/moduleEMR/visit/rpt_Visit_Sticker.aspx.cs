using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.visit
{
    public partial class rpt_Visit_Sticker : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

            if (!IsPostBack && !IsCallback)
            {
                this.Title = "Product Sticker";
                var rpt = new rptVisit_Sticker();



                //Store procedure parameters
                string id_from_url = Request.QueryString["id"];

                rpt.Parameters["par_id"].Value = id_from_url;



                report_viwer.OpenReport(rpt);
            }
        }
    }
}