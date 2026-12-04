using System;
using System.Collections.Generic;
using System.Linq;
using SS_MER_APP.LINQs;
using System.Web; 
using System.IO;

namespace SS_MER_APP.Controllers
{
    public class Controller_Attachment
    {
        public class Attachment
        {
            public string ImageURLID { get; set; }
            public string ImageURL { get; set; }
        }

        public static string deleteAttachment(string AttachmentID)
        {
            string result = "";
            try
            {
                LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
                List<Attachment> return_attachment = new List<Attachment>();
                SysImage selected_image = (from c in dc.SysImages
                                                where c.Active == true &&
                                               c.ImageID == AttachmentID 
                                                select c).FirstOrDefault();
                if (selected_image != null)
                {
                    File.Delete(selected_image.ImagePath);
                    dc.SysImages.DeleteOnSubmit(selected_image);
                    dc.SubmitChanges();
                    result = "success";
                }
          
            }
            catch (Exception ex)
            {
                result = ex.Message;
            }
            return result;
        }

        public static List<Object> getAllAttachment(string record_type, string record_id)
        {
            List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            List<Attachment> return_attachment = new List<Attachment>();
            List<SysImage> Query = (from c in dc.SysImages
                                    where c.Active == true &&
                                   c.RefID == record_id && c.RefType == record_type
                                    orderby c.ModifiedOn descending
                                    select c).ToList();

            foreach (SysImage c in Query)
            {
                Attachment ot = new Attachment()
                {
                    ImageURLID = c.ImageID,

                    ImageURL = c.ImageName,


                };
                return_attachment.Add(ot);
            }

            result.AddRange(return_attachment);

            return result;

        }

        public static List<Object> getAllAttachmentByRefType(string record_type, string record_id)
        {
            List<Object> result = new List<object>();
            LINQ_SystemDataContext dc = new LINQ_SystemDataContext();
            List<Attachment> return_attachment = new List<Attachment>();
            List<SysImage> Query = (from c in dc.SysImages
                                    where c.Active == true &&
                                     c.RefID == record_id && c.RefType == record_type
                                    orderby c.ModifiedOn descending
                                    select c).Take(1).ToList();

            foreach (SysImage c in Query)
            {
                Attachment ot = new Attachment()
                {
                    ImageURLID = c.ImageID,
                    ImageURL = c.ImageName,
                };
                return_attachment.Add(ot);
            }

            result.AddRange(return_attachment);

            return result;

        }
    }
}