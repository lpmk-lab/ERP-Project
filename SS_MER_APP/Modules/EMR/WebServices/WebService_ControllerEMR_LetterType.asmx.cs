using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_ControllerEMR_LetterType
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_ControllerEMR_LetterType : System.Web.Services.WebService
    {
        [WebMethod]
        public List<EMR_LetterTypeView> GetAllLetterType(string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetAllLetterType(RequestID);
        }
        [WebMethod]
        public EMR_LetterTypeView GetLetterType(string letter_id, string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetLetterType(letter_id, RequestID);
        }
        [WebMethod]
        public string DeleteLetterType(string letter_id, string user_id, string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.DeleteLetterType(letter_id, user_id, RequestID);
        }
        [WebMethod]
        public string SaveLetterType(
            string letter_id,
            string user_id,
            string name,
            string title,
            string body,
            string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.SaveLetterType(letter_id, user_id, name, title, body, RequestID);
        }
        [WebMethod]
        public string GetAllLetterTypeJSON(string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetAllLetterTypeJSON(RequestID);
        }
        [WebMethod]
        public string GetAllLetterTypeDataJSON(string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetAllLetterTypeDataJSON(RequestID);
        }
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public  string GenerateLetterType(
    string letter_id,
    string user_id,
    string visit_id,
    string letter_type,
    string status,
    string aprroved_id,
    string aprroved_on,
    string aprroved_Remark,
    string RequestID)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GenerateLetterType(letter_id, user_id, visit_id, letter_type, status, aprroved_id, aprroved_on, aprroved_Remark, RequestID);
        }
        [WebMethod]
        public  string GetLetterJSON(string RequestID, string letterid)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetLetterJSON(RequestID,letterid);
        }

        [WebMethod]
        public  string GetAllLetterDataJSON(string RequestID, string searchText)
        {
            return EMR.Controllers.ControllerEMR_LetterType.GetAllLetterDataJSON(RequestID, searchText);
        }
    }
}
