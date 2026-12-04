using Newtonsoft.Json;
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
    public class Controller_INVLocationMoveItem
    {
        static string AccessProgramCode = "STOCK-MOVE";
        public static string DeleteLocationMoveItem(string stockMove_item_id, string user_id, string RequestID)
        {
      
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_LocationMoveItem schedule = new INV_LocationMoveItem();
                schedule = (from c in dc.INV_LocationMoveItems where c.LocationMoveItemID == stockMove_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges();
                Controllers.Controller_INVExpireDate.DeleteExpireOut(schedule.LocationMoveItemID, RequestID);
                Controllers.Controller_INVExpireDate.DeleteAllExpireIn(schedule.LocationMoveItemID);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveLocationMoveItem(string stockMove_item_id, string user_id, string locationMove_id, string generic_id, string item_id, string move_qty, string unit, string unit_qty, string total_qty, string remark, string RequestID,string itemExpireSavePackage)
        {

            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_LocationMoveItem the_record = new INV_LocationMoveItem();
                INV_LocationMoveItem check_name = new INV_LocationMoveItem();
                INV_LocationMove invoice = (from c in dc.INV_LocationMoves where c.LocationMoveID == locationMove_id select c).FirstOrDefault();
                if (stockMove_item_id == "" || stockMove_item_id == null)
                {
                    INV_LocationMoveItem old_item = (from c in dc.INV_LocationMoveItems where c.ItemID == item_id && c.LocationMoveID == locationMove_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_LocationMoveItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LocationMoveItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_LocationMoveItems.InsertOnSubmit(the_record);
                        stockMove_item_id = the_record.LocationMoveItemID;
                    }
                    ////check_name = (from c in dc.INV_LocationMoveItems where c.UomLabel == uom_label && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                  
                    the_record = (from c in dc.INV_LocationMoveItems where c.LocationMoveItemID == stockMove_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }
                 // Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                //Customer Name Change
                decimal moveqty = 0;
                decimal.TryParse(move_qty, out moveqty);
                decimal defaultqty = 0;
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_move = 0;
                decimal.TryParse(total_qty, out total_move);
                decimal item_price = 0;
                if (total_qty == "0")
                {
                    throw new Exception("Total item quantity cannot be 0.");
                }
                EMR_ItemUOMConversionView uom = (from c in dc_mst.EMR_ItemUOMConversionViews 
                                                 where (c.fromUOMID == unit || c.toUOMID == unit) && c.Active == true
                                                 select c).FirstOrDefault();

                if (uom != null)
                {
                    decimal uomqty;
                    decimal converted_uomqty;

                    if (uom.fromUOMID == unit)
                    {
                        uomqty = Convert.ToDecimal(uom.Conversion);
                    }
                    else if (uom.toUOMID == unit)
                    {
                        uomqty = 1 ;
                    }
                    else
                    {
                        throw new Exception("Invalid unit for conversion.");
                    }

                    converted_uomqty = uomqty * moveqty;

                    if (uomqty != defaultqty)
                    {
                        throw new Exception("Please make sure default quantity is right.");
                    }
                    else if (converted_uomqty != total_move)
                    {
                        throw new Exception("Sorry. Total Quantity of the item is not correct according to UOM conversion of the item.");
                    }
                }

                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.UnitID = unit;
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.LocationMoveID = locationMove_id;
                the_record.GenericID = generic_id;
                the_record.MoveQuantity = moveqty;

                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalMoveQty = total_move;
                the_record.Remark = remark == "undefined" ? " " : remark;

                the_record.ItemExpireSave = itemExpireSavePackage;

                #region update the log for UOM

                INV_LocationMoveItem log_obj = dc.GetChangeSet().Updates.OfType<INV_LocationMoveItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_LocationMoveItems.GetModifiedMembers(log_obj).ToList(), stockMove_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                //Expire Feature (Save Expire Out)
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.LocationMoveItemID, RequestID);
                Controllers.Controller_INVExpireDate.DeleteAllExpireIn(the_record.LocationMoveItemID);

                #region expiry Out

                if (itemExpireSavePackage != "[]")
                {

                    List<ExpiryOutObject> parExpiryOuts = JsonConvert.DeserializeObject<List<ExpiryOutObject>>(itemExpireSavePackage);
                    parExpiryOuts = (from c in parExpiryOuts where c.OutQty >= 0 select c).ToList();
                    INV_LocationMove the_move = (from c in dc.INV_LocationMoves where c.LocationMoveID == the_record.LocationMoveID select c).FirstOrDefault();
                    List<string> ExpiryOutIDs = (from c in parExpiryOuts select c.expireoutID).ToList();
                    //select from db
                    List<INV_ExpireOut> the_out_records = (from c in dc.INV_ExpireOuts where ExpiryOutIDs.Contains(c.ExpireOutID) select c).ToList();
                    foreach (ExpiryOutObject parExpiryOut in parExpiryOuts)
                    {
                        #region Out Transaction
                        INV_ExpireOut the_out_record = new INV_ExpireOut();
                        if (parExpiryOut.expireoutID == null || parExpiryOut.expireoutID == "")
                        {
                            the_out_record = new INV_ExpireOut()
                            {
                                ExpireOutID = Guid.NewGuid().ToString(),
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemID = the_record.ItemID,
                                LocationID = the_move.LocationIDFrom,
                                RefType = "Transfer",
                                RefID = the_record.LocationMoveItemID,

                            };
                            dc.INV_ExpireOuts.InsertOnSubmit(the_out_record);
                        }
                        else
                        {
                            the_out_record = (from c in the_out_records where c.ExpireOutID == parExpiryOut.expireoutID select c).FirstOrDefault();
                        }
                        the_out_record.ExpireInID = parExpiryOut.ExpireInID;
                        the_out_record.OutQty = parExpiryOut.OutQty;
                        the_out_record.ModifiedBy = RequestID;
                        the_out_record.ModifiedOn = DateTime.Now;
                        the_out_record.LastAction = Guid.NewGuid().ToString();

                        #endregion
                        //INV_ExpireIn the_in_record_old = (from c in dc.INV_ExpireIns where c.ExpireInID == the_out_record.ExpireInID select c).FirstOrDefault();
                        //if (the_in_record_old != null)
                        //{
                        //    if (the_in_record_old.TotalOutQty != null)
                        //    {
                        //        the_in_record_old.TotalOutQty += parExpiryOut.OutQty;
                        //    }
                        //    else
                        //    {
                        //        the_in_record_old.TotalOutQty = parExpiryOut.OutQty;
                        //    }
                        //}
                        #region In Transaction
                        //Expiry IN id is same as Expiry out id in transfer records
                        INV_ExpireIn the_in_record = (from c in dc.INV_ExpireIns where c.ExpireInID == the_out_record.ExpireOutID select c).FirstOrDefault();
                        if (the_in_record == null)
                        {
                            the_in_record = new INV_ExpireIn()
                            {
                                ExpireInID = the_out_record.ExpireOutID,// Give same id as Expire In
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemID = the_record.ItemID,
                                LocationID = the_move.LocationIDTo,
                                RefType = "Transfer",
                                RefID = the_record.LocationMoveItemID,
                                TotalOutQty = 0,
                                ExpireDate = parExpiryOut.ExpireDate,
                               
                                BatchNo = parExpiryOut.BatchNo,
                            };
                            dc.INV_ExpireIns.InsertOnSubmit(the_in_record);
                        }
                        the_in_record.InQty = parExpiryOut.OutQty;
                        the_in_record.ModifiedBy = RequestID;
                        the_in_record.ModifiedOn = DateTime.Now;
                        the_in_record.LastAction = Guid.NewGuid().ToString();
                        #endregion 
                    }
                    dc.SubmitChanges();
                }

                #endregion

                return "Success~" + the_record.LocationMoveItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public class ExpiryOutObject
        {
            //ExpireInID:'', ExpireDate: '01-01-2022', InQty: 2, BatchNo: "2000B" },
            public string expireoutID { get; set; }
            public string ExpireInID { get; set; }
            public DateTime ExpireDate { get; set; }
            public int InQty { get; set; }
            public int RemainQty { get; set; }
            public int? OutQty { get; set; }
            public string BatchNo { get; set; }
        }
        public static INV_LocationMoveItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception(" Error : You don't have permission to view this record");
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_LocationMoveItemViews where c.LocationMoveItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        public static string GetAllLocationMoveItemDataJSON(string locationMove_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();         
            //Add into Query Statment
            var Query = (from c in dc.INV_LocationMoveItemViews
                         where  c.LocationMoveID == locationMove_id && c.Active == true
                         select new INV_LocationMoveItemView
                         {
                             UnitID = c.UnitID,

                             LocationMoveItemID = c.LocationMoveItemID,
                             ItemName = c.ItemName,
                             ItemID = c.ItemID,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             LocationMoveID = c.LocationMoveID,
                             ItemNo = c.ItemNo,
                             MoveQuantity = c.MoveQuantity,
                             DefaultUnitQty = c.DefaultUnitQty,
                             CreatedByCode = c.CreatedByCode,
                             TotalMoveQty = c.TotalMoveQty,
                             Remark = c.Remark,
                             CreatedOn=c.CreatedOn,
                             UomLabel = c.UomLabel,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
    }
}