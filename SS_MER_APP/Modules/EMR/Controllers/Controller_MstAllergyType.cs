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
    public class Controller_MstAllergyType
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_AllergyTypeView> GetAllAllergyType(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_AllergyTypeViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static EMR_AllergyTypeView GetAllergyType(string allergy_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_AllergyTypeViews where c.AllergyTypeID == allergy_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteAllergyType(string allergy_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_AllergyType schedule = new EMR_AllergyType();
                schedule = (from c in dc.EMR_AllergyTypes where c.AllergyTypeID == allergy_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveAllergyType(string allergy_id, string user_id, string allergy_title, string allergy_group_id, string desc, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_AllergyType the_record = new EMR_AllergyType();
                EMR_AllergyType check_name = new EMR_AllergyType();

                if (allergy_id == "" || allergy_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_AllergyType()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            AllergyTypeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_AllergyTypes.InsertOnSubmit(the_record);
                        allergy_id = the_record.AllergyTypeID;
                    }
                    check_name = (from c in dc.EMR_AllergyTypes where c.AllergyTypeName == allergy_title && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_AllergyTypes where c.AllergyTypeID == allergy_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_AllergyTypes where c.AllergyTypeName == allergy_title && c.AllergyTypeID != allergy_id && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = allergy_title;
                    string NameOnly = allergy_title;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_AllergyTypes where c.AllergyTypeName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    allergy_title = resultCustName;
                }
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.AllergyTypeGroupID = allergy_group_id;             
                the_record.Description = desc;
                the_record.AllergyTypeName = allergy_title;

                #region update the log for AllergyType

                EMR_AllergyType log_obj = dc.GetChangeSet().Updates.OfType<EMR_AllergyType>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_AllergyTypes.GetModifiedMembers(log_obj).ToList(), allergy_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.AllergyTypeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string SearchAllAllergyTypeDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyTypeViews
                         where c.Active == true
                        && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.AllergyTypeName.Contains(searchText)                                  
                                )
                            )
                         )

                         select c).OrderBy(c => c.AllergyTypeName).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.AllergyTypeID = row.AllergyTypeID;
                the_record.AllergyTypeGroupID = row.AllergyTypeGroupID;
                the_record.AllergyTypeName = row.AllergyTypeName;            
                the_record.Description = row.Description;            
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllAllergyTypeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_AllergyTypeViews
                         where c.Active == true

                         select new EMR_AllergyTypeView
                         {
                             AllergyTypeID = c.AllergyTypeID,
                             AllergyTypeGroupID = c.AllergyTypeGroupID,
                             AllergyTypeName = c.AllergyTypeName,                           
                             Description = c.Description,                         
                             CreatedByCode = c.CreatedByCode,


                         }).OrderByDescending(c => c.AllergyTypeName).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_AllergyTypeViews
                                        where
                       (
                        c.AllergyTypeName.Contains(search_text)||
                        c.Description.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.AllergyTypeID).ToList();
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