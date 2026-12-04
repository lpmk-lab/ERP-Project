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
    /// Summary description for WebService_News
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_News : System.Web.Services.WebService
    {
        [WebMethod]
        public List<POR_NewsView> GetAllNews(string RequestID)
        {
            return Controllers.Controller_News.GetAllNews(RequestID);
        }

        [WebMethod]
        public POR_NewsView GetNews(string news_id, string RequestID)
        {
            return Controllers.Controller_News.GetNews(news_id, RequestID);
        }

        [WebMethod]
        public string DeleteNews(string news_id, string user_id, string RequestID)
        {
            return Controllers.Controller_News.DeleteNews(news_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveNews(string news_id,
            string user_id,
            string title,
            string group,
            string coverphoto,
            string tag,
            string date,
            string status,
            string body,
            string info,
            string remark,
            string newsno,
            string RequestID)
        {
            return Controllers.Controller_News.SaveNews(news_id, user_id, title, group, coverphoto, tag, date, status, body, info, remark, newsno, RequestID);
        }

        [WebMethod]
        public string GetAllNewsJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            return Controllers.Controller_News.GetAllNewsJSON(RequestID, from_date, to_date, search_period, search_date);

        }

        [WebMethod]
        public string GetAllNewsDataJSON(string RequestID)
        {
            return Controllers.Controller_News.GetAllNewsDataJSON(RequestID);

        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_News.do_single_search(search_text, RequestID);

        }
    }
}
