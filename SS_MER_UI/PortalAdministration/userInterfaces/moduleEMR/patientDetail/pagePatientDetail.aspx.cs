using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.IO;
using System.Web.Services;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.patientDetail
{
    public partial class pagePatientDetail : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            //if (this.IsPostBack)
            //{
            //    if(Request.InputStream.Length>0)
            //    {
            //        using (StreamReader reader = new StreamReader(Request.InputStream))
            //        {
            //            string hexString = Server.UrlEncode(reader.ReadToEnd());
            //            string imagePath = "~/img/savedPhto.png";
            //            File.WriteAllBytes(Server.MapPath(imagePath), ConvertHexToBytes(hexString));
            //            Session["results"] = ResolveUrl(imagePath);
            //        }
            //    }
            //}
        }
    

    //private static byte[] ConvertHexToBytes(string hex)
    //{
    //    byte[] bytes = new byte[hex.Length / 2];
    //    for(int i=0;i<hex.Length; i += 2)
    //    {
    //        bytes[i / 2] = Convert.ToByte(hex.Substring(i, 2), 16);
    //    }
    //    return bytes;
    //}

    //[WebMethod(EnableSession=true)]
    //public static string GetCaptureImage()
    //{
    //    string url = HttpContext.Current.Session["results"].ToString();
    //    HttpContext.Current.Session["results"] = null;
    //    return url;
    //}
}
    }