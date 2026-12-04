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
    public class Controller_MstItemGroup
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_ItemGroupView> GetAllItemGroup(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemGroupViews
                    where c.Active == true
                    select c).ToList();
        }

        public static Mst_ItemGroupView GetItemGroup(string itemgp_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemGroupViews where c.ItemGroupID == itemgp_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteItemGroup(string itemgp_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                Mst_ItemGroup location = new Mst_ItemGroup();
                location = (from c in dc.Mst_ItemGroups where c.ItemGroupID == itemgp_id && c.Active == true select c).FirstOrDefault();
                if (location == null)
                    return "Error~We can't find";
                location.Active = false;
                location.ModifiedOn = DateTime.Now;
                location.ModifiedBy = user_id;
                location.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveItemGroup(string itemgp_id, string itemgp_name, string remark ,string parent_id,string is_parent,string seq,string stock_type,string itemgroup_type, string user_id, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ItemGroup the_record = new Mst_ItemGroup();
                Mst_ItemGroup check_name = new Mst_ItemGroup();
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                if (itemgp_id == "" || itemgp_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new Mst_ItemGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ItemGroupCode = Controller_RunningNo.GetNewRunningCode("EMR_ItemGroup", user_id)
                        };
                        dc.Mst_ItemGroups.InsertOnSubmit(the_record);
                        itemgp_id = the_record.ItemGroupID;
                    }
                    check_name = (from c in dc.Mst_ItemGroups where c.ItemGroupName == itemgp_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.Mst_ItemGroups where c.ItemGroupID == itemgp_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_ItemGroups where c.ItemGroupName == itemgp_name && c.ItemGroupID != itemgp_id && c.Active == true select c).FirstOrDefault();

                }

                //Item Group Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultGpName = itemgp_name;
                    string NameOnly = itemgp_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_ItemGroups where c.ItemGroupName == resultGpName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                            resultGpName = tempCustName;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    itemgp_name = resultGpName;
                }
                //End Item Group Name Change
                int sequence = 0;
                int.TryParse(seq, out sequence);

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemGroupName = itemgp_name.Replace("%27", "'");
                the_record.Remark = string.IsNullOrEmpty(remark) ? "" : remark;
                the_record.Seq = sequence;
                the_record.itemGroupType = itemgroup_type;
                //the_record.StockType = string.IsNullOrEmpty(stock_type) ? "" : stock_type;
                switch (is_parent)
                {
                    case "true":
                        the_record.IsParent = true;
                        the_record.ParentID = parent_id;
                        break;
                    case "false":
                        the_record.IsParent = false;
                        the_record.ParentID = "";
                        break;
                }
                       
               


                #region update the log for MST_ItemGroup

                Mst_ItemGroup log_obj = dc.GetChangeSet().Updates.OfType<Mst_ItemGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_ItemGroups.GetModifiedMembers(log_obj).ToList(), itemgp_id, user_id, "Item Group- " + the_record.ItemGroupCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ItemGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllItemGroupJSON_forAutoComplete(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemGroupViews
                         where c.Active == true
                         select new Mst_ItemGroupView
                         {
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllItemGroupDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemGroupViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Mst_ItemGroupView
                         {
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                             ImageID = c.ImageID,
                             Remark = c.Remark,
                             ParentTypeName = c.ParentTypeName,
                             IsParent = c.IsParent,
                             Seq=c.Seq,
                             StockType=c.StockType,
                             CreatedByCode = c.CreatedByCode,
                             itemGroupType=c.itemGroupType
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllItemGroupJSON(string RequestID, string from_date, string to_date, string search_date, string search_period, string search_all)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemGroupViews
                         where c.Active == true &&
                          ((search_all == "true") ||
                           (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date <= to_date_search.Date)
                          || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date))))
                         orderby c.ItemGroupName descending
                         select new Mst_ItemGroupView
                         {
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                             ImageID = c.ImageID,
                             Remark = c.Remark,
                             ParentTypeName = c.ParentTypeName,
                             IsParent = c.IsParent,
                             Seq = c.Seq,
                             StockType = c.StockType,
                             CreatedByCode = c.CreatedByCode,
                             itemGroupType=c.itemGroupType,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllGroupDataJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var Query = (from c in dc.Mst_ItemGroupViews
                         where c.Active == true && ((searchText == "") || (
                        c.ItemGroupName.Contains(searchText)
                         || c.ItemGroupCode.Contains(searchText)
                      || c.ParentTypeName.ToString().Contains(searchText))

                       )

                         select c).OrderBy(c => c.ItemGroupName).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                              
                the_record.ItemGroupID = row.ItemGroupID;
                the_record.ItemGroupName = row.ItemGroupName;
                the_record.ItemGroupCode = row.ItemGroupCode;
                the_record.ImageID = row.ImageID;
                the_record.Remark = row.Remark;
                the_record.ParentTypeName = row.ParentTypeName;
                the_record.IsParent = row.IsParent;
                the_record.Seq = row.Seq;
                the_record.StockType = row.StockType;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.itemGroupType = row.itemGroupType;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID,string device_id)
        {
            //Security Check
            //bool check = Controller_User_Access.Controller_Check_Login(device_id);
            //if (check == false)
            //{
            //    return "AnotherUser";
            //}
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_ItemGroupViews
                                        where
                       (
                        c.ItemGroupName.Contains(search_text)
                      || c.ParentTypeName.Contains(search_text)
                      || c.Remark.Contains(search_text)
                            || c.Seq.ToString().Contains(search_text)
                                 || c.StockType.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.ItemGroupID).ToList();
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