using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR__Country
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_CountryView> GetAllCountry(string RequestID)
        {
        
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_CountryViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static EMR_CountryView GetCountry(string country_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_CountryViews where c.CountryID == country_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCountry(string country_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                EMR_Country schedule = new EMR_Country();
                schedule = (from c in dc.EMR_Countries where c.CountryID == country_id && c.Active == true select c).FirstOrDefault();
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
                return "Error~" + ex.Message;
            }
        }

        public static string SaveCountry(string country_id, string user_id, string country_title, string remark, string code, string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Country the_record = new EMR_Country();
                EMR_Country check_name = new EMR_Country();

                if (country_id == "" || country_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new EMR_Country()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CountryID = Guid.NewGuid().ToString(),
                            CountryCode = Controller_RunningNo.GetNewRunningCode("CountryCode", user_id),                            
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Countries.InsertOnSubmit(the_record);
                        country_id = the_record.CountryID;
                    }
                    check_name = (from c in dc.EMR_Countries where c.CountryName == country_title && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.EMR_Countries where c.CountryID == country_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_Countries where c.CountryName == country_title && c.CountryID != country_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = country_title;
                    string NameOnly = country_title;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_Countries where c.CountryName == resultCustName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                            resultCustName = tempCustName;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    country_title = resultCustName;
                }
                //end Customer Name Change
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Description = remark == "undefined" ? "" : remark;
               
                the_record.CountryName = country_title == "undefined" ? "" : country_title;
               // the_record.CountryCode = code == "undefined" ? "" : code; ;
              

                #region update the log for AllergyTypeGroup

                EMR_Country log_obj = dc.GetChangeSet().Updates.OfType<EMR_Country>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Countries.GetModifiedMembers(log_obj).ToList(), country_id, user_id, "Country-" + the_record.CountryCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.CountryID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SearchAllCountryDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_CountryViews
                         where c.Active == true
                        && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.CountryName.Contains(searchText)
                                )
                            )
                         )

                         select c).OrderBy(c => c.CountryName).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CountryID = row.CountryID;

                the_record.CountryName = row.CountryName;
                the_record.Description = row.Description;
                the_record.CountryCode = row.CountryCode;
          
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllCountryJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_CountryViews
                         where c.Active == true

                         select new EMR_CountryView
                         {
                             CountryID = c.CountryID,
                             CountryName = c.CountryName,
                             Description = c.Description,
                             CountryCode = c.CountryCode,
                            
                             CreatedByCode = c.CreatedByCode,


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to delete this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_CountryViews
                                        where
                       (
                        c.CountryName.Contains(search_text) ||
                        c.Description.Contains(search_text) ||
                        c.CountryCode.Contains(search_text) 
                     

                       )
                            && c.Active == true
                                        select c.CountryID).ToList();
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