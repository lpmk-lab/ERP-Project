using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;


namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_StockRequest
    {
        public static INV_StockRequest Do_Stock_RequestObject(string ref_id, string ref_type,
string ref_no, DateTime ref_date, decimal qty, decimal total_qty,decimal issue_qty,decimal total_issue, decimal remian_qty, decimal total_remain, string def_unit, string request_title, string sub_ref_id, string sub_ref_type, string itemid, string unit_id, string station_id,  string location_id, string locationgroup)
        {
            return new INV_StockRequest()
            {
                RefID = ref_id,
                RefType = ref_type,
                StockRequestID = Guid.NewGuid().ToString(),
                RefNo = ref_no,
                RefDate = ref_date,
                RequestOn = DateTime.Now,
                RequestQty = qty,
                IssueQty = issue_qty,
                TotalIssueQty = total_issue,
                TotalRequestQty = total_qty,
                RemainQty = remian_qty,
                TotalRemainQty = total_remain,
                DefaultUnit = def_unit,
                RequestTitle = request_title,
                SubRefID = sub_ref_id,
                SubRefType = sub_ref_type,
                ItemID = itemid,
                UnitID = unit_id,
                CreatedBy = "",
                CreatedOn = DateTime.Now,
                LocationID = location_id,
                LocationGroup = locationgroup,
                StationID = station_id
            };
        }


        public static string update_stock_request(string requestType, string requestID)
        {
            LINQ_INVDataContext dc_st = new LINQ_INVDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();

            #region Store Request
            if (requestType == "material request")
            {
                INV_MR the_mr = (from c in dc_st.INV_MRs where c.MRID == requestID select c).FirstOrDefault();

                if (the_mr != null)
                {
                    #region stock flow
                    INV_StockRequest the_flow = (from c in dc_st.INV_StockRequests where c.RefID == requestID select c).FirstOrDefault();
                    if (the_flow != null)
                    {
                        dc_st.INV_StockRequests.DeleteOnSubmit(the_flow);
                    }

                    INV_MR the_record = (from c in dc_st.INV_MRs where c.MRID == requestID select c).FirstOrDefault();
                    if (the_record != null)
                    {
                        List<INV_MRItem> in_items = (from c in dc_st.INV_MRItems where c.MRID == the_record.MRID select c).ToList();
                        List<string> in_item_ids = (from c in in_items select c.MRItemID).ToList();

                        List<INV_StockRequest> delete_stock_flows = (from c in dc_st.INV_StockRequests where in_item_ids.Contains(c.RefID) select c).ToList();
                        dc_st.INV_StockRequests.DeleteAllOnSubmit(delete_stock_flows);

                        dc_st.SubmitChanges();
                        if (the_record != null)
                        {                            
                            if ((the_record.MRStatus != "New" && the_record.MRStatus != "Rejected") && the_record.Active == true)
                            {
                                List<INV_MRItem> new_move_items = (from c in in_items where c.Active == true orderby c.CreatedOn select c).ToList();
                                foreach (INV_MRItem new_move_item in new_move_items)
                                {
                                    var uom_conversion = (from c in dc_mst.EMR_ItemUOMConversions
                                                          where c.Active == true && c.FromUOM == new_move_item.UnitID
                                                          orderby c.Conversion descending
                                                          select c).FirstOrDefault();
                                    decimal conversion = 1;
                                    var uom = "";
                                    var unit_id = new_move_item.UnitID;
                                    if(new_move_item.UnitID!="")
                                    uom = (from c in dc_mst.EMR_ItemUOMs where c.Active == true && c.ItemUOMID == new_move_item.UnitID select c.UomLabel).FirstOrDefault().ToString();

                                    if (uom_conversion != null)
                                    {
                                        conversion = Convert.ToDecimal(uom_conversion.Conversion);
                                        var item_uom = (from c in dc_mst.EMR_ItemUOMs where c.Active == true && c.ItemUOMID == uom_conversion.ToUOM select c).FirstOrDefault();
                                        uom = item_uom.UomLabel;
                                        unit_id = item_uom.ItemUOMID;
                                    }
                                    string total_qty = (Convert.ToDecimal(new_move_item.RequestQty) * conversion).ToString();
                                  
                                    INV_StockRequest the_new_out_flow = Do_Stock_RequestObject(new_move_item.MRItemID, the_record.MRType, the_record.MRNo, the_record.MRDate.Value, Convert.ToDecimal(new_move_item.RequestQty), Convert.ToDecimal(total_qty), Convert.ToDecimal(new_move_item.IssueQty), Convert.ToDecimal(total_qty) - Convert.ToDecimal(new_move_item.TotalRemainQty), Convert.ToDecimal(new_move_item.RemainQty), Convert.ToDecimal(new_move_item.TotalRemainQty), uom, "Manual Request", the_record.MRID,
                                        "Manual Request", new_move_item.ItemID, new_move_item.UnitID, the_record.StationID, "","");
                                    dc_st.INV_StockRequests.InsertOnSubmit(the_new_out_flow);
                                }
                            }
                        }
                    }
                    dc_st.SubmitChanges();
                    #endregion
                }

            }
            #endregion

            return "Success";
        }
    }
}

