using SS_MER_APP.Modules.EMR.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_EMR_LuckDraws
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_EMR_LuckDraws : System.Web.Services.WebService
    {

        [WebMethod]
        public string GetAllLuckyDraw(string RequestID, string invoice_id)
        {
            return Controller_EMR_LuckDraw.GetAllLuckyDraw(RequestID, invoice_id);
        }

        [WebMethod]
        public EMR_InvoiceLuckyDraw GetLuckyDraw(string LuckyDraw_id, string RequestID)
        {
            return Controller_EMR_LuckDraw.GetLuckyDraw(LuckyDraw_id, RequestID);
        }

        [WebMethod]
        public string DeleteLuckyDraw(string LuckyDraw_id, string invoice_id, string user_id, string RequestID)
        {
            return Controller_EMR_LuckDraw.DeleteLuckyDraw(LuckyDraw_id, invoice_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveLuckyDraw(
            string LuckyDraw_id,
            string user_id,
            string invoice_id,
            string title,
            string qty,
            string price,
            string amount,
             string percentage,
            string RequestID)
        {
            return Controller_EMR_LuckDraw.SaveLuckyDraw(LuckyDraw_id, user_id, invoice_id, title, qty, price, amount,  percentage, RequestID);
        }     
        [WebMethod]
        public string SaveLuckyDrawForCollect(
            string LuckyDraw_id,
            string user_id,
            string invoice_id,
            string title,
            string qty,
            string price,
            string amount,
             string percentage,
            string RequestID)
        {
            return Controller_EMR_LuckDraw.SaveLuckyDrawForCollect(LuckyDraw_id, user_id, invoice_id, title, qty, price, amount,  percentage, RequestID);
        }
         [WebMethod]
        public   string GetAllLuckyDrawJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_LuckDraw.GetAllLuckyDrawJSON(  RequestID,   searchText,   from_date,   to_date,   search_date,   search_period);
        }    

                 [WebMethod]
        public   string GetAllLuckyDrawItemJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            return Controller_EMR_LuckDraw.GetAllLuckyDrawItemJSON(  RequestID,   searchText,   from_date,   to_date,   search_date,   search_period);
        }    


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controller_EMR_LuckDraw.do_single_search(search_text, RequestID);
        }

    }
}
