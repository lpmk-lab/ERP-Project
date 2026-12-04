using SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.reportBalance;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.Report.SaleItemReport
{
    public partial class pageReportsaleItem : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            do_load_report();
        }

        string sale_man = "";

        void do_load_report()
        {
            rpt_stock_reportsaleItemcs report = new rpt_stock_reportsaleItemcs();
            var value = "";
            if (Request.Cookies["search_historyForPDF"] != null)
            {
                 value = Request.Cookies["search_historyForPDF"].Value;
            }
            List<string> search_parameters = value.Split('~').ToList();
            if (search_parameters.Count == 6)
            {
                DateTime search_from_date = DateTime.Today;
                DateTime search_to_date = DateTime.Today;

                //string from_date = search_parameters[0];
                //if (search_parameters[0].Split('/')[2].Length == 1)
                //{
                //    from_date = search_parameters[0].Split('/')[0] + "/" + search_parameters[0].Split('/')[1] + "/0" + search_parameters[0].Split('/')[2];
                //}

                DateTime.TryParseExact(search_parameters[0], "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out search_from_date);
                DateTime.TryParseExact(search_parameters[1], "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out search_to_date);


                if (search_parameters[1] == "undefined")
                {
                    sale_man = "";
                }
                else
                {
                    sale_man = search_parameters[1];
                }




                //report.do_fill_data(search_from_date, sale_man);
                report.Parameters["fromdate"].Value = search_from_date;
                report.Parameters["todate"].Value = search_to_date;
                report.Parameters["period"].Value = search_parameters[3];
                report.Parameters["searchtext"].Value = "";
                report.Parameters["type"].Value = search_parameters[4];
                

                report.CreateDocument();

                report_viwer.OpenReport(report);

            }

        }
    }
}