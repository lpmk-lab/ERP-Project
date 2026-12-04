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
    public class Controller_INVStoreIssueItem
    {
        static string AccessProgramCode = "ISSUE";

        /* for get all issue item data */
        public static string GetAllIssueItemDataJSON(string issue_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
          
            //Add into Query Statment
            var Query = (from c in dc.INV_StoreIssueItemViews
                         where c.Active == true && c.IssueID == issue_id

                         select new INV_StoreIssueItemView
                         {
                             IssueItemID = c.IssueItemID,
                             ItemName = c.ItemName,
                             ItemID = c.ItemID,
                             IssueID = c.IssueID,
                             MRNo = c.MRNo,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             IssueNo = c.IssueNo,
                             RequestQty = c.RequestQty,
                             RemainQty = c.RemainQty,
                             IssuedQty = c.IssuedQty,
                             RefID = c.RefID,
                             UnitID = c.UnitID,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalIssueQty = c.TotalIssueQty,
                             UomLabel = c.UomLabel,
                             IssuedUOM = c.IssuedUOM,
                             IssueRemarks = c.IssueRemarks,
                             StockInHand = c.StockInHand,
                             ItemNo = c.ItemNo

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.IssueItemID = row.IssueItemID;
                the_record.IssueItemID = row.IssueItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemID = row.ItemID;
                the_record.IssueID = row.IssueID;
                the_record.IssueOn = row.IssueOn;
                the_record.IssueStatus = row.IssueStatus;
                the_record.LocationName = row.LocationName;
                the_record.MRNo = row.MRNo;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.IssueNo = row.IssueNo;
                the_record.RequestQty = row.RequestQty;
                the_record.RemainQty = row.RemainQty;
                the_record.IssuedQty = row.IssuedQty;
                the_record.IssueBarcodes = row.IssueBarcodes;
                the_record.RefID = row.RefID;
                the_record.UnitID = row.UnitID;
                the_record.DefaultUnitQty = row.DefaultUnitQty;
                the_record.TotalIssueQty = row.TotalIssueQty;
                the_record.UomLabel = row.UomLabel;
                the_record.IssuedUOM = row.IssuedUOM;
                the_record.IssueRemarks = row.IssueRemarks;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.StockInHand = row.StockInHand;
                the_record.ItemNo = row.ItemNo;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one issue item */
        public static INV_StoreIssueItemView GetItem(string item_id, string ref_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_StoreIssueItemViews where c.IssueItemID == item_id && c.RefID == ref_id && c.Active == true select c).FirstOrDefault();
        }

        /* for save issue item */
        public static string SaveIssueItem(string issue_item_id, string refId, string user_id, string issue_id, string generic_id, string item_id, string issue_qty, string issue_barcode, string issue_uom, string unit_qty, string total_qty, string remark, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StoreIssueItem the_record = new INV_StoreIssueItem();
                INV_StoreIssueItem check_name = new INV_StoreIssueItem();

                if (issue_item_id == "" || issue_item_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_StoreIssueItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IssueItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_StoreIssueItems.InsertOnSubmit(the_record);
                        issue_item_id = the_record.IssueItemID;
                        refId = the_record.RefID;
                    }
                    ////check_name = (from c in dc.INV_MRItems where c.UomLabel == uom_label && c.Active == true select c).FirstOrDefault();
                }
                //else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_StoreIssueItems where c.IssueItemID == issue_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.IssueID = issue_id;
                the_record.GenericID = generic_id;

                decimal iq = 0;
                decimal.TryParse(issue_qty, out iq);
                decimal defaultqty = 0;
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_issue = 0;
                decimal.TryParse(total_qty, out total_issue);

                the_record.IssuedQty = iq;

                the_record.IssueBarcodes = issue_barcode;
                the_record.IssuedUOM = issue_uom;
                the_record.UnitID = issue_uom;
                the_record.IssueRemarks = remark;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalIssueQty = total_issue;

                #region update the log for UOM

                INV_StoreIssueItem log_obj = dc.GetChangeSet().Updates.OfType<INV_StoreIssueItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StoreIssueItems.GetModifiedMembers(log_obj).ToList(), issue_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
            
                //Controllers.Controller_INV_MRItem.SaveMRItem(the_record_view.RefID,  user_id, the_record_view.MRID, the_record_view.GenericID, the_record_view.ItemID, the_record_view.RequestQty,the_record., string issue_qty, string remain_qty, string total_remain, string remark, string RequestID);
                INV_MRItem the_MR_record = (from c in dc.INV_MRItems where c.MRItemID == the_record.RefID select c).FirstOrDefault();
                List<INV_StoreIssueItemView> the_record_view = (from c in dc.INV_StoreIssueItemViews where c.MRID == the_MR_record.MRID && c.ItemID == item_id && c.IssueItemID== issue_item_id select c).ToList();
                decimal totalIssue = 0;
                foreach (INV_StoreIssueItemView a in the_record_view)
                {
                    var storeIssueItem = (from c in dc.INV_StoreIssueItems where c.Active == true  && c.RefID == the_MR_record.MRItemID && c.ItemID == item_id select c.IssuedQty).Sum();
                    totalIssue = Convert.ToDecimal(totalIssue + storeIssueItem);
                }
                the_MR_record.UnitID = issue_uom;
                the_MR_record.IssueQty = totalIssue;
                the_MR_record.RemainQty = the_MR_record.RequestQty - totalIssue;
             
                decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == issue_uom
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                the_MR_record.TotalRemainQty = (the_MR_record.RequestQty - totalIssue) * uom_conversion;

                dc.SubmitChanges();
                string stock_request = Controller_StockRequest.update_stock_request("material request", the_MR_record.MRID);
                if (stock_request != "Success") throw new Exception("Inventory Stock Request Error.");
                return "Success~" + the_record.IssueItemID;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

     
    }
}