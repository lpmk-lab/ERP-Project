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
    public class Controller_INVStoreReceipt
    {
        static string AccessProgramCode = "STOCK-RECEIVE";

        /* for get all store receive  */
        public static string GetAllReceiptJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.INV_StoreReceiptViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.ReceiptOn.Value.Date >= from_date_search.Date && c.ReceiptOn.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.ReceiptOn.Value.Date == from_date_search.Date)))


                         select c).OrderByDescending(c => c.ReceiptNo).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ReceiptID = row.ReceiptID;
                the_record.ReceiptNo = row.ReceiptNo;
                the_record.SRRefType = row.SRRefType;
                the_record.SRRefNo = row.SRRefNo;
                the_record.ReceiptOn = row.ReceiptOn;
                the_record.ReceiptPersonName = row.ReceiptPersonName;
                the_record.LocationName = row.LocationName;
                the_record.Remark = row.Remark;
                if (row.ReceiptStatus == "New")
                {
                    the_record.ReceiptStatus = "   " + row.ReceiptStatus;
                }
                else if (row.ReceiptStatus == "Received")
                {
                    the_record.ReceiptStatus = "  " + row.ReceiptStatus;
                }
                else
                    the_record.ReceiptStatus = row.ReceiptStatus;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one store receive data */
        public static INV_StoreReceiptView GetReceiptDetail(string receipt_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_StoreReceiptView st = (from c in dc.INV_StoreReceiptViews where c.ReceiptID == receipt_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        /* for delete store receive */
        public static string DeleteReceipt(string receipt_id, string user_id, string RequestID)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                INV_StoreReceipt schedule = new INV_StoreReceipt();
                schedule = (from c in dc.INV_StoreReceipts where c.ReceiptID == receipt_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                List<INV_StoreReceiptItem> schedule_item = (from c in dc.INV_StoreReceiptItems where c.ReceiptID == receipt_id && c.Active == true select c).ToList();
                foreach (INV_StoreReceiptItem c in schedule_item)
                {
                    List<INV_ExpireIn> item_exp = (from e in dc.INV_ExpireIns where e.RefID == c.ReceiptItemID select e).ToList();
                    if (item_exp != null)
                        dc.INV_ExpireIns.DeleteAllOnSubmit(item_exp);
                    dc.SubmitChanges();
                }
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save store receive */
        public static string SaveReceipt(
           string receipt_id,
           string user_id,
           string receipt_no,
           string receipt_on,
           string status,
           string ref_type,
           string ref_id,
           string ref_no,
           string reason,
           string supplier_id,
           string country_id,
           string receipt_by,
           string location_id,
           string remark,

           string RequestID)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_StoreReceipt the_record = new INV_StoreReceipt();

                if (receipt_id == "" || receipt_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new INV_StoreReceipt()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ReceiptID = Guid.NewGuid().ToString(),
                            ReceiptNo = Controller_RunningNo.GetNewRunningCode("ReceiptNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_StoreReceipts.InsertOnSubmit(the_record);
                        receipt_id = the_record.ReceiptID;
                        the_record.SRRefID = ref_id;


                        if (ref_no != "" && ref_no != null)
                        {
                            if (ref_type.Contains("StoreIssue"))
                            {
                                #region Store Issue
                                INV_StoreIssue the_issue = (from c in dc.INV_StoreIssues where c.IssueNo == ref_no && c.Active == true select c).FirstOrDefault();
                                if (the_issue == null)
                                {
                                    throw new Exception("There is no Store Issue No.");
                                }

                                the_record.SRRefID = the_issue.IssueID;

                                List<INV_StoreIssueItem> issue_items = (from c in dc.INV_StoreIssueItems where c.IssueID == the_issue.IssueID && c.Active == true orderby c.ItemID select c).ToList();
                                foreach (INV_StoreIssueItem item in issue_items)
                                {
                                    INV_StoreReceiptItem receipt_item = new INV_StoreReceiptItem();
                                    receipt_item.ReceiptItemID = Guid.NewGuid().ToString();
                                    receipt_item.ItemID = item.ItemID;
                                    receipt_item.ReceiptID = the_record.ReceiptID;
                                    receipt_item.RefQty = item.IssuedQty;
                                    receipt_item.GenericID = item.GenericID;
                                    receipt_item.ReceiptQty = 0;
                                    receipt_item.LocationID = location_id;
                                    receipt_item.Remark = "";
                                    receipt_item.UnitID = item.UnitID;
                                    receipt_item.CreatedBy = user_id;
                                    receipt_item.Active = true;
                                    receipt_item.CreatedOn = DateTime.Now;
                                    receipt_item.ModifiedBy = user_id;
                                    receipt_item.ModifiedOn = DateTime.Now;
                                    receipt_item.LastAction = user_id;

                                    dc.INV_StoreReceiptItems.InsertOnSubmit(receipt_item);
                                }
                                #endregion
                            }

                            else if (ref_type.Contains("MaterialRequest"))
                            {
                                #region Material Request
                                INV_MR the_mr = (from c in dc.INV_MRs where c.MRNo == ref_no && c.Active == true select c).FirstOrDefault();
                                if (the_mr == null)
                                    throw new Exception("There is no MR No.");
                                if (the_mr.MRStatus == "Rejected") throw new Exception("This Material Request is Rejected");

                                the_record.SRRefID = the_mr.MRID;
                                the_record.Remark = the_mr.MRType;

                                List<INV_MRItem> issue_items = (from c in dc.INV_MRItems where c.MRID == the_mr.MRID && c.Active == true orderby c.ItemID select c).ToList();
                                foreach (INV_MRItem item in issue_items)
                                {
                                    INV_StoreReceiptItem receipt_item = new INV_StoreReceiptItem();
                                    receipt_item.ReceiptItemID = Guid.NewGuid().ToString();
                                    receipt_item.ItemID = item.ItemID;
                                    receipt_item.ReceiptID = the_record.ReceiptID;
                                    receipt_item.GenericID = item.GenericID;
                                    receipt_item.RefQty = item.RequestQty;
                                    receipt_item.ReceiptQty = 0;
                                    receipt_item.LocationID = location_id;
                                    receipt_item.UnitID = item.UnitID;
                                    receipt_item.Remark = "";
                                    receipt_item.CreatedBy = user_id;
                                    receipt_item.Active = true;
                                    receipt_item.CreatedOn = DateTime.Now;
                                    receipt_item.ModifiedBy = user_id;
                                    receipt_item.ModifiedOn = DateTime.Now;
                                    receipt_item.LastAction = user_id;

                                    dc.INV_StoreReceiptItems.InsertOnSubmit(receipt_item);
                                }
                                #endregion
                            }

                            else if (ref_type.Contains("PurchaseOrder"))
                            {
                                #region PO                              
                                List<INV_StoreReceiptItem> the_sr_items = (from c in dc.INV_StoreReceiptItems where c.ReceiptID == receipt_id && c.Active == true && c.ReceiptQty != 0 orderby c.CreatedOn select c).ToList();
                                INV_StoreReceipt the_receive = (from c in dc.INV_StoreReceipts where c.SRRefNo == ref_no && c.ReceiptStatus == "New" && c.Active == true select c).FirstOrDefault();
                                if (the_receive != null) throw new Exception("This PO is already opened with new status in receive form. Pls complete first voucher.");

                                Fin_PO the_po = (from c in dc_fin.Fin_POs where c.PONo == ref_no && c.Active == true select c).FirstOrDefault();
                                if (the_po == null)
                                    throw new Exception("There is no PO No.");
                                if (the_po.Status == "Cancel") throw new Exception("This Purchase Order is Cancel.");
                                if (the_po.Status == "New") throw new Exception("This Purchase Order is not Completed.");
                                the_record.SRRefID = the_po.POID;
                                the_record.Remark = the_po.Remark;

                                List<Fin_POItem> po_items = (from c in dc_fin.Fin_POItems where c.POID == the_po.POID && c.Active == true orderby c.ItemID select c).ToList();
                                var reamain = (from c in dc_fin.Fin_POItems where c.POID == the_po.POID && c.Active == true orderby c.CreatedOn select c).Sum(c => c.RemainingQty);
                                int i = 0;
                                if (reamain > 0)
                                {
                                    //INV_StoreReceipt the_sr_items_temp = (from c in dc.INV_StoreReceipts where c.SRRefID == the_po.POID && c.Active == true orderby c.CreatedOn descending select c).FirstOrDefault();
                                    //if (the_sr_items_temp != null)
                                    //{

                                        //List<INV_StoreReceiptItemView> the_sr_item = (from c in dc.INV_StoreReceiptItemViews where c.ReceiptID == the_sr_items_temp.ReceiptID && c.Active == true orderby c.ItemID select c).ToList();
                                        //if (the_sr_item != null)

                                            foreach (Fin_POItem item in po_items)
                                            {
                                                the_sr_items.Add(new INV_StoreReceiptItem()
                                                {
                                                    ReceiptItemID = Guid.NewGuid().ToString(),
                                                    ItemID = item.ItemID,
                                                    ReceiptID = the_record.ReceiptID,
                                                    GenericID = item.GenericID,
                                                    Active = true,
                                                    CreatedBy = user_id,
                                                    CreatedOn = DateTime.Now,
                                                    ModifiedBy = user_id,
                                                    ModifiedOn = DateTime.Now,
                                                    LastAction = Guid.NewGuid().ToString(),
                                                    RefQty = item.RemainingQty,
                                                    ReceiptQty = 0,
                                                    LocationID = location_id,
                                                    UnitID = item.UnitID,
                                                    Remark = "",
                                                    RefID = item.POItemID
                                                });
                                                i = i + 1;
                                            }
                                    //}
                                    //else
                                    //{
                                    //    foreach (Fin_POItem item in po_items)
                                    //    {
                                    //        the_sr_items.Add(new INV_StoreReceiptItem()
                                    //        {
                                    //            ReceiptItemID = Guid.NewGuid().ToString(),
                                    //            ItemID = item.ItemID,
                                    //            ReceiptID = the_record.ReceiptID,
                                    //            GenericID = item.GenericID,
                                    //            Active = true,
                                    //            CreatedBy = user_id,
                                    //            CreatedOn = DateTime.Now,
                                    //            ModifiedBy = user_id,
                                    //            ModifiedOn = DateTime.Now,
                                    //            LastAction = Guid.NewGuid().ToString(),
                                    //            RefQty = item.TotalPOQty,
                                    //            ReceiptQty = 0,
                                    //            LocationID = location_id,
                                    //            UnitID = item.UnitID,
                                    //            Remark = ""
                                    //        });
                                    //        i = i + 1;

                                    //    }
                                    //}

                                    dc.INV_StoreReceiptItems.InsertAllOnSubmit(the_sr_items);

                                }
                                else
                                {
                                    throw new Exception("No Record - this PO No is fully received or no record in this PO.");
                                }

                                #endregion
                            }
                        }

                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_StoreReceipts where c.ReceiptID == receipt_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.SRRefNo = ref_no;
                the_record.ReceiptStatus = status;
                the_record.Remark = "Completed >>" + ref_no + remark;
                DateTime receipt_date = DateTime.Today;
                DateTime.TryParseExact(receipt_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out receipt_date);
                if (receipt_date.Year < 2000)
                    receipt_date = DateTime.Now;
                the_record.ReceiptOn = receipt_date;
                the_record.SRRefType = ref_type;
                the_record.Reason = reason;
                the_record.SupplierID = supplier_id;
                the_record.CountryID = country_id;
                the_record.LocationID = location_id;
                the_record.ReceiptByID = receipt_by;

                #region update the log for Brand

                INV_StoreReceipt log_obj = dc.GetChangeSet().Updates.OfType<INV_StoreReceipt>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_StoreReceipts.GetModifiedMembers(log_obj).ToList(), receipt_id, user_id, "Store Receipt- " + the_record.ReceiptNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                List<INV_StoreReceiptItem> receive_items = (from c in dc.INV_StoreReceiptItems where c.ReceiptID == receipt_id && c.Active == true orderby c.ItemID select c).ToList();
                if (the_record.ReceiptStatus != "New")
                    for (int i = 0; i < receive_items.Count; i++)
                    {
                        List<Fin_POItem> the_item = (from c in dc_fin.Fin_POItems where c.POID == the_record.SRRefID && c.Active == true && c.ItemID == receive_items[i].ItemID orderby c.ItemID select c).ToList();
                        if (the_item.Count > 0)
                        {
                            INV_StoreReceiptView receives = (from c in dc.INV_StoreReceiptViews where c.SRRefID == the_record.SRRefID orderby c.CreatedOn descending select c).FirstOrDefault();                         
                            INV_StoreReceiptItem receivedItem = (from c in dc.INV_StoreReceiptItems where c.ReceiptID == receives.ReceiptID && c.ItemID == receive_items[i].ItemID && c.Active == true orderby c.ItemID select c).FirstOrDefault();

                            if(receivedItem != null)
                            {
                                if (the_item[0].TotalPOQty > the_item[0].ReceivedQty)
                                    the_item[0].ReceivedQty += receivedItem.ReceiptQty;
                                the_item[0].RemainingQty = receivedItem.RefQty - receivedItem.ReceiptQty;
                                dc_fin.SubmitChanges();
                            }                          

                        }
                    }
                if (the_record.ReceiptStatus == "Received" && the_record.SRRefType.Contains("PurchaseOrder"))
                {
                    Change_PO_Status(receipt_id, false);
                    Controller_INVExpireDate.GenerateExpireInBatchNo(the_record.ReceiptID);
                }
                   
                return "Success~" + the_record.ReceiptID + "~" + the_record.ReceiptNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Change_PO_Status(string store_return_id, bool recreate_new_data)
        {
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                INV_StoreReceipt the_sr = (from c in dc.INV_StoreReceipts where c.ReceiptID == store_return_id select c).FirstOrDefault();
                List<INV_StoreReceiptItem> the_sr_items = (from c in dc.INV_StoreReceiptItems where c.ReceiptID == store_return_id && c.Active == true && c.ReceiptQty != 0 orderby c.CreatedOn select c).ToList();

                if (the_sr.SRRefType.Contains("PurchaseOrder"))
                {
                    #region Purchase Order
                    Fin_PO the_po = (from c in dc_fin.Fin_POs where c.PONo == the_sr.SRRefNo && c.Active == true select c).FirstOrDefault();
                    Fin_POView the_poview = (from c in dc_fin.Fin_POViews where c.PONo == the_sr.SRRefNo && c.Active == true select c).FirstOrDefault();
                    if (the_po != null)
                        the_sr.SRRefID = the_po.POID;
                    if (the_sr_items != null)
                    {
                        List<Fin_POItem> issue_items = (from c in dc_fin.Fin_POItems where c.POID == the_po.POID && c.Active == true orderby c.CreatedOn select c).ToList();
                        List<INV_StoreReceipt> sr = (from c in dc.INV_StoreReceipts where c.SRRefNo == the_po.PONo select c).ToList();
                        List<INV_StoreReceiptItemView> the_sr_item = (from c in dc.INV_StoreReceiptItemViews where c.ReceiptID == the_sr.ReceiptID select c).ToList();
                        for (int i = 0; i < the_sr_items.Count; i++)
                        {
                            if ((issue_items[i].TotalPOQty > the_sr_items[i].ReceiptQty && the_sr_item[i].Balance != 0) || the_poview.Remain != 0)
                            {
                                the_po.Status = "Partially Received";
                                dc_fin.SubmitChanges();
                                return "success";
                            }
                            else
                            {
                                the_po.Status = "Fully Received";
                            }
                        }
                        dc_fin.SubmitChanges();
                        #endregion
                    }
                }

                return "success";
            }
            catch (Exception ex)
            {
                return ex.Message;
            }
        }
        /* for store receive advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_StoreReceipts
                                        where
                       (
                        c.ReceiptNo.Contains(search_text)
                         || c.ReceiptStatus.Contains(search_text)
                      || c.Remark.ToString().Contains(search_text)

                       )
                            && c.Active == true
                                        select c.ReceiptID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetAllReceiptExpireDataJSON(string RequestID, string receipt_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            //Add into Query Statment
            var Query = (from c in dc.INV_StoreReceiptItemViews
                         where c.Active == true
                         && c.ReceiptID == receipt_id
                         select c).OrderByDescending(c => c.ReceiptNo).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                var expire_in_record = (from c in dc.INV_ExpireInViews where c.Active == true && c.RefID == row.ReceiptItemID select c).OrderByDescending(c => c.BatchNo).ToList();

                foreach (var record in expire_in_record)
                {
                    the_record.ExpireInID = record.ExpireInID;
                    the_record.ExpireDate = record.ExpireDate;
                    the_record.InQty = record.InQty;
                    the_record.BatchNo = record.BatchNo;
                    the_record.ItemName = record.ItemName;

                    lists.Add(the_record);
                }
            }
            return lists.ToString();
        }
    }
}