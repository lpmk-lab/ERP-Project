using SS_MER_APP.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Services;

namespace SS_MER_APP.WebServices
{
    /// <summary>
    /// Summary description for WebService_Image
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class WebService_Image : System.Web.Services.WebService
    {

        [WebMethod]
        public string DeleteImage(string ImageID, string RefType, string RequestID)
        {
            return Controllers.Controller_Image.DeleteImage(ImageID, RefType, RequestID);
        }

        [WebMethod]
        public string DeleteImageWithURL(string imageURL, string RequestID)
        {
            string server_path = Server.MapPath("~/PortalAdministration/img/News_Images/");
            return Controllers.Controller_Image.DeleteImageWithImageURL(imageURL, RequestID);
        }

        [WebMethod]
        public string SaveCapturedImage(string data, string patient_id, string RequestId)
        {
            return Controllers.Controller_Image.SaveCapturedImage(data, patient_id, RequestId);
        }

        [WebMethod]
        public string RemoveCapturedImage(string patient_id, string RequestId)
        {
            return Controllers.Controller_Image.RemoveCapturedImage(patient_id, RequestId);
        }

        [WebMethod]
        public List<SysImage> GetImage(string refID, string refType)
        {
            return Controllers.Controller_Image.GetImage(refID, refType);
        }
    }
}
