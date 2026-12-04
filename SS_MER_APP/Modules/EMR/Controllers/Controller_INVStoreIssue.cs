using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INVStoreIssue
    {
        static string AccessProgramCode = "ISSUE";

        /* for get all store issue data*/
        public static string GetAllIssueJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.INV_StoreIssueViews
                         where
                            (((search_period == "true" && c.IssueOn.Value.Date >= from_date_search.Date && c.IssueOn.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.IssueOn.Value.Date == from_date_search.Date)))
                        && c.Active == true
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IssueID = row.IssueID;
                the_record.IssueNo = row.IssueNo;
                the_record.MRNo = row.MRNo;
                the_record.IssueOn = row.IssueOn;
                the_record.IssuePersonName = row.IssuePersonName;
                the_record.LocationName = row.LocationName;
                the_record.StationName = row.StationName;
                the_record.Remark = row.Remark;
                if (row.IssueStatus == "New")
                {
                    the_record.IssueStatus = "   " + row.IssueStatus;
                }
                else if (row.IssueStatus == "Issued")
                {
                    the_record.IssueStatus = " " + row.IssueStatus;
                }
                else
                    the_record.IssueStatus = row.IssueStatus;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one sore issue data */
        public static INV_StoreIssueView GetIssueDetail(string issue_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_StoreIssueView st = (from c in dc.INV_StoreIssueViews where c.IssueID == issue_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        /* for delete store issue */
        public static string DeleteIssue(string issue_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_StoreIssue schedule = new INV_StoreIssue();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();

                List<INV_StoreIssueItem> record = (from c in dc.INV_StoreIssueItems where c.IssueID == issue_id && c.Active == true select c).ToList();
                foreach (INV_StoreIssueItem a in record)
                {
                    List<INV_MRItem> the_MR_record = (from c in dc.INV_MRItems where c.MRItemID == a.RefID select c).ToList();
                    foreach (INV_MRItem b in the_MR_record)
                    {
                        List<INV_StoreIssueItemView> the_record_view = (from c in dc.INV_StoreIssueItemViews where c.MRID == b.MRID && c.IssueID == a.IssueID select c).ToList();
                        decimal totalIssue = 0;
                        foreach (INV_StoreIssueItemView d in the_record_view)
                        {
                            var storeIssueItem = (from c in dc.INV_StoreIssueItems where c.Active == true && c.RefID == b.MRItemID && c.IssueItemID == d.IssueItemID select c.IssuedQty).Sum();
                            totalIssue = Convert.ToDecimal(totalIssue + storeIssueItem);
                        }
                        var MRIssue = Convert.ToDecimal(b.IssueQty) - totalIssue;
                        b.IssueQty = MRIssue;
                        b.RemainQty = b.RequestQty - MRIssue;

                        decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                                   where c.Active == true && c.FromUOM == b.UnitID
                                                   orderby c.Conversion descending
                                                   select c.Conversion).FirstOrDefault();
                        uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                        b.TotalRemainQty = (b.RequestQty - MRIssue) * uom_conversion;    
                    }
                }
                dc.SubmitChanges();


                schedule = (from c in dc.INV_StoreIssues where c.IssueID == issue_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                if (schedule != null)
                {
                    List<INV_StoreIssueItem> items = (from c in dc.INV_StoreIssueItems where c.IssueID == issue_id && c.Active == true select c).ToList();
                    if (items != null)
                    {
                        foreach (INV_StoreIssueItem row in items)
                        {
                            row.Active = false;
                            row.ModifiedBy = RequestID;
                            row.ModifiedOn = DateTime.Now;

                        }
                        dc.SubmitChanges();
                    }
                    schedule.Active = false;
                    schedule.ModifiedOn = DateTime.Now;
                    schedule.ModifiedBy = user_id;
                    schedule.LastAction = Guid.NewGuid().ToString();
                }            
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                

                
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for reset store issue qty to zero */
        public static string ResetIssueItemAndMrItem(string issue_id, string Issue_item_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";
                INV_StoreIssueItem IssueItem = new INV_StoreIssueItem();
                IssueItem = (from c in dc.INV_StoreIssueItems where c.IssueItemID == Issue_item_id && c.Active == true select c).FirstOrDefault();
                if (IssueItem == null)
                    return "Error~We can't find";

                IssueItem.ModifiedBy = RequestID;
                IssueItem.ModifiedOn = DateTime.Now;
                IssueItem.LastAction = RequestID;

                INV_StoreIssue issue = new INV_StoreIssue();
                issue = (from c in dc.INV_StoreIssues where c.IssueID == issue_id && c.Active == true select c).FirstOrDefault();
                if (issue_id == null)
                    return "Error~We can't find";

                INV_MRItem Mr_item = new INV_MRItem();
                Mr_item = (from c in dc.INV_MRItems where c.ItemID == IssueItem.ItemID && c.MRID == issue.MRID && c.Active == true select c).FirstOrDefault();
                Mr_item.ModifiedBy = RequestID;
                Mr_item.ModifiedOn = DateTime.Now;
                Mr_item.LastAction = RequestID;
                Mr_item.IssueQty -= IssueItem.IssuedQty;
                Mr_item.RemainQty += IssueItem.IssuedQty;
                IssueItem.IssuedQty = 0;
                IssueItem.TotalIssueQty = 0;
                decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == IssueItem.UnitID
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                Mr_item.TotalRemainQty = (Mr_item.RemainQty + IssueItem.IssuedQty) * uom_conversion;
                dc.SubmitChanges();
                string stock_request = Controller_StockRequest.update_stock_request("material request", Mr_item.MRID);
                if (stock_request != "Success") throw new Exception("Inventory Stock Request Error.");

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save store issue */
        public static string SaveIssue(
           string issue_id,
           string user_id,
           string issue_no,
           string mr_id,
           string issue_on,
           string status,
           string issue_by,
           string location_id,
           string station,
           string remark,
           string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StoreIssue the_record = new INV_StoreIssue();

                if (issue_id == "" || issue_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_StoreIssue()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IssueID = Guid.NewGuid().ToString(),
                            IssueNo = Controller_RunningNo.GetNewRunningCode("IssueNo", user_id),
                            MRID = mr_id,
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_StoreIssues.InsertOnSubmit(the_record);
                        issue_id = the_record.IssueID;

                        decimal bal = 0;
                        List<INV_MRItem> mr_item_list = (from c in dc.INV_MRItems where c.MRID == mr_id && c.Active == true && c.RemainQty > 0 select c).ToList();
                        foreach (INV_MRItem item in mr_item_list)
                        {

                            INV_Stock_Flow_Summary_By_ItemResult the_item_balance = dc.INV_Stock_Flow_Summary_By_Item(DateTime.Today, DateTime.Today,
                      item.ItemID, location_id, "").FirstOrDefault();
                            if (the_item_balance != null)
                            {
                                bal = the_item_balance.Closing;
                            }

                            INV_StoreIssueItem issue_item = new INV_StoreIssueItem();

                            issue_item.IssueItemID = Guid.NewGuid().ToString();
                            issue_item.RefID = item.MRItemID;
                            issue_item.ItemID = item.ItemID;
                            issue_item.IssueID = the_record.IssueID;
                            issue_item.IssuedQty = 0;
                            issue_item.TotalIssueQty = 0;
                            issue_item.DefaultUnitQty = 1;

                            issue_item.IssueBarcodes = "";
                            issue_item.IssuedUOM = "";
                            issue_item.LocationID = the_record.LocationID;
                            issue_item.GenericID = item.GenericID;
                            issue_item.UnitID = item.UnitID;
                            issue_item.IssueRemarks = "";
                            issue_item.CreatedBy = user_id;
                            issue_item.Active = true;
                            issue_item.CreatedOn = DateTime.Now;
                            issue_item.ModifiedBy = user_id;
                            issue_item.ModifiedOn = DateTime.Now;
                            issue_item.LastAction = user_id;
                            issue_item.StockInHand = bal;

                            dc.INV_StoreIssueItems.InsertOnSubmit(issue_item);
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_StoreIssues where c.IssueID == issue_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Remark = remark.Replace("%27", "'");
                the_record.IssueStatus = status;
                DateTime issue_date = DateTime.Today;
                DateTime.TryParseExact(issue_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out issue_date);
                if (issue_date.Year < 2000)
                    issue_date = DateTime.Now;
                the_record.IssueOn = issue_date;
                the_record.LocationID = location_id;
                the_record.StationID = station;
                the_record.IssueBy = user_id;

                var remain = (from c in dc.INV_MRItems where c.MRID == mr_id && c.Active == true orderby c.CreatedOn select c.RemainQty).Sum();

                INV_MR mr = (from c in dc.INV_MRs where c.MRID == the_record.MRID && c.Active == true select c).FirstOrDefault();
                List<INV_StoreIssue> issues = (from c in dc.INV_StoreIssues where c.MRID == the_record.MRID && c.Active == true select c).ToList();

                if (status != "Rejected" && Convert.ToDecimal(remain) > 0)
                {
                    mr.MRStatus = "Partial Issued";
                }
                else if (status != "Rejected" && Convert.ToDecimal(remain) == 0)
                {
                    mr.MRStatus = "Issued";
                }
                else if (status == "Rejected")
                {
                    mr.MRStatus = "Rejected";
                }
                else
                {
                    mr.MRStatus = "Partial Issued";
                }

                #region update the log for Brand

                INV_StoreIssue log_obj = dc.GetChangeSet().Updates.OfType<INV_StoreIssue>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StoreIssues.GetModifiedMembers(log_obj).ToList(), issue_id, user_id, "Store Issue- " + the_record.IssueNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.IssueID + "~" + the_record.IssueNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for store issue advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_StoreIssues
                                        where
                       (
                        c.IssueNo.Contains(search_text)
                         || c.IssueStatus.Contains(search_text)
                      || c.Remark.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.IssueID).ToList();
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