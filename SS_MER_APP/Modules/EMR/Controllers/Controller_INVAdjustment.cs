using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web.Script.Serialization;
namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INVAdjustment
    {
        private static readonly string AccessProgramCode = "ADUSTMENT";

        /* for get all stock in adjustment  */
        public static string GetAllAdjustmentJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return "Error : You don't have permission to view this record.";
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<INV_AdjustmentView> Query = (from c in dc.INV_AdjustmentViews
                                              where c.Active == true
                                              &&
                                                 (((search_period == "true" && c.AdjustmentDate.Date >= from_date_search.Date && c.AdjustmentDate.Date
                                                   <= to_date_search.Date)
                                              || (search_period == "false" && c.AdjustmentDate.Date == from_date_search.Date)))
                                              select c).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (INV_AdjustmentView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.AdjustmentID = row.AdjustmentID;
                the_record.AdjustmentNo = row.AdjustmentNo;
                the_record.AdjustmentDate = row.AdjustmentDate;
                the_record.LocationName = row.LocationName;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one stock adjustment data */
        public static INV_AdjustmentView GetAdjustmentDetail(string adjustment_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return null;
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_AdjustmentView st = (from c in dc.INV_AdjustmentViews where c.AdjustmentID == adjustment_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        /* for delete stock adjustment*/
        public static string DeleteAdjustment(string adjustment_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return "Error : You don't have permission to delete this record";
                }

                INV_Adjustment schedule = new INV_Adjustment();
                schedule = (from c in dc.INV_Adjustments where c.AdjustmentID == adjustment_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();

                List<INV_AdjustmentItem> adj_items = (from c in dc.INV_AdjustmentItems where c.AdjustmentID == adjustment_id select c).ToList();
                List<string> stock_adj_item_ids = (from c in adj_items select c.AdjustmentItemID).ToList();
                dc.INV_AdjustmentItems.DeleteAllOnSubmit(adj_items);
                List<INV_StockFlow> st_flow = (from c in dc.INV_StockFlows where c.RefNo== schedule.AdjustmentNo select c).ToList();
                dc.INV_StockFlows.DeleteAllOnSubmit(st_flow);

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save stock adjustment */
        public static string SaveAdjustment(
           string adjustment_id,
           string user_id,
           string adjustment_no,
           string adjustment_on,
           string location_id,
           string remark,
           string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_Adjustment the_record = new INV_Adjustment();

                if (adjustment_id == "" || adjustment_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        return " Error : You don't have permission to create record";
                    }

                    {
                        the_record = new INV_Adjustment()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            AdjustmentID = Guid.NewGuid().ToString(),
                            AdjustmentNo = Controller_RunningNo.GetNewRunningCode("AdjustmentNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_Adjustments.InsertOnSubmit(the_record);
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return " Error : You don't have permission to update this record";
                    }

                    the_record = (from c in dc.INV_Adjustments where c.AdjustmentID == adjustment_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Remark = remark.Replace("%27", "'");
                DateTime adjustment_date = DateTime.Today;
                DateTime.TryParseExact(adjustment_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out adjustment_date);
                if (adjustment_date.Year < 2000)
                {
                    adjustment_date = DateTime.Now;
                }

                the_record.AdjustmentDate = adjustment_date;
                the_record.LocationID = location_id;


                #region update the log for Stock In

                INV_Adjustment log_obj = dc.GetChangeSet().Updates.OfType<INV_Adjustment>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_Adjustments.GetModifiedMembers(log_obj).ToList(), adjustment_id, user_id,"Adjustment- " + the_record.AdjustmentNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                if (adjustment_id == "")
                {
                    adjustment_id = the_record.AdjustmentID;
                    adjustment_no = the_record.AdjustmentNo;
                    do_generate_new_adjustment_list(adjustment_id, user_id, location_id);
                }

                return "Success~" + the_record.AdjustmentID + "~" + the_record.AdjustmentNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for new adjustment list */
        private static void do_generate_new_adjustment_list(string adjustment_id, string user_id, string selected_location_id)
        {
            if (adjustment_id == "")
            {
                return;
            }

            LINQ_INVDataContext dc_st = new LINQ_INVDataContext();
            try
            {
                List<INV_Stock_Flow_Summary_By_ItemResult> the_item_list = dc_st.INV_Stock_Flow_Summary_By_Item(
               DateTime.Now, DateTime.Now, "", selected_location_id, "").ToList();
                the_item_list = (from c in the_item_list
                                 //where
                          //c.isStockCount == false
                                 select c).ToList();
                List<INV_AdjustmentItem> the_adjustment_items = new List<INV_AdjustmentItem>();
                foreach (INV_Stock_Flow_Summary_By_ItemResult item in the_item_list)
                {
                    the_adjustment_items.Add(new INV_AdjustmentItem()
                    {
                        CreatedBy = user_id,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ActualQty = item.Opening + item.inqty - item.outQty,
                        AdjustmentID = adjustment_id,
                        AdjustmentItemID = Guid.NewGuid().ToString(),
                        AdjustQty = 0,
                        ItemID = item.ItemID,
                        LastAction = Guid.NewGuid().ToString(),
                        ModifiedBy = user_id,
                        ModifiedOn = DateTime.Now,
                        SystemQty = item.Opening + item.inqty - item.outQty,
                    });
                }
                dc_st.INV_AdjustmentItems.InsertAllOnSubmit(the_adjustment_items);
                dc_st.SubmitChanges();
            }catch(Exception ex)
            {
                throw ex;
            }
        }

        /* for load adjustment item*/
        public static string Load_Adjustment_item_list(string adjustment_id, string show_adjusted_stock)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<INV_AdjustmentItemView> Query = (from c in dc.INV_AdjustmentItemViews
                                                  where c.AdjustmentID == adjustment_id && c.Active == true
                                                  //&& c.isCheckExpire==false && c.isStockCount==false
                                                  //&& ((show_adjusted_stock == "false") || (show_adjusted_stock == "true" && c.AdjustQty != 0))
                                                  select new INV_AdjustmentItemView
                                                  {
                                                      AdjustmentItemID = c.AdjustmentItemID,
                                                      ItemID = c.ItemID,
                                                      AdjustmentID = c.AdjustmentID,
                                                      AdjustmentNo = c.AdjustmentNo,
                                                      ItemName = c.ItemName,
                                                      ItemGroupName = c.ItemGroupName,
                                                      AdjustmentDate = c.AdjustmentDate,
                                                      ActualQty = c.ActualQty,
                                                      SystemQty = c.SystemQty,
                                                      AdjustQty = c.AdjustQty,
                                                      ItemNo = c.ItemNo,
                                                      Remark = c.Remark
                                                  }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for stock adjustment advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return " Error : You don't have permission to view this record";
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_Adjustments
                                        where
                       (
                        c.AdjustmentNo.Contains(search_text)
                      || c.Remark.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.AdjustmentID).ToList();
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