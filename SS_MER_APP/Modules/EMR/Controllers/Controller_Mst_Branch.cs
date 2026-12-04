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
    public class Controller_Mst_Branch
    {
        static string AccessProgramCode = "MASTER";

        public static string GetAllBranchJSON(string RequestID, string search_period, string quick_search)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))  throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Add into Query Statment
            var Query = (from c in dc.Mst_BranchViews
                         where
                         c.Active == true
                          &&
                             (
                                (quick_search == "") &&
                                 (search_period == "false") ||
                                 ((quick_search != "") && (
                                //Add quick search code here
                                (
                                     (c.BranchNo.Contains(quick_search))
                                     || (c.BranchName.Contains(quick_search))
                                     || (c.BranchEmail.Contains(quick_search))
                                      || (c.BranchPhone.Contains(quick_search))
                                      || (c.BranchFax.Contains(quick_search))
                                )
                             ))
                          )
                         select new Mst_BranchView
                         {
                             BranchID = c.BranchID,
                             BranchNo = c.BranchNo,
                             BranchName = c.BranchName,
                             BranchAddress = c.BranchAddress,
                             BranchPhone = c.BranchPhone,
                             BranchEmail = c.BranchEmail,
                             BranchFax = c.BranchFax,
                             CreatedOn = c.CreatedOn
                         }).OrderByDescending(c => c.CreatedOn).ToList();

            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllBranchJSONWithPrefix(string RequestID, string Prefix)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Add into Query Statment
            var Query = (from c in dc.Mst_BranchViews
                         where ((Prefix == "") || (Prefix != "" && (c.LocationName.Contains(Prefix))))
                         && c.Active == true
                         orderby c.BranchName
                         select c).ToList();

            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static List<Mst_BranchView> GetAllBranch(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_BranchViews
                    where c.Active == true
                    orderby c.BranchNo descending
                    select c).ToList();
        }

        public static Mst_BranchView GetBranch(string branch_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_BranchViews where c.BranchID == branch_id && c.Active == true select c).FirstOrDefault();
        }
        public static Mst_BranchView GetBranchByName(string branch_Name, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_BranchViews where c.BranchName.ToLower() == branch_Name.ToLower() && c.Active == true select c).FirstOrDefault();
        }

        public static string SaveBranch(string branch_id, string branch_no, string branch_name, string address, string phone, string email, string fax, string RequestID)//string location_id,
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Branch the_record = new Mst_Branch();
                Mst_Branch check_no = new Mst_Branch();

                if (branch_id == "" || branch_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Mst_Branch()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            BranchID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Mst_Branches.InsertOnSubmit(the_record);
                        branch_id = the_record.BranchID;
                    }
                    check_no = (from c in dc.Mst_Branches where c.BranchNo == branch_no && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Branches where c.BranchID == branch_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("No Record Found");
                    check_no = (from c in dc.Mst_Branches where c.BranchNo == branch_no && c.BranchID != branch_id && c.Active == true select c).FirstOrDefault();
                }

                if (check_no != null)
                    throw new Exception("Branch No is duplicated!");

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.BranchName = branch_name == "undefined" ? "" : branch_name;
                the_record.BranchNo = branch_no == "undefined" ? "" : branch_no;
                the_record.BranchAddress = address;
                the_record.BranchPhone = phone;
                the_record.BranchEmail = email;
                the_record.BranchFax = fax;

                #region update the log for Branch

                Mst_Branch log_obj = dc.GetChangeSet().Updates.OfType<Mst_Branch>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Branches.GetModifiedMembers(log_obj).ToList(), branch_id, RequestID, "Branch- " + the_record.BranchNo) == false)
                    {
                        //Error fail to log.
                    }
                }
             
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.BranchID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string DeleteBranch(string branch_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Branch schedule = new Mst_Branch();
                schedule = (from c in dc.Mst_Branches where c.BranchID == branch_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~No record found.";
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

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_BranchViews
                                        where
                       (
                        c.BranchName.Contains(search_text)
                      || c.BranchNo.Contains(search_text)
                      || c.BranchName.Contains(search_text)
                      || c.BranchAddress.Contains(search_text)
                      || c.BranchEmail.Contains(search_text)
                      || c.BranchPhone.Contains(search_text)
                      || c.BranchFax.Contains(search_text)
                       )
                            && c.Active == true
                                        select c.BranchID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }

        public static string GetAllBranchBySearchText(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_BranchViews
                         where c.Active == true && ((searchText == "ALL") || (
                        c.BranchName.Contains(searchText)
                      || c.BranchNo.Contains(searchText)
                      || c.BranchName.Contains(searchText)
                      || c.BranchAddress.Contains(searchText)
                      || c.BranchEmail.Contains(searchText)
                      || c.BranchPhone.Contains(searchText)
                      || c.BranchFax.Contains(searchText)
                      ))
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.BranchID = row.BranchID;
                the_record.BranchName = row.BranchName;
                the_record.BranchNo = row.BranchNo;
                the_record.BranchAddress = row.BranchAddress;
                the_record.BranchEmail = row.BranchEmail;
                the_record.BranchPhone = row.BranchPhone;
                the_record.BranchFax = row.BranchFax;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllBranchAutoCompleteJSON(string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_BranchViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.BranchID = row.BranchID;
                the_record.BranchName = row.BranchName;
                the_record.BranchNo = row.BranchNo;
                the_record.BranchAddress = row.BranchAddress;
                the_record.BranchEmail = row.BranchEmail;
                the_record.BranchPhone = row.BranchPhone;
                the_record.BranchFax = row.BranchFax;

                lists.Add(the_record);
            }

            return lists.ToString();

        }

        //public static string GetDefaultBranch(string RequestID)
        //{
        //    LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

        //    Mst_StaffView staff = (from c in dc.Mst_StaffViews
        //                           where c.UserID == RequestID
        //                           where c.Active == true
        //                           select c).FirstOrDefault();

        //    return "Success~" + staff.BranchID + "~" + staff.BranchName;
        //}

        //public static string GetBranchByLoginUserID(string RequestID)
        //{
        //    //Security Check
        //    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
        //    LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //    dynamic the_record = new Newtonsoft.Json.Linq.JObject();
        //    Mst_StaffView the_staff = (from c in dc.Mst_StaffViews
        //                               where c.UserID == RequestID
        //                               && c.Active == true
        //                               select c).FirstOrDefault();
        //    if (the_staff != null)
        //    {
        //        Mst_BranchView the_branch = (from c in dc.Mst_BranchViews
        //                                     where c.BranchID == the_staff.BranchID
        //                                     && c.Active == true
        //                                     select c).FirstOrDefault();
        //        the_record.BranchID = the_branch.BranchID;
        //        the_record.BranchName = the_branch.BranchName;
        //        the_record.BranchPhone = the_branch.BranchPhone;
        //        the_record.BranchFax = the_branch.BranchFax;
        //        the_branch.BranchEmail = the_branch.BranchEmail;
        //        the_branch.BranchAddress = the_branch.BranchAddress;
        //    }
        //    return the_record.ToString();
        //}
    }
    }