using SS_MER_UI.PortalAdministration.userInterfaces.Report.StockBalance;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.Report.StockBalance
{
    public partial class reportStockBalance : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            do_load_report();
        }
        string sale_man = "";

        void do_load_report()
        {
            rpt_stockBalanceReport report = new rpt_stockBalanceReport();
            var value = "";
            if (Request.Cookies["search_historyForStockBalalncePDF"] != null)
            {
                value = Request.Cookies["search_historyForStockBalalncePDF"].Value;
            }
            List<string> search_parameters = value.Split('~').ToList();
            if (search_parameters.Count == 4)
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
                string a = search_parameters[3]; 
                report.Parameters["locationid"].Value = a;

                report.Parameters["LocationName"].Value = search_parameters[2].Replace("%20"," ");
                report.Parameters["locationgroup"].Value = "";
                report.Parameters["Itemid"].Value = "";


                report.CreateDocument();

                docViwer.OpenReport(report);

            }
        }
    }
}