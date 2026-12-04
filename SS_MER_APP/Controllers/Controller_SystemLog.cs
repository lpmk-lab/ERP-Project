using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data.Linq;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using SS_MER_APP.Modules.EMR.LINQs;
using System.Globalization;

namespace SS_MER_APP.Controllers
{
    public class Controller_SystemLog
    {

       
        static int RecordCountPerPage = 50;
        public static bool WirteUpdateLog(List<ModifiedMemberInfo> updated_fields, string record_id, string action_by, string type)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysLog log = new SysLog()
                {
                    LogBy = action_by,
                    LogDateTime = DateTime.Now,
                    RecordID = record_id,
                    Remark = "Modified- " + type,
                    SystemLogID = Guid.NewGuid().ToString()
                };
                dc.SysLogs.InsertOnSubmit(log);

                List<SysLogItem> log_items = new List<SysLogItem>();
                foreach (ModifiedMemberInfo memberInfo in updated_fields)
                {
                    SysLogItem new_item = new SysLogItem()
                    {
                        SystemLogID = log.SystemLogID,
                        SystemLogItemID = Guid.NewGuid().ToString(),
                        FieldName = memberInfo.Member.Name
                    };
                    try
                    {
                        new_item.NewValue = memberInfo.CurrentValue.ToString();
                    }
                    catch (Exception ex) { new_item.NewValue = ""; }

                    try
                    {if (memberInfo.OriginalValue != null)
                        {
                            new_item.OldValue = memberInfo.OriginalValue.ToString();
                        }
                       
                    }
                    catch (Exception ex) { new_item.OldValue = ""; }
                    log_items.Add(new_item);
                }

                dc.SysLogItems.InsertAllOnSubmit(log_items);
                dc.SubmitChanges();
                return true;
            }
            catch (Exception ex)
            {

                return false;
            }

        }

        public static bool WirteCreateLog(string record_id, string action_by, string type)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysLog log = new SysLog()
                {
                    LogBy = action_by,
                    LogDateTime = DateTime.Now,
                    RecordID = record_id,
                    Remark = "Created- " + type,
                    SystemLogID = Guid.NewGuid().ToString()
                };
                dc.SysLogs.InsertOnSubmit(log);



                dc.SubmitChanges();
                return true;
            }
            catch (Exception ex)
            {

                return false;
            }

        }

        public static bool WirteDeleteLog(string record_id, string action_by, string type)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysLog log = new SysLog()
                {
                    LogBy = action_by,
                    LogDateTime = DateTime.Now,
                    RecordID = record_id,
                    Remark = "Deleted- " + type,
                    SystemLogID = Guid.NewGuid().ToString()
                };
                dc.SysLogs.InsertOnSubmit(log);



                dc.SubmitChanges();
                return true;
            }
            catch (Exception ex)
            {

                return false;
            }

        }

        public static bool WirteCancelLog(string record_id, string action_by, string type)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysLog log = new SysLog()
                {
                    LogBy = action_by,
                    LogDateTime = DateTime.Now,
                    RecordID = record_id,
                    Remark = "Cancelled- " + type,
                    SystemLogID = Guid.NewGuid().ToString()
                };
                dc.SysLogs.InsertOnSubmit(log);



                dc.SubmitChanges();
                return true;
            }
            catch (Exception ex)
            {

                return false;
            }

        }

        public static bool WirteViewLog(string action_by, string type)
        {
            try
            {
                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysLog log = new SysLog()
                {
                    LogBy = action_by,
                    LogDateTime = DateTime.Now,
                    RecordID = "",
                    Remark = "View- " + type,
                    SystemLogID = Guid.NewGuid().ToString()
                };
                dc.SysLogs.InsertOnSubmit(log);



                dc.SubmitChanges();
                return true;
            }
            catch (Exception ex)
            {

                return false;
            }

        }

        public static List<Object> GetLog(string RecordID, string RequestID, string PageNoString,string Control)
        {
            string AccessProgramCode = "LOG";
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            int pageNo = 0;
            int.TryParse(PageNoString, out pageNo);

            //Get Skip Count
            int skip_count = (pageNo - 1) * RecordCountPerPage;

            var Query = (from c in dc.SysLogViews where c.RecordID == RecordID select c).OrderByDescending(x => x.LogDateTime);

            //Get Total Record Count
            int TotalCount = Query.Count();
            //GetTotal Number of Page
            int TotalPage = (TotalCount / RecordCountPerPage) + (TotalCount % RecordCountPerPage == 0 ? 0 : 1);
            List<Object> result = new List<object>();
            //Add overall pagination info on Index 0
            string previous_button = "y";
            if (pageNo == 1 || TotalPage == 1) previous_button = "n";
            string next_button = "y";
            if (pageNo == TotalPage) next_button = "n";
            if (TotalPage == 1)
            {
                previous_button = "n"; next_button = "n";
            }

            result.Add(TotalCount.ToString() + "~" + TotalPage.ToString() + "~" + pageNo.ToString() + "~" + previous_button + "~" + next_button);

            //Add Real Record Data from Index 1
            result.AddRange(new List<Object>(
                Query
                    .Skip(skip_count).Take(RecordCountPerPage) // Add Skip and Take Function
                    .ToList()));
            return result;
        }


        public static List<Object> GetLogItem(string LogID, string RequestID, string PageNoString,string Control)
        {
         
            //string AccessProgramCode = Control;
            string AccessProgramCode = "LOG";
             if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            int pageNo = 0;
            int.TryParse(PageNoString, out pageNo);

            //Get Skip Count
            int skip_count = (pageNo - 1) * RecordCountPerPage;
            var Query = (from c in dc.SysLogItemViews where c.SystemLogID == LogID select c).OrderByDescending(x => x.SystemLogID);
            //Get Total Record Count

            int real_count = Query.Count();
            int TotalCount = real_count - 1;
            //GetTotal Number of Page
            int TotalPage = (TotalCount / RecordCountPerPage) + (TotalCount % RecordCountPerPage == 0 ? 0 : 1);
            
            List<Object> result = new List<object>();
            //Add overall pagination info on Index 0
            string previous_button = "y";
            if (pageNo == 1 || TotalPage == 1) previous_button = "n";
            string next_button = "y";
            if (pageNo == TotalPage) next_button = "n";
            if (TotalPage == 1)
            {
                previous_button = "n"; next_button = "n";
            }

            result.Add(TotalCount.ToString() + "~" + TotalPage.ToString() + "~" + pageNo.ToString() + "~" + previous_button + "~" + next_button);

            //Add Real Record Data from Index 1
            result.AddRange(new List<Object>(
                Query
                    .Skip(skip_count).Take(RecordCountPerPage) // Add Skip and Take Function
                    .ToList()));
            return result;
        }
        public static string GetAlllogDataJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            string AccessProgramCode = "LOG";
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");


            DateTime from_date_search = DateTime.Now;
            DateTime to_date_search = DateTime.Now;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);
            //Mst_PartnerSaleManView user = (from c in dc_mst.Mst_PartnerSaleManViews where c.UserID == RequestID && c.Active == true select c).FirstOrDefault();
            //if (user != null)
            //{
            //    partner_id = user.PartnerID;
            //}

            List<SysLogView> Query = (from c in dc.SysLogViews
                                      where //date period search code
                                      (((search_period.ToLower() == "true" && c.LogDateTime.Date >= from_date_search.Date && c.LogDateTime.Date <= to_date_search.Date)
                                      || (search_period.ToLower() == "false" && c.LogDateTime.Date == from_date_search.Date)))

                                      select c).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (SysLogView row in Query)
            {
                Mst_Operator staff = (from c in dc_mst.Mst_Operators where c.Active == true && c.UserID == row.LogBy select c).FirstOrDefault();

                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.SystemLogID = row.SystemLogID;
                the_record.RecordID = row.RecordID;
                the_record.LogDateTime = row.LogDateTime;
                the_record.LogBy = row.LogBy;
                if (staff != null)
                {
                    the_record.LogStaff = staff.OperatorName;
                }
                else
                {
                    the_record.LogStaff = "";

                }

                string[] splitArray = row.Remark.Split('-');

                if (splitArray.Length > 0)
                {
                    the_record.Type = splitArray[0].Trim();
                }
                else
                {
                    the_record.Type = "";
                }

                if (splitArray.Length > 1)
                {
                    the_record.RefType = splitArray[1].Trim();
                }
                else
                {
                    the_record.RefType = "";
                }

                if (splitArray.Length > 2)
                {
                    // Skip the first two elements and combine the rest
                    string resultString = string.Join("-", splitArray.Skip(2));
                    the_record.ReNo = resultString.Trim();
                }
                else
                {
                    the_record.ReNo = "";
                }

                the_record.UserName = row.UserName;

                lists.Add(the_record);
            }
            return lists.ToString();
        }


    }
}