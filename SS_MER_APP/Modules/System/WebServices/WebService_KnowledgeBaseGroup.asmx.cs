using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.SYSTEM.WebServices
{
    /// <summary>
    /// Summary description for WebService_KnowledgeBaseGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_KnowledgeBaseGroup : System.Web.Services.WebService
    {
        [WebMethod]
        public List<TIC_KnowledgeBaseGroupView> GetAllKnowledgeBaseGroup(string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.GetAllKnowledgeBaseGroup(RequestID);
        }

        [WebMethod]
        public TIC_KnowledgeBaseGroupView GetKnowledgeBaseGroup(string knowledgegroup_id, string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.GetKnowledgeBaseGroup(knowledgegroup_id, RequestID);
        }

        [WebMethod]
        public string DeleteKnowledgeBaseGroup(string knowledgegroup_id, string user_id, string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.DeleteKnowledgeBaseGroup(knowledgegroup_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveKnowledgeBaseGroup(
            string knowledgegroup_id,
           string user_id,
            string group_name,
            string group_code,
            string remark,
            string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.SaveKnowledgeBaseGroup(knowledgegroup_id, user_id, group_name, group_code, remark, RequestID);
        }

        [WebMethod]
        public string GetAllKnowledgeBaseGroupJSON(string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.GetAllKnowledgeBaseGroupJSON(RequestID);

        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_KnowledgeBaseGroup.do_single_search(search_text, RequestID);

        }

    }
}
