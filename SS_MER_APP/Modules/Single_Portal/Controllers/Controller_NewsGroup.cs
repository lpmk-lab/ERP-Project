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
    public class Controller_NewsGroup
    {
        static string AccessProgramCode = "PORTAL";
        public static List<POR_NewsGroupView> GetAllNewsGroup(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            return (from c in dc.POR_NewsGroupViews
                    where c.Active == true
                    orderby c.NewsGroupName
                    select c).ToList();
        }

        public static POR_NewsGroupView GetNewsGroup(string newsgroup_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            return (from c in dc.POR_NewsGroupViews where c.NewsGroupID == newsgroup_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteNewsGroup(string newsgroup_id, string user_id, string RequestID)
        {
            //Security Check


            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                POR_NewsGroup New = new POR_NewsGroup();
                New = (from c in dc.POR_NewsGroups where c.NewsGroupID == newsgroup_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveNewsGroup(string newsgroup_id,
            string user_id,
            string groupname,
            string groupcode,
            string seq,
            string RequestID)
        {
            try
            {

                LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
                POR_NewsGroup the_record = new POR_NewsGroup();
                if (newsgroup_id == "" || newsgroup_id == null)
                {
                    the_record = (from c in dc.POR_NewsGroups where c.Active == true && c.NewsGroupID == newsgroup_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new POR_NewsGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            NewsGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.POR_NewsGroups.InsertOnSubmit(the_record);
                        newsgroup_id = the_record.NewsGroupID;
                    }




                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.POR_NewsGroups where c.NewsGroupID == newsgroup_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.NewsGroupName = string.IsNullOrEmpty(groupname) ? "" : groupname.Replace("%27", "");
                the_record.NewsGroupCode = string.IsNullOrEmpty(groupcode) ? "" : groupcode.Replace("%27", "");
                //the_record.Seq = string.IsNullOrEmpty(seq) ? 0 : Convert.ToInt32(seq);
                if (seq != "" && seq != null && seq != "undefined")
                {
                    the_record.Seq = Convert.ToInt32(seq);
                }
                else
                {
                    the_record.Seq = 0;
                }
                #region update the log for Bot_Promotion

                POR_NewsGroup log_obj = dc.GetChangeSet().Updates.OfType<POR_NewsGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.POR_NewsGroups.GetModifiedMembers(log_obj).ToList(), newsgroup_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.NewsGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllNewsGroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<POR_NewsGroupView> the_news_list = (from c in dc.POR_NewsGroupViews
                                                     where c.Active == true
                                                orderby c.NewsGroupName
                                                select c
                                                      ).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in the_news_list)
            {
                dynamic News = new Newtonsoft.Json.Linq.JObject();

                News.NewsGroupID = row.NewsGroupID;
                News.NewsGroupName = row.NewsGroupName;
                News.NewsGroupCode = row.NewsGroupCode;
                News.Seq = row.Seq;
       
                lists.Add(News);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_PortalDataContext dc = new LINQ_PortalDataContext();
            List<string> the_records = (from c in dc.POR_NewsGroupViews
                                        where (c.NewsGroupName.Contains(search_text) || c.NewsGroupCode.Contains(search_text))
                                        && c.Active == true
                                        select c.NewsGroupID).ToList();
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