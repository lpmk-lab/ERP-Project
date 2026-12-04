using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_EMR_CashFlow_DashBoard
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Webservice_EMR_CashFlow_DashBoard : System.Web.Services.WebService
    {

        [WebMethod]
        public List<Monthly_Cash_FlowResult> GetAllMonthlyCashFlow
        (string from_date, string to_date,string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetAllMonthlyCashFlow(from_date, to_date,RequestID);
        }
        [WebMethod]
        public string GetCashFlowListByMonthlyDashBoard(string startdate, string enddate, string status, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowListByMonthlyDashBoard(startdate, enddate, status, RequestID);
        }
        [WebMethod]
        public string GetCashFlowSessionListByMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowSessionListByMonthlyDashBoard(startdate, enddate, RequestID);
        }
        [WebMethod]
        public string GetCashFlowSessionListByAdjustMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowSessionListByAdjustMonthlyDashBoard(startdate, enddate, RequestID);
        }
        [WebMethod]
        public string GetCashFlowSessionListByMonthlyDashBoardExpense(string startdate, string enddate, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowSessionListByMonthlyDashBoardExpense(startdate, enddate, RequestID);
        }
        [WebMethod]
        public string GetCashFlowListByYearlyDashBoard(string startdate, string enddate, string status, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowListByYearlyDashBoard(startdate, enddate, status, RequestID);
        }
        [WebMethod]
        public string GetCashFlowListByAdjustMonthlyDashBoard(string startdate, string enddate, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowListByAdjustMonthlyDashBoard(startdate, enddate, RequestID);
        }
        [WebMethod]
        public List<Yearly_Cash_FlowResult> GetAllYearlyCashFlow(string from_date, string to_date, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetAllYearlyCashFlow(from_date, to_date, RequestID);
        }
        [WebMethod]
        public string GetCashFlowSessionListByYearlyDashBoard(string startdate, string month, string type, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowSessionListByYearlyDashBoard( startdate,  month,  type,  RequestID);
        }
        [WebMethod]
        public string GetCashFlowSessionListByYearlyDashBoardExpense(string startdate, string month, string type, string RequestID)
        {
            return Controller_EMR_CashFlow_DashBoard.GetCashFlowSessionListByYearlyDashBoardExpense( startdate,  month,  type,  RequestID);
        }
        [WebMethod]
        public string GetAllIncomeBySession(string RequestID, string from_date, string to_date, string session)
        {
            return Controller_EMR_CashFlow_DashBoard.GetAllIncomeBySession( RequestID,  from_date,  to_date,  session);
        }
        [WebMethod]
        public string GetAllExpenseBySession(string RequestID, string from_date, string to_date, string session)
        {
            return Controller_EMR_CashFlow_DashBoard.GetAllIncomeBySession(RequestID, from_date, to_date, session);
        }
    }
}
