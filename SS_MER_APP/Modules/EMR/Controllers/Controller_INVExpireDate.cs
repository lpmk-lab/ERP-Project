using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_INVExpireDate
    {
        public static string GetAllExpierInItemDataJSON(string ref_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Add into Query Statment
            List<INV_ExpireInView> Query = (from c in dc.INV_ExpireInViews
                                            where c.Active == true && c.RefID == ref_id
                                            select new INV_ExpireInView
                                            {
                                                ExpireInID = c.ExpireInID,
                                                ExpireDate = c.ExpireDate,
                                                ItemName = c.ItemName,
                                                BatchNo = c.BatchNo,
                                                InQty = c.InQty
                                            }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (INV_ExpireInView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ExpireInID = row.ExpireInID;
                the_record.ExpireDate = row.ExpireDate;
                the_record.ItemName = row.ItemName;
                the_record.InQty = row.InQty;
                the_record.BatchNo = row.BatchNo;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static void GenerateExpireInBatchNo(string ref_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Add into Query Statment
            int count = 1;
            List<INV_StoreReceiptItemView> storeReceiptItems = (from c in dc.INV_StoreReceiptItemViews where c.Active == true && c.ReceiptID == ref_id && c.isCheckExpire==true select c).ToList();

            foreach(INV_StoreReceiptItemView storeReceiptItem in storeReceiptItems)
            {
                string LocationFirstName = storeReceiptItem.LocationName.Substring(0, 2);
                string ReceiptNo = storeReceiptItem.ReceiptNo.Substring(4, 5);
                List<INV_ExpireIn> INV_ExpireIns = (from c in dc.INV_ExpireIns where c.Active == true && c.RefID == storeReceiptItem.ReceiptItemID select c).ToList();
                foreach(INV_ExpireIn INV_ExpireIn in INV_ExpireIns)
                {
                  
                    INV_ExpireIn.BatchNo = LocationFirstName + "-" + ReceiptNo + "-" + count;
                    count++;
                }
                

            }
            dc.SubmitChanges();

        }
        public static void GenerateExpireInBatchNoForStockIn(string ref_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            //Add into Query Statment
            int count = 1;
            List<INV_StockInItemView> stockinItems = (from c in dc.INV_StockInItemViews where c.Active == true && c.StockInID == ref_id select c).ToList();

            foreach (INV_StockInItemView stockinitem in stockinItems)
            {
                var  stockIn = (from c in dc.INV_StockInViews where c.Active == true && c.StockInID == ref_id select c).FirstOrDefault();

                string LocationFirstName = stockIn.LocationName.Substring(0, 2);
                string StockInNo = stockinitem.StockInNo.Substring(4, 5);
                List<INV_ExpireIn> INV_ExpireIns = (from c in dc.INV_ExpireIns where c.Active == true && c.RefID == stockinitem.StockInItemID select c).ToList();
                foreach (INV_ExpireIn INV_ExpireIn in INV_ExpireIns)
                {

                    INV_ExpireIn.BatchNo = LocationFirstName + "-" + StockInNo + "-" + count;
                    count++;
                    dc.SubmitChanges();
                }


            }
        

        }
        public static string SaveExpireIn(string exin_id, string date, string qty, string transactionID, string RequestID, string Ref_type,string batch_no)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                INV_ExpireIn the_record = new INV_ExpireIn();

                if (exin_id == "" || exin_id == null)
                {
                    string ItemID = "";
                    string Location_ID = "";
                    switch (Ref_type)
                    {
                        case "stock_in":
                            INV_StockInItemView record = (from c in dc.INV_StockInItemViews where c.StockInItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = record.ItemID;
                            Location_ID = record.LocationID;
                            break;
                        case "store_receive":
                            INV_StoreReceiptItemView receive_record = (from c in dc.INV_StoreReceiptItemViews where c.ReceiptItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = receive_record.ItemID;
                            Location_ID = receive_record.receiptLocation;
                            break;
                        case "location_move_in":
                            INV_LocationMoveItemView record_moveitem = (from c in dc.INV_LocationMoveItemViews where c.LocationMoveItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = record_moveitem.ItemID;
                            Location_ID = record_moveitem.LocationIDTo;
                            break;
                        case "consignment":
                            INV_ConsignmentItemView record_cs_item = (from c in dc.INV_ConsignmentItemViews where c.CSItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = record_cs_item.CSRealItemID;
                            Location_ID = record_cs_item.StoreID;
                            break;
                        case "sale_return":
                            Fin_SaleReturnItemView record_return_item = (from c in dc_fin.Fin_SaleReturnItemViews where c.ReturnItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = record_return_item.ItemID;
                            if(record_return_item.ToLocationID=="")
                            {
                                return "Check~" + "Please save the item first.";
                            }
                            Location_ID = record_return_item.ToLocationID;
                            break;
                        default:
                            INV_StoreReceiptItemView record_rexeipt = (from c in dc.INV_StoreReceiptItemViews where c.ReceiptItemID == transactionID && c.Active == true select c).FirstOrDefault();
                            ItemID = record_rexeipt.ItemID;
                            Location_ID = record_rexeipt.LocationID;
                            break;
                    }

                    {
                        the_record = new INV_ExpireIn()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ExpireInID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ItemID = ItemID,
                            LocationID = Location_ID,
                            RefID = transactionID,
                            RefType = Ref_type
                        };
                        dc.INV_ExpireIns.InsertOnSubmit(the_record);
                        exin_id = the_record.ExpireInID;
                    }
                }
                else
                {
                    //Security Check


                    the_record = (from c in dc.INV_ExpireIns where c.ExpireInID == exin_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                //Customer Name Change
                decimal.TryParse(qty, out decimal inqty);

                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime exin_date = DateTime.Today;
                DateTime.TryParseExact(date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out exin_date);
                the_record.ExpireDate = exin_date;
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.InQty = inqty;
                the_record.BatchNo = batch_no== "undefined"? "":batch_no;


                #region update the log for UOM

                INV_ExpireIn log_obj = dc.GetChangeSet().Updates.OfType<INV_ExpireIn>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_ExpireIns.GetModifiedMembers(log_obj).ToList(), exin_id, RequestID, "Inventory ExpireIn Date- " + the_record.RefType) == false)
                    {
                        //Error fail to log.
                    }
                }

                #endregion
                dc.SubmitChanges();

                decimal total = CalculateTotal(transactionID);
                return "Success~" + the_record.ExpireInID + "~" + total;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string DeleteExpire(string exp_id, string ref_id, string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                INV_ExpireIn the_record = (from c in dc.INV_ExpireIns where c.ExpireInID == exp_id select c).FirstOrDefault();
                if (the_record == null)
                {
                    throw new Exception("The record is not found.");
                }

                dc.INV_ExpireIns.DeleteOnSubmit(the_record);
                dc.SubmitChanges();
                decimal total = CalculateTotal(ref_id);
                return "Success~" + total;
            }
            catch (Exception e)
            {
                return "Error~" + e.Message;
            }
        }

        public static decimal CalculateTotal(string RefId)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            decimal? total = (from c in dc.INV_ExpireIns where c.RefID == RefId select c.InQty).Sum();
            return Convert.ToDecimal(total);
        }
        public static string DeleteAllExpireIn(string transactionID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                List<INV_ExpireIn> schedule = (from c in dc.INV_ExpireIns where c.RefID == transactionID && c.Active == true select c).ToList();
                if (schedule != null)
                {
                    dc.INV_ExpireIns.DeleteAllOnSubmit(schedule);
                }
                dc.SubmitChanges();
                decimal total = CalculateTotal(transactionID);
                return "Success~" + total;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetStockBalanceByExpire(string exp_date, string selected_item_id, string selected_location_id, string RequestID,string Ref_ID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime expire_date = DateTime.Today;
            decimal? EX_OUT_total = 0;
            //if (Ref_ID != "")
            //{
            //    List<INV_ExpireOut> out_records = (from c in dc.INV_ExpireOuts where c.RefID == Ref_ID && c.Active == true select c).ToList();
            //    foreach(INV_ExpireOut out_record in out_records)
            //    {
            //        INV_ExpireIn in_records = (from c in dc.INV_ExpireIns where c.ExpireInID == out_record.ExpireInID && c.Active == true select c).FirstOrDefault();
            //        if (in_records != null)
            //        {
            //            in_records.TotalOutQty -= out_record.OutQty;
                        
            //        }
            //        //dc.INV_ExpireOuts.DeleteOnSubmit(out_record);
            //        dc.SubmitChanges();

            //    }
                
            //}

            DateTime.TryParseExact(exp_date, "yyyy/MM/dd", enUS, DateTimeStyles.None, out expire_date);
            List<INV_ExpireInView> Query = (from c in dc.INV_ExpireInViews where c.ExDate.Value.Date <= expire_date.Date &&  c.ItemID == selected_item_id && (selected_location_id=="" || (selected_location_id!="" && c.LocationID == selected_location_id)) && (c.ExStatus == "Completed" || c.ExStatus == "Received") select c).OrderBy(c => c.ExpireDate).ToList();

            //Query = (from c in Query where (c.RemainQty > 0 || Query.) select c).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (INV_ExpireInView row in Query)
            {
                INV_ExpireOutView EX_OUT = (from c in dc.INV_ExpireOutViews where c.RefID == Ref_ID && c.ExpireInID == row.ExpireInID && c.Active == true select c).FirstOrDefault();

                decimal totalOut = 0;
                decimal.TryParse( (from c in dc.INV_ExpireOutViews where c.RefID != Ref_ID && c.ExpireInID == row.ExpireInID && c.Active == true select c.OutQty).Sum().ToString(), out totalOut);
                if (totalOut < row.InQty) { 
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ExpireInID = row.ExpireInID;
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ExpireDate = row.ExpireDate;

                the_record.ItemNo = row.ItemNo;
                the_record.ExDate = row.ExDate;
                the_record.BatchNo = row.BatchNo;
                    EMR_ItemUOM smallest_UOM = (from c in dc_mst.EMR_ItemUOMs where c.ItemID == row.ItemID && c.Active == true orderby c.ShowSeq select c).FirstOrDefault();
                    if (smallest_UOM == null)
                    {
                        the_record.smallest_UOM = "";
                    }
                    else
                    {
                        the_record.smallest_UOM = smallest_UOM.UomLabel;
                    }
                //    if (EX_OUT != null)
                //{
                //    the_record.RemainQty = row.RemainQty + EX_OUT.OutQty;
                //    the_record.isCheck = true;

                //}
                //else
                //{
                //    the_record.RemainQty = row.RemainQty;
                //    the_record.isCheck = false;
                //}
               
                    if(EX_OUT != null)
                    {
                        the_record.OutQTY = EX_OUT.OutQty;
                        the_record.RemainQty = row.InQty - totalOut;
                    }
                    else
                    {
                        the_record.OutQTY = 0;
                        the_record.RemainQty = row.InQty - totalOut;
                    }
               
                    EX_OUT_total = (from c in dc.INV_ExpireOutViews where c.RefID == Ref_ID && c.Active == true select c.OutQty).Sum();
                if (EX_OUT_total == null)
                {
                    EX_OUT_total = 0;
                }
                    if (the_record.RemainQty > 0)
                    {
                        lists.Add(the_record);
                    }
               
            }
            }
            return lists.ToString()+"~"+ EX_OUT_total.ToString();

        }


        public static string SaveExpireOut(string exout_id, string item_id, string location_id, string qty, string transactionID, string RefId, string RequestID, string Ref_type,string batch_no)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
                INV_ExpireOut the_record = new INV_ExpireOut();

                if (exout_id == "" || exout_id == null)
                {

                    the_record = new INV_ExpireOut()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        ExpireOutID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        ItemID = item_id,
                        LocationID = location_id,
                        RefID = transactionID,
                        RefType = Ref_type
                    };
                    dc.INV_ExpireOuts.InsertOnSubmit(the_record);
                    exout_id = the_record.ExpireInID;

                }
                else
                {
                    //Security Check


                    the_record = (from c in dc.INV_ExpireOuts where c.ExpireOutID == exout_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                 
                }

                //Customer Name Change
                decimal.TryParse(qty, out decimal outqty);

                //end Customer Name Change


                the_record.ExpireInID = transactionID;
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.RefID = RefId;
                the_record.OutQty = outqty;
                the_record.BatchNo = batch_no;


                #region update the log for UOM

                INV_ExpireOut log_obj = dc.GetChangeSet().Updates.OfType<INV_ExpireOut>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_ExpireOuts.GetModifiedMembers(log_obj).ToList(), exout_id, RequestID, "Inventory ExpireOut Date- " + the_record.RefType) == false)
                    {
                        //Error fail to log.
                    }
                }

                #endregion
                dc.SubmitChanges();
                CalculateTotalOut(the_record.ExpireInID);
                return "Success~" + the_record.ExpireInID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static void CalculateTotalOut(string ExpireInID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_ExpireIn ex_in = (from c in dc.INV_ExpireIns where c.ExpireInID == ExpireInID && c.Active == true select c).FirstOrDefault();
            Decimal Outtotal = 0;
            decimal.TryParse(((from c in dc.INV_ExpireOuts where c.ExpireInID == ExpireInID && c.Active == true select c.OutQty).Sum()).ToString(), out Outtotal);
            ex_in.TotalOutQty = Outtotal;
            dc.SubmitChanges();
        }
        public static void DeleteExpireOut(string ref_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<INV_ExpireOut> the_record = (from c in dc.INV_ExpireOuts where c.RefID == ref_id select c).ToList();
       
            if (the_record != null)
            {

                dc.INV_ExpireOuts.DeleteAllOnSubmit(the_record);
                dc.SubmitChanges();
                foreach (INV_ExpireOut c in the_record)
                {
                    CalculateTotalOut(c.ExpireInID);
                }
            }

        }

        /* for get all Item Expire */
        public static string GetAllItemByExpireDateJSON(string RequestID, string from_date, string to_date, string search_date, string search_period,string show_all)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            var Query = (from c in dc.INV_ExpireInViews select c).ToList();
            //Add into Query Statment
           if(show_all=="false")
            {
                Query = (from c in dc.INV_ExpireInViews
                         where c.Active == true && c.RemainQty > 0
                         &&
                         (c.ExStatus == "Completed" || c.ExStatus == "Received") &&
                            (((search_period == "true" && c.ExpireDate.Value.Date >= from_date_search.Date && c.ExpireDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.ExpireDate.Value.Date == from_date_search.Date)))
                         select c).ToList();
            }
            else
            {
                Query = (from c in dc.INV_ExpireInViews
                         where c.Active == true && c.RemainQty > 0  && (c.ExStatus == "Completed" || c.ExStatus == "Received")
                         select c).ToList();
            }
          

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                var Expirout = (from c in dc.INV_ExpireOuts
                                where c.Active == true && c.ExpireInID == row.ExpireInID && c.Active == true select c.OutQty).Sum();

                if (Expirout != null)
                {
                    the_record.RemainQty = row.InQty- Expirout;
                }
                else
                {
                    the_record.RemainQty = row.InQty;
                }
                the_record.ExpireInID = row.ExpireInID;
                the_record.ExpireDate = row.ExpireDate;
                the_record.ExDate = row.ExDate;
                the_record.LocationName = row.LocationName;
                the_record.ItemName = row.ItemName;
                //the_record.RemainQty = row.RemainQty;
                the_record.BatchNo = row.BatchNo;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string Get_Expire_In_Data_For_Record(string itemid, string locationid, string refType, string refID, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();


            List<INV_ExpireInView> Query = (from c in dc.INV_ExpireInViews where c.RefID == refID && c.LocationID == locationid && c.ItemID == itemid && c.Active == true select c).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (INV_ExpireInView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ExpireInID = row.ExpireInID;
                the_record.ExpireDate = row.ExpireDate;
                //the_record.SellingValidateDate = row.SellingValidateDate;
                the_record.RemainQty = row.RemainQty;
                the_record.RemainQty = row.RemainQty;
                the_record.BatchNo = row.BatchNo;
                the_record.ExpireInID = row.ExpireInID;
                the_record.InQty = row.InQty;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string Get_Expire_Out_Data_For_Record(string itemid, string locationid, string refType, string refID, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            List<INV_Get_Expire_Out_Data_For_RecordResult> query = dc.INV_Get_Expire_Out_Data_For_Record(itemid, locationid, refType, refID).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (INV_Get_Expire_Out_Data_For_RecordResult row in query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ExpireInID = row.ExpireInID;
                the_record.ExpireDate = row.ExpireDate;
                //the_record.SellingValidateYear = row.SellingValidateYear;
                //the_record.SellingValidateDate = row.SellingValidateDate;
                the_record.RemainQty = row.RemainQty;
                the_record.RemainQty = row.RemainQty;
                the_record.BatchNo = row.BatchNo;
                the_record.expireoutID = row.expireoutID;
                the_record.outQty = row.outQty;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}