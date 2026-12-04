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
    /// Summary description for WebService_Stock
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Stock : System.Web.Services.WebService
    {
        [WebMethod]
        public  INV_StockFlow Do_Stock_FlowObject(string ref_type, string ref_id,
 string ref_no, DateTime ref_date, string sub_ref_type, string sub_ref_id, decimal qty,
 string flow_title, string flow_type, string itemid, string owner_ref_id, string owner_ref_type,
 string location_id, string locationgroup, string channel)
        {
            return Controllers.Controller_Stock.Do_Stock_FlowObject(ref_type, ref_id, ref_no, ref_date, sub_ref_type, sub_ref_id, qty, flow_title, flow_type, itemid, owner_ref_id, owner_ref_type, location_id, locationgroup,channel);
        }

        [WebMethod]
        public  string update_stock_transaction(string transactionType, string transactionID)
        {
            return Controllers.Controller_Stock.update_stock_transaction(transactionType,transactionID);
        }

        [WebMethod]
        public string check_all_stock_balance(string date, string issue_id, string location_id)
        {
            return Controllers.Controller_Stock.check_all_stock_balance(date, issue_id, location_id);
        }
        

        [WebMethod]
        public string check_stock_balance(string date, string item_id, string location_id)
        {
            return Controllers.Controller_Stock.check_stock_balance(date, item_id, location_id);
        }
        [WebMethod]
        public  string ChangetoInitalStage(string refID, string refType, string UserID)
        {
            return Controllers.Controller_Stock.ChangetoInitalStage(refID, refType, UserID);
        }
        ///Check Stock Balance for Medical Record Page Medicine Item
        [WebMethod]
        public string check_stockBalance(string date, string item_id, string location_id)
        {
            return Controllers.Controller_Stock.check_stockBalance(date, item_id, location_id);
        }
        ///Check Stock Balance for Medical Record Page Medicine Item
    }
}
