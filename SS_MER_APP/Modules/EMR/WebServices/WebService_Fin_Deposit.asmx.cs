using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Fin_Deposit
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
  [System.Web.Script.Services.ScriptService]
    public class WebService_Fin_Deposit : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllDepositJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_Fin_Deposit.GetAllDepositJSON(RequestID, from_date, to_date, search_date, search_period);
        }

        [WebMethod]
        public Fin_DepositView GetDeposit(string deposit_id, string RequestID)
        {
            return Controllers.Controller_Fin_Deposit.GetDeposit(deposit_id, RequestID);
        }
        

        [WebMethod]
        public Fin_DepositView GetDepositbyCustomer(string customer_id, string RequestID)
        {
            return Controllers.Controller_Fin_Deposit.GetDepositbyCustomer(customer_id, RequestID);
        }

        [WebMethod]
        public string DeleteDeposit(string deposit_id, string user_id, string RequestID)
        {
            return Controllers.Controller_Fin_Deposit.DeleteDeposit(deposit_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveDeposit(string deposit_id
            , string user_id
            , string patient_id
            , string start_on
            , string status
            , string use
            , string Payment
            , string RequestID,
            string approveBy_iD,
            string remark)
        {
            return Controllers.Controller_Fin_Deposit.SaveDeposit( deposit_id
            ,  user_id
            ,  patient_id
            ,  start_on
            ,  status
            ,  use
            ,  Payment
            ,  RequestID,
             approveBy_iD,
             remark);
        }

        //[WebMethod]
        //public string GetAllClinicJSON(string RequestID)
        //{
        //    return Controllers.Controller_Fin_Deposit.GetAllClinicJSON(RequestID);
        //}


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_Fin_Deposit.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string SearchAllDepositDataJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_Fin_Deposit.SearchAllDepositDataJSON(RequestID, searchText);
        }

        [WebMethod]
        public string GetDepositReport(string deposit_id)
        {
            return Controllers.Controller_Fin_Deposit.GetDepositReport(deposit_id);
        }
    }
}
