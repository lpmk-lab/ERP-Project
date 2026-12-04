using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;


namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_OT
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_OT : System.Web.Services.WebService
    {
        /* for get all OT data  */
        [WebMethod]
        public  List<EMR_OTView> GetAllOT(string RequestID)
        {
            return Controllers.Controller_EMR_OT.GetAllOT(RequestID);
        }

        /* for get all OT data  */
        [WebMethod]
        public string GetAllOTJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_EMR_OT.GetAllOTJSON(RequestID, from_date,to_date,search_date,search_period);
        }

        /* for get one OT data */
        [WebMethod]
        public EMR_OTView GetOT(string ot_id, string RequestID)
        {
            return Controllers.Controller_EMR_OT.GetOT(ot_id,RequestID);
        }

        /* for delete OT*/
        [WebMethod]
        public string DeleteOT(string ot_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMR_OT.DeleteOT(ot_id, user_id,RequestID);
        }

        /* for save OT*/
        [WebMethod]
        public string SaveOT(string ot_id
          , string user_id
          , string patient_id
          , string start_on
          , string admission_on
          , string status
          , string totalcost
          , string deposit
          , string Payment
          , string Remain
          , string RequestID,
          string location_id,
          string use_deposit,
          string deposit_id,
          string inPatient_amt,
          string ot_type,
          string remark)
        {
            return Controllers.Controller_EMR_OT.SaveOT(ot_id, user_id,patient_id,start_on,admission_on,status,totalcost,deposit,Payment,Remain,RequestID,location_id, use_deposit, deposit_id, inPatient_amt, ot_type,remark);
        }

        /* for search history OT*/
        [WebMethod]
        public string SearchAllOTInvoiceJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_EMR_OT.SearchAllOTInvoiceJSON(RequestID, searchText);
        }
        
        /* for search history OT*/
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMR_OT.do_single_search(search_text, RequestID);
        }

        [WebMethod]
        public string GetOTFormReport(string invoice_id)
        {
            return Controllers.Controller_EMR_OT.GetOTFormReport(invoice_id);
        }
    }
}
