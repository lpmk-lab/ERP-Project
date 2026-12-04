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
    /* Author :  NNH */
    public class Controller_INV_MRItem
    {
        static string AccessProgramCode = "MR";

        /* for get all MR item data */
        public static string GetAllMRItemDataJSON(string mr_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
         
            //Add into Query Statment
            var Query = (from c in dc.INV_MRItemViews
                         where c.MRID == mr_id && c.Active == true
                         select new INV_MRItemView
                         {
                             UnitID = c.UnitID,
                             MRNo = c.MRNo,
                             StationName = c.StationName,
                             MRDate = c.MRDate,
                             MRType = c.MRType,
                             MRItemID = c.MRItemID,
                             ItemName = c.ItemName,
                             ItemID = c.ItemID,
                             MRID = c.MRID,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             ItemNo = c.ItemNo,
                             RequestQty = c.RequestQty,
                             IssueQty = c.IssueQty,
                             CreatedByCode = c.CreatedByCode,
                             TotalRemainQty = c.TotalRemainQty,
                             RemainQty = c.RemainQty,
                             Remark = c.Remark,
                             UomLabel = c.UomLabel,
                             CreatedOn = c.CreatedOn

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.UnitID = row.UnitID;
                the_record.MRNo = row.MRNo;
                the_record.StationName = row.StationName;
                the_record.MRDate = row.MRDate;
                the_record.MRType = row.MRType;
                the_record.MRItemID = row.MRItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemID = row.ItemID;
                the_record.MRID = row.MRID;
                the_record.CreatedOn = row.CreatedOn;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.ItemNo = row.ItemNo;
                the_record.RequestQty = row.RequestQty;
                the_record.IssueQty = row.IssueQty;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.TotalRemainQty = row.TotalRemainQty;
                the_record.RemainQty = row.RemainQty;
                the_record.Remark = row.Remark;
                the_record.UomLabel = row.UomLabel;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        /* for get one MR item */
        public static INV_MRItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_MRItemViews where c.MRItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete MR item*/
        public static string DeleteMRItem(string mritem_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_MRItem schedule = new INV_MRItem();
                schedule = (from c in dc.INV_MRItems where c.MRItemID == mritem_id && c.Active == true select c).FirstOrDefault();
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

        /* for save MR item */
        public static string SaveMRItem(string mritem_id, string user_id, string mr_id, string generic_id, string item_id, string request_qty, string unit, string issue_qty, string remain_qty, string total_remain, string remark, string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
               
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_MRItem the_record = new INV_MRItem();
                INV_MRItem check_name = new INV_MRItem();

                if (mritem_id == "" || mritem_id == null)
                {
                    INV_MRItem old_item = (from c in dc.INV_MRItems where c.ItemID == item_id && c.MRID == mr_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");

                    {
                        the_record = new INV_MRItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            MRItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_MRItems.InsertOnSubmit(the_record);
                        mritem_id = the_record.MRItemID;
                    }
                    ////check_name = (from c in dc.INV_MRItems where c.UomLabel == uom_label && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_MRItems where c.MRItemID == mritem_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
             
                //Customer Name Change
                decimal rq = 0;
                decimal.TryParse(request_qty, out rq);
                decimal iq = 0;
                decimal.TryParse(issue_qty, out iq);
                decimal remain = 0;
                decimal.TryParse(remain_qty, out remain);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.UnitID = unit;
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.MRID = mr_id;
                the_record.RequestQty = rq;
                the_record.GenericID = generic_id;

                the_record.IssueQty = iq;

                decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == unit
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                string total_issue = (Convert.ToDecimal(iq) * uom_conversion).ToString();
                string total_qty = (Convert.ToDecimal(rq) * uom_conversion).ToString();

                the_record.TotalRemainQty = Convert.ToDecimal(total_qty) - Convert.ToDecimal(total_issue);
                the_record.RemainQty = rq - iq;
                the_record.Remark = remark == "undefined" ? " " : remark;

                #region update the log for UOM

                INV_MRItem log_obj = dc.GetChangeSet().Updates.OfType<INV_MRItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_MRItems.GetModifiedMembers(log_obj).ToList(), mritem_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                //Store Issue Update for Same MR
                List<INV_StoreIssueView> storeIssue = (from c in dc.INV_StoreIssueViews where c.Active == true && c.MRID == mr_id select c).ToList();
                if (storeIssue.Count > 0)
                {
                    decimal totalIssue = 0;
                    foreach (INV_StoreIssueView a in storeIssue)
                    {
                        var storeIssueItem = (from c in dc.INV_StoreIssueItems where c.Active == true && c.IssueID == a.IssueID && c.ItemID == item_id select c.IssuedQty).Sum();
                        totalIssue = Convert.ToDecimal(totalIssue + storeIssueItem);
                    }
                    the_record.IssueQty = totalIssue;
                    the_record.RemainQty = the_record.RequestQty - totalIssue;
                    dc.SubmitChanges();
                }




                return "Success~" + the_record.MRItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
              
    }
}