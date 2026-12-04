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
    /* Author :  NNH */
    public class Controller_EMRItemBarcode
    {
        static string AccessProgramCode = "MASTER";
        
        /* for get all Item Barcode */
        public static List<EMR_ItemBarcodeView> GetAllBarcode(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemBarcodeViews
                    where c.Active == true
                    orderby c.BarcodeNo ascending
                    select c).ToList();
        }

        public static string GetAllBarcodeDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemBarcodeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_ItemBarcodeView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             BarcodeNo = c.BarcodeNo,
                             ItemBarcodeID = c.ItemBarcodeID,
                             UOMID = c.UOMID,
                             UomLabel = c.UomLabel,
                             Remark = c.Remark,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
 
public static string GetAllBarcodeBytext(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
            return "";

        using (LINQ_MasterDataContext dc = new LINQ_MasterDataContext())
        {
            // Join Barcode View and Item View in ONE query execution
          var result = (from b in dc.EMR_ItemBarcodeViews
                          join i in dc.EMR_ItemVIews on b.ItemID equals i.ItemID
                          where b.Active == true
                             && (b.BarcodeNo == text )
                             
                             && i.Active == true
                          orderby b.CreatedOn ascending
                          select new
                          {
                              i.ItemID,
                              i.ItemNo,
                              i.ItemName,
                              i.ManualCode,
                              i.ItemGroupID,
                              i.ItemGroupName,
                              i.GenericID,
                              i.GenericName,
                              i.SupplierID,
                              i.SupplierName,
                              i.Status,
                              i.InventUOMID,
                              i.UomLabel,
                              i.BrandName,
                              i.ItemSupplierName,
                              i.DefaultItemPrice,
                              i.WarningLevelQuantity,
                              i.Remark,
                              i.UOMCombineLabels,
                              i.UOMCombineIDs,
                              i.ShortCode,
                              i.ShowSeq,
                              i.isMaterial,
                              i.isStockCount,
                              i.isCheckExpire,

                              // Barcode specific fields mapping
                              selectedUomId = b.UOMID,
                              selectedUomLable = b.UomLabel
                          }).FirstOrDefault();

            if (result == null)
            {
                     result = (from b in dc.EMR_ItemUOMs
                                  join i in dc.EMR_ItemVIews on b.ItemID equals i.ItemID
                                  where b.Active == true
                                     && ( i.ShortCode == text)

                                     && i.Active == true
                                  orderby b.ShowSeq 
                                  select new
                                  {
                                      i.ItemID,
                                      i.ItemNo,
                                      i.ItemName,
                                      i.ManualCode,
                                      i.ItemGroupID,
                                      i.ItemGroupName,
                                      i.GenericID,
                                      i.GenericName,
                                      i.SupplierID,
                                      i.SupplierName,
                                      i.Status,
                                      i.InventUOMID,
                                      i.UomLabel,
                                      i.BrandName,
                                      i.ItemSupplierName,
                                      i.DefaultItemPrice,
                                      i.WarningLevelQuantity,
                                      i.Remark,
                                      i.UOMCombineLabels,
                                      i.UOMCombineIDs,
                                      i.ShortCode,
                                      i.ShowSeq,
                                      i.isMaterial,
                                      i.isStockCount,
                                      i.isCheckExpire,

                                      // Barcode specific fields mapping
                                      selectedUomId = b.ItemUOMID,
                                      selectedUomLable = b.UomLabel
                                  }).FirstOrDefault();
                    return JsonConvert.SerializeObject(new[] { result });
                }

            // Returns a JSON array string matching your client-side expectation
            return JsonConvert.SerializeObject(new[] { result });
        }
    }

    public static string GetAllBarcodeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemBarcodeViews
                         where c.Active == true
                         orderby c.BarcodeNo descending
                         select new EMR_ItemBarcodeView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             BarcodeNo = c.BarcodeNo,
                             ItemBarcodeID = c.ItemBarcodeID,
                             UOMID = c.UOMID,
                             Remark = c.Remark,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllbarcodeDataJSONbyUOMID(string uom_id, string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ItemBarcodeViews
                         where c.Active == true && c.ItemID == item_id
                         orderby c.CreatedOn descending
                         select new EMR_ItemBarcodeView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             BarcodeNo = c.BarcodeNo,
                             ItemBarcodeID = c.ItemBarcodeID,
                             UomLabel = c.UomLabel,
                             UOMID = c.UOMID,
                             Remark = c.Remark,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        /* for get one Item Barcode */
        public static EMR_ItemBarcodeView GetlBarcode(string barcode_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemBarcodeViews where c.ItemBarcodeID == barcode_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Item Barcode */
        public static string DeleteBarcode(string barcode_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                EMR_ItemBarcode schedule = new EMR_ItemBarcode();
                schedule = (from c in dc.EMR_ItemBarcodes where c.ItemBarcodeID == barcode_id && c.Active == true select c).FirstOrDefault();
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

        /* for save Item Barcode */
        public static string SaveBarcode(string barcode_id, string user_id, string item_id, string barcode_no, string uom_id, string remark, string status, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_ItemBarcode the_record = new EMR_ItemBarcode();
                EMR_ItemBarcode check_name = new EMR_ItemBarcode();

                EMR_ItemBarcode old_item = (from c in dc.EMR_ItemBarcodes where  c.ItemID == item_id && c.UOMID == uom_id && c.ItemBarcodeID!=barcode_id && c.Active == true select c).FirstOrDefault();
                if (old_item != null) throw new Exception("Duplicate UOM, Please check!");
                EMR_ItemBarcode old_item_barcodecheck = (from c in dc.EMR_ItemBarcodes where c.ItemID == item_id && c.BarcodeNo == barcode_no && c.ItemBarcodeID != barcode_id && c.Active == true select c).FirstOrDefault();
                if (old_item_barcodecheck != null) throw new Exception("Duplicate Barcode, Please check!");
                


                if (barcode_id == "" || barcode_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new EMR_ItemBarcode()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemBarcodeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ItemBarcodes.InsertOnSubmit(the_record);
                        barcode_id = the_record.ItemBarcodeID;
                    }
                    check_name = (from c in dc.EMR_ItemBarcodes where c.BarcodeNo == barcode_no && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.EMR_ItemBarcodes where c.ItemBarcodeID == barcode_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                
                }

                //Customer Name Change
              
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.BarcodeNo = barcode_no;
                the_record.UOMID = uom_id;
                the_record.Remark = remark == "undefined" ? "" : remark;
                the_record.Status = status=="undefined" ? "Active" : status;

                #region update the log for Brand

                EMR_ItemBarcode log_obj = dc.GetChangeSet().Updates.OfType<EMR_ItemBarcode>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ItemBarcodes.GetModifiedMembers(log_obj).ToList(), barcode_id, user_id, "Item Barcode- " + the_record.BarcodeNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ItemBarcodeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for item barcode single search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_ItemBarcodeViews
                                        where
                       (
                        c.BarcodeNo.Contains(search_text)
                    
      
                      || c.Remark.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemBarcodeID).ToList();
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