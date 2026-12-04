using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.Single_Portal.LINQs;
using SS_MER_APP.Modules.Master.LINQS;



namespace SS_MER_APP.Modules.Single_Portal.Controllers
{
    public class Controller_News
    {
        static string AccessProgramCode = "PORTAL";
        public static List<POR_NewsView> GetAllNews(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            return (from c in dc.POR_NewsViews
                    where c.Active == true
                    orderby c.Title
                    select c).ToList();
        }

        public static POR_NewsView GetNews(string news_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            return (from c in dc.POR_NewsViews where c.NewsID == news_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteNews(string news_id, string user_id, string RequestID)
        {
            //Security Check


            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                POR_New New = new POR_New();
                New = (from c in dc.POR_News where c.NewsID == news_id && c.Active == true select c).FirstOrDefault();
                if (New == null)
                    return "Error~We can't find";
                New.Active = false;
                New.ModifiedOn = DateTime.Now;
                New.ModifiedBy = user_id;
                New.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveNews(string news_id,
            string user_id,
            string title,
            string group,
            string coverphoto,
            string tag,
            string date,
            string status,
            string body,
            string info,
            string remark,
            string newsno,
            string RequestID)
        {
            try
            {

                LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
                POR_New the_record = new POR_New();
                if (news_id == "" || news_id == null)
                {
                    the_record = (from c in dc.POR_News where c.Active == true && c.NewsID == news_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new POR_New()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            NewsID = Guid.NewGuid().ToString(),
                            NewsNo = SS_MER_APP.Controllers.Controller_RunningNo.GetNewRunningCode("NewsNo", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.POR_News.InsertOnSubmit(the_record);
                        news_id = the_record.NewsID;
                    }




                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.POR_News where c.NewsID == news_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.NewsGroupID = group;
                the_record.Title = string.IsNullOrEmpty(title) ? "" : title.Replace("%27", "");
                DateTime d = DateTime.Today;
                DateTime.TryParseExact(date, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out d);

                if (d == DateTime.Today && d != null)
                {
                    d = Convert.ToDateTime(date); // null
                }

                the_record.PublishOn = d;

                the_record.Tags = tag;
                the_record.CoverPhotoURL = coverphoto;
                the_record.Status = status;
                the_record.Body = string.IsNullOrEmpty(body) ? "" : body.Replace("%27", "");
                the_record.AuthorInfo = string.IsNullOrEmpty(info) ? "" : info.Replace("%27", "");
                the_record.Remark = string.IsNullOrEmpty(remark) ? "" : remark.Replace("%27", "");
               
                #region update the log for Bot_Promotion

                POR_New log_obj = dc.GetChangeSet().Updates.OfType<POR_New>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.POR_News.GetModifiedMembers(log_obj).ToList(), news_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.NewsID + "~" + the_record.NewsNo;


            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllNewsJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();

            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);


            //Add into Query Statment
            var Query = (from c in dc.POR_NewsViews
                         where
                         (((search_period == "true" && c.PublishOn >= from_date_search && c.PublishOn
                              <= to_date_search)
                         || (search_period == "false" && c.PublishOn == from_date_search)))
                         && c.Active == true

                         orderby c.PublishOn ascending
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic News = new Newtonsoft.Json.Linq.JObject();

                News.NewsID = row.NewsID;
                News.Title = row.Title;
                News.NewsGroup = row.NewsGroupID;
                News.PublishOn = row.PublishOn.ToShortDateString();
                News.Tags = row.Tags;
                News.CoverPhotoURL = row.CoverPhotoURL;
                News.Body = row.Body;
                News.AuthorInfo = row.AuthorInfo;
                News.Status = row.Status;
                News.Remark = row.Remark;
                News.NewsNo = row.NewsNo;
                News.NewsGroupName = row.NewsGroupName;
                lists.Add(News);
            }

            return lists.ToString();

        }

        public static string GetAllNewsDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<POR_NewsView> the_news_list = (from c in dc.POR_NewsViews
                                                where c.Active == true
                                                orderby c.Title
                                                select c
                                                      ).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in the_news_list)
            {
                dynamic News = new Newtonsoft.Json.Linq.JObject();
                News.NewsID = row.NewsID;
                News.Title = row.Title;
                News.NewsGroup = row.NewsGroupID;
                News.PublishOn = row.PublishOn.ToShortDateString();
                News.Tags = row.Tags;
                News.CoverPhotoURL = row.CoverPhotoURL;
                News.Body = row.Body;
                News.AuthorInfo = row.AuthorInfo;
                News.Status = row.Status;
                News.Remark = row.Remark;
                News.NewsNo = row.NewsNo;
                News.NewsGroupName = row.NewsGroupName;
                lists.Add(News);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            List<string> the_records = (from c in dc.POR_NewsViews
                                        where (c.Title.Contains(search_text) || c.NewsNo.Contains(search_text) || c.NewsGroupName.Contains(search_text) || c.Tags.Contains(search_text) || c.Status.Contains(search_text))
                                        && c.Active == true
                                        select c.NewsID).ToList();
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