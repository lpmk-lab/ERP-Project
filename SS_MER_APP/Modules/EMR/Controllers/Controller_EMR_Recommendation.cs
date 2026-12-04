using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_Recommendation
    {
        public static List<EMR_RecommendationView> GetAllRecommendation(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_RecommendationViews
                    where c.Active == true 
                    orderby c.SecondaryItemID ascending
                    select c).ToList();
        }

        public static EMR_RecommendationView GetRecommendationDetail(string recom_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_RecommendationViews where c.RecommendationID == recom_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteRecommendation(string recom_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Recommendation schedule = new EMR_Recommendation();
                schedule = (from c in dc.EMR_Recommendations where c.RecommendationID == recom_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveRecommendation(
          string recom_id,
          string user_id,
          string record_id,
          string parent_type,
          string item_id,
          string secondary_type,
          string unit_id,
          string level,
          string info,
          string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Recommendation the_record = new EMR_Recommendation();

                if (recom_id == "" || recom_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Recommendation()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            RecommendationID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Recommendations.InsertOnSubmit(the_record);
                        recom_id = the_record.RecommendationID;
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Recommendations where c.RecommendationID == recom_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ParentRecordID = record_id;
                the_record.SecondaryItemID = item_id;
                the_record.ParentType = parent_type;
                the_record.SecondaryType = secondary_type;
                the_record.ItemUnitID = unit_id;
                the_record.Level = level;
                the_record.RecommendationInfo = info == "undefined" ? "" : info;
                            
                #region update the log for Brand

                EMR_Recommendation log_obj = dc.GetChangeSet().Updates.OfType<EMR_Recommendation>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Recommendations.GetModifiedMembers(log_obj).ToList(), recom_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.RecommendationID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetAllRecommendationDataJSONbyOrder(string allergy_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_RecommendationViews
                         where c.Active == true && (allergy_id == "All" || c.ParentRecordID == allergy_id)
                         orderby c.CreatedOn descending
                         select new EMR_RecommendationView
                         {
                             RecommendationID = c.RecommendationID,
                             ParentType = c.ParentType,
                             SecondaryItemID = c.SecondaryItemID,
                             ItemName = c.ItemName,
                             itemGroupType = c.itemGroupType,
                             SecondaryType = c.SecondaryType,
                             ParentRecordID = c.ParentRecordID,
                             AllergyTypeName = c.AllergyTypeName,                          
                             UomLabel = c.UomLabel,
                             Level = c.Level,
                             RecommendationInfo = c.RecommendationInfo,
                             CreatedByCode = c.CreatedByCode

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

          return return_str;
        }
        public static string CheckAllergy(string allergy_type_id, string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment



            var Query = (from c in dc.EMR_RecommendationViews
                         where c.Active == true &&
                         c.SecondaryItemID==item_id &&
                         c.ParentRecordID== allergy_type_id
                         orderby c.CreatedOn descending
                         select new EMR_RecommendationView
                         {
                             RecommendationID = c.RecommendationID,
                             ParentType = c.ParentType,
                             SecondaryItemID = c.SecondaryItemID,
                             ItemName = c.ItemName,
                             itemGroupType = c.itemGroupType,
                             SecondaryType = c.SecondaryType,
                             ParentRecordID = c.ParentRecordID,
                             AllergyTypeName = c.AllergyTypeName,                          
                             UomLabel = c.UomLabel,
                             Level = c.Level,
                             RecommendationInfo = c.RecommendationInfo,
                             CreatedByCode = c.CreatedByCode

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }


        public static string GetAllRecommendationJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_RecommendationViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_RecommendationView
                         {
                             RecommendationID = c.RecommendationID,
                             ParentType = c.ParentType,
                             SecondaryItemID = c.SecondaryItemID,
                             SecondaryType = c.SecondaryType,
                             ParentRecordID = c.ParentRecordID,
                             AllergyTypeName = c.AllergyTypeName,                          
                             UomLabel = c.UomLabel,
                             Level = c.Level,
                             RecommendationInfo = c.RecommendationInfo,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_Recommendations
                                        where
                       (
                        c.ParentType.Contains(search_text)
                       || c.SecondaryType.Contains(search_text)                      
                       )
                            && c.Active == true
                                        select c.RecommendationID).ToList();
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