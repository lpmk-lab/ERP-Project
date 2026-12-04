using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.Report.InventoryStockBalanceReport
{
    public partial class page_InventoryBalance : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            if (!IsPostBack && !IsCallback)
            {
                do_load_report();
            }
        }
        void do_load_report()
        {

            List<string> search_parameters = hf_selected_id.Value.Split('~').ToList();
            if (search_parameters.Count == 5)
            {
                DateTime search_from_date = DateTime.Today;
                DateTime search_to_date = DateTime.Today;


                string from_date = search_parameters[0];
                string to_date = search_parameters[1];
                string location_id = search_parameters[2];
                //string print_by = search_parameters[3];
              //  string date_range = search_parameters[4];
                string supplier_id = search_parameters[3];

                DateTime.TryParseExact(from_date, "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out search_from_date);
                DateTime.TryParseExact(to_date, "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out search_to_date);
               // SR_Controller_Log.WebService_SystemLogSoapClient SRLog = new SR_Controller_Log.WebService_SystemLogSoapClient();
              //  SRLog.WirteViewLog(search_parameters[5], "Inventory Balance -");

                var rpt = new rpt_stockBalance();
                //Report Header Text from Controller
                rpt.Parameters["fromdate"].Value = search_from_date.Date;
                rpt.Parameters["todate"].Value = search_to_date.Date;
                // rpt.Parameters["item_id"].Value = "";
                rpt.Parameters["LocationID"].Value = location_id;
                rpt.Parameters["location_group_id"].Value = "";
               // rpt.Parameters["par_id"].Value = print_by;
               // rpt.Parameters["date_rang"].Value = date_range;
                rpt.Parameters["supplierID"].Value = supplier_id;
                report_viewer.OpenReport(rpt);

            }

        }

        protected void btn_showreceived_Click(object sender, EventArgs e)
        {
            do_load_report();

        }

    }
}