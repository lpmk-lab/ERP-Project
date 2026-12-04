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
    public class Controller_Projects
    {
        static string AccessProgramCode = "SYSTEM";
        public static List<TIC_ProjectView> GetAllProject(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_ProjectViews
                    where c.Active == true
                    orderby c.ProjectCode
                    select c).ToList();
        }

        public static TIC_ProjectView GetProject(string pro_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_ProjectViews where c.ProjectID == pro_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteProject(string pro_id, string user_id, string RequestID)
        {
            //Security Check
           

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                TIC_Project Project = new TIC_Project();
                Project = (from c in dc.TIC_Projects where c.ProjectID == pro_id && c.Active == true select c).FirstOrDefault();
                if (Project == null)
                    return "Error~We can't find";
                Project.Active = false;
                Project.ModifiedOn = DateTime.Now;
                Project.ModifiedBy = user_id;
                Project.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string SaveProject(string pro_id,
            string user_id,
            string title,
            string code,
            string start_on,
            string end_on,
            string company_id,
            string pro_type,
            string pro_status,
            string desc,
            string remark,
            string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                TIC_Project the_record = new TIC_Project();
                if (pro_id == "" || pro_id == null)
                {
                    the_record = (from c in dc.TIC_Projects where (c.ProjectCode == code) && c.Active == true && ((pro_id == "") || (pro_id != "" && c.ProjectID != pro_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new TIC_Project()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ProjectID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.TIC_Projects.InsertOnSubmit(the_record);
                        pro_id = the_record.ProjectID;
                    }

                    else
                    {
                        if (the_record.ProjectCode == code)
                        {
                            return "Error~Duplicate Project Code";
                        }
                        else
                        {
                            return "Error1~Duplicate Title";
                        }
                    }


                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.TIC_Projects where c.ProjectID == pro_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ProjectCode = code;
                the_record.ProjectTitle = title;

                DateTime start = DateTime.Today;
                DateTime.TryParseExact(start_on, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out start);

                if (start == DateTime.Today && start != null)
                {
                    start = Convert.ToDateTime(start_on); // null
                }

                DateTime end = DateTime.Today;
                DateTime.TryParseExact(end_on, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out end);

                if (end == DateTime.Today && end != null)
                {
                    end = Convert.ToDateTime(end_on); // null
                }
                the_record.StartOn = start;
                the_record.EndOn = end;
                the_record.CompanyID = company_id;
                the_record.ProjectType = pro_type;
                the_record.ProjectStatus = pro_status;
                the_record.Description = desc;

                the_record.Remark = string.IsNullOrEmpty(remark) ? "" : remark.Replace("%27", "");

                #region update the log for Bot_Promotion

                TIC_Project log_obj = dc.GetChangeSet().Updates.OfType<TIC_Project>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TIC_Projects.GetModifiedMembers(log_obj).ToList(), pro_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.ProjectID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllProjectJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();

            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);


            //Add into Query Statment
            var Query = (from c in dc.TIC_ProjectViews
                         where
                         (((search_period == "true" && c.StartOn >= from_date_search && c.StartOn
                              <= to_date_search)
                         || (search_period == "false" && c.StartOn == from_date_search)))
                         && c.Active == true

                         orderby c.ProjectTitle ascending
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic Project = new Newtonsoft.Json.Linq.JObject();

                Project.ProjectID = row.ProjectID;
                Project.ProjectTitle = row.ProjectTitle;
                Project.ProjectCode = row.ProjectCode;
                Project.StartOn = row.StartOn.ToShortDateString();
                Project.EndOn = row.EndOn.ToShortDateString();
                Project.CompanyName = row.CompanyName;
                Project.ProjectType = row.ProjectType;
                Project.ProjectStatus = row.ProjectStatus;
                Project.Description = row.Description;
                Project.Remark = row.Remark;

                lists.Add(Project);
            }

            return lists.ToString();

        }

        public static string GetAllProjectDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<TIC_ProjectView> the_Project_list = (from c in dc.TIC_ProjectViews
                                                      where c.Active == true
                                                      orderby c.ProjectCode
                                                      select c
                                                      ).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in the_Project_list)
            {
                dynamic Project = new Newtonsoft.Json.Linq.JObject();

                Project.ProjectID = row.ProjectID;
                Project.ProjectTitle = row.ProjectTitle;
                Project.ProjectCode = row.ProjectCode;
                Project.StartOn = row.StartOn.ToShortDateString();
                Project.EndOn = row.EndOn.ToShortDateString();
                Project.CompanyName = row.CompanyName;
                Project.ProjectType = row.ProjectType;
                Project.ProjectStatus = row.ProjectStatus;
                Project.Description = row.Description;
                Project.Remark = row.Remark;
                Project.Priority = row.Priority;

                lists.Add(Project);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.TIC_ProjectViews
                                        where (c.ProjectTitle.Contains(search_text) || c.ProjectCode.Contains(search_text) || c.CompanyName.Contains(search_text) || c.ProjectType.Contains(search_text))
                                        && c.Active == true
                                        select c.ProjectID).ToList();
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