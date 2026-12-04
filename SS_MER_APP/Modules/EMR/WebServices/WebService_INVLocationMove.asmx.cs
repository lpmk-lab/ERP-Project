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
    /// Summary description for WebService_INVLocationMove
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_INVLocationMove : System.Web.Services.WebService
    {
        [WebMethod]
        public List<INV_LocationMoveView> GetAllLocationMove(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_INVLocationMove.GetAllLocationMove( RequestID,  from_date,  to_date,  search_date,  search_period);
        }

        [WebMethod]
        public INV_LocationMoveView GetLocationMoveDetail(string move_id, string RequestID)
        {
            return Controllers.Controller_INVLocationMove.GetLocationMoveDetail(move_id,RequestID);
        }

        [WebMethod]
        public string DeleteLocationMove(string move_id, string user_id, string RequestID)
        {
            return Controllers.Controller_INVLocationMove.DeleteLocationMove(move_id, user_id,RequestID);
        }

        [WebMethod]
        public string SaveLocationMove(
           string move_id,
           string user_id,
           string move_no,
           string move_on,
           string status,
           string from_location_id,
           string to_location_id,
           string remark,
           string RequestID)
        {
            return Controllers.Controller_INVLocationMove.SaveLocationMove(move_id, user_id,move_no,move_on,status,from_location_id,to_location_id,remark,RequestID);
        }

        [WebMethod]
        public string GetAllLocationMoveDataJSON(string RequestID)
        {
            return Controllers.Controller_INVLocationMove.GetAllLocationMoveDataJSON(RequestID);
        }

        [WebMethod]
        public string GetAllLocationMoveJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            return Controllers.Controller_INVLocationMove.GetAllLocationMoveJSON(RequestID,from_date,to_date,search_date,search_period);
        }

        [WebMethod]
        public string do_single_search(string search_text, string RequestID,string device_id)
        {
            return Controllers.Controller_INVLocationMove.do_single_search(search_text,RequestID, device_id);
        }

        [WebMethod]
        public string GetStockMoveReport(string StockMoveVoucher_id)
        {
            return Controllers.Controller_INVLocationMove.GetStockMoveReport(StockMoveVoucher_id);
        }

        [WebMethod]
        public string SearchAllVoucherJSON(string RequestID, string searchText)
        {
            return Controllers.Controller_INVLocationMove.SearchAllVoucherJSON(RequestID, searchText);
        }

        // Store Move Item Report
        [WebMethod]
        public string GetReportStoreMoveItemList(string RequestID, string from_date, string to_date , string search_period)
        {
            return Controllers.Controller_INVLocationMove.GetReportStoreMoveItemList(RequestID, from_date, to_date, search_period);
        }

    }
}
