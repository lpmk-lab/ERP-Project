using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.EMR.Controllers;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_MstOperator
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_MstOperator : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<Mst_OperatorView> GetAllOperator(string RequestID)
        {
            return Controller_MstOperator.GetAllOperator(RequestID);
        }

        [WebMethod]
        public  Mst_OperatorView GetOperator(string operator_id, string RequestID)
        {
            return Controller_MstOperator.GetOperator(operator_id, RequestID);
        }

        [WebMethod]
        public  string DeleteOperator(string operator_id, string RequestID)
        {
            return Controller_MstOperator.DeleteOperator(operator_id, RequestID);
        }

        [WebMethod]
        public  string SaveOperator(
            string operator_id,
            string opt_code,
            string opt_type,
            string opt_name,
            string email,
            string status,
            string contact,
            string emergency_contact,
            string address,
            string title,
            string speciality,
            string qualification,
            string gender,
             string user_id,
            string branch_id,
            string RequestID)
        {
            return Controller_MstOperator.SaveOperator(
                operator_id,
                 opt_code,
                 opt_type,
                 opt_name,
                 email,
                 status,
                 contact,
                 emergency_contact,
                 address,
                 title,
                 speciality,
                 qualification,
                 gender,
                   user_id,
             branch_id,
                 RequestID
                );
        }

        [WebMethod]
        public string GetAllOperatorDataJSON(string RequestID)
        {
            return Controller_MstOperator.GetAllOperatorDataJSON(RequestID);
        }
        

        [WebMethod]
        public  string GetAllOperatorJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            return Controller_MstOperator.GetAllOperatorJSON(RequestID, from_date, to_date, search_period, search_date);
        }

        [WebMethod]
        public  string do_single_search(string search_text, string RequestID)
        {
            return Controller_MstOperator.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllStaffJSON(string RequestID)
        {
            return Controller_MstOperator.GetAllStaffJSON(RequestID);
        }
    }
}
