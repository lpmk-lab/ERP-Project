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
    public class Controller_KnowledgeBase
    {
        private static string AccessProgramCode = "SYSTEM";
        public static List<TIC_KnowledgeBaseView> GetAllKnowledgeBase(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

           // SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.TIC_KnowledgeBaseViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static TIC_KnowledgeBaseView GetKnowledgeBase(string request_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            TIC_KnowledgeBaseView the_result = (from c in dc.TIC_KnowledgeBaseViews where c.KnowledgeID == request_id && c.Active == true select c).FirstOrDefault();

            return the_result;
        }

        public static string DeleteKnowledgeBase(string knowledge_id, string user_id, string RequestID)
        {
            //Security Check
           

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    throw new Exception("No Access.");
                }
                TIC_KnowledgeBase req = new TIC_KnowledgeBase();
                req = (from c in dc.TIC_KnowledgeBases where c.KnowledgeID == knowledge_id && c.Active == true select c).FirstOrDefault();
                if (req == null)
                {
                    return "Error~We can't find";
                }

                req.Active = false;
                req.ModifiedOn = DateTime.Now;
                req.ModifiedBy = user_id;
                req.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string SaveKnowledgeBase(string knowledge_id,
            string user_id,
            string knowledge_no,
            string knowledge_group_id,
            string title,
            string status_id,
            string information,
            string prepared_by_id,
            string perpared_on,
            string remark,
            string approved_by_id,
            string approved_on,
            string search_keyword,
            string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                TIC_KnowledgeBase the_record = new TIC_KnowledgeBase();
                if (knowledge_id == "" || knowledge_id == null)
                {
                    //the_record = (from c in dc.Claim_Requests where  c.Active == true && ((request_id == "") || (request_id != "" && c.RequestID != request_id)) select c).FirstOrDefault();


                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        throw new Exception("No Access.");
                    }

                    the_record = new TIC_KnowledgeBase()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        KnowledgeID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    dc.TIC_KnowledgeBases.InsertOnSubmit(the_record);
                    knowledge_id = the_record.KnowledgeID;
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        throw new Exception("No Access.");
                    }

                    the_record = (from c in dc.TIC_KnowledgeBases where c.KnowledgeID == knowledge_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.KnowledgeNo = knowledge_no;
                the_record.KnowledgeGroupID = knowledge_group_id;
                the_record.Title = title;
                the_record.Status = status_id;
                the_record.Information = information;
                the_record.PreparedBy = prepared_by_id;
                the_record.Remark = remark;
                the_record.ApprovedBy = approved_by_id;

                the_record.SearchKeywords = search_keyword;

                DateTime prepared_date = DateTime.Today;
                DateTime.TryParseExact(perpared_on, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out prepared_date);
                if (prepared_date == DateTime.Today && prepared_date != null)
                {
                    prepared_date = Convert.ToDateTime(prepared_date); // null
                }
                the_record.PreparedOn = prepared_date;


                DateTime approved_date = DateTime.Today;
                DateTime.TryParseExact(approved_on, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out approved_date);
                if (approved_date == DateTime.Today && approved_date != null)
                {
                    approved_date = Convert.ToDateTime(approved_date); // null
                }
                the_record.ApprovedOn = approved_date;
                #region update the log for Bot_Promotion

                TIC_KnowledgeBase log_obj = dc.GetChangeSet().Updates.OfType<TIC_KnowledgeBase>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.TIC_KnowledgeBases.GetModifiedMembers(log_obj).ToList(), knowledge_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.KnowledgeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllKnowledgeBaseJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);


            //DateTime f_date = DateTime.Today;
            //DateTime.TryParseExact(from_date, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out f_date);

            //DateTime to = DateTime.Today;
            //DateTime.TryParseExact(to_date, "yyyy/M/d", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out to);
            //Add into Query Statment
            List<TIC_KnowledgeBaseView> Query = (from c in dc.TIC_KnowledgeBaseViews
                                                 where c.Active == true
                                              orderby c.KnowledgeNo ascending
                                              select c).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (TIC_KnowledgeBaseView row in Query)
            {
                dynamic request = new Newtonsoft.Json.Linq.JObject();

                request.RequestID = row.KnowledgeID;
                request.PreparedByName = row.PreparedByName;
                request.ApprovedByName = row.ApprovedByName;
                request.GroupName = row.GroupName;
                request.KnowledgeNo = row.KnowledgeNo;
                request.KnowledgeGroupID = row.KnowledgeGroupID;
                request.Title = row.Title;
                request.Status = row.Status;
                request.Information = row.Information;
                request.PreparedBy = row.PreparedBy;
                request.PreparedOn = row.PreparedOn;
                request.Remark = row.Remark;
                request.ApprovedBy = row.ApprovedBy;
                request.ApprovedOn = row.ApprovedOn;
                request.SearchKeywords = row.SearchKeywords;
                lists.Add(request);
            }
            return lists.ToString();

        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.TIC_KnowledgeBases
                                        where
                (
                c.KnowledgeNo.Contains(search_text) ||
                c.Title.Contains(search_text) ||
                c.Status.Contains(search_text)

                )
                && c.Active == true
                                        select c.KnowledgeID).ToList();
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