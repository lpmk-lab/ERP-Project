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
    /// Summary description for WebService_EMRDocComment
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMRDocComment : System.Web.Services.WebService
    {

        [WebMethod]
        public  List<EMR_DocCommentView> GetAllDocComment(string visit_id)
        {
            return Controller_EMRDocComment.GetAllDocComment(visit_id);
        }

        [WebMethod]
        public EMR_DocCommentView GetDocCommentDetail(string com_id, string RequestID)
        {
            return Controller_EMRDocComment.GetDocCommentDetail(com_id,RequestID);
        }

        [WebMethod]
        public string DeleteDocComment(string com_id, string user_id, string RequestID)
        {
            return Controller_EMRDocComment.DeleteDocComment(com_id, user_id,RequestID);
        }

        [WebMethod]
        public string SaveDocComment(
          string com_id,
          string user_id,
          string visit_id,
          string com_on,
          string desc,
          string RequestID)
        {
            return Controller_EMRDocComment.SaveDocComment(com_id, user_id,visit_id,com_on,desc,RequestID);
        }

        [WebMethod]
        public string GetAllDocCommentDataJSON(string visit_id)
        {
            return Controller_EMRDocComment.GetAllDocCommentDataJSON(visit_id);
        }

        [WebMethod]
        public string GetAllDocCommentJSON(string RequestID)
        {
            return Controller_EMRDocComment.GetAllDocCommentJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMRDocComment.do_single_search(search_text,RequestID);
        }

        [WebMethod]
        public string GetAllDocCommentDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return Controller_EMRDocComment.GetAllDocCommentDataJSONbyVisitID(visit_id, RequestID);
        }
    }
}
