using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    /* Author :  NNH */
    public class Controller_MstItem
    {
        static string AccessProgramCode = "MASTER";

        /* for get all item  */
        public static string GetAllItemDataJSON(string RequestID, string searchText, string item_group_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.ItemGroupName.Contains(searchText)
                         || c.ItemName.Contains(searchText)
                         || c.ManualCode.Contains(searchText)
                         || c.GenericName.Contains(searchText)
                         || c.ShortCode.Contains(searchText)
                      || c.ItemNo.ToString().Contains(searchText)))

                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ShortCode + "  " + row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.Description = row.Description;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.ItemNameAndItemNo = row.ShortCode + row.ItemName;


                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        /* for get EMR Medicine item  */
        public static string GetAllMedicineItemDataJSON(string RequestID, string searchText, string item_group_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.ItemGroupName.Contains(searchText)
                         || c.ItemName.Contains(searchText)
                         || c.ManualCode.Contains(searchText)
                         || c.GenericName.Contains(searchText)
                         || c.ShortCode.Contains(searchText)
                      || c.ItemNo.ToString().Contains(searchText)))

                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.Description = row.Description;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.ItemNameAndItemNo = row.ItemName + " ( " + row.ItemNo + " )";


                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetNotConsignmentItemDataJSON(string RequestID, string searchText, string item_group_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.ItemGroupName.Contains(searchText)
                         || c.ItemName.Contains(searchText)
                         || c.ManualCode.Contains(searchText)
                         || c.GenericName.Contains(searchText)
                         || c.ShortCode.Contains(searchText)
                      || c.ItemNo.ToString().Contains(searchText)))

                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.ItemNameAndItemNo = row.ItemName + " ( " + row.ItemNo + " )";


                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllItemByItemGroupingDataJSON(string RequestID, string searchText, string item_group_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var Query = new List<EMR_ItemVIew>();
            switch (item_group_type)
            {

                case "Medicine":
                    Query = (from c in dc.EMR_ItemVIews
                             where
                             c.Active == true && 
                             //c.Description != "Glasses" && 
                             ((searchText == "ALL") ||
                             (
                            c.ItemGroupName.Contains(searchText)
                             || c.ItemName.Contains(searchText)
                             || c.ManualCode.Contains(searchText)
                             || c.GenericName.Contains(searchText)
                             || c.ShortCode.Contains(searchText)
                          || c.ItemNo.ToString().Contains(searchText)))
                             //&& (c.GenericName== "OT" || c.GenericName== "Medicine")

                             select c).ToList();
                    break;
                case "Glasses":
                    Query = (from c in dc.EMR_ItemVIews
                             where c.Active == true &&
                             //c.Description == "Glasses" && 
                             ((searchText == "ALL") || (
                            c.ItemGroupName.Contains(searchText)
                             || c.ItemName.Contains(searchText)
                             || c.ManualCode.Contains(searchText)
                             || c.GenericName.Contains(searchText)
                             || c.ShortCode.Contains(searchText)
                          || c.ItemNo.ToString().Contains(searchText)))
                             //&& (c.GenericName == "OT" || c.GenericName == "Glasses" /*|| c.GenericName == "Xray UltraSound"*/ )
                             select c).ToList();
                    break;
                case "Xray":
                    Query = (from c in dc.EMR_ItemVIews
                             where c.Active == true && ((searchText == "ALL") || (
                            c.ItemGroupName.Contains(searchText)
                             || c.ItemName.Contains(searchText)
                             || c.ManualCode.Contains(searchText)
                             || c.GenericName.Contains(searchText)
                             || c.ShortCode.Contains(searchText)
                          || c.ItemNo.ToString().Contains(searchText)))
                              //&& (c.GenericName == "OT" || c.GenericName == "Xray" /*|| c.GenericName == "Xray UltraSound"*/ )
                             select c).ToList();
                    break;
                case "UltraSound":
                    Query = (from c in dc.EMR_ItemVIews
                             where c.Active == true && ((searchText == "ALL") || (
                            c.ItemGroupName.Contains(searchText)
                             || c.ItemName.Contains(searchText)
                             || c.ManualCode.Contains(searchText)
                             || c.GenericName.Contains(searchText)
                             || c.ShortCode.Contains(searchText)
                          || c.ItemNo.ToString().Contains(searchText)))
                              //&& (c.GenericName == "OT" || c.GenericName == "UltraSound" /*|| c.GenericName == "Xray UltraSound"*/ )
                             select c).ToList();
                    break;
            }
            //Add into Query Statment

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.isLuckyDraw = row.isLuckyDraw;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.ItemNameAndItemNo = row.ItemName + " ( " + row.ItemNo + " )";


                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isMaterial = row.isMaterial;
                if (row.isMaterial == true)
                {
                    the_record.Type = "Material";
                }
                else
                {
                    the_record.Type = "Drug";
                }
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        /* for get all item  */
        public static string GetAllItemJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemNo = c.ItemNo,
                             ItemName = c.ItemName,
                             ManualCode = c.ManualCode,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             Description = c.Description,
                             SupplierID = c.SupplierID,
                             SupplierName = c.SupplierName,
                             Status = c.Status,
                             InventUOMID = c.InventUOMID,
                             UomLabel = c.UomLabel,

                             DefaultItemPrice = c.DefaultItemPrice,
                             WarningLevelQuantity = c.WarningLevelQuantity,
                             Remark = c.Remark,
                             UOMCombineLabels = c.UOMCombineLabels,
                             UOMCombineIDs = c.UOMCombineIDs,
                             ShortCode = c.ShortCode,
                             ShowSeq = c.ShowSeq,
                             isMaterial = c.isMaterial,
                             isStockCount = c.isStockCount,
                             isCheckExpire = c.isCheckExpire,
                             BrandName = c.BrandName,
                             ItemSupplierName = c.ItemSupplierName,
                             isLuckyDraw = c.isLuckyDraw,

                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (EMR_ItemVIew row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ShortCode + "  " + row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                the_record.isLuckyDraw = row.isLuckyDraw;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllItemPOS(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemNo = c.ItemNo,
                             ItemName = c.ItemName,
                             ManualCode = c.ManualCode,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             Description = c.Description,
                             SupplierID = c.SupplierID,
                             SupplierName = c.SupplierName,
                             Status = c.Status,
                             InventUOMID = c.InventUOMID,
                             UomLabel = c.UomLabel,

                             DefaultItemPrice = c.DefaultItemPrice,
                             WarningLevelQuantity = c.WarningLevelQuantity,
                             Remark = c.Remark,
                             UOMCombineLabels = c.UOMCombineLabels,
                             UOMCombineIDs = c.UOMCombineIDs,
                             ShortCode = c.ShortCode,
                             ShowSeq = c.ShowSeq,
                             isMaterial = c.isMaterial,
                             isStockCount = c.isStockCount,
                             isCheckExpire = c.isCheckExpire,
                             BrandName = c.BrandName,
                             ItemSupplierName = c.ItemSupplierName,

                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (EMR_ItemVIew row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        /* for get top hundred item*/
        public static List<EMR_ItemVIew> GetTopHundredItems(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemVIews
                    where c.Active == true
                    orderby c.ItemNo descending
                    select c).Take(100).ToList();

        }

        /* for get all item*/
        public static List<EMR_ItemVIew> GetAllItem(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemVIews
                    where c.Active == true /*&& (c.GenericName != "Service" && c.Description != "Service")*/
                    orderby c.ItemNo descending
                    select c).ToList();

        }

        /* for get all item*/
        public static List<EMR_ItemVIew> GetAllSearchItems(string RequestID, string SearchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemVIews
                    where c.Active == true &&
                    (
                        (SearchText == "") ||
                        (
                            SearchText != "" &&
                            (
                                c.ItemName.Contains(SearchText)
                              || c.ManualCode.Contains(SearchText)
                              || c.ItemGroupName.Contains(SearchText)
                              || c.GenericName.Contains(SearchText)
                              || c.ShowSeq.Contains(SearchText)
                              || c.ShortCode.Contains(SearchText)
                              || c.Remark.Contains(SearchText)
                            )
                        )
                    )
                    orderby c.ItemNo descending
                    select c).ToList();

        }

        /* for get one item*/
        public static EMR_ItemVIew GetItem(string item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemVIews where c.ItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get all item for auto complete box */
        public static string GetAllItemDataJSONAutoComplete(string RequestID, string searchText, string item_group_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true && c.ItemName == searchText
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get all item  */
        public static string GetAllItemJSON_forAutoCompleteByGrouping(string RequestID, string item_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = new List<EMR_ItemVIew>();
            Query = (from c in dc.EMR_ItemVIews
                     where c.Active == true
                     //&& c.Description == "Medicine"
                     //&& (c.GenericName == "OT" || c.GenericName == "Medicine")
                     select new EMR_ItemVIew
                     {
                         ItemID = c.ItemID,
                         ItemName = c.ItemName,
                         ManualCode = c.ManualCode,
                         GenericID = c.GenericID,
                         GenericName = c.GenericName,
                         SupplierID = c.SupplierID,
                         SupplierName = c.SupplierName,
                         UOMCombineLabels = c.UOMCombineLabels,
                         UOMCombineIDs = c.UOMCombineIDs,
                         BrandName = c.BrandName,
                         ShortCode = c.ShortCode,
                         ItemSupplierName = c.ItemSupplierName,
                         isCheckExpire = c.isCheckExpire,
                         isLuckyDraw = c.isLuckyDraw
                     }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName =row.ShortCode+"  " + row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;
                the_record.isLuckyDraw = row.isLuckyDraw;

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllItemJSON_forAutoComplete(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true
                         orderby c.ItemName
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ManualCode = c.ManualCode,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             SupplierID = c.SupplierID,
                             SupplierName = c.SupplierName,
                             UOMCombineLabels = c.UOMCombineLabels,
                             UOMCombineIDs = c.UOMCombineIDs,
                             BrandName = c.BrandName,
                             ItemSupplierName = c.ItemSupplierName,
                             ShortCode = c.ShortCode,
                             isCheckExpire = c.isCheckExpire
                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ShortCode + "  " + row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllItemJSONByGeneric_forAutoComplete(string RequestID,string genericId)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true && c.GenericID== genericId
                         orderby c.ItemName 
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             
                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
    
                the_record.ItemName = row.ItemName;
               
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetNotCosingmetItemJSON_forAutoComplete(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true 
                         orderby c.ItemName
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ManualCode = c.ManualCode,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             SupplierID = c.SupplierID,
                             SupplierName = c.SupplierName,
                             UOMCombineLabels = c.UOMCombineLabels,
                             UOMCombineIDs = c.UOMCombineIDs,
                             BrandName = c.BrandName,
                             ItemSupplierName = c.ItemSupplierName,
                             isCheckExpire = c.isCheckExpire
                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.ManualCode = row.ManualCode;
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.GenericID = row.GenericID;
                the_record.GenericName = row.GenericName;
                the_record.SupplierID = row.SupplierID;
                the_record.SupplierName = row.SupplierName;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.Status = row.Status;
                the_record.InventUOMID = row.InventUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.itemGroupType = row.itemGroupType;
                the_record.AlertNote = row.AlertNote;
                the_record.UOMCombineLabels = row.UOMCombineLabels;
                the_record.UOMCombineIDs = row.UOMCombineIDs;
                the_record.DefaultItemPrice = row.DefaultItemPrice;
                the_record.WarningLevelQuantity = row.WarningLevelQuantity;
                the_record.Remark = row.Remark;
                the_record.BrandName = row.BrandName;
                the_record.ItemSupplierName = row.ItemSupplierName;

                the_record.ShortCode = row.ShortCode;
                the_record.ShowSeq = row.ShowSeq;
                the_record.isMaterial = row.isMaterial;
                the_record.isStockCount = row.isStockCount;
                the_record.isCheckExpire = row.isCheckExpire;

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllItemJSONPOS(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemVIews
                         where c.Active == true 
                         orderby c.ItemName
                         select new EMR_ItemVIew
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ManualCode = c.ManualCode,
                             GenericID = c.GenericID,
                             GenericName = c.GenericName,
                             SupplierID = c.SupplierID,
                             SupplierName = c.SupplierName,
                             UOMCombineLabels = c.UOMCombineLabels,
                             UOMCombineIDs = c.UOMCombineIDs,
                             BrandName = c.BrandName,
                             ItemSupplierName = c.ItemSupplierName,
                             isCheckExpire = c.isCheckExpire
                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;



            foreach (var row in Query)
            {
                var uomList = (from c in dc.EMR_ItemUOMViews where c.ItemID == row.ItemID && c.Active == true select c).ToList();
                foreach (var uom in uomList)
                {
                    var uomPrice = (from c in dc.EMR_ItemPrices where c.UnitID == uom.ItemUOMID && c.Active == true select c).FirstOrDefault();
                    decimal price = 0;
                    if (uomPrice != null)
                    {
                        price = uomPrice.Price.Value;
                    }

                    var uomBarcode = (from c in dc.EMR_ItemBarcodeViews where c.UOMID == uom.ItemUOMID && c.Active == true select c).FirstOrDefault();
                    string barcode = "-";
                    if (uomBarcode != null)
                    {
                        barcode = uomBarcode.BarcodeNo;
                    }
                    dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                    the_record.ItemID = row.ItemID;
                    the_record.ItemName = row.ItemName;
                    the_record.ItemUomLabel = uom.UomLabel;
                    the_record.GenericID = row.GenericID;
                    the_record.GenericName = row.GenericName;
                    the_record.UomID = uom.ItemUOMID;
                    the_record.ItemSupplierName = row.ItemSupplierName;
                    the_record.ShowSeq = row.ShowSeq;
                    the_record.price = price;
                    the_record.barcode = barcode;
                    lists.Add(the_record);
                }
            }
            return lists.ToString();
        }
        /* for delete item */
        public static string DeleteItem(string item_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess("SPECIAL-PERMISSION", RequestID, "delete")) return "Error : You don't have permission to delete this record";

                EMR_Item schedule = new EMR_Item();
                schedule = (from c in dc.EMR_Items where c.ItemID == item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();

                List<EMR_ItemUOM> item_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item_id && c.Active == true select c).ToList();
                if (item_uom != null)
                    dc.EMR_ItemUOMs.DeleteAllOnSubmit(item_uom);

                List<EMR_ItemPrice> item_price = (from c in dc.EMR_ItemPrices where c.ItemID == item_id && c.Active == true select c).ToList();
                if (item_price != null)
                    dc.EMR_ItemPrices.DeleteAllOnSubmit(item_price);

                List<EMR_ItemBarcode> item_barcode = (from c in dc.EMR_ItemBarcodes where c.ItemID == item_id && c.Active == true select c).ToList();
                if (item_barcode != null)
                    dc.EMR_ItemBarcodes.DeleteAllOnSubmit(item_barcode);

                List<EMR_ItemUOMConversion> item_uom_conv = (from c in dc.EMR_ItemUOMConversions where c.ItemID == item_id && c.Active == true select c).ToList();
                if (item_uom_conv != null)
                    dc.EMR_ItemUOMConversions.DeleteAllOnSubmit(item_uom_conv);

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save item*/
        public static string SaveItem(
            string item_id,
            string user_id,
            string item_name,
            string manual_code,
            string item_group_id,
            string generic_id,
            string status,
            string uon_id,
            string price,
            string note,
            string remark,
            string shortcode,
            string seq,
            string warning_qty,
            string RequestID,
            string isMaterial,
            string isStockCount,
            string isCheckExpire,
            string isLuckyDraw,
            string brand_id,
            string supplier_id)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_Item the_record = new EMR_Item();
                EMR_Item check_name = new EMR_Item();
                bool isNewRecord = false;
                if (item_id == "" || item_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new EMR_Item()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ItemNo = Controller_RunningNo.GetNewRunningCode("Item_EMR", user_id),
                            UOMCombineIDs = "",
                            UOMCombineLabels = ""
                        };
                        dc.EMR_Items.InsertOnSubmit(the_record);
                        item_id = the_record.ItemID;
                        isNewRecord = true;


                    }
                    check_name = (from c in dc.EMR_Items where c.ItemName == item_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.EMR_Items where c.ItemID == item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_Items where c.ItemName == item_name && c.GenericID == generic_id && c.ItemID != item_id && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = item_name;
                    string NameOnly = item_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_Items where c.ItemName == resultCustName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                            resultCustName = tempCustName;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    item_name = resultCustName;
                }
                //end Customer Name Change
                decimal unit_price = 0;
                decimal.TryParse(price, out unit_price);
                int war_qty = 0;
                Int32.TryParse(warning_qty, out war_qty);

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemName = item_name.Replace("%27", "'");
                the_record.ManualCode = string.IsNullOrEmpty(manual_code) ? "" : manual_code.Replace("%27", "");
                the_record.AlertNote = string.IsNullOrEmpty(note) ? "" : note.Replace("%27", "");

                the_record.ItemGroupID = string.IsNullOrEmpty(item_group_id) ? "" : item_group_id;
                the_record.GenericID = string.IsNullOrEmpty(generic_id) ? "" : generic_id;
                the_record.Status = string.IsNullOrEmpty(status) ? "" : status;
                the_record.InventUOMID = string.IsNullOrEmpty(uon_id) ? "" : uon_id;
                the_record.DefaultItemPrice = unit_price;
                the_record.Remark = remark.Replace("%27", "'");
                the_record.ShortCode = string.IsNullOrEmpty(shortcode) ? "" : shortcode;
                the_record.ShowSeq = string.IsNullOrEmpty(seq) ? "" : seq;
                the_record.WarningLevelQuantity = war_qty;
                the_record.BrandID = brand_id;
                the_record.SupplierID = supplier_id;
              


                if (isMaterial == "true")
                {
                    the_record.isMaterial = true;
                }
                else
                {
                    the_record.isMaterial = false;
                }
                if (isStockCount == "true")
                {
                    the_record.isStockCount = true;
                }
                else
                {
                    the_record.isStockCount = false;
                }

                if (isCheckExpire == "true")
                {
                    the_record.isCheckExpire = true;
                }
                else
                {
                    the_record.isCheckExpire = false;
                }
                      
                if (isLuckyDraw == "true")
                {
                    the_record.isLuckyDraw = true;
                }
                else
                {
                    the_record.isLuckyDraw = false;
                }

                #region update the log for Items

                EMR_Item log_obj = dc.GetChangeSet().Updates.OfType<EMR_Item>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Items.GetModifiedMembers(log_obj).ToList(), item_id, user_id, "Item- " + the_record.ItemNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                if (isNewRecord == true)
                {
                    //Save UOM & ItemPrice
                    if (!string.IsNullOrEmpty(item_id))
                    {
                        string itemUOMID = ControllerINV_MRItem.SaveUOM("", user_id, "PCs", "Active", "1", item_id, RequestID);
                        string[] arrList = itemUOMID.Split('~');
                        if (!string.IsNullOrEmpty(arrList[1]) && arrList[0] == "Success")
                        {
                            Controller_EMRItemPrice.SavePrice("", user_id, item_id, arrList[1], "0", "0", RequestID);
                        }
                    }

                }
                return "Success~" + the_record.ItemID;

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
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                string log = "";
                List<EMR_Item> upoad_datas = new List<EMR_Item>();
                List<EMR_Generic> upoad_generic_datas = new List<EMR_Generic>();

                string[] ExcelRowDatas = parExcelRowDatas.Split('^');
                string First_unit = "";
                foreach (string ExcelRowData in ExcelRowDatas)
                {
                    string[] excelData = ExcelRowData.Split('~');

                    int columnIndex_forItemID = 0;
                    int columnIndex_forItemName = 1;
                    //int columnIndex_forGenericName = 2;
                    int columnIndex_forGroup = 3;
                    int columnIndex_forItemUnit = 4;
                    int columnIndex_forItemUnitSeq = 5;
                    int columnIndex_forItemUnitConv = 6;
                    int columnIndex_forItemPrice = 7;
                    int columnIndex_forItemBarcode = 8;
                    bool Check_UOMStrart = false;

                    string item_id = "";
                    string unit_id = "";
                    string generic_id = "";
                    string supplier_id = "";
                    string group_id = "";

                    //#region Upload Generic
                    //if (excelData[columnIndex_forGenericName] != "")
                    //{
                    //    EMR_Generic exit_generic = (from c in dc_emr.EMR_Generics where c.GenericName == excelData[columnIndex_forGenericName] && c.Active == true select c).FirstOrDefault();
                    //    if (exit_generic == null)
                    //    {
                    //        EMR_Generic upload_data = new EMR_Generic()
                    //        {
                    //            CreatedBy = RequestID,
                    //            CreatedOn = DateTime.Now,
                    //            Active = true,
                    //            GenericID = Guid.NewGuid().ToString(),
                    //            LastAction = Guid.NewGuid().ToString()
                    //        };
                    //        generic_id = upload_data.GenericID;
                    //        upload_data.ModifiedBy = RequestID;
                    //        upload_data.ModifiedOn = DateTime.Now;
                    //        upload_data.Description = "";
                    //        upload_data.GenericName = excelData[columnIndex_forGenericName];

                    //        dc_emr.EMR_Generics.InsertOnSubmit(upload_data);
                    //    }
                    //    else
                    //    {
                    //        generic_id = exit_generic.GenericID;
                    //    }
                    //}

                    #endregion

                    #region Upload Item Group
                    if (excelData[columnIndex_forGroup] != "")
                    {
                        Mst_ItemGroup exit_group = (from c in dc.Mst_ItemGroups where c.ItemGroupName == excelData[columnIndex_forGroup] && c.Active == true select c).FirstOrDefault();
                        if (exit_group == null)
                        {
                            Mst_ItemGroup upload_data = new Mst_ItemGroup()
                            {
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemGroupID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString(),
                                ItemGroupCode = Controller_RunningNo.GetNewRunningCode("EMR_ItemGroup", RequestID)
                            };
                            group_id = upload_data.ItemGroupID;
                            upload_data.ModifiedBy = RequestID;
                            upload_data.ModifiedOn = DateTime.Now;
                            upload_data.ItemGroupName = excelData[columnIndex_forGroup];
                            upload_data.Remark = "";
                            upload_data.Seq = 0;
                            upload_data.itemGroupType = "";

                            dc.Mst_ItemGroups.InsertOnSubmit(upload_data);
                        }
                        else
                        {
                            group_id = exit_group.ItemGroupID;
                        }
                    }

                    #endregion

                    #region Upload Item 

                    EMR_ItemVIew exit_item = (from c in dc.EMR_ItemVIews where c.ItemName == excelData[columnIndex_forItemName] && c.GenericName == "" && c.Active == true select c).FirstOrDefault();
                    if (exit_item == null)
                    {
                        EMR_Item upload_data = new EMR_Item()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ItemNo = Controller_RunningNo.GetNewRunningCode("Item_EMR", RequestID)
                        };
                        item_id = upload_data.ItemID;
                        decimal unit_price = 0;
                        //decimal.TryParse();

                        upload_data.ModifiedBy = RequestID;
                        upload_data.ModifiedOn = DateTime.Now;
                        upload_data.ItemName = excelData[columnIndex_forItemName];
                        upload_data.AlertNote = "";

                        upload_data.ItemGroupID = group_id;
                        upload_data.GenericID = generic_id;
                        upload_data.SupplierID = supplier_id;
                        upload_data.Status = "";
                        upload_data.InventUOMID = excelData[columnIndex_forItemUnit];
                        upload_data.DefaultItemPrice = unit_price;
                        upload_data.Remark = "";
                        upload_data.ShortCode = "";
                        upload_data.ShowSeq = "";
                        upload_data.WarningLevelQuantity = 0;



                        dc.EMR_Items.InsertOnSubmit(upload_data);
                        dc.SubmitChanges();

                    }
                    else
                    {
                        item_id = exit_item.ItemID;
                        Check_UOMStrart = true;
                    }



                    #endregion

                    #region Upload Item Unit
                    EMR_ItemUOM exit_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == item_id && c.UomLabel == excelData[columnIndex_forItemUnit] && c.Active == true select c).FirstOrDefault();
                    if (exit_uom == null)
                    {
                        EMR_ItemUOM upload_data = new EMR_ItemUOM()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        unit_id = upload_data.ItemUOMID;
                        upload_data.ModifiedBy = RequestID;
                        upload_data.ModifiedOn = DateTime.Now;
                        upload_data.ItemID = item_id;
                        upload_data.UomLabel = excelData[columnIndex_forItemUnit];
                        upload_data.ShowSeq = Convert.ToDecimal(excelData[columnIndex_forItemUnitSeq]);

                        upload_data.Status = "";

                        dc.EMR_ItemUOMs.InsertOnSubmit(upload_data);
                    }
                    else
                    {
                        unit_id = exit_uom.ItemUOMID;
                        exit_uom.ModifiedBy = RequestID;
                        exit_uom.ModifiedOn = DateTime.Now;
                        exit_uom.ItemID = item_id;
                        exit_uom.UomLabel = excelData[columnIndex_forItemUnit];
                        exit_uom.ShowSeq = Convert.ToDecimal(excelData[columnIndex_forItemUnitSeq]);

                        exit_uom.Status = "";
                    }

                    #endregion

                    #region Upload Item Price
                    if (excelData[columnIndex_forItemPrice] != "")
                    {
                        decimal price = Convert.ToDecimal(excelData[columnIndex_forItemPrice]);
                        decimal item_price = 0;
                        EMR_ItemPrice exit_itemPrice = (from c in dc.EMR_ItemPrices where c.ItemID == item_id && c.UnitID == unit_id && c.Active == true select c).FirstOrDefault();
                        if (exit_itemPrice == null)
                        {
                            EMR_ItemPrice upload_data = new EMR_ItemPrice()
                            {
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemPriceID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };

                            decimal.TryParse(excelData[columnIndex_forItemPrice], out item_price);
                            upload_data.ModifiedBy = RequestID;
                            upload_data.ModifiedOn = DateTime.Now;
                            upload_data.ItemID = item_id;
                            upload_data.UnitID = unit_id;
                            upload_data.Price = item_price;

                            dc.EMR_ItemPrices.InsertOnSubmit(upload_data);
                        }

                        else
                        {
                            decimal.TryParse(excelData[columnIndex_forItemPrice], out item_price);

                            exit_itemPrice.ModifiedBy = RequestID;
                            exit_itemPrice.ModifiedOn = DateTime.Now;
                            exit_itemPrice.ItemID = item_id;
                            exit_itemPrice.UnitID = unit_id;
                            exit_itemPrice.Price = item_price;
                        }
                    }

                    #endregion

                    #region Upload Item Barcode
                    if (excelData[columnIndex_forItemBarcode] != "")
                    {
                        EMR_ItemBarcode exit_barcode = (from c in dc.EMR_ItemBarcodes where c.ItemID == item_id && c.UOMID == unit_id && c.BarcodeNo == excelData[columnIndex_forItemBarcode] && c.Active == true select c).FirstOrDefault();
                        if (exit_barcode == null)
                        {
                            EMR_ItemBarcode upload_data = new EMR_ItemBarcode()
                            {
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemBarcodeID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };

                            upload_data.ModifiedBy = RequestID;
                            upload_data.ModifiedOn = DateTime.Now;
                            upload_data.ItemID = item_id;
                            upload_data.BarcodeNo = excelData[columnIndex_forItemBarcode];
                            upload_data.UOMID = unit_id;
                            upload_data.Remark = "";
                            upload_data.Status = "";
                            dc.EMR_ItemBarcodes.InsertOnSubmit(upload_data);
                        }
                        else
                        {
                            exit_barcode.ModifiedBy = RequestID;
                            exit_barcode.ModifiedOn = DateTime.Now;
                            exit_barcode.ItemID = item_id;
                            exit_barcode.BarcodeNo = excelData[columnIndex_forItemBarcode];
                            exit_barcode.UOMID = unit_id;
                            exit_barcode.Remark = "";
                            exit_barcode.Status = "";
                        }
                    }
                    #endregion


                    #region Upload Item Unit Conversion      
                    EMR_ItemUOMConversion exit_uom_conv = (from c in dc.EMR_ItemUOMConversions where c.ItemID == item_id && c.FromUOM == unit_id && c.Active == true select c).FirstOrDefault();

                    if (Check_UOMStrart == true && exit_uom_conv == null)
                    {
                        EMR_ItemUOMConversion upload_data = new EMR_ItemUOMConversion()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMCovID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        upload_data.ModifiedBy = RequestID;
                        upload_data.ModifiedOn = DateTime.Now;
                        upload_data.LastAction = Guid.NewGuid().ToString();
                        upload_data.ItemID = item_id;
                        upload_data.Name = "";

                        upload_data.FromUOM = unit_id;
                        upload_data.ToUOM = First_unit;

                        upload_data.Conversion = Convert.ToDecimal(excelData[columnIndex_forItemUnitConv]);

                        upload_data.ShowSeq = 0;

                        upload_data.Status = "Active";

                        dc.EMR_ItemUOMConversions.InsertOnSubmit(upload_data);

                    }
                    else
                    {
                        First_unit = unit_id;
                    }

                    #endregion

                    dc.SubmitChanges();
                    dc_emr.SubmitChanges();
                }


                return log;

            }
            catch (Exception ex)
            {

                return "Error : " + ex.Message;
            }

        }
        public static string ExcelImportAllDataSTD(string parExcelRowDatas, string companyid, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                string log = "";
                List<EMR_Item> upoad_datas = new List<EMR_Item>();
                List<EMR_Generic> upoad_generic_datas = new List<EMR_Generic>();

                string[] ExcelRowDatas = parExcelRowDatas.Split('^');
                string First_unit = "";
                foreach (string ExcelRowData in ExcelRowDatas)
                {
                    string[] excelData = ExcelRowData.Split('~');

                    int columnIndex_forItemID = 0;
                    int columnIndex_forItemName = 2;
                    //int columnIndex_forGenericName = 2;
                    int columnIndex_forGroup = 3;
                    int columnIndex_forItemUnit = 6;





                    #region Upload Item 

                    EMR_ItemVIew exit_item = (from c in dc.EMR_ItemVIews where c.ItemName == excelData[columnIndex_forItemName] && c.GenericName == "" && c.Active == true select c).FirstOrDefault();
                    if (exit_item == null)
                    {
                        EMR_Item upload_data = new EMR_Item()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            isMaterial = false,
                            isStockCount = true,
                            isCheckExpire = true,
                            isCS = false,
                            ItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ItemNo = Controller_RunningNo.GetNewRunningCode("Item_EMR", RequestID)
                        };

                        decimal unit_price = 0;
                        //decimal.TryParse();

                        upload_data.ModifiedBy = RequestID;
                        upload_data.ModifiedOn = DateTime.Now;
                        upload_data.ItemName = excelData[columnIndex_forItemName];
                        upload_data.AlertNote = "";

                        upload_data.ItemGroupID = "";

                        EMR_Generic recordGeneric = (from c in dc_emr.EMR_Generics where c.GenericName == excelData[columnIndex_forGroup] select c).FirstOrDefault();
                        upload_data.GenericID = recordGeneric.GenericID;

                        upload_data.SupplierID = "";
                        upload_data.Status = "";
                        upload_data.InventUOMID = "";
                        upload_data.DefaultItemPrice = unit_price;
                        upload_data.Remark = "";
                        upload_data.ShortCode = "";
                        upload_data.ShowSeq = "";
                        upload_data.WarningLevelQuantity = 0;



                        dc.EMR_Items.InsertOnSubmit(upload_data);
                        EMR_ItemUOM exit_uom = (from c in dc.EMR_ItemUOMs where c.ItemID == upload_data.ItemID && c.UomLabel == excelData[columnIndex_forItemUnit] && c.Active == true select c).FirstOrDefault();
                        if (exit_uom == null)
                        {
                            EMR_ItemUOM upload_dataU = new EMR_ItemUOM()
                            {
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemUOMID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };

                            upload_dataU.ModifiedBy = RequestID;
                            upload_dataU.ModifiedOn = DateTime.Now;
                            upload_dataU.ItemID = upload_data.ItemID;
                            upload_dataU.UomLabel = excelData[columnIndex_forItemUnit];
                            upload_dataU.ShowSeq = 0;

                            upload_dataU.Status = "";

                            dc.EMR_ItemUOMs.InsertOnSubmit(upload_dataU);
                        }

                        dc.SubmitChanges();
                    }




                    #endregion






                }


                return log;

            }
            catch (Exception ex)
            {

                return "Error : " + ex.Message;
            }

        }
        //static bool ConvertDatetime(string DateTimeData, out DateTime figerPrintDateTime)
        //{
        //    bool convert_time = false;
        //    figerPrintDateTime = DateTime.Today;
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "dd/MM/yyyy hh:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "dd/MM/yyyy HH:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d/M/yyyy H:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d/M/yyyy H:m", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d/M/yyyy HH:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d/M/yyyy hh:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }

        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d/M/yyyy hh:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }

        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "d-M-yyyy hh:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }

        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "dd-MM-yyyy hh:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }

        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "MM-dd-yyyy hh:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "M/d/yyyy hh:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "M/d/yyyy HH:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "MM/dd/yyyy hh:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "MM/dd/yyyy HH:mm", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    if (convert_time == false)
        //    {
        //        convert_time = DateTime.TryParseExact(DateTimeData, "M/d/yyyy hh:mm:ss", null, DateTimeStyles.None, out figerPrintDateTime);
        //    }
        //    return convert_time;
        //}
        //#endregion

        /* for item advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_ItemVIews
                                        where
                       (
                        c.ItemName.Contains(search_text)
                      || c.ItemGroupName.Contains(search_text)
                      || c.GenericName.Contains(search_text)
                      || c.ShowSeq.Contains(search_text)
                      || c.ShortCode.Contains(search_text)
                      || c.Remark.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.ItemID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        /* EMR > Medical Record > MedicalItem Only Save */
        public static string SaveMedicineItem(string medicine_itemid, string user_id, string item_id, string unit_id, string visit_id, string qty, string stock_check_remark, string dosage_reamrk, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_MedicineItem the_record = new EMR_MedicineItem();


                if (medicine_itemid == "" || medicine_itemid == null)
                {
                    EMR_MedicineItem old_item = (from c in dc.EMR_MedicineItems where c.ItemID == item_id && c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_MedicineItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            MedicineItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_MedicineItems.InsertOnSubmit(the_record);
                        medicine_itemid = the_record.MedicineItemID;
                    }

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_MedicineItems where c.MedicineItemID == medicine_itemid select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");

                decimal Qty = 0;
                decimal.TryParse(qty, out Qty);
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                // the_record.ItemID = record2.ItemID;
                the_record.ItemID = item_id;
                the_record.VisitID = visit_id;
                the_record.UnitID = unit_id;
                the_record.Qty = Qty;
                the_record.StockCheckRemark = stock_check_remark;
                the_record.DosageRemark = dosage_reamrk;

                #region update the log for Brand

                EMR_MedicineItem log_obj = dc.GetChangeSet().Updates.OfType<EMR_MedicineItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_MedicineItems.GetModifiedMembers(log_obj).ToList(), medicine_itemid, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.MedicineItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAllMedicineItemDataJSONbyVisitID(string visit_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_MedicineItemViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_MedicineItemView
                         {
                             VisitID = c.VisitID,
                             VisitNo = c.VisitNo,
                             MedicineItemID = c.MedicineItemID,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             Description = c.Description,
                             GenericName = c.GenericName,
                             Qty = c.Qty,
                             UOMCombineIDs = c.UOMCombineIDs,
                             UOMCombineLabels = c.UOMCombineLabels,
                             StockCheckRemark = c.StockCheckRemark,
                             DosageRemark = c.DosageRemark

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.MedicineItemID = row.MedicineItemID;
                the_record.UnitID = row.UnitID;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.Description = row.Description;
                the_record.Qty = row.Qty;
                the_record.StockCheckRemark = row.StockCheckRemark;
                the_record.DosageRemark = row.DosageRemark;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static EMR_MedicineItemView GetMedicineItem(string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_MedicineItemViews where c.MedicineItemID == item_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteMedicineItem(string medicine_itemid, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_MedicineItem schedule = new EMR_MedicineItem();
                schedule = (from c in dc.EMR_MedicineItems where c.MedicineItemID == medicine_itemid && c.Active == true select c).FirstOrDefault();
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
        //Item Price Action Increasement %
        public static string IncreaseAllItemPrice(string RequestID, string increase_Percent)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;


            decimal increase = Convert.ToDecimal(increase_Percent);
            string result = "";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                using (var context = new LINQ_MasterDataContext())
                {
                    context.ExecuteCommand("EXEC INV_UpdateSellingPriceWithPercent @IncreasePercent=" + increase);
                }

            }
            catch (SqlException sqlex)
            {
                result = "Error! " + sqlex.Message;
            }
            catch (Exception ex)
            {
                result = "Error! " + ex.Message;
            }
            finally
            {
                result = "Success";

            }
            return result;
        }

        //Item Price Action Decreasement %
        public static string DecreaseAllItemPrice(string RequestID, string decrease_Percent)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;


            decimal decrease = Convert.ToDecimal(decrease_Percent);
            string result = "";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                using (var context = new LINQ_MasterDataContext())
                {
                    context.ExecuteCommand("EXEC INV_Decrease_UpdateSellingPriceWithPercent @DecreasePercent=" + decrease);
                }

            }
            catch (SqlException sqlex)
            {
                result = "Error! " + sqlex.Message;
            }
            catch (Exception ex)
            {
                result = "Error! " + ex.Message;
            }
            finally
            {
                result = "Success";

            }
            return result;
        }



        public static string GetAllItemForItemPrice(string RequestID, string itemgroup_id, string formula_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemPriceViews
                         where c.Active == true
                         && (string.IsNullOrEmpty(itemgroup_id) || c.GenericID == itemgroup_id)
                         && (c.GenericID != null || c.GenericID != "")
                         select new EMR_ItemPriceView
                         {
                             ItemPriceID = c.ItemPriceID,
                             ItemID = c.ItemID,
                             ItemNo = c.ItemNo,
                             ItemName = c.ItemName,
                             Price = c.Price,
                             GenericID = c.GenericID,
                             UomLabel = c.UomLabel,
                             CreatedByCode = c.CreatedByCode,
                             OldPrice = c.OldPrice,
                             PriceChangeFormula = c.PriceChangeFormula,
                             PriceChangeFormulaType = c.PriceChangeFormulaType,
                             PriceChangeSign = c.PriceChangeSign,
                             FormulaAmount = c.FormulaAmount,
                             FormulaPercentage = c.FormulaPercentage

                         }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (EMR_ItemPriceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemPriceID = row.ItemPriceID;
                the_record.ItemID = row.ItemID;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemName = row.ItemName;
                the_record.GenericID = row.GenericID;
                the_record.UomLabel = row.UomLabel;
                the_record.OldPrice = row.OldPrice;
                the_record.Price = row.Price;
                the_record.PriceChangeFormula = row.PriceChangeFormula;
                the_record.PriceChangeFormulaType = row.PriceChangeFormulaType;
                the_record.PriceChangeSign = row.PriceChangeSign;
                the_record.FormulaAmount = row.FormulaAmount;
                the_record.FormulaPercentage = row.FormulaPercentage;
                //if(row.PriceChangeFormulaType != null || row.PriceChangeFormulaType != "")
                //{
                //    if (row.PriceChangeFormulaType == "amount")
                //    {
                //        if (row.PriceChangeSign == true)
                //            the_record.PriceChangeFormula = "+ (" + row.PriceChangeFormula + ")" ;
                //        else if (row.PriceChangeSign == false)
                //            the_record.PriceChangeFormula = "- (" + row.PriceChangeFormula + ")";
                //    }
                //    else
                //    {
                //        if (row.PriceChangeSign == true)
                //            the_record.PriceChangeFormula = "+ " + row.PriceChangeFormula + "%";
                //        else if (row.PriceChangeSign == false)
                //            the_record.PriceChangeFormula = "- " + row.PriceChangeFormula + "%";
                //    }
                //}
                //else
                //{
                //    the_record.PriceChangeFormula = row.PriceChangeFormula;
                //}
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string Save_PriceChange(string item_id, string formula_type, string formula_amount, string formula_percentage, string new_price, string formula_sign, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_ItemPrice the_record = new EMR_ItemPrice();

                // Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    return "Error : You don't have permission to update this record";

                the_record = dc.EMR_ItemPrices.FirstOrDefault(c => c.ItemPriceID == item_id);
                if (the_record == null)
                    throw new Exception("System cannot find the record");

                the_record.OldPrice = the_record.Price;
                decimal originalPrice = Convert.ToDecimal(the_record.Price);
                decimal price = Convert.ToDecimal(new_price);
                price = Math.Round(price, 0, MidpointRounding.AwayFromZero);



                the_record.Price = Convert.ToDecimal(price);
                the_record.FormulaAmount = Convert.ToDecimal(formula_amount);
                the_record.FormulaPercentage = Convert.ToDecimal(formula_percentage);
                the_record.PriceChangeFormulaType = formula_type;
                the_record.PriceChangeSign = formula_sign?.Trim() == "+";
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                dc.SubmitChanges();
                return "Success~" + the_record.ItemID;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        //public static string ApplyBulkPriceChange(string item_ids, string formula_type, string formula, string formula_sign, string RequestID)
        //{
        //    try
        //    {
        //        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
        //            return "Error : You don't have permission to update this record";

        //        var ids = item_ids.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries).ToList();
        //        if (!ids.Any()) return "Error~No items to update";

        //        LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //        var items = dc.EMR_ItemPrices.Where(p => ids.Contains(p.ItemPriceID)).ToList();

        //        decimal unit_formula;
        //        decimal.TryParse(formula, out unit_formula);

        //        foreach (var item in items)
        //        {
        //            item.OldPrice = item.Price;
        //            decimal originalPrice = item.Price ?? 0;
        //            decimal newPrice = originalPrice;

        //            if (formula_type == "amount")
        //            {
        //                newPrice = (formula_sign == "+") ? originalPrice + unit_formula : originalPrice - unit_formula;
        //            }
        //            else if (formula_type == "percentage")
        //            {
        //                decimal percentAmount = (originalPrice * unit_formula) / 100;
        //                newPrice = (formula_sign == "+") ? originalPrice + percentAmount : originalPrice - percentAmount;
        //            }

        //            item.Price = newPrice;
        //            item.PriceChangeFormula = formula;
        //            item.PriceChangeFormulaType = formula_type;
        //            item.PriceChangeSign = formula_sign?.Trim() == "+";
        //            item.ModifiedBy = RequestID;
        //            item.ModifiedOn = DateTime.Now;
        //        }

        //        dc.SubmitChanges();
        //        return "Success~All records updated";
        //    }
        //    catch (Exception ex)
        //    {
        //        return "Error~" + ex.Message;
        //    }
        //}
        //public static string ApplyBulkPriceChange(string item_ids, string formula_type, string formula, string formula_sign, string RequestID)
        //{
        //    try
        //    {

        //        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
        //            return "Error : You don't have permission to update this record";

    
        //        var ids = item_ids
        //            .Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries)
        //            .Select(id => id.Trim())
        //            .ToList();

        //        if (!ids.Any())
        //            return "Error~No valid item price IDs provided.";


        //        using (LINQ_MasterDataContext dc = new LINQ_MasterDataContext())
        //        {

        //            var itemsToUpdate = dc.EMR_ItemPrices
        //                .Where(i => ids.Contains(i.ItemPriceID))
        //                .ToList();

        //            if (!decimal.TryParse(formula, out decimal unit_formula))
        //                return "Error~Invalid formula input.";

        //            foreach (var record in itemsToUpdate)
        //            {
        //                decimal originalPrice = Convert.ToDecimal(record.Price);
        //                decimal newPrice = originalPrice;

        //                if (formula_type == "amount")
        //                {
        //                    newPrice = formula_sign == "+"
        //                        ? originalPrice + unit_formula
        //                        : originalPrice - unit_formula;
        //                }
        //                else if (formula_type == "percentage")
        //                {
        //                    decimal percentAmount = (originalPrice * unit_formula) / 100;
        //                    newPrice = formula_sign == "+"
        //                        ? originalPrice + percentAmount
        //                        : originalPrice - percentAmount;
        //                }

        //                record.OldPrice = record.Price;
        //                record.Price = newPrice;
        //                record.PriceChangeFormula = formula;
        //                record.PriceChangeFormulaType = formula_type;
        //                record.PriceChangeSign = formula_sign?.Trim() == "+";
        //                record.ModifiedBy = RequestID;
        //                record.ModifiedOn = DateTime.Now;
        //            }
        //            dc.SubmitChanges();
        //        }

        //        return "Success~All records updated";
        //    }
        //    catch (Exception ex)
        //    {
        //        return "Error~" + ex.Message;
        //    }
        //}

        public static string ApplyBulkPriceChange(string item_ids, string formula_type, string formula, string formula_sign, string RequestID)
        {
            try
            {

                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    return "Error : You don't have permission to update this record";


                var ids = item_ids
                    .Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries)
                    .Select(id => id.Trim())
                    .ToList();

                if (!ids.Any())
                    return "Error~No valid item price IDs provided.";


                using (LINQ_MasterDataContext dc = new LINQ_MasterDataContext())
                {

                    var itemsToUpdate = dc.EMR_ItemPrices
                        .Where(i => ids.Contains(i.ItemPriceID))
                        .ToList();

                    if (!decimal.TryParse(formula, out decimal unit_formula))
                        return "Error~Invalid formula input.";

                    foreach (var record in itemsToUpdate)
                    {
                        decimal originalPrice = Convert.ToDecimal(record.Price);
                        decimal newPrice = originalPrice;

                        decimal formulaAmount = 0;
                        decimal formulaPercentage = 0;

                        if (formula_type == "amount")
                        {
                            formulaAmount = unit_formula;
                            formulaPercentage = (originalPrice != 0) ? (unit_formula / originalPrice) * 100 : 0;

                            newPrice = formula_sign == "+"
                                ? originalPrice + formulaAmount
                                : originalPrice - formulaAmount;
                        }
                        else if (formula_type == "percentage")
                        {
                            formulaPercentage = unit_formula;
                            formulaAmount = (originalPrice * unit_formula) / 100;

                            newPrice = formula_sign == "+"
                                ? originalPrice + formulaAmount
                                : originalPrice - formulaAmount;
                        }
                      
                        newPrice = Math.Round(newPrice, 0, MidpointRounding.AwayFromZero);
                        record.OldPrice = record.Price;
                        record.Price = newPrice;
                        record.FormulaAmount = formulaAmount;
                        record.FormulaPercentage = formulaPercentage;
                        record.PriceChangeFormula = formula;
                        record.PriceChangeFormulaType = formula_type;
                        record.PriceChangeSign = formula_sign?.Trim() == "+";
                        record.ModifiedBy = RequestID;
                        record.ModifiedOn = DateTime.Now;
                    }

                    dc.SubmitChanges();
                }

                return "Success~All records updated";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

    }
}