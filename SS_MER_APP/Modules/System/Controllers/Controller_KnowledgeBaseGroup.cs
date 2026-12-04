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
    public class Controller_KnowledgeBaseGroup
    {
        static string AccessProgramCode = "SYSTEM";
        public static List<TIC_KnowledgeBaseGroupView> GetAllKnowledgeBaseGroup(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_KnowledgeBaseGroupViews
                    where c.Active == true
                    orderby c.GroupCode
                    select c).ToList();
        }

        public static TIC_KnowledgeBaseGroupView GetKnowledgeBaseGroup(string knowledgegroup_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_KnowledgeBaseGroupViews where c.KnowledgeGroupID == knowledgegroup_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteKnowledgeBaseGroup(string knowledgegroup_id, string user_id, string RequestID)
        {
            //Security Check
            

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                TIC_KnowledgeBaseGroup dep = new TIC_KnowledgeBaseGroup();
                dep = (from c in dc.TIC_KnowledgeBaseGroups where c.KnowledgeGroupID == knowledgegroup_id && c.Active == true select c).FirstOrDefault();
                if (dep == null)
                    return "Error~We can't find";
                dep.Active = false;
                dep.ModifiedOn = DateTime.Now;
                dep.ModifiedBy = user_id;
                dep.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }



        public static string SaveKnowledgeBaseGroup(
         string knowledgegroup_id,
         string user_id,
         string group_name,
         string group_code,
         string remark,
         string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                TIC_KnowledgeBaseGroup the_record = new TIC_KnowledgeBaseGroup();
                if (knowledgegroup_id == "" || knowledgegroup_id == null)
                {
                    //the_record = (from c in dc.Claim_Requests where  c.Active == true && ((request_id == "") || (request_id != "" && c.RequestID != request_id)) select c).FirstOrDefault();


                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                    the_record = new TIC_KnowledgeBaseGroup()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        KnowledgeGroupID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.TIC_KnowledgeBaseGroups.InsertOnSubmit(the_record);
                    knowledgegroup_id = the_record.KnowledgeGroupID;
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.TIC_KnowledgeBaseGroups where c.KnowledgeGroupID == knowledgegroup_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.GroupName = group_name;
                the_record.GroupCode = group_code;
                //Int32 Seqno = 0; Int32.TryParse(seq, out Seqno);
                //the_record.Seq = Seqno;
                the_record.Remark = remark;

                #region update the log for Bot_Promotion

                TIC_KnowledgeBaseGroup log_obj = dc.GetChangeSet().Updates.OfType<TIC_KnowledgeBaseGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TIC_KnowledgeBaseGroups.GetModifiedMembers(log_obj).ToList(), knowledgegroup_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.KnowledgeGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetAllKnowledgeBaseGroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            
            //Add into Query Statment
            var Query = (from c in dc.TIC_KnowledgeBaseGroups
                         where c.Active == true
                         orderby c.GroupCode ascending
                         select new TIC_KnowledgeBaseGroupView
                         {
                             KnowledgeGroupID = c.KnowledgeGroupID,
                             GroupName = c.GroupName,
                             GroupCode = c.GroupCode,
                             Remark = c.Remark

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic knowledgeGroup = new Newtonsoft.Json.Linq.JObject();

                knowledgeGroup.KnowledgeGroupID = row.KnowledgeGroupID;
                knowledgeGroup.GroupName = row.GroupName;
                knowledgeGroup.GroupCode = row.GroupCode;
                knowledgeGroup.Remark = row.Remark;

                lists.Add(knowledgeGroup);
            }
            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.TIC_KnowledgeBaseGroups
                                        where
                (
                c.GroupName.Contains(search_text) ||
                c.GroupCode.Contains(search_text)

                )
                && c.Active == true
                                        select c.KnowledgeGroupID).ToList();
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