using SS_MER_APP.Modules.EMR.Controllers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Sale_Report
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Sale_Report : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetReportSummryByItem(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string CounterType,string only_consigment)
        {
            return Controller_Sale_Report.GetReportSummryByItem(RequestID, searchText, from_date, to_date, search_date, search_period, CounterType, only_consigment);
        }        
        [WebMethod]
        public string GetReportSummryIncludeDamageByItem(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string CounterType,string only_consigment)
        {
            return Controller_Sale_Report.GetReportSummryIncludeDamageByItem(RequestID, searchText, from_date, to_date, search_date, search_period, CounterType, only_consigment);
        }   
        [WebMethod]
        public string GetReportSummryByItemQuterly(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string CounterType,string only_consigment)
        {
            return Controller_Sale_Report.GetReportSummryByItemQuterly(RequestID, searchText, from_date, to_date, search_date, search_period, CounterType, only_consigment);
        }
        [WebMethod]
        public string GetReportSummryByItemDetail(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period,string CounterType,string only_consigment)
        {
            return Controller_Sale_Report.GetReportSummryByItemDetail(RequestID, searchText, from_date, to_date, search_date, search_period, CounterType, only_consigment);
        }

        [WebMethod]
        public string GetReportSummryByTotalCount(string RequestID, string searchText, string from_date, string to_date, string CounterType, string sale_person)
        {
            return Controller_Sale_Report.GetReportSummryByTotalCount(RequestID, searchText, from_date, to_date, CounterType, sale_person);
        }

        [WebMethod]
        public string GetSaleSummaryBySalePerson(string fromDate, string toDate, string counterType, string totalAmount, string totalPatient, string salePerson, string userId)
        {
            return Controller_Sale_Report.GetSaleSummaryBySalePerson(fromDate, toDate, counterType, totalAmount, totalPatient, salePerson, userId);
        }
        [WebMethod]
        public string GetReportSumgmryByDaily(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string BranchID)
        {
            return Controller_Sale_Report.GetReportSumgmryByDaily(RequestID, searchText, from_date, to_date, search_date, search_period, BranchID);
        }
        [WebMethod]
        public string GetReportServiceSummryByDaily(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string BranchID)
        {
            return Controller_Sale_Report.GetReportServiceSummryByDaily( RequestID,  searchText,  from_date,  to_date,  search_date,  search_period,BranchID);
        }
    }
}
