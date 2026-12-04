using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysCompany
    {
        static string AccessProgramCode = "SYSTEM";

        public static string Save_Company(
           string company_id,
           string user_id,
           string company_code,
           string company_name,
           string branch_info,
           string contact_info,
           string tax,
           string remark,
           string email_client,
           string email_port,
           string email_addr,
           string email_ccAddr,
           string email_pwd,
           string facebook,
           string website,
           string RequestID)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysCompany the_record = new SysCompany();
                if (company_id == "" || company_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                    the_record = new SysCompany()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        CompanyID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                    };
                    dc.SysCompanies.InsertOnSubmit(the_record);
                    company_id = the_record.CompanyID;

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.SysCompanies where c.CompanyID == company_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();


                the_record.CompanyName = company_name;
                the_record.CompanyCode = company_code;
                the_record.BrandInfo = branch_info;
                the_record.ContactInformation = contact_info;
                the_record.CompanyName = company_name;
                the_record.CompanyCode = company_code;
                the_record.BrandInfo = branch_info;
                the_record.ContactInformation = contact_info;

                if (tax != "" && tax != null && tax != "undefined")
                {
                    the_record.Tax = Convert.ToDecimal(tax);
                }
                else
                {
                    the_record.Tax = 0;
                }

                the_record.Remark = remark;
                the_record.DefaultEmailClient = email_client;


                if (email_port != "" && email_port != null && email_port != "undefined")
                {
                    the_record.DefaultEmailClientPort = Convert.ToInt32(email_port);
                }
                else
                {
                    the_record.DefaultEmailClientPort = 0;
                }

                the_record.DefaultEmailAddress = email_addr;
                the_record.DefaultEmailCCAddress = email_ccAddr;
                the_record.DefaultEmailPassword = email_pwd;
                the_record.DefaultFacebook = facebook;
                the_record.DefaultWebsite = website;
                the_record.LogoPhotoId = "";
                dc.SubmitChanges();
                return "Success~" + the_record.CompanyID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }



        public static SysCompanyView GetCompany(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysCompanyViews select c).FirstOrDefault();
        }

        public static string GetAllcompanyJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysCompanyViews
                         orderby c.CompanyCode ascending
                         select new SysCompanyView
                         {
                             CompanyID = c.CompanyID,
                             CompanyName = c.CompanyName
                            

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic mail = new Newtonsoft.Json.Linq.JObject();

                mail.CompanyID = row.CompanyID;
                mail.CompanyName = row.CompanyName;
                
                lists.Add(mail);
            }

            return lists.ToString();

        }

    }
}