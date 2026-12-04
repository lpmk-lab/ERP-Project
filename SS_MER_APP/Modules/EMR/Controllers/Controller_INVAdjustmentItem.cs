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
    public class Controller_INVAdjustmentItem
    {
        static string AccessProgramCode = "ADUSTMENT";

        /* for get all stock adjustement item data */
        public static string GetAllAdjustmentItemDataJSON(string adjustment_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
         
            //Add into Query Statment
            var Query = (from c in dc.INV_AdjustmentItemViews
                         where c.Active == true && c.AdjustmentID == adjustment_id
                         select new INV_AdjustmentItemView
                         {

                             AdjustmentItemID = c.AdjustmentItemID,
                             ItemName = c.ItemName,
                             ItemID = c.ItemID,
                             AdjustmentID = c.AdjustmentID,
                             ItemNo = c.ItemNo,
                             ActualQty = c.ActualQty,
                             SystemQty = c.SystemQty,
                             AdjustQty = c.AdjustQty,
                             Remark = c.Remark,
                             UomLabel = c.UomLabel

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for get one stock adjustement item */
        public static INV_AdjustmentItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_AdjustmentItemViews where c.AdjustmentItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete stock adjustement item*/
        public static string DeleteAdjustmentItem(string adjustment_item_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_AdjustmentItem schedule = new INV_AdjustmentItem();
                schedule = (from c in dc.INV_AdjustmentItems where c.AdjustmentItemID == adjustment_item_id && c.Active == true select c).FirstOrDefault();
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

        /* for save stock adjustement item */
        public static string SaveAdjustmentItem(string adjustment_item_id, string user_id, string adjustment_id, string item_id, string actual_qty, string system_qty, string adjust_qty,  string remark, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                INV_AdjustmentItem the_record = new INV_AdjustmentItem();
                INV_AdjustmentItem check_name = new INV_AdjustmentItem();

                if (adjustment_item_id == "" || adjustment_item_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_AdjustmentItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            AdjustmentItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_AdjustmentItems.InsertOnSubmit(the_record);
                        adjustment_item_id = the_record.AdjustmentItemID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_AdjustmentItems where c.AdjustmentItemID == adjustment_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                //Customer Name Change
                decimal actual = 0;
                decimal.TryParse(actual_qty, out actual);
                decimal system = 0;
                decimal.TryParse(system_qty, out system);
                decimal adjust = 0;
                decimal.TryParse(adjust_qty, out adjust);           
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");              
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.AdjustmentID = adjustment_id;
                the_record.ActualQty = actual;

                the_record.SystemQty = system;
                the_record.AdjustQty = actual - system;            
                the_record.Remark = remark == "null" ? " " : remark;

                #region update the log for UOM

                INV_AdjustmentItem log_obj = dc.GetChangeSet().Updates.OfType<INV_AdjustmentItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_AdjustmentItems.GetModifiedMembers(log_obj).ToList(), adjustment_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.AdjustmentItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
     
      
    }
}