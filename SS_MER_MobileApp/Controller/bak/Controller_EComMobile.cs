using Newtonsoft.Json;
using SS_CheckIn_MobileApp.LINQ;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using static SS_CheckIn_MobileApp.Models.Model;

namespace SS_CheckIn_MobileApp.Controller
{
    public static class Controller_EComMobile
    {
        private static string ourSKey = "1B2M2Y8AsgTpgAmY7PhCfg==";
        private static string ourDKey = "1B2M2Y8AsgTpgAmY7PhCfg==";

        static string getMessage(string code, string message)
        {
            var info = new ResponseInfo()
            {
                Code = code,
                Message = message
            };
            string responseInfo = new JavaScriptSerializer().Serialize(info);
            return responseInfo;
        }


        public static string RegisterCompany(string company_name, string user_name, string phone, string email, string sign)
        {
            string str = "";
            string responseInfo = "";
            string result = "";
            try
            {
                if (sign != ourDKey && sign != ourSKey)
                    throw new Exception("no_security_sign");

                LINQ_CheckInMobileDataContext dc = new LINQ_CheckInMobileDataContext();
                int duplicate_count = (from c in dc.CI_Companies
                                       where
                                        (c.CompanyEmail.ToLower() == email.ToLower() || c.PhoneNo.ToLower() == phone.ToLower())
                                        && c.Active == true
                                       select c).Count();
                if (duplicate_count > 0) throw new Exception("duplicate_email_or_phone");
                CI_Company the_company = new CI_Company()
                {
                    CompanyEmail = email,
                    PhoneNo = phone,
                    Address = "",
                    CompanyID = Guid.NewGuid().ToString(),
                    CompanyName = company_name,
                    CompanyNo = Controller_RunningNo.GetNewRunningCode("CompanyNo", ""),
                    NotifyEmail = email,
                    Remark = "",
                    CompanyStatus = "Active",
                    Active = true,
                    CreatedBy = "",
                    CreatedOn = DateTime.Now,
                    ModifiedBy = "",
                    ModifiedOn = DateTime.Now,
                    LastAction = Guid.NewGuid().ToString()
                };
                dc.CI_Companies.InsertOnSubmit(the_company);

                string StaffNo = Controller_RunningNo.GetNewRunningCode("StaffNo", "");
                string new_ran_no = new Random().Next(10000, 99999).ToString();
                string LoginPassword = Controller_TextEncryption.Encrypt(new_ran_no, "");
                CI_Staff cI_Staff = new CI_Staff()
                {
                    AdminPermission = true,
                    AdminRoleID = "",
                    CompanyID = the_company.CompanyID,
                    ContactInfo = phone,
                    Email = email,
                    LoginCode = StaffNo,
                    LoginPassword = LoginPassword,
                    Remark = "",
                    StaffID = Guid.NewGuid().ToString(),
                    StaffName = user_name,
                    Active = true,
                    CreatedBy = "",
                    CreatedOn = DateTime.Now,
                    ModifiedBy = "",
                    ModifiedOn = DateTime.Now,
                    LastAction = Guid.NewGuid().ToString()
                };
                dc.CI_Staffs.InsertOnSubmit(cI_Staff);
                dc.SubmitChanges();

                #region Sending Email
                string subject = "For Registration Zaee Account ";
                string body = "<h3>Dear " + cI_Staff.StaffName + "</h3><p>You have been registered successfully for Zaee account. <br/>We sent your login code and password.<br/>LoginCode-" + cI_Staff.LoginCode + "<br/>Password-" + new_ran_no + "<br/>You can start login now with loginCode or your login email.<br/></h4>";
                string return_msg = Controller_EmailHelper.SendEmail(cI_Staff.Email, subject, body, null, "yumon@systematic-solution.com");


                string admin_subject = "For Registration Location CheckIn Account";
                string admin_body = "<h3>Dear Admin</h3><p>A new staff registered. <br/>You  can check in Admin Web Portal<br/><br/><br/>Best Regards,<br/> Admin Operator";
                string admin_return_msg = Controller_EmailHelper.SendEmail("chanmyaae@systematic-solution.com", admin_subject, admin_body, null, "yumon@systematic-solution.com");
                #endregion


                #region Sending SMS
                //Controller_SMSGateway.sent_sms(phone, "Thank you for your registeration at Zaee.com.mm. Your passcode is " + new_ran_no);
                #endregion

                //result = "Success~" + the_company.CompanyID + "~" +
                //    the_company.CompanyNo + "~" + the_company.CompanyEmail;
                RegisterCompany comp = new RegisterCompany();
                comp.CompanyID = the_company.CompanyID;
                comp.CompanyNo = the_company.CompanyNo;
                comp.CompanyEmail = the_company.CompanyEmail;

                str = new JavaScriptSerializer().Serialize(comp);
                responseInfo = getMessage("0", "Success");

            }
            catch (Exception ex)
            {
                result= "Error~"+ ex.Message;
                str = new JavaScriptSerializer().Serialize(ex.Message);
                responseInfo = getMessage("1", "UnSuccess");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str,
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
            // return result;

        }
         


        public static string GetProductByCompanyID(string modifiedDate, string companyID, string sign)
        {
            string str = "";
            string responseInfo = "";

            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {
                    LINQ_EComDataContext dc = new LINQ_EComDataContext();
                    DateTime last_Date = DateTime.Today;
                    if (modifiedDate != "")
                    {
                        IFormatProvider culture = new CultureInfo("en-US", true);
                        last_Date = DateTime.ParseExact(modifiedDate, "yyyy-MM-dd HH:mm:ss.fff", culture);
                    }
                    List<ECom_ProductView> dataList = new List<ECom_ProductView>();
                    List<ProductView> returnData = new List<ProductView>();
                    dataList = (from c in dc.ECom_ProductViews
                                where c.CompanyID == companyID 
                              && ((modifiedDate != "" && c.ModifiedOn > last_Date) || (modifiedDate == ""))
                                && c.Active == true
                                orderby c.ModifiedOn
                                select c ).ToList();

                    foreach (ECom_ProductView c in dataList)
                    {
                        ProductView pView = new ProductView();

                        pView.ProductID = c.ProductID;
                        pView.CompanyID = c.CompanyID;
                        pView.ProductNo = c.ProductNo;
                        pView.ProductTitle = c.ProductTitle;
                        pView.MainCategoryID = c.MainCategoryID;
                        pView.ProductGroupdID = c.ProductGroupID;
                        pView.ShortDescription = c.ShortDescription;
                        pView.LongDescription = c.LongDescription;
                        pView.UnitPrice = c.UnitPrice.ToString();
                        pView.ProductStatus = c.ProductStatus.ToString();
                        pView.Tag = c.Tag;
                        pView.PublicCoverImage = c.PublicCoverImage;
                        pView.CreatedBy = c.CreatedBy;
                        pView.CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        pView.ModifiedBy = c.ModifiedBy;
                        pView.ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        pView.CompanyName = c.CompanyName;
                        pView.MainCategoryLabel = c.MainCategoryLabel;
                        pView.ParentTypeName = c.ParentTypeName;
                        pView.Title = c.Title;
                        pView.ProductGroupLabel = c.ProductGroupLabel;
                        pView.ProductGroupCode = c.ProductGroupCode;
                        pView.BrandName = c.BrandName;
                        pView.BrandID = c.BrandID;
                        pView.PhotoPath = "~/Product_Image/";
                        returnData.Add(pView);
                    }
                     
                    str = new JavaScriptSerializer().Serialize(returnData);
                    responseInfo = getMessage("0", "Success");
                }
                catch (Exception ex)
                {
                    responseInfo = getMessage("107", ex.Message);
                }

            }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str,
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }


        public static string GetMainCategoryList(string modifiedDate, string companyID,  string sign)
        {
            string str = "";
            string responseInfo = "";

            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {
                    LINQ_EComDataContext dc = new LINQ_EComDataContext();
                    DateTime last_Date = DateTime.Today;
                    if (modifiedDate != "")
                    {
                        IFormatProvider culture = new CultureInfo("en-US", true);
                        last_Date = DateTime.ParseExact(modifiedDate, "yyyy-MM-dd HH:mm:ss.fff", culture);
                    }
                     
                    List<Ecom_MainCategoryView> dataList = new List<Ecom_MainCategoryView>();
                    List<MainCategoryView> returnData = new List<MainCategoryView>();
                    dataList = (from c in dc.Ecom_MainCategoryViews
                                where   
                              ((modifiedDate != "" && c.ModifiedOn > last_Date) || (modifiedDate == ""))
                                && c.Active == true
                                orderby c.ModifiedOn
                                select c).ToList();

                    foreach(Ecom_MainCategoryView c in dataList)
                    {
                        MainCategoryView mview = new MainCategoryView();
                        mview.MainCategoryID = c.MainCategoryID;
                        mview.MainCategoryCode = c.MainCategoryCode;
                        mview.ShowSeq = c.ShowSeq.ToString();
                        mview.CreatedBy = c.CreatedBy;
                        mview.CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        mview.ModifiedBy = c.ModifiedBy;
                        mview.ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        mview.MainCateogryLabel = c.MainCategoryLabel;
                        returnData.Add(mview);
                    }

                    str = new JavaScriptSerializer().Serialize(returnData);
                    responseInfo = getMessage("0", "Success");
                }
                catch (Exception ex)
                {
                    responseInfo = getMessage("107", ex.Message);
                }

            }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str,
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }

        public static string GetBrandList(string modifiedDate, string companyID, string staffid, string sign)
        {
            string str = "";
            string responseInfo = "";

            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {
                    LINQ_EComDataContext dc = new LINQ_EComDataContext();
                    DateTime last_Date = DateTime.Today;
                    if (modifiedDate != "")
                    {
                        IFormatProvider culture = new CultureInfo("en-US", true);
                        last_Date = DateTime.ParseExact(modifiedDate, "yyyy-MM-dd HH:mm:ss.fff", culture);
                    }

                    List<ECom_BrandView> dataList = new List<ECom_BrandView>();
                    List<BrandView> returnData = new List<BrandView>();
                    dataList = (from c in dc.ECom_BrandViews
                                where
                               (( c.CompanyID=="") || (c.CompanyID!="" && c.CompanyID==companyID)) &&
                              ((modifiedDate != "" && c.ModifiedOn > last_Date) || (modifiedDate == ""))
                                && c.Active == true
                                orderby c.ModifiedOn
                                select c).ToList();

                    foreach(ECom_BrandView c in dataList)
                    {
                        BrandView b = new BrandView();
                        b.BrandID = c.BrandID;
                        b.CompanyID = c.CompanyID;
                        b.BrandCode = c.BrandCode;
                        b.BrandName = c.BrandName;
                        b.BrandDescription = c.BrandDescription;
                        b.BrandURLImage = c.BrandURLImage;
                        b.Remark = c.Remark;
                        b.CreatedBy = c.CreatedBy;
                        b.CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        b.ModifiedBy = c.ModifiedBy;
                        b.ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        b.ImageName = c.ImageName;
                        b.ImagePath = c.ImagePath;
                        b.RefID = c.RefID;
                        b.RefType = c.RefType;
                        b.ImageURL = c.ImageURL;
                        b.CompanyName = c.CompanyName;

                        returnData.Add(b);

                    }
                    str = new JavaScriptSerializer().Serialize(returnData);
                    responseInfo = getMessage("0", "Success");
                }
                catch (Exception ex)
                {
                    responseInfo = getMessage("107", ex.Message);
                }

            }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str,
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }

        public static string GetProductGroup(string modifiedDate, string companyID, string staffid, string sign)
        {
            string str = "";
            string responseInfo = "";

            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {
                    LINQ_EComDataContext dc = new LINQ_EComDataContext();
                    DateTime last_Date = DateTime.Today;
                    if (modifiedDate != "")
                    {
                        IFormatProvider culture = new CultureInfo("en-US", true);
                        last_Date = DateTime.ParseExact(modifiedDate, "yyyy-MM-dd HH:mm:ss.fff", culture);
                    }

                    List<ECom_ProductGroupView> dataList = new List<ECom_ProductGroupView>();
                    List<ProductGroupView> returnData = new List<ProductGroupView>();
                    dataList = (from c in dc.ECom_ProductGroupViews
                                where 
                              ((modifiedDate != "" && c.ModifiedOn > last_Date) || (modifiedDate == ""))
                                && c.Active == true
                                orderby c.ModifiedOn
                                select c).ToList();
                    foreach(ECom_ProductGroupView p in dataList)
                    {
                        ProductGroupView pg = new ProductGroupView();
                        pg.ProductGroupID = p.ProductGroupID;
                        pg.ProductGroupCode = p.ProductGroupCode;
                        pg.ProductGroupLabel = p.ProductGroupLabel;
                        pg.CreatedBy = p.CreatedBy;
                        pg.CreatedOn = p.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        pg.ModifiedBy = p.ModifiedBy;
                        pg.ModifiedOn = p.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                        pg.Child_Type_Seq = p.Child_Type_Seq.ToString();
                        pg.ParentTypeName = p.ParentTypeName;
                        pg.Title = p.Title;
                        pg.IsParent = p.IsParent.ToString();
                        pg.ShowSeq = p.ShowSeq.ToString();
                        pg.ParentID = p.ParentID;

                        returnData.Add(pg);

                    }
                    str = new JavaScriptSerializer().Serialize(returnData);
                    responseInfo = getMessage("0", "Success");
                }
                catch (Exception ex)
                {
                    responseInfo = getMessage("107", ex.Message);
                }

            }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str,
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }
        public static string SaveProductImage(string imageInfo, string path, string sign)
        {

            string str = "";
            string responseInfo = "";

            string decrypt_sign = "";

            //RequestUserDevice(DeviceID, sign, out user_Id, out org_Id, out user_code, out decrypt_sign);

            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {

                    JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                    var uploadinfo = JsonConvert.DeserializeObject<ProductImageUpload>(imageInfo);

                    //LINQ_VansaleDataContext dc = new LINQ_VansaleDataContext();

                    //Mst_Image image_info = new Mst_Image();
                    //List<Mst_Image> image_list = new List<Mst_Image>();

                    #region save

                    #region Service Image


                    List<ProductImage> service_images = uploadinfo.ProductImageList;
                    foreach (ProductImage i in service_images)
                    {
                        string result = "";
                        if (i.ImageData != "")
                        {
                            result = SaveImageToPath(i.ImageData, i.ImageName, path);
                        }
                        //image_info = new Mst_Image()
                        //{
                        //    ImageID = Guid.NewGuid().ToString(),
                        //    ImageName = i.ImageName + " / " + result.Split('~')[2] + " KB",
                        //    RefID = uploadinfo.ServiceID,
                        //    RefType = "Service",
                        //    Active = i.Active == "1" ? true : false,
                        //    CreatedBy = i.CreatedBy,
                        //    CreatedOn = Convert.ToDateTime(i.CreatedOn),
                        //    ModifiedBy = i.ModifiedBy,
                        //    ModifiedOn = i.ModifiedOn != "" ? Convert.ToDateTime(i.ModifiedOn) : DateTime.Now,
                        //    ImageURL = result.Split('~')[1],
                        //    ImagePath = path + i.ImageName + ".jpg",
                        //    LastAction = "",
                        //    ImageType = i.ImageType,
                        //};
                        //    if (result.Split('~')[0] == "Success")
                        //    {
                        //        image_list.Add(image_info);
                        //    }
                    }
                    //dc.Mst_Images.InsertAllOnSubmit(image_list);

                    #endregion

                    // dc.SubmitChanges();

                    #endregion

                    str = new JavaScriptSerializer().Serialize("");
                    responseInfo = getMessage("0", "Success");
                }
                catch (Exception ex)
                {
                    responseInfo = getMessage("107", "General database error..");
                }

            }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
            }
            var data = new ResponseToMobile()
            {
                ResponseData = str.ToString(),
                ResponseInfo = responseInfo
            };
            string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }
        static string SaveImageToPath(string img_string, string img_name, string path)
        {
            string UploadItemImageDirectory = "";
           
            UploadItemImageDirectory = "~/Product_Image/";

            string saveURL = HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + img_name + ".jpg";
     

            try
            {
                byte[] imageBytes = Convert.FromBase64String(img_string);
                MemoryStream ms = new MemoryStream(imageBytes, 0, imageBytes.Length);
                ms.Write(imageBytes, 0, imageBytes.Length);
                System.Drawing.Image image = System.Drawing.Image.FromStream(ms, true);
                image.Save(path + img_name + ".jpg");
                return "Success~" + saveURL + "~" + (ms.Length / 1024);
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }
       
        private static string RunningNo(string runningNoCode)
        {
            string str = "";
          

            
                try
                {
                    LINQ_SystemDataContext dc = new LINQ_SystemDataContext();

                SysRunningNo runningNo = new SysRunningNo();

                    runningNo = (from c in dc.SysRunningNos
                                 where (c.RunningNoCode==runningNoCode &&
                                c.Active == true)
                                 orderby c.RunningNoCode
                                 select c).FirstOrDefault();


                int seqNo = runningNo.RunningSequneceLength;
                string lenth = "D" + seqNo;

                str = runningNo.RunningPrefix + runningNo.RunningSequenceWord + runningNo.RunningSequence.ToString(lenth);
                        
                    
                }
                catch (Exception ex)
                {
                    
                }

          
          
           
            return str;

        }
        public static string SaveProduct(string info, string sign)
        {

            string str = "";
            string responseInfo = "";
            string UploadItemImageDirectory = "";

            UploadItemImageDirectory = "~/Product_Image/";

          
            if (sign == ourDKey || sign == ourSKey)
            {
                try
                {

                    JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                    var dataAcc = JsonConvert.DeserializeObject<ProductList>(info);
                    LINQ_EComDataContext dc = new LINQ_EComDataContext();
                    List<Product> productList = dataAcc.Product_List;
                    foreach (Product uploadinfo in productList)
                    {
                        DateTime createdDate = DateTime.Today;
                        IFormatProvider culture = new CultureInfo("en-US", true);
                        createdDate = DateTime.ParseExact(uploadinfo.CreatedOn, "yyyy-MM-dd HH:mm:ss.fff", culture);

                        DateTime modifiedDate = DateTime.Today;

                        modifiedDate = DateTime.ParseExact(uploadinfo.ModifiedOn, "yyyy-MM-dd HH:mm:ss.fff", culture);

                        ECom_Product check_exist = (from c in dc.ECom_Products where c.ProductID == uploadinfo.ProductID && c.Active == true select c).FirstOrDefault();

                        if (check_exist == null)
                        {
                            check_exist = new ECom_Product();
                            check_exist.ProductID = uploadinfo.ProductID;
                            check_exist.CompanyID = uploadinfo.CompanyID;
                            check_exist.Active = true;
                            check_exist.CreatedBy = uploadinfo.CreatedBy;
                            check_exist.CreatedOn = createdDate;
                            check_exist.LastAction = Guid.NewGuid().ToString();
                            string productNo = RunningNo("ProductNo");
                            check_exist.ProductNo = productNo;
                            dc.ECom_Products.InsertOnSubmit(check_exist);
                        }

                       
                        check_exist.BrandID = uploadinfo.BrandID;
                        check_exist.ProductTitle = uploadinfo.ProductTitle;
                        check_exist.MainCategoryID = uploadinfo.MainCategoryID;
                        check_exist.ProductGroupID = uploadinfo.ProductGroupdID;
                        check_exist.ShortDescription = uploadinfo.ShortDescription;
                        check_exist.LongDescription = uploadinfo.LongDescription;
                        check_exist.UnitPrice = Convert.ToDecimal(uploadinfo.UnitPrice);
                        check_exist.ProductStatus = uploadinfo.ProductStatus;
                        check_exist.Tag = uploadinfo.Tag;
                        if (uploadinfo.PublicCoverImage != "" && uploadinfo.PublicCoverImage != null)
                        {
                            string coverImg = uploadinfo.PublicCoverImage;
                            string[] splitImg = coverImg.Split('.');
                            check_exist.PublicCoverImage ="http://"+ HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg[0] + ".jpg";
                        }
                        else
                        { check_exist.PublicCoverImage = ""; }
                        check_exist.ModifiedBy = uploadinfo.ModifiedBy;
                        check_exist.ModifiedOn = modifiedDate;
                        if (uploadinfo.ImageURL1 != null && uploadinfo.ImageURL1 != "")
                        {
                            string img1 = uploadinfo.ImageURL1;
                            string[] splitImg1 = img1.Split('.');
                            check_exist.ImageURL1 = "http://" + HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg1[0] + ".jpg";
                        }
                        else
                        {
                            check_exist.ImageURL1 = "";

                        }
                        if (uploadinfo.ImageURL2!=null && uploadinfo.ImageURL2!="")
                        {
                            string img2 = uploadinfo.ImageURL2;
                            string[] splitImg2 = img2.Split('.');
                            check_exist.ImageURL2 = "http://" + HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg2[0] + ".jpg";

                        }
                        else
                        {
                            check_exist.ImageURL2 = "";
                        }
                        if (uploadinfo.ImageURL3!=null && uploadinfo.ImageURL3!="")
                        {
                            string img3 = uploadinfo.ImageURL3;
                            string[] splitImg3 = img3.Split('.');
                            check_exist.ImageURL3 = "http://" + HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg3[0] + ".jpg";
                        }
                        else
                        {
                            check_exist.ImageURL3 = "";
                        }
                        if (uploadinfo.ImageURL4 != null && uploadinfo.ImageURL4!="")
                        {
                            string img4 = uploadinfo.ImageURL4;
                            string[] splitImg4 = img4.Split('.');
                            check_exist.ImageURL4 = "http://" + HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg4[0] + ".jpg";

                        }
                        else
                        {
                            check_exist.ImageURL4 = "";

                        }
                        if (uploadinfo.ImageURL5 != "" && uploadinfo.ImageURL5 != null)
                        {
                            string img5 = uploadinfo.ImageURL5;
                            string[] splitImg5 = img5.Split('.');
                            check_exist.ImageURL5 = "http://" + HttpContext.Current.Request.Url.Authority + UploadItemImageDirectory.Remove(0, 1) + splitImg5[0] + ".jpg";

                        }
                        else
                        {
                            check_exist.ImageURL5 = "";
                        }
                      
                        dc.SubmitChanges();
                        str = new JavaScriptSerializer().Serialize("");
                        responseInfo = getMessage("0", "Success");
                    }
                }       

                catch (Exception ex)
            {
                responseInfo = getMessage("107", "General database error.." + ex.Message);
            }

        }
            else
            {
                responseInfo = getMessage("401", "Unauthorized Error");
    }
    var data = new ResponseToMobile()
    {
        ResponseData = str.ToString(),
        ResponseInfo = responseInfo
    };
    string return_str = new JavaScriptSerializer().Serialize(data);
            return return_str;
        }
    }
}