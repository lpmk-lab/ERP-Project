
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for WebService_Mst_Item
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class WebService_Mst_Item : System.Web.Services.WebService
    {
        /* for get all item  */
        [WebMethod]
        public string GetAllItemDataJSON(string RequestID, string search_text, string item_group_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemDataJSON(RequestID, search_text, item_group_type);
        }
        //EMR Medicine Item
        [WebMethod]
        public string GetAllMedicineItemDataJSON(string RequestID, string search_text, string item_group_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllMedicineItemDataJSON(RequestID, search_text, item_group_type);
        }
        [WebMethod]
        public string GetNotConsignmentItemDataJSON(string RequestID, string search_text, string item_group_type)
        {
            return EMR.Controllers.Controller_MstItem.GetNotConsignmentItemDataJSON(RequestID, search_text, item_group_type);
        }
        [WebMethod]
        public string GetAllItemByItemGroupingDataJSON(string RequestID, string search_text, string item_group_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemByItemGroupingDataJSON(RequestID, search_text, item_group_type);
        }

        /* for get all item  */
        [WebMethod]
        public string GetAllItemJSON(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemJSON(RequestID);
        }

        /* for get all item*/
        [WebMethod]
        public List<EMR_ItemVIew> GetAllItem(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItem(RequestID);
        }

        /* for get top hundred items*/
        [WebMethod]
        public List<EMR_ItemVIew> GetTopHundredItems(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetTopHundredItems(RequestID);
        }

        /* for get all item*/
        [WebMethod]
        public List<EMR_ItemVIew> GetAllSearchItems(string RequestID, string SearchText)
        {
            return EMR.Controllers.Controller_MstItem.GetAllSearchItems(RequestID, SearchText);
        }

        [WebMethod]

        /* for get one item*/
        public EMR_ItemVIew GetItem(string item_id, string RequestID)
        {

            return EMR.Controllers.Controller_MstItem.GetItem(item_id, RequestID);
        }

        /* for get all item for auto complete box */
        [WebMethod]
        public string GetAllItemJSON_forAutoComplete(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemJSON_forAutoComplete(RequestID);
        } 
        [WebMethod]
        public string GetAllItemJSONByGeneric_forAutoComplete(string RequestID, string genericId)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemJSONByGeneric_forAutoComplete(RequestID, genericId);
        }
        [WebMethod]
        public string GetNotCosingmetItemJSON_forAutoComplete(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetNotCosingmetItemJSON_forAutoComplete(RequestID);
        }
        [WebMethod]
        public string GetAllItemJSONPOS(string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemJSONPOS(RequestID);
        }

        [WebMethod]
        public string GetAllItemJSON_forAutoCompleteByGrouping(string RequestID, string item_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemJSON_forAutoCompleteByGrouping(RequestID, item_type);
        }

        /* for get all item for auto complete box */
        [WebMethod]
        public string GetAllItemDataJSONAutoComplete(string RequestID, string search_text, string item_group_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemDataJSONAutoComplete(RequestID, search_text, item_group_type);
        }

        /* for delete item */
        [WebMethod]
        public string DeleteItem(string item_id, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.DeleteItem(item_id, user_id, RequestID);
        }

        /* for save item*/
        [WebMethod]
        public string SaveItem(
            string item_id,
            string user_id,
            string item_name,
            string manual_code,
            string item_group_id,
            string generic_id,
            string status,
            string uon_id,
            string price,
            string note,
            string remark,
            string shortcode,
            string seq,
            string warning_qty,
            string RequestID,
            string isMaterial,
            string isStockCount,
            string isCheckExpire,
               string isLuckyDraw,
            string brand_id,
            string supplier_id)
        {
            return EMR.Controllers.Controller_MstItem.SaveItem(
                item_id,
                user_id,
                item_name,
                manual_code,
                item_group_id,
                generic_id,
                status,
                uon_id,
                price,
                note,
                remark,
                shortcode,
                seq,
                warning_qty,
                RequestID,
                isMaterial,
                isStockCount,
                isCheckExpire,
                isLuckyDraw,
                brand_id,
                supplier_id);
        }

        /* for item advance search */
        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.do_single_search(search_text, RequestID);
        }
        /* EMR > Medical Record > MedicalItem Only */
        [WebMethod]
        public string SaveMedicineItem(string medicine_itemid, string user_id, string item_id, string unit_id, string visit_id, string qty, string stock_check_remark, string dosage_reamrk, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.SaveMedicineItem(medicine_itemid, user_id, item_id, unit_id, visit_id, qty, stock_check_remark, dosage_reamrk, RequestID);
        }

        [WebMethod]
        public string GetAllMedicineItemDataJSONbyVisitID(string visit_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.GetAllMedicineItemDataJSONbyVisitID(visit_id, RequestID);
        }
        [WebMethod]

        public EMR_MedicineItemView GetMedicineItem(string item_id, string RequestID)
        {

            return EMR.Controllers.Controller_MstItem.GetMedicineItem(item_id, RequestID);
        }
        [WebMethod]
        public string DeleteMedicineItem(string medicine_itemid, string user_id, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.DeleteMedicineItem(medicine_itemid, user_id, RequestID);
        }

        //Item Price Action Increasement %
        [WebMethod]
        public string IncreaseAllItemPrice(string RequestID, string increase_Percent)
        {
            return EMR.Controllers.Controller_MstItem.IncreaseAllItemPrice(RequestID, increase_Percent);
        }

        //Item Price Action Decreasement %
        [WebMethod]
        public string DecreaseAllItemPrice(string RequestID, string decrease_Percent)
        {
            return EMR.Controllers.Controller_MstItem.DecreaseAllItemPrice(RequestID, decrease_Percent);
        }

        [WebMethod]
        public string GetAllItemForItemPrice(string RequestID, string itemgroup_id, string formula_type)
        {
            return EMR.Controllers.Controller_MstItem.GetAllItemForItemPrice(RequestID, itemgroup_id, formula_type);

        }

        [WebMethod]
        public string Save_PriceChange(string item_id,string formula_type, string formula_amount, string formula_percentage ,string new_price,string formula_sign,string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.Save_PriceChange(item_id, formula_type, formula_amount, formula_percentage, new_price,formula_sign, RequestID);

        }

        [WebMethod]
        public string ApplyBulkPriceChange(string item_ids, string formula_type, string formula, string formula_sign, string RequestID)
        {
            return EMR.Controllers.Controller_MstItem.ApplyBulkPriceChange(item_ids, formula_type, formula, formula_sign, RequestID);
        }


    }
}
