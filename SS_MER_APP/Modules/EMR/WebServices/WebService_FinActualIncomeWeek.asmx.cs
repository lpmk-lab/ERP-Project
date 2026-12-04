using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_FinActualIncomeWeek
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_FinActualIncomeWeek : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Fin_IncomeWeekView> GetAllIncomeWeek(string RequestID)
        {
            return Controllers.Controller_FinActualIncomeWeek.GetAllIncomeWeek(RequestID);
        }

        [WebMethod]
        public  Fin_IncomeWeekView GetIncomeWeek(string incomeWeek_id, string RequestID)
        {
            return Controller_FinActualIncomeWeek.GetIncomeWeek(incomeWeek_id, RequestID);
        }

        [WebMethod]
        public  string DeleteIncomeWeek(string incomeWeek_id, string user_id, string RequestID)
        {
            return Controller_FinActualIncomeWeek.DeleteIncomeWeek(incomeWeek_id, user_id, RequestID);
        }

        [WebMethod]
        public  string SaveIncomeWeek(
            string incomeWeek_id,
            string user_id,
            string income_id,
            string week_name,
            string start_day,
            string end_day,
            string sale_income,
            string credit_receive,
            string other_income,
            string total,
            string real_saleIncome,
            string real_creditReceive,
            string real_otherIncome,
            string real_total,
            string RequestID)
        {
            return Controller_FinActualIncomeWeek.SaveIncomeWeek(
                incomeWeek_id,
                user_id,
                income_id,
                week_name,
                start_day,
                end_day,
                sale_income,
                credit_receive,
                other_income,
                total,
                real_saleIncome,
                real_creditReceive,
                real_otherIncome,
                real_total,
                RequestID);
        }

        [WebMethod]
        public string GetAllIncomeWeekDataJSON(string RequestID)
        {
            return Controller_FinActualIncomeWeek.GetAllIncomeWeekDataJSON(RequestID);
        }

        [WebMethod]
        public  string do_single_search(string search_text, string RequestID)
        {
            return Controller_FinActualIncomeWeek.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public  string GetAllIncomeWeekJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_FinActualIncomeWeek.GetAllIncomeWeekJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public  string GetActualBalance(string start_day, string end_day, string RequestID)
        {
            return Controller_FinActualIncomeWeek.GetActualBalance(start_day, end_day, RequestID);
        }
    }
}
