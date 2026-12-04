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
    /// Summary description for WebService_INVExpireDate
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_INVExpireDate : System.Web.Services.WebService
    {

        [WebMethod]
        public string SaveExpireIn(string exin_id, string date, string qty, string transactionID, string RequestID, string Ref_type,string batch_no)
        {
            return Controllers.Controller_INVExpireDate.SaveExpireIn(exin_id, date, qty, transactionID,RequestID, Ref_type, batch_no);
        }

        [WebMethod]
        public string GetAllExpierInItemDataJSON(string ref_id, string RequestID)
        {
            return Controllers.Controller_INVExpireDate.GetAllExpierInItemDataJSON(ref_id, RequestID);
        }

        [WebMethod]
        public string DeleteExpire(string exp_id, string ref_id, string RequestID)
        {
            return Controllers.Controller_INVExpireDate.DeleteExpire(exp_id,ref_id, RequestID);
        }

        [WebMethod]
        public string DeleteAllExpireIn(string transactionID)
        {
            return Controllers.Controller_INVExpireDate.DeleteAllExpireIn(transactionID);
        }

        [WebMethod]
        public string GetStockBalanceByExpire(string exp_date, string selected_item_id, string selected_location_id, string RequestID,string Ref_ID)
        {
            return Controllers.Controller_INVExpireDate.GetStockBalanceByExpire(exp_date,selected_item_id, selected_location_id, RequestID, Ref_ID);
        }

        [WebMethod]
        public string GetAllItemByExpireDateJSON(string RequestID, string from_date, string to_date, string search_date, string search_period, string show_all)
        {
            return Controllers.Controller_INVExpireDate.GetAllItemByExpireDateJSON(RequestID, from_date, to_date, search_date, search_period, show_all);
        }

        [WebMethod]
        public string Get_Expire_In_Data_For_Record(string itemid, string locationid, string refType, string refID, string RequestID)
        {
            return Controllers.Controller_INVExpireDate.Get_Expire_In_Data_For_Record(itemid, locationid, refType, refID, RequestID);
        }

        [WebMethod]
        public string Get_Expire_Out_Data_For_Record(string itemid, string locationid, string refType, string refID, string RequestID)
        {
            return Controllers.Controller_INVExpireDate.Get_Expire_Out_Data_For_Record(itemid, locationid, refType, refID, RequestID);
        }
    }
}
