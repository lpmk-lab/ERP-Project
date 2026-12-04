using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data.SqlClient;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
   
    public class Controller_Stock
    {
        private static readonly string AccessProgramCode = "EMR";
        public static INV_StockFlow Do_Stock_FlowObject(string ref_type, string ref_id,
 string ref_no, DateTime ref_date, string sub_ref_type, string sub_ref_id, decimal qty,
 string flow_title, string flow_type, string itemid, string owner_ref_id, string owner_ref_type,
 string location_id,string locationgroup, string channel)
        {
            return new INV_StockFlow()
            {
                RefID = ref_id,
                RefType = ref_type,
                StockFlowID = Guid.NewGuid().ToString(),
                FlowBy = "",
                RefNo = ref_no,
                RefDate = ref_date,
                SubRefID = sub_ref_id,
                SubRefType = sub_ref_type,
                FlowOn = DateTime.Now,
                FlowQty = qty,
                FlowTitle = flow_title,
                FlowType = flow_type,
                ItemID = itemid,
                OwnerRefID = owner_ref_id,
                OwnerRefType = owner_ref_type,
                CreatedBy = "",
                CreatedOn = DateTime.Now,
                LocationID = location_id,
                LocationGroup = locationgroup,
                Channel = channel

            };
        }

        public static string update_stock_transaction(string transactionType, string transactionID)
        {

            LINQ_INVDataContext dc_st = new LINQ_INVDataContext();
            LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();

            #region Location Move
            if (transactionType == "stock_move")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_LocationMove the_record = (from c in dc_st.INV_LocationMoves where c.LocationMoveID == transactionID select c).FirstOrDefault();
             
                if (the_record != null)
                {
                    Mst_Location from_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDFrom select c).FirstOrDefault();
                    Mst_Location to_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDTo select c).FirstOrDefault();

                    List<INV_LocationMoveItem> move_items = (from c in dc_st.INV_LocationMoveItems where c.LocationMoveID == the_record.LocationMoveID select c).ToList();
                    List<string> move_item_ids = (from c in move_items select c.LocationMoveItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where move_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);

                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.Active == true)
                        {
                            List<INV_LocationMoveItem> new_move_items = (from c in move_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_LocationMoveItem new_move_item in new_move_items)
                            {
                               
                                
                                dc_st.SP_MoveStockFIFO(new_move_item.ItemID, from_location.LocationID, to_location.LocationID,  new_move_item.TotalMoveQty);

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Location Move", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                                Convert.ToDecimal(new_move_item.TotalMoveQty), "Location Out", "Out", new_move_item.ItemID, "", "", the_record.LocationIDFrom, from_location.LocationGroup,"Move out");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);

                                INV_StockFlow the_new_in_flow = Do_Stock_FlowObject("Location Move", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                               Convert.ToDecimal(new_move_item.TotalMoveQty), "Location In", "In", new_move_item.ItemID, "", "", the_record.LocationIDTo, to_location.LocationGroup, "Move In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_in_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion                

            }

            if (transactionType == "stock_move_issue")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_LocationMove the_record = (from c in dc_st.INV_LocationMoves where c.LocationMoveID == transactionID select c).FirstOrDefault();
                Mst_Location from_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDFrom select c).FirstOrDefault();
                //Mst_Location to_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDTo select c).FirstOrDefault();
                if (the_record != null)
                {
                    List<INV_LocationMoveItem> move_items = (from c in dc_st.INV_LocationMoveItems where c.LocationMoveID == the_record.LocationMoveID select c).ToList();
                    List<string> move_item_ids = (from c in move_items select c.LocationMoveItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where move_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);

                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.Active == true)
                        {
                            List<INV_LocationMoveItem> new_move_items = (from c in move_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_LocationMoveItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Store Issued (Location Move)", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                                Convert.ToDecimal(new_move_item.TotalMoveQty), "Location Out", "Out", new_move_item.ItemID, "", "", the_record.LocationIDFrom, from_location.LocationGroup, "Move out");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);

                                INV_StockFlow the_new_in_flow = Do_Stock_FlowObject("Store Issued (Location Move)", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                               Convert.ToDecimal(new_move_item.TotalMoveQty), "Location In", "In", new_move_item.ItemID, "", "", the_record.LocationIDTo,"", "Move In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_in_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion                

            }
            #endregion

            #region Stock IN
            else if (transactionType == "stock_in")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }

                INV_StockIn the_record = (from c in dc_st.INV_StockIns where c.StockInID == transactionID select c).FirstOrDefault();
           
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    List<INV_StockInItem> in_items = (from c in dc_st.INV_StockInItems where c.StockInID == the_record.StockInID select c).ToList();
                    List<string> in_item_ids = (from c in in_items select c.StockInItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where in_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.StockInStatus == "Completed" && the_record.Active == true)
                        {
                            List<INV_StockInItem> new_move_items = (from c in in_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_StockInItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Manual In", new_move_item.StockInItemID, the_record.StockInNo, the_record.StockInDate.Value, "Stock In", the_record.StockInID,
                                Convert.ToDecimal(new_move_item.TotalInQty), "Manual In", "In", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Stock In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion

            #region Consignment In
            else if (transactionType == "consignment")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }

                INV_Consignment the_record = (from c in dc_st.INV_Consignments where c.CSID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.StoreID select c).FirstOrDefault();
                    List<INV_ConsignmentItem> in_items = (from c in dc_st.INV_ConsignmentItems where c.CSID == the_record.CSID select c).ToList();
                    List<string> in_item_ids = (from c in in_items select c.CSItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where in_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.Active == true)
                        {
                            List<INV_ConsignmentItem> new_move_items = (from c in in_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_ConsignmentItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Consignment In", new_move_item.CSItemID, the_record.CSNo, the_record.Date.Value, "Consignment In", the_record.CSID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Consignment In", "In", new_move_item.CSRealItemID, "", "", the_record.StoreID, the_location.LocationGroup, "Consignment In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion
            #region Stock In Exception
            else if (transactionType == "stock_in_exception")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }

                INV_StockIn the_record = (from c in dc_st.INV_StockIns where c.StockInID == transactionID select c).FirstOrDefault();
                INV_StockException the_exception = (from c in dc_st.INV_StockExceptions where c.StockExceptionID == transactionID select c).FirstOrDefault();            
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    List<INV_StockInItem> in_items = (from c in dc_st.INV_StockInItems where c.StockInID == the_record.StockInID select c).ToList();
                    List<string> in_item_ids = (from c in in_items select c.StockInItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where in_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.StockInStatus == "Completed" && the_record.Active == true)
                        {
                            List<INV_StockInItem> new_move_items = (from c in in_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_StockInItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Manual In ("+ the_record.Remark + " - Exception)", new_move_item.StockInItemID, the_record.StockInNo, the_record.StockInDate.Value, "Stock In", the_record.StockInID,
                                Convert.ToDecimal(new_move_item.TotalInQty), "Manual In", "In", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Stock In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion

            #region Store Issue 
            else if (transactionType == "store_issue")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_StoreIssue the_record = (from c in dc_st.INV_StoreIssues where c.IssueID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    List<INV_StoreIssueItem> in_items = (from c in dc_st.INV_StoreIssueItems where c.IssueID == the_record.IssueID select c).ToList();
                    List<string> in_item_ids = (from c in in_items select c.IssueItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where in_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.IssueStatus == "Issued" && the_record.Active == true)
                        {
                            List<INV_StoreIssueItem> new_move_items = (from c in in_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_StoreIssueItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Store Issued (Location Move)", new_move_item.IssueItemID, the_record.IssueNo, the_record.IssueOn.Value, "Store Issued (Location Move)", the_record.IssueID,
                                Convert.ToDecimal(new_move_item.TotalIssueQty), "Location Out", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Store Issued (Location Move)");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion

            #region Store receipt
            else if (transactionType == "store_receipt")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_StoreReceipt the_record = (from c in dc_st.INV_StoreReceipts
                                               where c.ReceiptID == transactionID
                                               select c).FirstOrDefault();             
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<INV_StoreReceiptItem> the_DO_items = (from c in dc_st.INV_StoreReceiptItems where c.ReceiptID == the_record.ReceiptID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.ReceiptItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.ReceiptStatus == "Received" && the_record.Active == true)
                        {
                            List<INV_StoreReceiptItem > new_move_items = (from c in the_DO_items where c.Active == true select c).ToList();
                            foreach (INV_StoreReceiptItem new_move_item in new_move_items)
                            {
                                if (new_move_item.ReceiptQty > 0)
                                {
                                 
                                    Fin_POItem old_item = (from c in dc_fin.Fin_POItems where c.POItemID == new_move_item.RefID & c.Active == true select c).FirstOrDefault();
                                    decimal defaultQty = 1;
                                    decimal.TryParse(   Controller_EMRItemUOMConversion.GetUOMCovByUOM(old_item.UnitID),out defaultQty);
                                    defaultQty=defaultQty == 0 ? 1 : defaultQty;
                                    var finalprice = old_item.Balance / ((old_item.POQty +old_item.FOCQty ) * defaultQty);
                                    dc_st.SP_ReceiveStockFromPO(new_move_item.RefID,new_move_item.ItemID, the_location.LocationID, (new_move_item.ReceiptQty) * defaultQty, 0, finalprice, new_move_item.ReceiptItemID);

                                    INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Store Received", new_move_item.ReceiptItemID, the_record.ReceiptNo, the_record.ReceiptOn.Value, "SRID", the_record.ReceiptID,
                                    Convert.ToDecimal(new_move_item.TotalReceiptQty), "Store Received", "In", new_move_item.ItemID, "", "", the_record.LocationID,the_location.LocationGroup, "SR - " + the_record.Reason);
                                    dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                                }

                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion

            }
            #endregion
            #region Store receipt
            else if (transactionType == "LuckDraw")
            {
                string connStr = ConfigurationManager.ConnectionStrings["ERP_STDConnectionString"].ConnectionString;
                var conn = new SqlConnection(connStr);
                conn.Open();
                var dc_bilsell = new LINQ_BillingDataContext(conn);
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                LuckCollect the_record = (from c in dc_bilsell.LuckCollects
                                          where c.LucyCollectId == transactionID
                                               select c).FirstOrDefault();
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<LuckCollectItem> the_DO_items = (from c in dc_bilsell.LuckCollectItems where c.LucyCollectId == the_record.LucyCollectId select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.LuckCollecttemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if  ( the_record.Active == true)
                        {
                            List<LuckCollectItem> new_move_items = (from c in the_DO_items where c.Active == true select c).ToList();
                            foreach (LuckCollectItem new_move_item in new_move_items)
                            {
                                if (new_move_item.GetQty > 0)
                                {

                                    decimal toatlQty = new_move_item.GetQty.Value + new_move_item.FOCQty.Value;
                                  

                                    int wholeQty = (int)toatlQty;                    // 24
                                    decimal decimalQty = toatlQty - wholeQty;        // 0.020
                                    decimal decimalQty2 = Math.Round(decimalQty, 2); // 0.02
                                    decimal convertQTY = 1;
                                    EMR_ItemUOMConversion thCNV = (from c in dc_mst.EMR_ItemUOMConversions where  c.ItemID== new_move_item.ItemID && c.Active==true select c).FirstOrDefault();
                                    if(thCNV!= null)
                                    {
                                        convertQTY = thCNV.Conversion.Value;
                                    }
                                    decimal TotalQty = (wholeQty * convertQTY) + (decimalQty2*100);
                                    dc_st.SP_ReceiveStockFromPO(new_move_item.LuckCollecttemID, new_move_item.ItemID, the_location.LocationID, (TotalQty), 0, new_move_item.Price, new_move_item.LuckCollecttemID);

                                    INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Lucky Draw", new_move_item.LuckCollecttemID, the_record.LucyCollectNo, the_record.LucyCollectDate.Value, "LDID", the_record.LucyCollectId,
                                    Convert.ToDecimal(TotalQty), "Lucky Draw", "In", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "LD - " );
                                    dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                                    dc_st.SubmitChanges();
                                }

                            }
                        }
                    }
                }
             
                #endregion

            }
            #endregion
            #region sell
            else if (transactionType == "stock_sell")
            {
                #region stock flow
                string connStr = ConfigurationManager.ConnectionStrings["ERP_STDConnectionString"].ConnectionString;
                var conn = new SqlConnection(connStr);
                conn.Open();
                var transaction = conn.BeginTransaction();

                try
                {
                    // Assign same connection to all contexts
                    var dc_stsell = new LINQ_INVDataContext(conn);
                    var dc_bilsell = new LINQ_BillingDataContext(conn);
                    var dc_mstsell = new LINQ_MasterDataContext(conn);

                    // Assign transaction to all
                    dc_stsell.Transaction = transaction;
                    dc_bilsell.Transaction = transaction;
                    dc_mstsell.Transaction = transaction;

                    // --- Your stock sell logic ---
                    INV_StockFlow the_flow = (from c in dc_stsell.INV_StockFlows
                                              where c.RefID == transactionID
                                              select c).FirstOrDefault();
                    if (the_flow != null)
                        dc_stsell.INV_StockFlows.DeleteOnSubmit(the_flow);

                    EMR_Invoice the_record = (from c in dc_bilsell.EMR_Invoices
                                              where c.InvoiceID == transactionID
                                              select c).FirstOrDefault();

                    if (the_record != null)
                    {
                        Mst_Location the_location = (from c in dc_mstsell.Mst_Locations
                                                     where c.LocationID == the_record.LocationID
                                                     select c).FirstOrDefault();

                        List<EMR_InvoiceItem> the_DO_items = (from c in dc_bilsell.EMR_InvoiceItems
                                                              where c.InvoiceID == the_record.InvoiceID
                                                              select c).ToList();

                        List<string> the_DO_item_ids = the_DO_items.Select(x => x.InvoiceItemID).ToList();

                        List<INV_StockFlow> the_transactions = (from c in dc_stsell.INV_StockFlows
                                                                where the_DO_item_ids.Contains(c.RefID)
                                                                select c).ToList();

                        dc_stsell.INV_StockFlows.DeleteAllOnSubmit(the_transactions);

                        if ((the_record.Status == "Completed" || the_record.Status == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_InvoiceItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject(
                                    "Medicine Sale",
                                    new_move_item.InvoiceItemID,
                                    the_record.InvoiceNo,
                                    the_record.InvoiceDate.Value,
                                    "Invoice ID",
                                    the_record.InvoiceID,
                                    Convert.ToDecimal(new_move_item.TotalQty),
                                    "Medicine Sale",
                                    "Out",
                                    new_move_item.ItemID,
                                    "",
                                    "",
                                    the_record.LocationID,
                                    the_location.LocationGroup,
                                    "Sale"
                                );
                                dc_stsell.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }

                    // Submit all changes
                    dc_stsell.SubmitChanges();
                    dc_bilsell.SubmitChanges();
                    dc_mstsell.SubmitChanges();

                    transaction.Commit();
                }
                catch
                {
                    transaction.Rollback();
                    throw;
                }
                finally
                {
                    conn.Close();
                }
                #endregion
            }

            #endregion

            #region sell
            else if (transactionType == "lab_sell")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_Invoice the_record = (from c in dc_bil.EMR_Invoices where c.InvoiceID == transactionID select c).FirstOrDefault();
             
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_InvoiceItemView> the_DO_items = (from c in dc_bil.EMR_InvoiceItemViews where c.InvoiceID == the_record.InvoiceID && c.IsItemLuckDraw==false select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.InvoiceItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.Status == "Completed" || the_record.Status == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_InvoiceItemView new_move_item in the_DO_items)
                            {
                                bool isFOC=false;
                                if(new_move_item.IsLuckyDraw==true || new_move_item.IsFOC==true)
                                {
                                    isFOC = true;
                                }
                                decimal defaultQty = 1;
                                decimal.TryParse(Controller_EMRItemUOMConversion.GetUOMCovByUOM(new_move_item.UnitID), out defaultQty);
                                defaultQty = defaultQty == 0 ? 1 : defaultQty;
                                dc_st.SP_ProcessInvoiceFIFO(new_move_item.InvoiceItemID,new_move_item.ItemID, new_move_item.LocationId, new_move_item.TotalQty,new_move_item.TotalCost/(new_move_item.Qty* defaultQty), isFOC);
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Sale", new_move_item.InvoiceItemID, the_record.InvoiceNo, the_record.InvoiceDate.Value, "Invoice ID", the_record.InvoiceID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Sale", "Out", new_move_item.ItemID, "", "", new_move_item.LocationId, the_location.LocationGroup, "Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion



            }

            #endregion
            #region sell
            else if (transactionType == "Xray_sell")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_Invoice the_record = (from c in dc_bil.EMR_Invoices where c.InvoiceID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_InvoiceItem> the_DO_items = (from c in dc_bil.EMR_InvoiceItems where c.InvoiceID == the_record.InvoiceID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.InvoiceItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.Status == "Completed" || the_record.Status == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_InvoiceItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Xray Sale", new_move_item.InvoiceItemID, the_record.InvoiceNo, the_record.InvoiceDate.Value, "Invoice ID", the_record.InvoiceID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Xray Sale", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion



            }
            #endregion
            #region sell
            else if (transactionType == "Ultrl_sell")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_Invoice the_record = (from c in dc_bil.EMR_Invoices where c.InvoiceID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_InvoiceItem> the_DO_items = (from c in dc_bil.EMR_InvoiceItems where c.InvoiceID == the_record.InvoiceID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.InvoiceItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.Status == "Completed" || the_record.Status == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_InvoiceItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("UltraSound Sale", new_move_item.InvoiceItemID, the_record.InvoiceNo, the_record.InvoiceDate.Value, "Invoice ID", the_record.InvoiceID,
                                Convert.ToDecimal(new_move_item.TotalQty), "UltraSound Sale", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion



            }
            #endregion
            #region Stock Adjust
            else if (transactionType == "stock_adjust")
            {

                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_AdjustmentItemView the_record = (from c in dc_st.INV_AdjustmentItemViews where c.AdjustmentItemID == transactionID select c).FirstOrDefault();
            
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    if (the_record.Active == true)
                    {
                        if (the_record.AdjustQty > 0)
                        {
                            INV_StockFlow the_new_flow = Do_Stock_FlowObject("Adjust", the_record.AdjustmentItemID, the_record.AdjustmentNo, the_record.AdjustmentDate, "ADID", the_record.AdjustmentID,
                                                      the_record.AdjustQty, "Adjust", "In", the_record.ItemID, "", "", the_record.LocationID,the_location.LocationGroup, "Adjust");
                            dc_st.INV_StockFlows.InsertOnSubmit(the_new_flow);
                        }
                        else if (the_record.AdjustQty < 0)
                        {
                            INV_StockFlow the_new_flow = Do_Stock_FlowObject("Adjust", the_record.AdjustmentItemID, the_record.AdjustmentNo, the_record.AdjustmentDate, "ADID", the_record.AdjustmentID,
                                                      the_record.AdjustQty * -1, "Adjust", "Out", the_record.ItemID, "", "", the_record.LocationID,the_location.LocationGroup, "Adjust");
                            dc_st.INV_StockFlows.InsertOnSubmit(the_new_flow);
                        }

                    }
                }
                dc_st.SubmitChanges();
                #endregion 
            }
            #endregion

            #region Stock Exception Move
            else if (transactionType == "stock_exception")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }

                INV_StockException the_record = (from c in dc_st.INV_StockExceptions where c.StockExceptionID == transactionID select c).FirstOrDefault();
              
                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.FromLocation select c).FirstOrDefault();
                    //delete previous transaction
                    List<INV_StockExceptionItem> the_DO_items = (from c in dc_st.INV_StockExceptionItems where c.StockExceptionID == the_record.StockExceptionID select c).ToList();
                
                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.ExceptionType!="FOC (In)" && the_record.Active == true)
                        {
                            foreach (INV_StockExceptionItem new_move_item in the_DO_items)
                            {
                                decimal cost = 1;
                                decimal.TryParse(new_move_item.Cost, out cost);
                                
                                dc_st.SP_DamageStockFIFO(new_move_item.ItemID, the_location.LocationID, new_move_item.TotalQty, cost / new_move_item.TotalQty, "("+the_record.ExceptionType+")"+ new_move_item.Remark);


                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Manual Out  ( " + the_record.ExceptionType + " )", new_move_item.StockExceptionItemID, the_record.ExceptionNo, the_record.Date.Value, "Stock Exception", the_record.StockExceptionID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Manual Out ( "+the_record.ExceptionType+" )", "Out", new_move_item.ItemID, "", "", the_record.FromLocation, the_location.LocationGroup,"Stock Exception");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion



            }
            #endregion

            #region Delivery Order
            if (transactionType == "delivery_order")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_LocationMove the_record = (from c in dc_st.INV_LocationMoves where c.LocationMoveID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDFrom select c).FirstOrDefault();

                    List<INV_LocationMoveItem> move_items = (from c in dc_st.INV_LocationMoveItems where c.LocationMoveID == the_record.LocationMoveID select c).ToList();
                    List<string> move_item_ids = (from c in move_items select c.LocationMoveItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where move_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);

                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.Active == true)
                        {
                            List<INV_LocationMoveItem> new_move_items = (from c in move_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_LocationMoveItem new_move_item in new_move_items)
                            {

                                //INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Location Move", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                                //Convert.ToDecimal(new_move_item.TotalMoveQty), "Location Out", "Out", new_move_item.ItemID, "", "", the_record.LocationIDFrom, from_location.LocationGroup, "Move out");
                                //dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);

                                INV_StockFlow the_new_in_flow = Do_Stock_FlowObject("Location Move", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                               Convert.ToDecimal(new_move_item.TotalMoveQty), "Location In", "In", new_move_item.ItemID, "", "", the_record.LocationIDTo, location.LocationGroup, "Move In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_in_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion                

            }
            #endregion

            #region Stock Move Issue
            if (transactionType == "stock_move_issue")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                INV_LocationMove the_record = (from c in dc_st.INV_LocationMoves where c.LocationMoveID == transactionID select c).FirstOrDefault();
                Mst_Location from_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDFrom select c).FirstOrDefault();
                //Mst_Location to_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationIDTo select c).FirstOrDefault();
                if (the_record != null)
                {
                    List<INV_LocationMoveItem> move_items = (from c in dc_st.INV_LocationMoveItems where c.LocationMoveID == the_record.LocationMoveID select c).ToList();
                    List<string> move_item_ids = (from c in move_items select c.LocationMoveItemID).ToList();


                    List<INV_StockFlow> delete_stock_flows = (from c in dc_st.INV_StockFlows where move_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(delete_stock_flows);

                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if (the_record.Status == "Completed" && the_record.Active == true)
                        {
                            List<INV_LocationMoveItem> new_move_items = (from c in move_items where c.Active == true orderby c.CreatedOn select c).ToList();
                            foreach (INV_LocationMoveItem new_move_item in new_move_items)
                            {

                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Store Issued (Location Move)", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                                Convert.ToDecimal(new_move_item.TotalMoveQty), "Location Out", "Out", new_move_item.ItemID, "", "", the_record.LocationIDFrom, from_location.LocationGroup, "Move out");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);

                                INV_StockFlow the_new_in_flow = Do_Stock_FlowObject("Store Issued (Location Move)", new_move_item.LocationMoveItemID, the_record.MoveNo, the_record.MoveDate.Value, "Move In", the_record.LocationMoveID,
                               Convert.ToDecimal(new_move_item.TotalMoveQty), "Location In", "In", new_move_item.ItemID, "", "", the_record.LocationIDTo, "", "Move In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_in_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion                

            }
            #endregion

            #region Sale Return
            if (transactionType == "sale-return")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                Fin_SaleReturn the_record = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    List<Fin_SaleReturnItem> the_return_items = (from c in dc_fin.Fin_SaleReturnItems where c.ReturnID == the_record.ReturnID select c).ToList();

                    if (the_record.ReturnStatus == "Completed" && the_record.Active == true)
                    {
                        foreach (Fin_SaleReturnItem new_return_item in the_return_items)
                        {
                            Mst_Location from_location = (from c in dc_mst.Mst_Locations where c.LocationID == new_return_item.FromLocationID select c).FirstOrDefault();
                            Mst_Location to_location = (from c in dc_mst.Mst_Locations where c.LocationID == new_return_item.ToLocationID select c).FirstOrDefault();

                            if(new_return_item.ReturnQty > 0)
                            {
                                //INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Sale Return", new_return_item.ReturnItemID, the_record.ReturnNo, the_record.ReturnDate.Value, "Return Out", the_record.ReturnID,
                                //Convert.ToDecimal(new_return_item.ReturnQty), "Return Out", "Out", new_return_item.ItemID, "", "", new_return_item.FromLocationID, from_location.LocationGroup, "Return Out");
                                //dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);

                                INV_StockFlow the_new_in_flow = Do_Stock_FlowObject("Sale Return", new_return_item.ReturnItemID, the_record.ReturnNo, the_record.ReturnDate.Value, "Return In", the_record.ReturnID,
                                Convert.ToDecimal(new_return_item.ReturnQty), "Return In", "In", new_return_item.ItemID, "", "", new_return_item.ToLocationID, to_location.LocationGroup, "Return In");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_in_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion

            }
            #endregion

            #region Clinic Sell
            else if (transactionType == "clinic_sell")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_Clinic the_record = (from c in dc_bil.EMR_Clinics where c.ClinicVoucherID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_ClinicItem> the_DO_items = (from c in dc_bil.EMR_ClinicItems where c.ClinicVoucherID == the_record.ClinicVoucherID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.ClinicVoucherItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.VoucherStatus == "Completed" || the_record.VoucherStatus == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_ClinicItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Clinic Sale", new_move_item.ClinicVoucherItemID, the_record.ClinicVoucherNo, the_record.VoucherDate.Value, "Clinic ID", the_record.ClinicVoucherID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Clinic Sale", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Clinic Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion



            }
            #endregion

            #region InPatient
            else if (transactionType == "InPatient")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_InPatient the_record = (from c in dc_bil.EMR_InPatients where c.InPatientVoucherID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_InPatientItem> the_DO_items = (from c in dc_bil.EMR_InPatientItems where c.InPatientVoucherID == the_record.InPatientVoucherID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.InPatientItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.VoucherStatus == "Completed" || the_record.VoucherStatus == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_InPatientItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("Inpatient Sale", new_move_item.InPatientItemID, the_record.InPatientVoucherNo, the_record.VoucherDate.Value, "Inpatient ID", the_record.InPatientVoucherID,
                                Convert.ToDecimal(new_move_item.TotalQty), "Inpatient Sale", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "Inpatient Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion

            #region OT Sell
            else if (transactionType == "ot_sell")
            {
                #region stock flow
                INV_StockFlow the_flow = (from c in dc_st.INV_StockFlows where c.RefID == transactionID select c).FirstOrDefault();
                if (the_flow != null)
                {
                    dc_st.INV_StockFlows.DeleteOnSubmit(the_flow);
                }
                EMR_OT the_record = (from c in dc_bil.EMR_OTs where c.OTVoucherID == transactionID select c).FirstOrDefault();

                if (the_record != null)
                {
                    Mst_Location the_location = (from c in dc_mst.Mst_Locations where c.LocationID == the_record.LocationID select c).FirstOrDefault();
                    //delete previous transaction
                    List<EMR_OTItem> the_DO_items = (from c in dc_bil.EMR_OTItems where c.OTVoucherID == the_record.OTVoucherID select c).ToList();
                    List<string> the_DO_item_ids = (from c in the_DO_items select c.OTVoucherItemID).ToList();
                    List<INV_StockFlow> the_transactions = (from c in dc_st.INV_StockFlows where the_DO_item_ids.Contains(c.RefID) select c).ToList();
                    dc_st.INV_StockFlows.DeleteAllOnSubmit(the_transactions);
                    dc_st.SubmitChanges();

                    if (the_record != null)
                    {
                        if ((the_record.VoucherStatus == "Completed" || the_record.VoucherStatus == "Credit Completed") && the_record.Active == true)
                        {
                            foreach (EMR_OTItem new_move_item in the_DO_items)
                            {
                                INV_StockFlow the_new_out_flow = Do_Stock_FlowObject("OT Sale", new_move_item.OTVoucherItemID, the_record.OTVoucherNo, the_record.VoucherDate.Value, "OT ID", the_record.OTVoucherID,
                                Convert.ToDecimal(new_move_item.TotalQty), "OT Sale", "Out", new_move_item.ItemID, "", "", the_record.LocationID, the_location.LocationGroup, "OT Sale");
                                dc_st.INV_StockFlows.InsertOnSubmit(the_new_out_flow);
                            }
                        }
                    }
                }
                dc_st.SubmitChanges();
                #endregion
            }
            #endregion
            return "Success";
        }
    
        public static string check_all_stock_balance(string date, string issue_id, string location_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            string Text = "";
            int stock_check = 0;
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime date_search = DateTime.Today;
            DateTime.TryParseExact(date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out date_search);
        
            List<INV_StoreIssueItemView> the_issue_item_record = (from c in dc.INV_StoreIssueItemViews where c.Active && c.IssueID == issue_id select c).ToList();
            if (the_issue_item_record != null)
            {
                String[] Stock_Run_out_Items = new string[the_issue_item_record.Count];
                foreach (INV_StoreIssueItemView New_record in the_issue_item_record)
                {
                    decimal item_balance_in_stock = Convert.ToDecimal(check_stock_balance(date, New_record.ItemID, location_id));
                    if (New_record.TotalIssueQty > item_balance_in_stock && item_balance_in_stock>=0)
                    {
                        Stock_Run_out_Items[0 + stock_check] = New_record.ItemName;
                        stock_check++;

                    }
                }
                for (int i = 0; i < stock_check; i++)
                {
                    Text += Stock_Run_out_Items[i] + " ,";
                }
                if (stock_check > 1)
                {
                    // throw new Exception(Text + " are  not enought in stock.");    
                    return Text + " are  not enought in stock.";
                }
                else if (stock_check == 1)
                {
                    //  throw new Exception(Text + "is not enought in stock.");      
                    return Text + " is not enought in stock.";
                }
                else
                {
                    return "Success";
                }
            }
            else
            {
                return "Success";
            }

        }


        public static string check_stock_balance(string date, string item_id, string location_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            decimal ret = 0;
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime date_search = DateTime.Today;
            DateTime.TryParseExact(date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out date_search);

            INV_Stock_Flow_Summary_By_ItemResult ruselt = dc.INV_Stock_Flow_Summary_By_Item(date_search.Date, date_search.Date, item_id, location_id, "").FirstOrDefault();
            if (ruselt != null)
            {
                ret = ruselt.Closing;
            }

            EMR_Item item = (from c in dc_master.EMR_Items where c.ItemID == item_id && c.Active == true select c).FirstOrDefault();
            if (item != null)
            {
                return ret.ToString() + "~" + item.isStockCount;

            }
            else
            {
                return ret.ToString() + "~" +false;


            }

        }

        public static string ChangetoInitalStage(string refID,string refType,string UserID)

        {
            try
            {

                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, UserID, "delete"))
                {
                    return "Permission : You don't have permission to delete this record";
                }
                LINQ_INVDataContext dc_st = new LINQ_INVDataContext();
                LINQ_BillingDataContext dc_bil = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();

                //            First Stage
                //Status = New in individual Record
                if (refType == "Sell")
                {
                    EMR_Invoice the_record = (from c in dc_bil.EMR_Invoices where c.InvoiceID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "clinic_sell")
                {
                    EMR_Clinic the_record = (from c in dc_bil.EMR_Clinics where c.ClinicVoucherID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.VoucherStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "InPatient")
                {
                    EMR_InPatient the_record = (from c in dc_bil.EMR_InPatients where c.InPatientVoucherID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.VoucherStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                    Fin_Deposit Deposit_record = (from c in dc_fin.Fin_Deposits where c.RefNO == the_record.InPatientVoucherNo select c).FirstOrDefault();
                    if (Deposit_record != null)
                    {
                        Deposit_record.UseAmount = 0;
                        Deposit_record.Remains = Deposit_record.Deposit;
                        Deposit_record.VoucherStatus = "Received";
                    }
                }
                else if (refType == "OT")
                {
                    EMR_OT the_record = (from c in dc_bil.EMR_OTs where c.OTVoucherID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.VoucherStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                        Fin_Deposit Deposit_record = (from c in dc_fin.Fin_Deposits where c.RefNO == the_record.OTVoucherNo select c).FirstOrDefault();
                        if (Deposit_record != null)
                        {
                            Deposit_record.UseAmount = 0;
                            Deposit_record.Remains = Deposit_record.Deposit;
                            Deposit_record.VoucherStatus = "Received";
                        }
                    }

                }
                else if (refType == "Deposit")
                {

                    Fin_Deposit the_record = (from c in dc_fin.Fin_Deposits where c.DepositID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.VoucherStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }  else if (refType == "SaleReturn")
                {

                    Fin_SaleReturn the_record = (from c in dc_fin.Fin_SaleReturns where c.ReturnID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.ReturnStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "stock_in")
                {

                    INV_StockIn the_record = (from c in dc_st.INV_StockIns where c.StockInID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.StockInStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "consigment")
                {

                    INV_Consignment the_record = (from c in dc_st.INV_Consignments where c.CSID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "locationMove")
                {

                    INV_LocationMove the_record = (from c in dc_st.INV_LocationMoves where c.LocationMoveID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "StoreReceipt")
                {

                    INV_StoreReceipt the_record = (from c in dc_st.INV_StoreReceipts where c.ReceiptID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.ReceiptStatus = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "StoreException")
                {

                    INV_StockException the_record = (from c in dc_st.INV_StockExceptions where c.StockExceptionID == refID && c.Active == true select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "CreditPaid")
                {

                    Fin_CreditPaid the_record = (from c in dc_fin.Fin_CreditPaids where c.CreditPaidID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "CreditReceive")
                {

                    Fin_CreditReceive the_record = (from c in dc_fin.Fin_CreditReceives where c.CreditReceivedID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "ConsignmentRefund")
                {

                    Fin_ConsignmentRefund the_record = the_record = (from c in dc_fin.Fin_ConsignmentRefunds where c.ConRefundID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                    }
                }
                else if (refType == "PO")
                {

                    Fin_PO the_record = (from c in dc_fin.Fin_POs where c.POID == refID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        the_record.Status = "New";
                        the_record.ModifiedBy = UserID;
                        the_record.ModifiedOn = DateTime.Now;
                        INV_StoreReceipt the_record_receipt = (from c in dc_st.INV_StoreReceipts where c.SRRefNo == the_record.PONo select c).FirstOrDefault();
                        if (the_record_receipt != null)
                        {
                            dc_st.INV_StoreReceipts.DeleteOnSubmit(the_record_receipt);
                        }
                    }
                   
                }
                dc_bil.SubmitChanges();

                //Income
                //Delete Income or status "Cancel"
                List<Fin_Income> the_incomes = (from c in dc_fin.Fin_Incomes where c.IncomeID == refID select c).ToList();
                foreach (Fin_Income row in the_incomes)
                {
                    row.IncomeStatus = "Cancelled";
                    row.ModifiedBy = UserID;
                    row.ModifiedOn = DateTime.Now;
                }
                List<Fin_Expense> the_expenses = (from c in dc_fin.Fin_Expenses where c.ExpenseID == refID || c.RefID==refID select c).ToList();
                foreach (Fin_Expense row in the_expenses)
                {
                    row.ExpenseStatus = "Cancelled";
                    row.ModifiedBy = UserID;
                    row.ModifiedOn = DateTime.Now;
                }
                dc_fin.SubmitChanges();
                //Stock Flow
                //Delete(By SubRef)
                List<INV_StockFlow> the_stock_flows = (from c in dc_st.INV_StockFlows where c.SubRefID == refID select c).ToList();

              
                //Delete Expire Out
                //Call(CalculateTotalOut)
                //foreach (INV_StockFlow row in the_stock_flows)
                //{
                //    INV_ExpireOut the_record = (from c in dc_st.INV_ExpireOuts where c.RefID == row.RefID select c).FirstOrDefault();
                //    if (the_record != null)
                //    {
                //        the_record.Active = false;
                //        the_record.ModifiedBy = UserID;
                //        the_record.ModifiedOn = DateTime.Now;
                //        Controller_INVExpireDate.CalculateTotalOut(the_record.ExpireInID);
                //    }
                //    dc_st.SubmitChanges();
                //}

                dc_st.INV_StockFlows.DeleteAllOnSubmit(the_stock_flows);
                dc_st.SubmitChanges();

                return "Success";
            }
            catch(Exception e)
            {
                return "Fail~"+e.Message;
            }
        }
        ///Check Stock Balance for Medical Record Page Medicine Item
        public static string check_stockBalance(string date, string item_id, string location_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();

            decimal ret = 0;
            DateTime date_search;

            // More flexible date parsing
            if (!DateTime.TryParse(date, out date_search))
            {
                date_search = DateTime.Today;
            }

            // If location_id is not provided, sum stock across all locations
            var stockQuery = dc.INV_Stock_Flow_Summary_By_Item(date_search.Date, date_search.Date, item_id, location_id, "");

            if (string.IsNullOrEmpty(location_id))
            {
                ret = stockQuery.Sum(r => r.Closing); // Sum stock if no location_id
            }
            else
            {
                var result = stockQuery.FirstOrDefault();
                if (result != null)
                {
                    ret = result.Closing;
                }
            }

            // Fetch item details
            EMR_Item item = dc_master.EMR_Items.FirstOrDefault(c => c.ItemID == item_id && c.Active == true);

            // Ensure safe null handling for isStockCount
            return ret.ToString("0.00") + "~" + (item?.isStockCount ?? false);
        }
    }
}

