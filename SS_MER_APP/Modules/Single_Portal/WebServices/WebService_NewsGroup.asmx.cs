using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;
using SS_MER_APP.Modules.Single_Portal.Controllers;
using SS_MER_APP.Modules.Single_Portal.LINQs;
using SS_MER_APP.Modules.Master.LINQS;



namespace SS_MER_APP.Modules.Single_Portal.WebServices
{
    /// <summary>
    /// Summary description for WebService_NewsGroup
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_NewsGroup : System.Web.Services.WebService
    {
        [WebMethod]
        public List<POR_NewsGroupView> GetAllNewsGroup(string RequestID)
        {
            return Controllers.Controller_NewsGroup.GetAllNewsGroup(RequestID);
        }

        [WebMethod]
        public POR_NewsGroupView GetNewsGroup(string newsgroup_id, string RequestID)
        {
            return Controllers.Controller_NewsGroup.GetNewsGroup(newsgroup_id, RequestID);
        }

        [WebMethod]
        public string DeleteNewsGroup(string newsgroup_id, string user_id, string RequestID)
        {
            return Controllers.Controller_NewsGroup.DeleteNewsGroup(newsgroup_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveNewsGroup(string newsgroup_id,
            string user_id,
            string groupname,
            string groupcode,
            string seq,
            string RequestID)
        {
            return Controllers.Controller_NewsGroup.SaveNewsGroup(newsgroup_id, user_id, groupname, groupcode, seq, RequestID);
        }

        [WebMethod]
        public string GetAllNewsGroupJSON(string RequestID)
        {
            return Controllers.Controller_NewsGroup.GetAllNewsGroupJSON(RequestID);

        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_NewsGroup.do_single_search(search_text, RequestID);

        }
    }
}
