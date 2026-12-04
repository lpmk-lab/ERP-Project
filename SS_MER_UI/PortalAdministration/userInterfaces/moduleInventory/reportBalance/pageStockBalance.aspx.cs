using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.reportBalance
{
    public partial class pageStockBalance : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

            do_load_report();
        }

        string sale_man = "";

        void do_load_report()
        {
            rpt_stock_reportsaleItemcs report = new rpt_stock_reportsaleItemcs();
            List<string> search_parameters = hf_selected_id.Value.Split('~').ToList();
            if (search_parameters.Count == 4)
            {
                DateTime search_from_date = DateTime.Today;
                DateTime search_to_date = DateTime.Today;

                string from_date = search_parameters[0];
                if (search_parameters[0].Split('/')[2].Length == 1)
                {
                    from_date = search_parameters[0].Split('/')[0] + "/" + search_parameters[0].Split('/')[1] + "/0" + search_parameters[0].Split('/')[2];
                }
                DateTime.TryParseExact(from_date, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out search_from_date);


                if (search_parameters[1] == "undefined")
                {
                    sale_man = "";
                }
                else
                {
                    sale_man = search_parameters[1];
                }



           
                //report.do_fill_data(search_from_date, sale_man);
                report.Parameters["par_id"].Value = search_from_date;
                report.Parameters["date_rang"].Value = sale_man;
             
                report.CreateDocument();

                docViwer.OpenReport(report);

            }

        }
        protected void btn_showreceived_Click(object sender, EventArgs e)
        {
            do_load_report();

        }
    }
}