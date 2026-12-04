using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using System.Data.Linq;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_EmailTemplate
    {
        static string AccessProgramCode = "SYSTEM";


        public static SysEmailTemplateView getEmailTemplate(string email_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysEmailTemplateViews where c.EmailTemplateID == email_id && c.Active == true select c).FirstOrDefault();
        }

        public static string Delete_EmailTemplate(string email_id, string user_id, string RequestID)
        {
            //Security Check
           

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                SysEmailTemplate schedule = new SysEmailTemplate();
                schedule = (from c in dc.SysEmailTemplates where c.EmailTemplateID == email_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string Save_EmailTemplate(string email_id, string user_id, string email_no, string title, string status, string email_body, string remark, string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysEmailTemplate the_record = new SysEmailTemplate();
                if (email_id == "" || email_id == null)
                {
                    the_record = (from c in dc.SysEmailTemplates where c.EmailTemplateID == email_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new SysEmailTemplate()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            EmailTemplateID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),


                        };
                        dc.SysEmailTemplates.InsertOnSubmit(the_record);
                        email_id = the_record.EmailTemplateID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.SysEmailTemplates where c.EmailTemplateID == email_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.EmailTemplateNo = string.IsNullOrEmpty(email_no) ? "" : email_no.Replace("%27", "");
                the_record.Title = string.IsNullOrEmpty(title) ? "" : title.Replace("%27", "");
                the_record.Status = string.IsNullOrEmpty(status) ? "" : status.Replace("%27", "");
                the_record.EmailBody = string.IsNullOrEmpty(email_body) ? "" : email_body.Replace("%27", "");
                the_record.Remark = string.IsNullOrEmpty(remark) ? "" : remark.Replace("%27", "");

                #region update the log for Bot_Promotion

                SysEmailTemplate log_obj = dc.GetChangeSet().Updates.OfType<SysEmailTemplate>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysEmailTemplates.GetModifiedMembers(log_obj).ToList(), email_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.EmailTemplateID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllEmailTemplateJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
          
            //Add into Query Statment
            var Query = (from c in dc.SysEmailTemplateViews
                         where c.Active == true
                         orderby c.EmailTemplateNo ascending
                         select new SysEmailTemplateView
                         {
                             EmailTemplateID = c.EmailTemplateID,
                             EmailTemplateNo = c.EmailTemplateNo,
                             Title = c.Title,
                             Status = c.Status,
                             EmailBody = c.EmailBody,
                             Remark = c.Remark

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic mail = new Newtonsoft.Json.Linq.JObject();

                mail.EmailTemplateID = row.EmailTemplateID;
                mail.EmailTemplateNo = row.EmailTemplateNo;
                mail.Title = row.Title;
                mail.Status = row.Status;
                mail.EmailBody = row.EmailBody;
                mail.Remark = row.Remark;
                lists.Add(mail);
            }

            return lists.ToString();

        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysEmailTemplates
                                        where (c.EmailTemplateNo.Contains(search_text) || c.Title.Contains(search_text) || c.Status.Contains(search_text))
                                        && c.Active == true
                                        select c.EmailTemplateID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }


        }
    }
}