using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data.Linq;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;
using System.IO;

namespace SS_MER_APP.Controllers
{
    public class Controller_Image
    {
        public static string SaveImage(string ImageURL, string ImagePath, string ImageName, string RefID, string RefType, string UserID)
        {
            try
            {
                LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
                SysImage the_record = new SysImage();
               
                string delete_result = "";
                switch (RefType)
                {
                    default:
                        delete_result = "Success~"; 
                        break;
                }


       
                if (delete_result == "Success~")
                {
                    the_record = new SysImage()
                    {
                        CreatedBy = UserID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ImageID = Guid.NewGuid().ToString(),
                        ModifiedBy = UserID,
                        ModifiedOn = DateTime.Now,
                        LastAction = Guid.NewGuid().ToString(),
                        ImageName = ImageName,
                        ImageURL = ImageURL,
                        ImagePath = ImagePath,
                        RefID = RefID,
                        RefType = RefType
                    };

                    dc.SysImages.InsertOnSubmit(the_record); 

                    dc.SubmitChanges();
                    //  Modules.Armo.Controllers.Controller_News.PopulateCoverPhoto(RefID);


                  
                     if (RefType == "erm_itemgroup")
                    {
                        LINQ_MasterDataContext ms = new LINQ_MasterDataContext();
                        Modules.EMR.LINQs.Mst_ItemGroup new_record = (from c in ms.Mst_ItemGroups where c.ItemGroupID == RefID && c.Active == true select c).FirstOrDefault();
                        if (new_record != null)
                        {
                            new_record.ImageID = ImageName;
                            ms.SubmitChanges();
                        }
                    }else if (RefType == "ProfilePicture")
                    {
                        LINQ_EMRDataContext ms = new LINQ_EMRDataContext();
                        Modules.EMR.LINQs.EMR_PatientDetail new_record = (from c in ms.EMR_PatientDetails where c.PatientID == RefID && c.Active == true select c).FirstOrDefault();
                        if (new_record != null)
                        {
                            new_record.ProfileURL = ImageName;
                            ms.SubmitChanges();
                        }
                    }

                    else if (RefType == "mst_item_cover")
                    {
                        LINQ_EMRDataContext ms = new LINQ_EMRDataContext();
                        SysImage the_record_delete = (from c in dc.SysImages where c.ImageID != the_record.ImageID && c.RefID == RefID && c.RefType == RefType select c).FirstOrDefault();

                        if (the_record_delete != null)
                        {
                            the_record_delete.Active=false;
                            dc.SubmitChanges();
                        }
                    }

                    return "Success~";



                }
                else
                {
                    return "Error~" + delete_result;
                }
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string DeleteImages(string RefID, string RefType, string RequestID)
        {
            //List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            try
            {
                List<SysImage> the_record = (from c in dc.SysImages
                                             where c.Active == true &&
                                                    c.RefID == RefID 
                                              select c).ToList();
                SysImage delete_image = new SysImage();
                if (the_record == null)
                    return "Error~We can't find";
                for (int i = 0; i < the_record.Count; i++)
                {
                   // the_record[i].Active = false;
                    the_record[i].ModifiedOn = DateTime.Now;
                    the_record[i].ModifiedBy = RequestID;
                    the_record[i].LastAction = Guid.NewGuid().ToString();
                    

                }
                dc.SubmitChanges();
                return "Success~";

            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string DeleteImage(string ImageID, string RefType, string RequestID)
        {
            //List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            try
            {
                SysImage the_image = (from c in dc.SysImages
                                      where c.Active == true &&
                                             c.ImageID == ImageID 
                                       select c).FirstOrDefault();

                List<SysImage> the_record = (from c in dc.SysImages
                                                  where c.Active == true &&
                                                    c.ImageID == the_image.ImageID
                                              select c).ToList();
                SysImage delete_image = new SysImage();
                if (the_record == null)
                    return "Error~We can't find";
                for (int i = 0; i < the_record.Count; i++)
                {
                    
                    the_record[i].ModifiedOn = DateTime.Now;
                    the_record[i].ModifiedBy = RequestID;
                    the_record[i].LastAction = Guid.NewGuid().ToString();
                   


                }
                dc.SubmitChanges();

              
                return "Success~";



            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string DeleteImageWithImageURL(string imageURL, string RequestID)
        {
            //List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            imageURL = imageURL.Replace("http://", "");
            //imageURL = imageURL.Replace("http://", "");
            try
            {
                SysImage the_record = (from c in dc.SysImages
                                       where c.Active==true &&
                                           c.ImageURL == imageURL
                                        select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                // File.Delete(the_record.ImagePath);

                if (the_record.RefType == "products")
                {
                     
                }
                return "Success~";

            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }
        
        public static string SaveCapturedImage(string data, string patient_id, string RequestId)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            string fileName = DateTime.Now.ToString("dd-MM-yy-hh-mm-ss");

            //Convert Base64 Encoded string to Byte Array.
            byte[] imageBytes = Convert.FromBase64String(data.Split(',')[1]);

            //Save the Byte Array as Image File.
            string filePath = HttpContext.Current.Server.MapPath(string.Format("/Modules/EMR/img/{0}.jpg", fileName));
            File.WriteAllBytes(filePath, imageBytes);

            EMR_PatientDetail the_record = (from c in dc.EMR_PatientDetails where c.PatientID == patient_id select c).FirstOrDefault();
            if (the_record == null) throw new Exception("Pateint Not Found");
            the_record.ProfileURL = fileName;
            dc.SubmitChanges();
            return "true";
        }

        public static string RemoveCapturedImage(string patient_id, string RequestId)
        {
            try {
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                EMR_PatientDetail the_record = (from c in dc_emr.EMR_PatientDetails where c.PatientID == patient_id select c).FirstOrDefault();
                if (the_record == null) throw new Exception("Pateint Not Found");               
                the_record.ProfileURL = "";
                dc_emr.SubmitChanges();
                return "Success~";
            }
            catch(Exception e)
            {

                return "error~";
            }
            }

        public static List<SysImage> GetImage(string refID, string refType)
        {
            //List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();

            List<SysImage> return_images = (from c in dc.SysImages
                                            where c.Active == true &&
                                                    c.RefID == refID
                                                    && c.RefType == refType
                                            orderby c.CreatedOn
                                            select c).ToList();

            return return_images;
        }
    }
}