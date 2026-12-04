using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.Modules.EMR.WebServices
{
    /// <summary>
    /// Summary description for Webservice_EMRItemBarcode
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Webservice_EMRItemBarcode : System.Web.Services.WebService
    {


        [WebMethod]
        public List<EMR_ItemBarcodeView> GetAllBarcode(string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.GetAllBarcode(RequestID);
        }

        [WebMethod]
        public EMR_ItemBarcodeView GetlBarcode(string barcode_id, string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.GetlBarcode(barcode_id, RequestID);
        }

        [WebMethod]
        public string DeleteBarcode(string barcode_id, string user_id, string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.DeleteBarcode(barcode_id, user_id, RequestID);
        }

        [WebMethod]
        public string SaveBarcode(string barcode_id, string user_id, string item_id, string barcode_no, string uom_id, string remark, string status, string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.SaveBarcode(barcode_id, user_id, item_id, barcode_no, uom_id, remark, status, RequestID);
        }

        [WebMethod]
        public string GetAllBarcodeDataJSON(string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.GetAllBarcodeDataJSON(RequestID);
        }
        [WebMethod]
        public string GetAllBarcodeBytext(string barcodeNo)
        {
            return Controllers.Controller_EMRItemBarcode.GetAllBarcodeBytext(barcodeNo);
        }


        [WebMethod]
        public string do_single_search(string search_text, string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.do_single_search(search_text, RequestID);
        }
        [WebMethod]
        public string GetAllbarcodeDataJSONbyUOMID(string uom_id, string item_id, string RequestID)
        {
            return Controllers.Controller_EMRItemBarcode.GetAllbarcodeDataJSONbyUOMID(uom_id, item_id, RequestID);

        }
    }
   
}
