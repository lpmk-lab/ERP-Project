using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMRVitalSign
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRVitalSign : System.Web.Services.WebService
    {

        [WebMethod]
        public EMR_VitalSignView GetVitalSign(string sign_id, string RequestID)
        {
            return Controller_EMRVitalSign.GetVitalSign(sign_id, RequestID);
        }

        [WebMethod]
        public string DeleteVitalSign(string sign_id, string RequestID)
        {
            return Controller_EMRVitalSign.DeleteVitalSign(sign_id, RequestID);
        }

        [WebMethod]
        public string SaveVitalSign(
           string sign_id,
           string visit_id,
           string weight,
           string height,
           string bmi,
           string bsa,
           string temperature,
           string pulse,
           string respiratory,
           string systolic,
           string diastolic,
           string waist,
           string oxygen,
           string pain,
           string status,
           string vital_date,
           string short_index,
           string map,
           string pulse_pressure,
           string RequestID)
        {
            return Controller_EMRVitalSign.SaveVitalSign(sign_id,visit_id, weight, height, bmi, bsa,  temperature, pulse, respiratory, systolic, diastolic,waist, oxygen,pain,status,vital_date, short_index, map, pulse_pressure, RequestID );
        }

        [WebMethod]
        public string GetAllVitalJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMRVitalSign.GetAllVitalJSON(RequestID, from_date, to_date, search_date, search_period);
        }
        [WebMethod]
        public string GetAllVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controller_EMRVitalSign.GetAllVitalJSONByVisitNo(RequestID, visit_id);
        }
        [WebMethod]
        public EMR_VitalSignView GetVitalJSONByVisitNo(string RequestID, string visit_id)
        {
            return Controller_EMRVitalSign.GetVitalJSONByVisitNo(RequestID, visit_id);
        }

        [WebMethod]
        public  string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRVitalSign.do_single_search(search_text, RequestID);
        }
    }
}
