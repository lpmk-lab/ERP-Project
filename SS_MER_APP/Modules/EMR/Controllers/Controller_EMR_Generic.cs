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
    public class Controller_EMR_Generic
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_GenericView> GetAllGeneric(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_GenericViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static EMR_GenericView GetGeneric(string generic_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_GenericViews where c.GenericID == generic_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteGeneric(string generic_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                EMR_Generic schedule = new EMR_Generic();
                schedule = (from c in dc.EMR_Generics where c.GenericID == generic_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveGeneric(string generic_id, string user_id, string generic_name, string desc, string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Generic the_record = new EMR_Generic();
                EMR_Generic check_name = new EMR_Generic();

                if (generic_id == "" || generic_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new EMR_Generic()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            GenericID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Generics.InsertOnSubmit(the_record);
                        generic_id = the_record.GenericID;
                    }
                    check_name = (from c in dc.EMR_Generics where c.GenericName == generic_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.EMR_Generics where c.GenericID == generic_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_Generics where c.GenericName == generic_name && c.GenericID != generic_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = generic_name;
                    string NameOnly = generic_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_Generics where c.GenericName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    generic_name = resultCustName;
                }
                //end Customer Name Change
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Description = desc == "undefined" ? "" : desc;
                the_record.GenericName = generic_name;

                #region update the log for Generic

                EMR_Generic log_obj = dc.GetChangeSet().Updates.OfType<EMR_Generic>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Generics.GetModifiedMembers(log_obj).ToList(), generic_id, user_id, "Generic- " + the_record.GenericName) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.GenericID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SearchGenericDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_GenericViews
                         where c.Active == true
                        && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.GenericName.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.GenericID = row.GenericID;

                the_record.GenericName = row.GenericName;
                the_record.Description = row.Description;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetGenericJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_GenericViews
                         where c.Active == true

                         select new EMR_GenericView
                         {
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             Description = c.Description,
                             CreatedByCode = c.CreatedByCode,


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllGenericDetailJSONAutoComplete(string RequestID, string searchText)
        {
            //Security Check
            // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_GenericViews
                         where c.Active == true && c.GenericName == searchText

                         //&& ((item_group_type == "") || (c.ItemGroupName == item_group_type))



                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.Description = row.Description;            

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_GenericViews
                                        where
                       (
                        c.GenericName.Contains(search_text) ||
                        c.Description.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.GenericID).ToList();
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