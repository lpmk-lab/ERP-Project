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
    public class Controller_Mst_ServiceType_Item
    {
        static string AccessProgramCode = "MASTER";

        /* for get all Unit */
        public static List<Mst_ServiceTypeItemView> GetAllServiceTypeItem(string serviceitem_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypeItemViews
                    where c.Active == true && c.ServiceTypeItemID == serviceitem_id
                    orderby c.ItemName ascending
                    select c).ToList();
        }





        public static string GetAllServiceTypeItem_forAutoComplete(string RequestID, string servicetype_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_ServiceTypeItemViews
                         where c.Active == true && c.ServiceTypeID == servicetype_id
                         orderby c.CreatedOn descending
                         select new Mst_ServiceTypeItemView
                         {
                             ItemName = c.ItemName,
                             ServiceTypeItemID = c.ServiceTypeItemID,
                             DefaultItemQty = c.DefaultItemQty,
                             ServiceTypeName = c.ServiceTypeName,
                             ItemCost = c.ItemCost,
                             ItemPrice = c.ItemPrice,
                             UomLabel = c.UomLabel,
                          
                             ServiceTypeID = c.ServiceTypeID,
                             ItemID = c.ItemID,
                             UnitID=c.UnitID,
                             CreatedByCode = c.CreatedByCode,
                             UOMCombineIDs=c.UOMCombineIDs,
                             UOMCombineLabels=c.UOMCombineLabels

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllServiceTypeItem(string RequestID, string servicetype_id, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment          
            var Query = (from c in dc.Mst_ServiceTypeItemViews
                         where c.Active == true && (servicetype_id == "" || c.ServiceTypeID == servicetype_id)
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.ServiceTypeName.Contains(searchText)
                                    || c.ItemName.Contains(searchText)
                                     || c.ServiceTypeCode.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.ItemName);

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ItemName = row.ItemName;
                the_record.ServiceTypeItemID = row.ServiceTypeItemID;
                the_record.DefaultItemQty = row.DefaultItemQty;
                the_record.ServiceTypeName = row.ServiceTypeName;
                the_record.ItemCost = row.ItemCost;
                the_record.ItemPrice = row.ItemPrice;
                the_record.UomLabel = row.UomLabel;
                the_record.ServiceTypeID = row.ServiceTypeID;
                the_record.ItemID = row.ItemID;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one Unit */
        public static Mst_ServiceTypeItemView GetServiceTypeitem(string serviceitem_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypeItemViews where c.ServiceTypeItemID == serviceitem_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Unit */
        public static string DeleteServiceTypeItem(string serviceitem_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                Mst_ServiceTypeItem schedule = new Mst_ServiceTypeItem();
                schedule = (from c in dc.Mst_ServiceTypeItems where c.ServiceTypeItemID == serviceitem_id && c.Active == true select c).FirstOrDefault();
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

        /* for save Unit */
        public static string SaveServiceTypeItem(string serviceitem_id, string user_id, string service_type_id, string itemid,string qty , string price,string cost,string UnitId,string DefaultQTY,string Total, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ServiceTypeItem the_record = new Mst_ServiceTypeItem();
                Mst_ServiceTypeItem check_name = new Mst_ServiceTypeItem();

                if (serviceitem_id == "" || serviceitem_id == null)
                {
                    Mst_ServiceTypeItem old_item = (from c in dc.Mst_ServiceTypeItems where c.ItemID == itemid && c.ServiceTypeID == service_type_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new Mst_ServiceTypeItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ServiceTypeItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ServiceTypeID = service_type_id

                        };
                        dc.Mst_ServiceTypeItems.InsertOnSubmit(the_record);
                        serviceitem_id = the_record.ServiceTypeItemID;
                    }

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Mst_ServiceTypeItems where c.ServiceTypeItemID == serviceitem_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }



                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.ItemID = itemid;
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                the_record.ItemPrice = Price;
                //decimal DefaultItemQty = 0;
                //decimal.TryParse(qty, out DefaultItemQty);
                //the_record.DefaultItemQty = DefaultItemQty;
                decimal.TryParse(qty, out decimal item_qty);
                the_record.DefaultItemQty = item_qty;

                decimal ItemCost = 0;
                decimal.TryParse(cost, out ItemCost);
                the_record.ItemCost = ItemCost;
                the_record.UnitID = UnitId;
                //decimal DefaultUnitQty = 0;
                //decimal.TryParse(DefaultQTY, out DefaultUnitQty);
                //the_record.DefaultUnitQty = DefaultUnitQty;
                decimal.TryParse(DefaultQTY, out decimal default_qty);
                the_record.DefaultUnitQty = default_qty;

                //decimal TotalQty = 0;
                //decimal.TryParse(Total, out TotalQty);
                //the_record.TotalQty = TotalQty;
                decimal.TryParse(Total, out decimal total_qty);
                the_record.TotalQty = total_qty;
                #region update the log for Service Person

                Mst_ServiceTypeItem log_obj = dc.GetChangeSet().Updates.OfType<Mst_ServiceTypeItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_ServiceTypeItems.GetModifiedMembers(log_obj).ToList(), serviceitem_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ServiceTypeItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for Unit advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_ServiceTypeItemViews
                                        where
                       (
                        c.ServiceTypeName.Contains(search_text)


                      || c.ServiceTypeCode.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ServiceTypeName).ToList();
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