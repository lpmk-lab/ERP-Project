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
    public class Controller_MstAllergyTypeGroup
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_AllergyTypeGroupView> GetAllAllergyTypeGroup(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_AllergyTypeGroupViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static EMR_AllergyTypeGroupView GetAllergyTypeGroup(string allergy_group_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_AllergyTypeGroupViews where c.AllergyTypeGroupID == allergy_group_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteAllergyTypeGroup(string allergy_group_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_AllergyTypeGroup schedule = new EMR_AllergyTypeGroup();
                schedule = (from c in dc.EMR_AllergyTypeGroups where c.AllergyTypeGroupID == allergy_group_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveAllergyTypeGroup(string allergy_group_id, string user_id, string allergy_group_title, string desc, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_AllergyTypeGroup the_record = new EMR_AllergyTypeGroup();
                EMR_AllergyTypeGroup check_name = new EMR_AllergyTypeGroup();

                if (allergy_group_id == "" || allergy_group_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_AllergyTypeGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            AllergyTypeGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_AllergyTypeGroups.InsertOnSubmit(the_record);
                        allergy_group_id = the_record.AllergyTypeGroupID;
                    }
                    check_name = (from c in dc.EMR_AllergyTypeGroups where c.AllergyTypeGroupName == allergy_group_title && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_AllergyTypeGroups where c.AllergyTypeGroupID == allergy_group_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_AllergyTypeGroups where c.AllergyTypeGroupName == allergy_group_title && c.AllergyTypeGroupID != allergy_group_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = allergy_group_title;
                    string NameOnly = allergy_group_title;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_AllergyTypeGroups where c.AllergyTypeGroupName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    allergy_group_title = resultCustName;
                }
                //end Customer Name Change
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();                       
                the_record.Description = desc;
                the_record.AllergyTypeGroupName = allergy_group_title;

                #region update the log for AllergyTypeGroup

                EMR_AllergyTypeGroup log_obj = dc.GetChangeSet().Updates.OfType<EMR_AllergyTypeGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_AllergyTypeGroups.GetModifiedMembers(log_obj).ToList(), allergy_group_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.AllergyTypeGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        
        public static string SearchAllAllergyTypeGroupDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyTypeGroupViews
                         where c.Active == true
                        && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.AllergyTypeGroupName.Contains(searchText)                                  
                                )
                            )
                         )

                         select c).OrderBy(c => c.AllergyTypeGroupName).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.AllergyTypeGroupID = row.AllergyTypeGroupID;
               
                the_record.AllergyTypeGroupName = row.AllergyTypeGroupName;            
                the_record.Description = row.Description;            
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllAllergyTypeGroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyTypeGroupViews
                         where c.Active == true

                         select new EMR_AllergyTypeGroupView
                         {
                             AllergyTypeGroupID = c.AllergyTypeGroupID,                          
                             AllergyTypeGroupName = c.AllergyTypeGroupName,                           
                             Description = c.Description,                         
                             CreatedByCode = c.CreatedByCode,


                         }).OrderByDescending(c => c.AllergyTypeGroupName).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_AllergyTypeGroupViews
                                        where
                       (
                        c.AllergyTypeGroupName.Contains(search_text)||
                        c.Description.Contains(search_text)
                     
                       )
                            && c.Active == true
                                        select c.AllergyTypeGroupID).ToList();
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