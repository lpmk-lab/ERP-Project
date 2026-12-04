using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_MstStaff
    {
        private static readonly string AccessProgramCode = "MASTER";
        public static List<Mst_StaffView> GetAllStaff(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StaffViews
                    where c.Active == true
                    orderby c.StaffCode descending
                    select c).ToList();
        }

        public static Mst_StaffView GetStaff(string Staff_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StaffViews where c.StaffID == Staff_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteStaff(string Staff_id, string user_id, string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_SYSTEMDataContext sys = new LINQ_SYSTEMDataContext();

            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return ("Error :  Record ကို Delete လုပ်ရန် သင့်တွင် User Permission မရှိပါ။");
                }

                Mst_Staff record = new Mst_Staff();
                record = (from c in dc.Mst_Staffs where c.StaffID == Staff_id && c.Active == true select c).FirstOrDefault();
                if (record == null)
                {
                    return "Error~No record found.";
                }

                //#region sysuser
                SYSTEM.LINQS.SysUser user = new SYSTEM.LINQS.SysUser();
                user = (from c in sys.SysUsers where c.UserID == record.UserID && c.Active == true select c).FirstOrDefault();
                if (user != null)
                {
                    user.Active = false;
                    user.ModifiedOn = DateTime.Now;
                    user.ModifiedBy = user_id;
                    user.LastAction = Guid.NewGuid().ToString();
                }
                //#endregion sysuser

                record.Active = false;
                record.ModifiedOn = DateTime.Now;
                record.ModifiedBy = RequestID;
                record.LastAction = Guid.NewGuid().ToString();

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                sys.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveStaff(
            string Staff_id,
            string Staff_Code,
            string Staff_Name,
            string Staff_ContactNo,
            string Address,
            string Staff_Gender,
            string Staff_Department,
            string sys_user_id,
            string Branch_ID,
            string session_note,
            string email,
            string vault_id,
            string RequestID
            )
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Staff the_record = new Mst_Staff();
                Mst_Staff check_name = new Mst_Staff();
                Mst_Staff check_code = new Mst_Staff();

                if (Staff_id == "" || Staff_id == null)
                {

                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        return ("Error :  Record အသစ် Create လုပ်ရန် သင့်တွင် User Permission မရှိပါ။");
                    }

                    the_record = new Mst_Staff()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        ModifiedBy = RequestID,
                        ModifiedOn = DateTime.Now,
                        Active = true,
                        StaffID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),

                    };

                    dc.Mst_Staffs.InsertOnSubmit(the_record);
                    Staff_id = the_record.StaffID;
                    check_name = (from c in dc.Mst_Staffs where c.StaffName == Staff_Name && c.Active == true select c).FirstOrDefault();
                    check_code = (from c in dc.Mst_Staffs where c.StaffCode == Staff_Code && c.Active == true select c).FirstOrDefault();

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return ("Error :  Record ကို Update လုပ်ရန် သင့်တွင် User Permission မရှိပါ။");
                    }

                    the_record = (from c in dc.Mst_Staffs where c.StaffID == Staff_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
                    }

                    check_name = (from c in dc.Mst_Staffs where c.StaffName == Staff_Name && c.StaffID != Staff_id && c.Active == true select c).FirstOrDefault();
                    check_code = (from c in dc.Mst_Staffs where c.StaffCode == Staff_Code && c.StaffID != Staff_id && c.Active == true select c).FirstOrDefault();
                }

                if (check_code != null)
                {
                    throw new Exception("Duplicate Staff Code!");
                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultStaffName = Staff_Name;
                    string Name = Staff_Name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Staffs where c.StaffName == resultStaffName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustNameEng = string.Format("{0}({1})", Name, count++);
                            resultStaffName = tempCustNameEng;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    Staff_Name = resultStaffName;
                }
                //end Customer Name Change

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.StaffCode = Staff_Code;
                the_record.Address = Address;
                the_record.Gender = Staff_Gender;
                the_record.Department = Staff_Department;

                Mst_StaffView user = (from c in dc.Mst_StaffViews
                                      where c.Active == true
          && sys_user_id != ""
          && c.UserID == sys_user_id
          && c.StaffID != the_record.StaffID
                                      select c).FirstOrDefault();
                the_record.UserID = (user == null) ? sys_user_id : null;
                if (user != null) throw new Exception("This User is alreay used in another Staff! Please select another User.");

                the_record.ContactNo = Staff_ContactNo;
                the_record.StaffName = Staff_Name;
                the_record.BranchID = Branch_ID;
                the_record.SessionNote = session_note;
                the_record.Email = email;
                the_record.LocationID = vault_id;

                dc.SubmitChanges();
                return "Success~" + the_record.StaffID + "~" + the_record.StaffName;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllStaffDataJSON(string RequestID, string quick_search)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("User Access မရှိပါ။");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            List<Mst_StaffView> Query = (from c in dc.Mst_StaffViews
                                         where c.Active == true
                                         &&
                                             (
                                                (quick_search == "") ||
                                                 ((quick_search != "") && (
                                                //Add quick search code here
                                                (
                                                     (c.StaffCode.Contains(quick_search))
                                                     || (c.StaffName.Contains(quick_search))
                                                     || (c.Department.Contains(quick_search))
                                                     || (c.UserName.Contains(quick_search))
                                                     || (c.Email.Contains(quick_search))
                                                     || (c.BranchName.Contains(quick_search))
                                                )
                                             ))
                                          )
                                         orderby c.StaffName
                                         select c
                                         ).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.StaffID = row.StaffID;
                the_record.StaffCode = row.StaffCode;
                if (row.Gender == "true")
                {
                    the_record.Gender = "Male";
                }
                else
                {
                    the_record.Gender = "Female";
                }
                the_record.StaffName = row.StaffName;
                the_record.Department = row.Department;
                the_record.Address = row.Address;
                the_record.ContactNo = row.ContactNo;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.UserName = row.UserName;
                the_record.BranchName = row.BranchName;
                the_record.Email = row.Email;
                the_record.LocationID = row.LocationID;
                the_record.LocationName = row.LocationName;
                the_record.UserID = row.UserID;

                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string GetAllStaff_ApproveByDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("User Access မရှိပါ။");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_StaffViews
                         where c.Active == true

                         select new Mst_StaffView
                         {
                             StaffID = c.StaffID,
                             StaffCode = c.StaffCode,
                             StaffName = c.StaffName,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }


        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return ("Error : Record ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Staffs
                                        where
                       (
                        c.StaffCode.Contains(search_text)
                      || c.StaffName.Contains(search_text)
                      || c.Department.Contains(search_text)
                      || c.Gender.Contains(search_text)
                      || c.Address.Contains(search_text)
                      || c.ContactNo.Contains(search_text)
                       )
                            && c.Active == true
                                        select c.StaffID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }

        }
        public static string GetAllStaffDetailJSONByCompleted(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return "Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။";
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            List<Mst_StaffView> vaultaccessList = new List<Mst_StaffView>();
            vaultaccessList = (from c in dc.Mst_StaffViews
                               where c.Active == true
                               select c).ToList();

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Mst_StaffView row in vaultaccessList)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.StaffID = row.StaffID;
                the_record.StaffCode = row.StaffCode;
                if (row.Gender == "true")
                {
                    the_record.Gender = "Male";
                }
                else
                {
                    the_record.Gender = "Female";
                }
                the_record.StaffName = row.StaffName;
                the_record.Department = row.Department;
                the_record.Address = row.Address;
                the_record.ContactNo = row.ContactNo;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.UserName = row.UserName;
                the_record.BranchName = row.BranchName;
                the_record.Email = row.Email;
                the_record.LocationID = row.LocationID;
                the_record.LocationName = row.LocationName;

                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static List<Mst_StaffView> GetAllStaffByBranch(string branch_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            }
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StaffViews
                    where c.Active == true && c.BranchID == branch_id
                    orderby c.StaffName ascending
                    select c).ToList();
        }
        public static string GetAllStaffJSONByVault(string RequestID, string vault_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))  throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_StaffViews
                         where c.Active == true && (vault_id == "" || c.LocationID == vault_id)
                         select new Mst_StaffView
                         {
                             StaffID = c.StaffID,
                             StaffCode = c.StaffCode,
                             StaffName = c.StaffName,
                             Gender = c.Gender,
                             Department = c.Department,
                             UserID = c.UserID,
                             UserName = c.UserName,
                             BranchID = c.BranchID,
                             BranchName = c.BranchName,
                             Address = c.Address,
                             ContactNo = c.ContactNo,
                             CreatedByCode = c.CreatedByCode,
                             Email = c.Email,
                             LocationID = c.LocationID,
                             LocationName = c.LocationName,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static Mst_StaffView GetIssueByID(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            Mst_StaffView staff_record = (from c in dc.Mst_StaffViews where c.UserID == RequestID && c.Active == true select c).FirstOrDefault();
            Mst_StaffView staff_new_record = new Mst_StaffView();
            if (staff_record != null)
            {
                return staff_record;
            }
            else return staff_new_record;
        }

        public static Mst_Staff GetCurrentStaffID(string received_id, string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            Mst_Staff staff_record = (from c in dc.Mst_Staffs where c.Active == true && c.StaffID == received_id select c).FirstOrDefault();
            return staff_record;
        }

        public static Mst_Staff GetLoginStaffID(string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_SYSTEMDataContext dc_sys = new LINQ_SYSTEMDataContext();

            SysUser mst_user = (from c in dc_sys.SysUsers where c.Active == true && c.UserID == RequestID select c).FirstOrDefault();

            Mst_Staff staff_record = new Mst_Staff();
            if (mst_user != null)
            {
                staff_record = (from c in dc.Mst_Staffs where c.Active == true && c.UserID == mst_user.UserID select c).FirstOrDefault();
            }
            return staff_record;
        }

    }
}