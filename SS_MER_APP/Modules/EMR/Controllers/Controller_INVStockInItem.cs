using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_INVStockInItem
    {
        private static readonly string AccessProgramCode = "STOCK-IN";

        /* for get all stock in item data */
        public static string GetAllStockInItemDataJSON(string stockIn_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Add into Query Statment
            List<INV_StockInItemView> Query = (from c in dc.INV_StockInItemViews
                                               where c.Active == true && c.StockInID == stockIn_id
                                               select new INV_StockInItemView
                                               {
                                                   UnitID = c.UnitID,

                                                   StockInItemID = c.StockInItemID,
                                                   ItemName = c.ItemName,
                                                   GenericID = c.GenericID,
                                                   GenericName = c.GenericName,
                                                   ItemID = c.ItemID,
                                                   StockInID = c.StockInID,
                                                   ItemNo = c.ItemNo,
                                                   InQty = c.InQty,
                                                   DefaultUnitQty = c.DefaultUnitQty,
                                                   CreatedByCode = c.CreatedByCode,
                                                   TotalInQty = c.TotalInQty,
                                                   Remark = c.Remark,
                                                   UomLabel = c.UomLabel,
                                                   Price = c.Price,
                                                   CurrencyExchangeName = c.CurrencyExchangeName,
                                                   CurrencyExchangeCode = c.CurrencyExchangeCode,
                                                   SupplierName = c.SupplierName,
                                                   CountryName = c.CountryName,
                                                   TotalCost = c.TotalCost

                                               }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        /* for get one stock in item */
        public static INV_StockInItemView GetStockInItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return null;
            }

            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            return (from c in dc.INV_StockInItemViews where c.StockInItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete stock in item*/
        public static string DeleteStockInItem(string stockIn_item_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return "Error : You don't have permission to delete this record";
                }

                INV_StockInItem schedule = new INV_StockInItem();
                schedule = (from c in dc.INV_StockInItems where c.StockInItemID == stockIn_item_id && c.Active == true select c).FirstOrDefault();

                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<INV_ExpireIn> expire_data = (from c in dc.INV_ExpireIns where c.RefID == stockIn_item_id && c.Active == true select c).ToList();
                if (expire_data != null)
                {
                    dc.INV_ExpireIns.DeleteAllOnSubmit(expire_data);
                    dc.SubmitChanges();
                }

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save stock in item */
        public static string SaveStockInItem(string stockIn_item_id, string user_id, string stockIn_id, string generic_id, string item_id, string in_qty, string unit, string manufacture_id, string country_id, string unit_qty, string total_qty, string price, string currency, string total_cost, string remark, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
                INV_StockInItem the_record = new INV_StockInItem();
                INV_StockInItem check_name = new INV_StockInItem();

                if (stockIn_item_id == "" || stockIn_item_id == null)
                {
                    INV_StockInItem old_item = (from c in dc.INV_StockInItems where c.ItemID == item_id && c.StockInID ==stockIn_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        return " Error : You don't have permission to create record";
                    }

                    {
                        the_record = new INV_StockInItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StockInItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.INV_StockInItems.InsertOnSubmit(the_record);
                        stockIn_item_id = the_record.StockInItemID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return " Error : You don't have permission to update this record";
                    }

                    the_record = (from c in dc.INV_StockInItems where c.StockInItemID == stockIn_item_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }

                    //#Expire Feature
                    if (the_record.ItemID != item_id)
                    {
                        List<INV_ExpireIn> expire_records = (from c in dc.INV_ExpireIns where c.RefID == the_record.StockInItemID && c.Active == true select c).ToList();
                        foreach (INV_ExpireIn expire_record in expire_records)
                        {
                            expire_record.ItemID = item_id;
                            bool? item = (from c in dc_master.EMR_Items where c.ItemID == item_id && c.Active == true select c.isCheckExpire).FirstOrDefault();
                            if (item == false)
                            {
                                dc.INV_ExpireIns.DeleteOnSubmit(expire_record);
                            }
                            dc.SubmitChanges();
                        }
                    }
                }
                //#end Expire Feature

                //Customer Name Change
                decimal.TryParse(in_qty, out decimal inqty);
                decimal.TryParse(unit_qty, out decimal defaultqty);
                decimal.TryParse(total_qty, out decimal total_in);
                decimal.TryParse(price, out decimal item_price);
                decimal.TryParse(total_cost, out decimal total_amt);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.UnitID = unit;
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.StockInID = stockIn_id;
                the_record.InQty = inqty;
                the_record.GenericID = generic_id;
                the_record.ManufactureID = manufacture_id;
                the_record.CountryID = country_id;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalInQty = total_in;
                the_record.Price = item_price;
                the_record.CurrencyExchangeID = currency;
                the_record.TotalCost = total_amt;
                the_record.Remark = remark == "undefined" ? " " : remark;

                #region update the log for UOM

                INV_StockInItem log_obj = dc.GetChangeSet().Updates.OfType<INV_StockInItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StockInItems.GetModifiedMembers(log_obj).ToList(), stockIn_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }

                #endregion
                dc.SubmitChanges();
                //Controllers.Controller_INVExpireDate.DeleteAllExpireIn(stockIn_item_id);
                //var isSuccess = Controllers.Controller_INVExpireDate.SaveExpireIn("", DateTime.Now.ToString("yyyy/MM/dd"), the_record.TotalInQty.ToString(), stockIn_item_id, RequestID, "stock_in");
                return "Success~" + the_record.StockInItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        #region Excel Import
        public static string ExcelImportAllData(string parExcelRowDatas, string companyid, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                string log = "";
                string stockIn_id = "";
                string location = "";
                string manufacture = "";
                string country = "";
                string[] ExcelRowDatas = parExcelRowDatas.Split('^');

                string message = CheckItemUOMs(ExcelRowDatas);


                foreach (string ExcelRowData in ExcelRowDatas)
                {
                    string[] excelData = ExcelRowData.Split('~');
                    int columnIndex_forItemName = 1;
                    int columnIndex_forGenericName = 2;
                    //int columnIndex_foManifactorName = 3;
                    //int columnIndex_forCountryName = 4;
                    int columnIndex_forLocationCode = 3;
                    int columnIndex_forLocationName = 4;
                    int columnIndex_forQty = 5;
                    int columnIndex_forItemUnit = 6;

                    string manufacture_id = "";
                    string location_id = "";
                    string country_id = "";

                    //#region Upload Manufacture
                    //if (excelData[columnIndex_foManifactorName] != "")
                    //{
                    //    Mst_Manufacturer exit_supplier = (from c in dc.Mst_Manufacturers where c.SupplierName == excelData[columnIndex_foManifactorName] && c.Active == true select c).FirstOrDefault();
                    //    if (exit_supplier == null)
                    //    {
                    //        Mst_Manufacturer upload_data = new Mst_Manufacturer()
                    //        {
                    //            CreatedBy = RequestID,
                    //            CreatedOn = DateTime.Now,
                    //            Active = true,
                    //            SupplierID = Guid.NewGuid().ToString(),
                    //            SupplierCode = Controller_RunningNo.GetNewRunningCode("SupplierCode", RequestID),
                    //            LastAction = Guid.NewGuid().ToString()
                    //        };
                    //        manufacture_id = upload_data.SupplierID;
                    //        upload_data.ModifiedBy = RequestID;
                    //        upload_data.ModifiedOn = DateTime.Now;
                    //        upload_data.LastAction = Guid.NewGuid().ToString();
                    //        upload_data.SupplierName = excelData[columnIndex_foManifactorName];
                    //        upload_data.Email = "";
                    //        upload_data.ContactInfo = "";
                    //        upload_data.ContactPerson = "";
                    //        upload_data.Source = "";
                    //        upload_data.Description = "";
                    //        DateTime date = DateTime.Today;
                    //        upload_data.StartDate = date;
                    //        dc.Mst_Manufacturers.InsertOnSubmit(upload_data);
                    //    }
                    //    else
                    //    {
                    //        manufacture_id = exit_supplier.SupplierID;
                    //    }
                    //}
                    //#endregion

                    //#region Upload Country
                    //if (excelData[columnIndex_forCountryName] != "")
                    //{
                    //    EMR_Country exit_country = (from c in dc_emr.EMR_Countries where c.CountryName == excelData[columnIndex_forCountryName] && c.Active == true select c).FirstOrDefault();
                    //    if (exit_country == null)
                    //    {
                    //        EMR_Country upload_data = new EMR_Country()
                    //        {
                    //            CreatedBy = RequestID,
                    //            CreatedOn = DateTime.Now,
                    //            Active = true,
                    //            CountryID = Guid.NewGuid().ToString(),
                    //            CountryCode = Controller_RunningNo.GetNewRunningCode("CountryCode", RequestID),
                    //            LastAction = Guid.NewGuid().ToString()
                    //        };
                    //        country_id = upload_data.CountryID;
                    //        upload_data.ModifiedBy = RequestID;
                    //        upload_data.ModifiedOn = DateTime.Now;
                    //        upload_data.LastAction = Guid.NewGuid().ToString();
                    //        upload_data.Description = "";
                    //        upload_data.CountryName = excelData[columnIndex_forCountryName];
                    //        dc_emr.EMR_Countries.InsertOnSubmit(upload_data);
                    //    }
                    //    else
                    //    {
                    //        country_id = exit_country.CountryID;
                    //    }
                    //}
                    //#endregion

                    #region Upload Location
                    Mst_Location exit_location = (from c in dc.Mst_Locations where c.LocationName == excelData[columnIndex_forLocationName] && c.Active == true select c).FirstOrDefault();
                    if (exit_location == null)
                    {
                        Mst_Location upload_data = new Mst_Location()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LocationID = Guid.NewGuid().ToString(),
                            LocationCode = excelData[columnIndex_forLocationCode],
                            LastAction = Guid.NewGuid().ToString()
                        };
                        location_id = upload_data.LocationID;
                        upload_data.ModifiedBy = RequestID;
                        upload_data.ModifiedOn = DateTime.Now;
                        upload_data.LastAction = Guid.NewGuid().ToString();
                        upload_data.LocationName = excelData[columnIndex_forLocationName];

                        upload_data.LocationType = "Stock";
                        upload_data.Description = "";
                        upload_data.Status = "";
                        dc.Mst_Locations.InsertOnSubmit(upload_data);

                    }
                    else
                    {
                        location_id = exit_location.LocationID;
                    }

                    #endregion

                    #region Upload Stock In 
                    if (stockIn_id == "" || location != location_id)
                    {
                        INV_StockIn upload_stockIn = new INV_StockIn()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StockInID = Guid.NewGuid().ToString(),
                            StockInNo = Controller_RunningNo.GetNewRunningCode("StockInNo", RequestID),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                        upload_stockIn.ModifiedBy = RequestID;
                        upload_stockIn.ModifiedOn = DateTime.Now;
                        upload_stockIn.LastAction = Guid.NewGuid().ToString();

                        upload_stockIn.Remark = "";
                        upload_stockIn.StockInStatus = "Completed";
                        DateTime stockIn_date = DateTime.Now;
                        upload_stockIn.StockInDate = stockIn_date;
                        upload_stockIn.LocationID = location_id;
                        upload_stockIn.SupplierID = manufacture_id;
                        upload_stockIn.CountryID = country_id;
                        upload_stockIn.InvoiceNo = "";
                        upload_stockIn.RefNo = "";
                        dc_inv.INV_StockIns.InsertOnSubmit(upload_stockIn);
                        dc.SubmitChanges();
                        stockIn_id = upload_stockIn.StockInID;
                    }

                    #endregion



                    #region Upload StockIn Item
                    INV_StockInItem upload_stockIn_data = new INV_StockInItem()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        StockInItemID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString()
                    };
                    decimal? conversion = 1;
                    EMR_Item item = (from c in dc.EMR_Items where c.ItemName == excelData[columnIndex_forItemName] && c.Active == true select c).FirstOrDefault();
                    if (item != null)
                    {
                        EMR_ItemUOM item_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item.ItemID && c.UomLabel == excelData[columnIndex_forItemUnit] && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                        //if (item_uom == null) throw new Exception("Item " + item.ItemName + " unit not match with import unit.");

                        EMR_ItemUOM default_item_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item.ItemID && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                        //if (default_item_uom == null) throw new Exception("Item " + item.ItemName + " unit does not exit.");

                        EMR_ItemUOMConversion item_uom_conv = (from c in dc.EMR_ItemUOMConversions where c.ItemID == item.ItemID && c.Active == true orderby c.Conversion select c).FirstOrDefault();
                        if (item_uom_conv != null)
                        {
                            conversion = item_uom_conv.Conversion;
                        }

                        EMR_ItemPrice itemPrice = (from c in dc.EMR_ItemPrices where c.ItemID == item.ItemID && c.UnitID == item_uom.ItemUOMID && c.Active == true select c).FirstOrDefault();
                        // if (itemPrice == null) itemPrice.Price = iemprice; 

                        EMR_Generic item_generic = (from c in dc_emr.EMR_Generics where c.GenericName == excelData[columnIndex_forGenericName] && c.Active == true orderby c.CreatedOn select c).FirstOrDefault();


                        decimal? uom_conversion = (from c in dc.EMR_ItemUOMConversions
                                                   where c.Active == true && c.FromUOM == item_uom.ItemUOMID
                                                   orderby c.Conversion descending
                                                   select c.Conversion).FirstOrDefault();
                        uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                        decimal defaultqty = Convert.ToDecimal(uom_conversion);

                        decimal.TryParse(excelData[columnIndex_forQty], out decimal inqty);
                        //decimal defaultqty = 0;

                        //if (default_item_uom.UomLabel.ToLower() != excelData[columnIndex_forItemUnit].ToLower())
                        //    decimal.TryParse(conversion.ToString(), out defaultqty);
                        //else
                        //    defaultqty = 1;

                        decimal item_price = 0;
                        if (itemPrice != null)
                        {
                            decimal.TryParse(itemPrice.Price.ToString(), out item_price);
                        }

                        upload_stockIn_data.UnitID = item_uom.ItemUOMID;
                        upload_stockIn_data.ModifiedBy = RequestID;
                        upload_stockIn_data.ModifiedOn = DateTime.Now;
                        upload_stockIn_data.LastAction = Guid.NewGuid().ToString();
                        upload_stockIn_data.ItemID = item.ItemID;
                        upload_stockIn_data.StockInID = stockIn_id;
                        upload_stockIn_data.InQty = inqty;
                        upload_stockIn_data.GenericID = item_generic.GenericID;

                        upload_stockIn_data.DefaultUnitQty = defaultqty;
                        upload_stockIn_data.TotalInQty = inqty * defaultqty;
                        upload_stockIn_data.Price = item_price;
                        upload_stockIn_data.CurrencyExchangeID = "b2162f4c-1b0b-4f94-aef9-51bf95057e22";
                        upload_stockIn_data.TotalCost = inqty * item_price;
                        upload_stockIn_data.Remark = " ";
                        upload_stockIn_data.ManufactureID = manufacture_id;
                        upload_stockIn_data.CountryID = country_id;
                        dc_inv.INV_StockInItems.InsertOnSubmit(upload_stockIn_data);
                        //}                 
                        #endregion

                        dc.SubmitChanges();
                        dc_emr.SubmitChanges();
                        dc_inv.SubmitChanges();
                        location = location_id;
                        manufacture = manufacture_id;
                        country = country_id;
                        string stock_transaction_result = Controller_Stock.update_stock_transaction("stock_in", stockIn_id);
                        if (stock_transaction_result != "Success")
                        {
                            throw new Exception("Inventory Stock Flow Error.");
                        }
                    }
                    
                }

                return log;

            }
            catch (Exception ex)
            {

                return "Error : " + ex.Message;
            }

        }
        #endregion

        public static string CheckItemUOMs(string[] ExcelRowDatas)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            string message = "Success";

            try
            {
                foreach (string ExcelRowData in ExcelRowDatas)
                {
                    string[] excelData = ExcelRowData.Split('~');

                    EMR_Item item = (from c in dc.EMR_Items where c.ItemName == excelData[1] && c.Active == true select c).FirstOrDefault();
                    if (item != null)
                    {
                        EMR_ItemUOM item_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item.ItemID && c.UomLabel.ToLower() == excelData[8].ToLower() && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                        if (item_uom == null)
                        {
                            throw new Exception("Item " + item.ItemName + " unit not match with import unit.");
                        }

                        EMR_ItemUOM default_item_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item.ItemID && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                        if (default_item_uom == null)
                        {
                            throw new Exception("Item " + item.ItemName + " unit does not exit.");
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;
            }

            return message;
        }
    }
}