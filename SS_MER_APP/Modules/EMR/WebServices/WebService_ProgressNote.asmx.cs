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
    /// Summary description for WebService_ProgressNote
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_ProgressNote : System.Web.Services.WebService
    {

        [WebMethod]
        public List<EMR_ProgressNoteView> GetAllProgressNote(string visit_id)
        {
            return Controller_EMRProgressNote.GetAllProgressNote(visit_id);
        }

        [WebMethod]
        public EMR_ProgressNoteView GetProgressNoteDetail(string prog_id, string RequestID)
        {
            return Controller_EMRProgressNote.GetProgressNoteDetail(prog_id, RequestID);
        }

        [WebMethod]
        public string DeleteProgressNote(string prog_id, string user_id, string RequestID)
        {
            return Controller_EMRProgressNote.DeleteProgressNote(prog_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveProgressNote(
          string prog_id,
          string user_id,
          string visit_id,
          string prog_on,
          string progress,
          string RequestID)
        {
            return Controller_EMRProgressNote.SaveProgressNote(prog_id, user_id, visit_id,prog_on,progress,RequestID);
        }

        [WebMethod]
        public string GetAllProgressNoteDataJSON(string visit_id)
        {
            return Controller_EMRProgressNote.GetAllProgressNoteDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllProgressNoteJSON(string RequestID)
        {
            return Controller_EMRProgressNote.GetAllProgressNoteJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRProgressNote.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllProgressNoteDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRProgressNote.GetAllProgressNoteDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
