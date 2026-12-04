//using DevExpress.Web;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.systemImage
{
    public partial class pageAttachmentv2 : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            string img_name = Request.QueryString["id"];
            string ref_type = Request.QueryString["refType"];
            string userID = Request.QueryString["UserId"];
            if (Page.Request.Files.Count != 0)
            {
                //for(int i=0;i< Page.Request.Files.Count)
                string filename = "";
                HttpPostedFile file = Page.Request.Files[0];
                long sizeInKilobytes = file.ContentLength / 1024;
                if (sizeInKilobytes > 800) { throw new Exception("File size allow 400kb"); }
                else
                {
                    if (Request.Browser.Browser.Contains("InternetExplorer"))
                    {

                        filename = System.IO.Path.GetFileName(Page.Request.Files[0].FileName);
                        string[] splitFile = filename.Split('.');
                        string extension = splitFile[1];
                        if (extension == "jpg" || extension == "jpeg" || extension == "png")
                        {
                            UploadControl_FileUploadComplete(filename, Page.Request.Files[0]);
                        }
                        else
                        {
                            throw new Exception("Only images with following extensions are valid - png, jpeg, jpg");
                        }
                    }

                    else
                    {
                        filename = Page.Request.Files[0].FileName;
                        string[] splitFile = filename.Split('.');
                        string extension = splitFile[1];
                        if (extension.ToLower() == "jpg" || extension.ToLower() == "jpeg" || extension.ToLower() == "png")
                        {
                            UploadControl_FileUploadComplete(filename, Page.Request.Files[0]);
                        }
                        else
                        {
                            throw new Exception("Only images with following extensions are valid - png, jpeg, jpg");
                        }
                    }
                }
            }
        }


        protected void UploadControl_FileUploadComplete(string filename, HttpPostedFile file)
        {
            string sizeText = "";
            string refID = Request.QueryString["id"];
            string img_name = Guid.NewGuid().ToString();
            string ref_type = Request.QueryString["refType"];
            string userID = Request.QueryString["UserId"];
            string img_name_with_no = Request.QueryString["No"];
            string[] get_data = new string[4];

            long sizeInKilobytes = file.ContentLength / 1024;// e.UploadedFile.ContentLength / 1024;
            sizeText = sizeInKilobytes.ToString() + " KB";

            switch (ref_type.ToLower())
            {

                case "ads":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_ads_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_ads_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "ads", userID);
                    break;

                case "news":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "news", userID);
                    break;

                case "erm_itemgroup":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_ItemGroup_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_ItemGroup_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "erm_itemgroup", userID);
                    break;

                case "erm_patient":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_Patient_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_Patient_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "erm_patient", userID);
                    break;

                case "erm_visitrecord":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_VisitRecord_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_VisitRecord_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "erm_visitRecord", userID);
                    break;

                case "mst_item":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_item_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_item_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "mst_item", userID);
                    break;

                case "mst_item_cover":
                    get_data = SaveImageWithName(img_name, "~/PortalAdministration/img/Uploaded/NewsImage/", filename, file);
                    SR_Controller_Image.Webservice_imageControllerSoapClient the_item_cover_controller = new SR_Controller_Image.Webservice_imageControllerSoapClient();
                    the_item_cover_controller.SaveImage(get_data[0], get_data[3], get_data[1], refID, "mst_item_cover", userID);
                    break;

                default:
                    break;
            }
        }

        private string[] SaveImageWithName(string img_name, string UploadDirectory, string filename, HttpPostedFile file)
        {
            string[] data_return = new string[4];
            if (img_name == null || img_name == "")
            {
                img_name = "test";
            }

            string resultExtension = Path.GetExtension(filename);
            string resultFileName = Path.ChangeExtension(img_name, resultExtension);
            string resultFileUrl = UploadDirectory + resultFileName;
            string resultFilePath = MapPath(resultFileUrl);

            int count = 1;

            string fileNameOnly = Path.GetFileNameWithoutExtension(resultFilePath);
            string path = Path.GetDirectoryName(resultFilePath);
            string newFullPath = resultFilePath;

            while (File.Exists(newFullPath))
            {
                string tempFileName = string.Format("{0}_{1}", fileNameOnly, count++);
                resultFileName = tempFileName + resultExtension;
                newFullPath = Path.Combine(path, resultFileName);
            }

            string savePath = HttpContext.Current.Request.Url.Authority + UploadDirectory.Remove(0, 1) + resultFileName;

            if (!Directory.Exists(MapPath(UploadDirectory)))
                Directory.CreateDirectory(MapPath(UploadDirectory));
            file.SaveAs(newFullPath);// e.UploadedFile.SaveAs(newFullPath);
            data_return[0] = savePath;
            data_return[1] = resultFileName;
            data_return[2] = resultFileUrl;
            data_return[3] = newFullPath;

            return data_return;
        }
    }
}