using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_KnowledgeBase
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_KnowledgeBase : System.Web.Services.WebService
    {

        [WebMethod]
        public List<TIC_KnowledgeBaseView> GetAllKnowledgeBase(string RequestID)
        {
            return Controllers.Controller_KnowledgeBase.GetAllKnowledgeBase(RequestID);
        }
        [WebMethod]
        public TIC_KnowledgeBaseView GetKnowledgeBase(string request_id, string RequestID)
        {

            return Controllers.Controller_KnowledgeBase.GetKnowledgeBase(request_id, RequestID);
        }
        [WebMethod]
        public string DeleteKnowledgeBase(string knowledge_id, string user_id, string RequestID)
        {
            return Controllers.Controller_KnowledgeBase.DeleteKnowledgeBase(knowledge_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveKnowledgeBase(string knowledge_id,
            string user_id,
            string knowledge_no,
            string knowledge_group_id,
            string title,
            string status_id,
            string information,
            string prepared_by_id,
            string perpared_on,
            string remark,
            string approved_by_id,
            string approved_on,
            string search_keyword,
            string RequestID)
        {
            return Controllers.Controller_KnowledgeBase.SaveKnowledgeBase(knowledge_id, user_id, knowledge_no, knowledge_group_id, title, status_id, information, prepared_by_id, perpared_on, remark, approved_by_id, approved_on, search_keyword, RequestID);
        }
        [WebMethod]
        public string GetAllKnowledgeBaseJSON(string RequestID)
        {
            return Controllers.Controller_KnowledgeBase.GetAllKnowledgeBaseJSON(RequestID);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_KnowledgeBase.do_single_search(search_text, RequestID);

        }
    }
}
