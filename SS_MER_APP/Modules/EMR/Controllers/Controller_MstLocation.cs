using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_MstLocation
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_LocationView> GetAllLocation(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_LocationViews
                    where c.Active == true
                    select c).ToList();
        }

        public static Mst_LocationView GetLocation(string locationid, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_LocationViews where c.LocationID == locationid && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteLocation(string locationid, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                Mst_Location location = new Mst_Location();
                location = (from c in dc.Mst_Locations where c.LocationID == locationid && c.Active == true select c).FirstOrDefault();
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

        public static string SaveLocation(string locationid, string location_code, string location_name, string locationtype,string locationgroup, string desc, string status,string user_id, string RequestID,string branch_id)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Location the_record = new Mst_Location();
                Mst_Location check_name = new Mst_Location();

                if (locationid == "" || locationid == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new Mst_Location()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LocationID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                              LocationCode = Controller_RunningNo.GetNewRunningCode("EMR_location", user_id)
                        };
                        dc.Mst_Locations.InsertOnSubmit(the_record);
                        locationid = the_record.LocationID;
                    }
                    check_name = (from c in dc.Mst_Locations where c.LocationName == location_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.Mst_Locations where c.LocationID == locationid select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_Locations where c.LocationName == location_name && c.LocationID != locationid && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = location_name;
                    string NameOnly = location_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Locations where c.LocationName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    location_name = resultCustName;
                }
                //end Customer Name Change


                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.LocationName = location_name.Replace("%27", "'");
            
                the_record.LocationType = locationtype;
                the_record.LocationGroup = locationgroup;
                the_record.BranchID = branch_id;
                the_record.Description = desc;
                the_record.Status = status;


                #region update the log for MST_Location

                Mst_Location log_obj = dc.GetChangeSet().Updates.OfType<Mst_Location>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Locations.GetModifiedMembers(log_obj).ToList(), locationid, user_id, "Location- " + the_record.LocationCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.LocationID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLocationDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true && c.LocationType== "Stock"
                         orderby c.LocationName
                         select new Mst_LocationView
                         {
                             LocationID = c.LocationID,
                             LocationCode = c.LocationCode,
                             LocationName = c.LocationName,
                                LocationType=c.LocationType,
                                LocationGroup=c.LocationGroup,
                                Description=c.Description,
                                Status=c.Status,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllLocationJSON(string RequestID, string from_date, string to_date, string search_date, string search_period, string search_all)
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
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true  &&
                          ((search_all == "true") ||
                           (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date <= to_date_search.Date)
                          || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date))))
                         orderby c.LocationName descending
                         select new Mst_LocationView
                         {
                             LocationID = c.LocationID,
                             LocationCode = c.LocationCode,
                             LocationName = c.LocationName,
                             LocationType = c.LocationType,
                             LocationGroup = c.LocationGroup,
                             Description = c.Description,
                             Status = c.Status,
                             CreatedByCode = c.CreatedByCode,
                             BranchName = c.BranchName,
                             BranchNo = c.BranchNo,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllLocationJSON_forAutoComplete(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //LINQ_SystemDataContext dc_sys = new LINQ_SystemDataContext();
            //Get current user info
            //SysUserView current_user =from c in dc_sys.SysUserViews where c.Active==true && c.UserID== RequestID sele
            string brachid = "";
            Mst_Operator current_user = (from c in dc.Mst_Operators where c.Active == true && c.UserID == RequestID select c).FirstOrDefault();
            if (current_user != null)
            {
                brachid = current_user.BranchID;

            }
               //Add into Query Statment
               var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true &&(brachid==""||c.BranchID== brachid)
                         select new Mst_LocationView 
                         {
                             LocationID = c.LocationID,
                             LocationName = c.LocationName,
                             LocationCode = c.LocationCode,
                             LocationType = c.LocationType,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
            public static string GetAllLocationToJSON_forAutoComplete(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //LINQ_SystemDataContext dc_sys = new LINQ_SystemDataContext();
            //Get current user info
            //SysUserView current_user =from c in dc_sys.SysUserViews where c.Active==true && c.UserID== RequestID sele
        
               //Add into Query Statment
               var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true 
                         select new Mst_LocationView 
                         {
                             LocationID = c.LocationID,
                             LocationName = c.LocationName,
                             LocationCode = c.LocationCode,
                             LocationType = c.LocationType,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_LocationViews
                                        where
                       (
                        c.LocationCode.Contains(search_text)
                      || c.LocationName.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.LocationID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }
        public static string SearchAllLocationDetailJSON(string RequestID, string searchText,string location_type)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.LocationCode.Contains(searchText)
                                    || c.LocationName.Contains(searchText)
                                    || c.LocationType.Contains(searchText)
                                    || c.LocationGroup.Contains(searchText)
                                    || c.Description.Contains(searchText)
                                )                              
                            )                              
                         )
                         && (c.LocationType == "") || (location_type != "" && (c.LocationType == location_type))
                     
                         select c).ToList().OrderByDescending(c => c.LocationCode);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationID = row.LocationID;
                the_record.LocationCode = row.LocationCode;
                the_record.LocationName = row.LocationName;
                the_record.LocationType = row.LocationType;
                the_record.LocationGroup = row.LocationGroup;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
                the_record.CreatedByCode = row.CreatedByCode;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SearchStockLocationDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            string brachid = "";
            Mst_Operator current_user = (from c in dc.Mst_Operators where c.Active == true && c.UserID == RequestID select c).FirstOrDefault();
            if (current_user != null)
            {
                brachid = current_user.BranchID;

            }
            //Add into Query Statment
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true && (brachid == "" || c.BranchID == brachid)
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.LocationCode.Contains(searchText)
                                    || c.LocationName.Contains(searchText)
                                    || c.LocationType.Contains(searchText)
                                    || c.LocationGroup.Contains(searchText)
                                    || c.Description.Contains(searchText)
                                )                              
                            )                              
                         )
                        // && (c.LocationType == "" || c.LocationType == "Stock")

                         select c).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationID = row.LocationID;
                the_record.LocationCode = row.LocationCode;
                the_record.LocationName = row.LocationName;
                the_record.LocationType = row.LocationType;
                the_record.LocationGroup = row.LocationGroup;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
                the_record.CreatedByCode = row.CreatedByCode;

                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string SearchStockLocationToDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
       
            //Add into Query Statment
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true 
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.LocationCode.Contains(searchText)
                                    || c.LocationName.Contains(searchText)
                                    || c.LocationType.Contains(searchText)
                                    || c.LocationGroup.Contains(searchText)
                                    || c.Description.Contains(searchText)
                                )                              
                            )                              
                         )
                        // && (c.LocationType == "" || c.LocationType == "Stock")

                         select c).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationID = row.LocationID;
                the_record.LocationCode = row.LocationCode;
                the_record.LocationName = row.LocationName;
                the_record.LocationType = row.LocationType;
                the_record.LocationGroup = row.LocationGroup;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
                the_record.CreatedByCode = row.CreatedByCode;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SearchPatientLocationDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.Mst_LocationViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.LocationCode.Contains(searchText)
                                    || c.LocationName.Contains(searchText)
                                    || c.LocationType.Contains(searchText)
                                    || c.LocationGroup.Contains(searchText)
                                    || c.Description.Contains(searchText)
                                )                              
                            )                              
                         )
                         && (c.LocationType == "" || c.LocationType == "Patient")

                         select c).ToList().OrderByDescending(c => c.LocationCode);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.LocationID = row.LocationID;
                the_record.LocationCode = row.LocationCode;
                the_record.LocationName = row.LocationName;
                the_record.LocationType = row.LocationType;
                the_record.LocationGroup = row.LocationGroup;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
                the_record.CreatedByCode = row.CreatedByCode;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllLocationJSON_BranchMulti(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return "Error : You don't have permission to view this page.";
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

          //  Mst_PartnerView partner = (from c in dc.Mst_PartnerViews where c.PartnerUserID == RequestID select c).FirstOrDefault();
            LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
            SYSTEM.LINQS.LINQ_SYSTEMDataContext dc_sys = new SYSTEM.LINQS.LINQ_SYSTEMDataContext();
            SYSTEM.LINQS.SysUser the_user = (from c in dc_sys.SysUsers where c.UserID == RequestID where c.Active == true select c).FirstOrDefault();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            
                var locationList = (from c in dc.Mst_LocationViews
                                    where c.Active == true/* && c.BranchID == BranchID*/
                                    && (c.LocationType == "" || c.LocationType == "Stock")
                                    group c by new { c.BranchID, c.BranchName } into g
                                    select new
                                    {
                                        BranchID = g.Key.BranchID,
                                        BranchName = g.Key.BranchName,
                                        LocListByBrand = g.ToList()

                                    });

                foreach (var row in locationList)
                {
                    dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                    the_record.LocationID = row.BranchID;
                    the_record.LocationName = row.BranchName;
                    lists.Add(the_record);

                    foreach (Mst_LocationView loc in row.LocListByBrand)
                    {
                        dynamic the_loc = new Newtonsoft.Json.Linq.JObject();
                        the_loc.LocationID = loc.LocationID;
                        the_loc.LocationCode = loc.LocationCode;
                        the_loc.LocationName = loc.LocationName;
                        the_loc.LocationType = loc.LocationType;
                        the_loc.LocationGroup = loc.LocationGroup;
                        the_loc.Description = loc.Description;
                        the_loc.BranchID = loc.BranchID;
                        the_loc.BranchName = loc.BranchName;
                        the_loc.Status = loc.Status;
                        the_loc.CreatedByCode = loc.CreatedByCode;
                        lists.Add(the_loc);
                    }
                }
            
            return lists.ToString();


        }
    }
}