using Newtonsoft.Json;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_INVStockExceptionItem
    {
        static string AccessProgramCode = "EXCEPTION";

        public static string GetAllStockExceptionItemJson(string exception_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            var Query = (from c in dc.INV_StockExceptionItemViews where c.StockExceptionID == exception_id && c.Active==true select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.StockExceptionItemID = row.StockExceptionItemID;
                the_record.StockExceptionID = row.StockExceptionID;
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.QTY = row.QTY;
                the_record.Price = row.Price;
                the_record.Cost = row.Cost;
                the_record.GenericName = row.GenericName;
                the_record.GenericID = row.GenericID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemExpireSave = row.ItemExpireSave;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();

        }



        public static INV_StockExceptionItemView GetStockExceptionItem(string exception_item_id, string RequestID)
        {
            try
            {
           
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this page.");
                INV_StockExceptionItemView the_record = (from c in dc.INV_StockExceptionItemViews where c.StockExceptionItemID == exception_item_id select c).FirstOrDefault();
                return the_record;
            }
            catch (Exception e)
            {
                return null;
            }
        }

        public static string DeleteStockExceptionItem(string exception_item_id, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this page.";
                INV_StockExceptionItem the_record = (from c in dc.INV_StockExceptionItems where c.StockExceptionItemID == exception_item_id select c).FirstOrDefault();
                if (the_record == null) throw new Exception("The record is not found.");
                the_record.Active = false;
                dc.SubmitChanges();
                //Expire Feature
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.StockExceptionItemID, RequestID);

                return "Success~";
            }
            catch (Exception e)
            {
                return "Error~" + e.Message;
            }
        }

        
        public static string SaveStockExceptionItem(string exception_item_id,string exception_id,string generic_id,string item_id, string unit, string qty, string price, string cost,string remark, string RequestID,string itemExpireSavePackage)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StockExceptionItem the_record = new INV_StockExceptionItem();

                if (exception_item_id == "" || exception_item_id == null)
                {
                    INV_StockExceptionItem old_item = (from c in dc.INV_StockExceptionItems where c.ItemID == item_id && c.StockExceptionID == exception_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this page.";
                    {
                        the_record = new INV_StockExceptionItem()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StockExceptionItemID = Guid.NewGuid().ToString(),


                        };
                        dc.INV_StockExceptionItems.InsertOnSubmit(the_record);
                        exception_item_id = the_record.StockExceptionItemID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this page.";

                    the_record = (from c in dc.INV_StockExceptionItems where c.StockExceptionItemID == exception_item_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");

                decimal? uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == unit
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                string total_qty = (Convert.ToDecimal(qty) * uom_conversion).ToString();

                the_record.StockExceptionID = exception_id;
                the_record.GenericID = generic_id;
                the_record.ItemID = item_id;
                the_record.QTY = qty;
                the_record.ItemUOMID = unit;
                the_record.Price = price;
                the_record.Cost = cost;
                the_record.TotalQty = Convert.ToDecimal(total_qty);
                the_record.Remark = remark.Replace("%27", "'");
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.ItemExpireSave = itemExpireSavePackage;

                #region update the log for Stock In

                INV_StockExceptionItem log_obj = dc.GetChangeSet().Updates.OfType<INV_StockExceptionItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StockExceptionItems.GetModifiedMembers(log_obj).ToList(), exception_item_id, RequestID,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                INV_StockException invoice = (from c in dc.INV_StockExceptions where c.StockExceptionID == the_record.StockExceptionID && c.Active == true select c).FirstOrDefault();
                //Expire Feature (Save Expire Out)
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.StockExceptionItemID, RequestID);
                #region expiry Out

                if (itemExpireSavePackage != "[]")
                {

                    List<ExpiryOutObject> parExpiryOuts = JsonConvert.DeserializeObject<List<ExpiryOutObject>>(itemExpireSavePackage);
                    parExpiryOuts = (from c in parExpiryOuts where c.outQty >= 0 select c).ToList();
                    INV_StockException the_exception = (from c in dc.INV_StockExceptions where c.StockExceptionID == the_record.StockExceptionID select c).FirstOrDefault();
                    List<string> ExpiryOutIDs = (from c in parExpiryOuts select c.expireoutID).ToList();
                    //select from db
                    List<INV_ExpireOut> the_out_records = (from c in dc.INV_ExpireOuts where ExpiryOutIDs.Contains(c.ExpireOutID) select c).ToList();
                    foreach (ExpiryOutObject parExpiryOut in parExpiryOuts)
                    {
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
                                LocationID = the_exception.StockExceptionID,
                                RefType = "Exception",
                                RefID = the_record.StockExceptionItemID,

                            };
                            dc.INV_ExpireOuts.InsertOnSubmit(the_out_record);
                        }
                        else
                        {
                            the_out_record = (from c in the_out_records where c.ExpireOutID == parExpiryOut.expireoutID select c).FirstOrDefault();
                        }
                        the_out_record.ExpireInID = parExpiryOut.ExpireInID;
                        the_out_record.OutQty = parExpiryOut.outQty;

                        the_out_record.ModifiedBy = RequestID;
                        the_out_record.ModifiedOn = DateTime.Now;
                        the_out_record.LastAction = Guid.NewGuid().ToString();

                    }
                    dc.SubmitChanges();

                }

                #endregion
                return "Success~" + the_record.StockExceptionItemID;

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
            public DateTime SellingValidateDate { get; set; }
            public int SellingValidateYear { get; set; }
            public int InQty { get; set; }
            public int RemainQty { get; set; }
            public int? outQty { get; set; }
            public string BatchNo { get; set; }
        }
    }
}