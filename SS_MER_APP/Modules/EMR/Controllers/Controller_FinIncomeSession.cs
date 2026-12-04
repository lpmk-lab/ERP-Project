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
    public class Controller_FinIncomeSession
    {
        static string AccessProgramCode = "FINANCE";
        public static List<Fin_IncomeSessionView> GetAllIncomeSession(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeSessionViews
                    where c.Active == true
                    orderby c.IncomeCode ascending
                    select c).ToList();
        }

        public static Fin_IncomeSessionView GetIncomeSession(string session_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_IncomeSessionViews where c.IncomeSessionID == session_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteIncomeSession(string session_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Fin_IncomeSession schedule = new Fin_IncomeSession();
                schedule = (from c in dc.Fin_IncomeSessions where c.IncomeSessionID == session_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveIncomeSession(string session_id, string user_id, string code, string title, string desc, string acc_code, string seq, string search, string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_IncomeSession the_record = new Fin_IncomeSession();
                Fin_IncomeSession check_name = new Fin_IncomeSession();
                check_name = (from c in dc.Fin_IncomeSessions where (c.SessionTitle == title || c.IncomeCode == code) && c.IncomeSessionID != session_id && c.Active == true select c).FirstOrDefault();
                if (check_name != null) throw new Exception("Duplicate Session Code or Title");
                if (session_id == "" || session_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Fin_IncomeSession()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IncomeSessionID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_IncomeSessions.InsertOnSubmit(the_record);
                        session_id = the_record.IncomeSessionID;
                    }
                   
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Fin_IncomeSessions where c.IncomeSessionID == session_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Fin_IncomeSessions where c.SessionTitle == title && c.IncomeSessionID != session_id && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                //if (check_name != null)
                //{
                //    int count = 1;
                //    string resultSecName = title;
                //    string NameOnly = title;
                //    bool findName = true;
                //    while (findName)
                //    {
                //        check_name = (from c in dc.Fin_IncomeSessions where c.SessionTitle == resultSecName && c.Active == true select c).FirstOrDefault();
                //        if (check_name != null)
                //        {
                //            string tempSecName = string.Format("{0}({1})", NameOnly, count++);
                //            resultSecName = tempSecName;
                //            findName = true;
                //        }
                //        else
                //        {
                //            findName = false;
                //        }
                //    }

                //    title = resultSecName;
                //}
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.SessionTitle = title.Replace("%27", "'");
                the_record.IncomeCode = code;
                the_record.Description = desc;
                the_record.AccountCode = acc_code;
                decimal sequence = 0;
                Decimal.TryParse(seq, out sequence);
                the_record.Seq = sequence;
                the_record.SearchWord = search;


                #region update the log for Brand

                Fin_IncomeSession log_obj = dc.GetChangeSet().Updates.OfType<Fin_IncomeSession>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_IncomeSessions.GetModifiedMembers(log_obj).ToList(), session_id, user_id, "Income Session- " + the_record.SessionTitle) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.IncomeSessionID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllIncomeSessionDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeSessionViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Fin_IncomeSessionView
                         {
                             IncomeSessionID = c.IncomeSessionID,
                             SessionTitle = c.SessionTitle,
                             IncomeCode = c.IncomeCode,
                             Description = c.Description,
                             AccountCode = c.AccountCode,
                             Seq = c.Seq,
                             SearchWord = c.SearchWord,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllIncomeSessionJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeSessionViews
                         where c.Active == true
                         orderby c.SessionTitle descending
                         select new Fin_IncomeSessionView
                         {
                             IncomeSessionID = c.IncomeSessionID,
                             SessionTitle = c.SessionTitle,
                             IncomeCode = c.IncomeCode,
                             Description = c.Description,
                             AccountCode = c.AccountCode,
                             Seq = c.Seq,
                             SearchWord = c.SearchWord,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_IncomeSessionViews
                                        where
                       (
                        c.SessionTitle.Contains(search_text)
                      || c.IncomeCode.Contains(search_text)
                      || c.AccountCode.Contains(search_text)
                         || c.Description.Contains(search_text)
                         || c.SearchWord.Contains(search_text)
                  

                       )
                            && c.Active == true
                                        select c.IncomeSessionID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }
        public static string SearchAllSessionDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.Fin_IncomeSessionViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.IncomeCode.Contains(searchText)
                                    || c.SessionTitle.Contains(searchText)
                                    || c.AccountCode.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.IncomeCode);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IncomeSessionID = row.IncomeSessionID;
                the_record.SessionTitle = row.SessionTitle;
                the_record.IncomeCode = row.IncomeCode;
                the_record.Description = row.Description;
                the_record.AccountCode = row.AccountCode;
                the_record.Seq = row.Seq;
                the_record.SearchWord = row.SearchWord;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}