using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Globalization;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;

using SS_MER_APP.Modules.EMR.LINQs;
using System.Data.Linq;
using SS_MER_APP.Modules.SYSTEM.LINQS;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_MstOperator
    {
        static string AccessProgramCode = "Master";
        public static List<Mst_OperatorView> GetAllOperator(string RequestID)
        {
            //Security Check
           if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_OperatorViews
                    where c.Active == true
                    orderby c.OperatorCode descending
                    select c).ToList();
        }

        public static Mst_OperatorView GetOperator(string operator_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_OperatorViews where c.OperatorID == operator_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteOperator(string operator_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Operator the_operator = new Mst_Operator();
                the_operator = (from c in dc.Mst_Operators where c.OperatorID == operator_id && c.Active == true select c).FirstOrDefault();
                if (the_operator == null)
                    return "Error~We can't find";
                the_operator.Active = false;
                the_operator.ModifiedOn = DateTime.Now;
                the_operator.ModifiedBy = RequestID;
                the_operator.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveOperator(
            string operator_id,
            string opt_code, 
            string opt_type, 
            string opt_name, 
            string email,
            string status,
            string contact,
            string emergency_contact,
            string address,
            string title,
            string speciality,
            string qualification,
            string gender,
            string user_id,
            string branch_id,
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Operator the_record = new Mst_Operator();
                Mst_Operator check_name = new Mst_Operator();
                if (operator_id == "" || operator_id == null)
                {
                    //the_record = (from c in dc.Mst_Operators where (c.OperatorCode == opt_code) && c.Active == true && ((operator_id == "") || (operator_id != "" && c.OperatorID != operator_id)) select c).FirstOrDefault();
                    //if (the_record == null)
                    //{
                    //    //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                        the_record = new Mst_Operator()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OperatorID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.Mst_Operators.InsertOnSubmit(the_record);
                        operator_id = the_record.OperatorID;
                    check_name = (from c in dc.Mst_Operators where c.OperatorName == opt_name && c.Active == true select c).FirstOrDefault();

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");
                    the_record = (from c in dc.Mst_Operators where c.OperatorID == operator_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_Operators where c.OperatorName == opt_name && c.OperatorID != operator_id && c.Active == true select c).FirstOrDefault();
                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = opt_name;
                    string NameOnly = opt_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Operators where c.OperatorName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    opt_name = resultCustName;
                }
                //end Customer Name Change
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.OperatorName = opt_name.Replace("%27", "'");
                the_record.OperatorCode = string.IsNullOrEmpty(opt_code) ? "" : opt_code;
                the_record.OperatorType = opt_type;
                the_record.Email = string.IsNullOrEmpty(email) ? "" : email;
                the_record.Status = status;
                the_record.ContactInfo = contact;
                the_record.EmergencyContact = emergency_contact;
                the_record.Address = address.Replace("%27", "'");
                the_record.Title = title;
                the_record.Speciality = speciality;
                the_record.Qualification = qualification;
                the_record.UserID = user_id;
                the_record.BranchID = branch_id;
                the_record.Gender = Convert.ToBoolean(gender);
                dc.SubmitChanges();
                return "Success~" + the_record.OperatorID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAllOperatorDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.SysUserViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new SysUserView
                         {
                             UserID = c.UserID,
                             UserName = c.UserName,
                             UserCode = c.UserCode,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllOperatorJSON(string RequestID, string from_date, string to_date, string search_period, string search_date)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc.Mst_OperatorViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.CreatedOn.Date >= from_date_search.Date && c.CreatedOn.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.CreatedOn.Date == from_date_search.Date)))

                         orderby c.CreatedOn descending
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.OperatorID = row.OperatorID;
                the_record.OperatorCode = row.OperatorCode;
                the_record.OperatorType = row.OperatorType;
                the_record.OperatorName = row.OperatorName;
                the_record.Email = row.Email;
                the_record.Status = row.Status;
                the_record.ContactInfo = row.ContactInfo;
                the_record.EmergencyContact = row.EmergencyContact;
                the_record.Address = row.Address;
                the_record.Title = row.Title;
                the_record.Speciality = row.Speciality;
                the_record.Qualification = row.Qualification;
                the_record.Gender = row.Gender;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Operators
                                        where
                       (
                        c.OperatorName.Contains(search_text)
                      || c.OperatorCode.Contains(search_text)
                      || c.OperatorType.Contains(search_text)
                      || c.Address.Contains(search_text)
                      || c.Qualification.Contains(search_text)
                      || c.Email.Contains(search_text)
                      || c.ContactInfo.Contains(search_text)
                      || c.EmergencyContact.Contains(search_text)
                      || c.Title.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.OperatorID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }

        //sale invoices calling Staff Data ... espically to get sale person
        public static string GetAllStaffJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info          
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.Mst_OperatorViews
                         where c.Active == true && c.Status=="Active"
                         orderby c.CreatedOn
                         select new Mst_OperatorView
                         {
                             OperatorID  = c.OperatorID,
                             OperatorCode = c.OperatorCode,
                             OperatorName = c.OperatorName,
                             OperatorType = c.OperatorType
                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic staff = new Newtonsoft.Json.Linq.JObject();

                staff.OperatorID = row.OperatorID;
                staff.OperatorCode = row.OperatorCode;
                staff.OperatorName = row.OperatorName;
                staff.OperatorType = row.OperatorType;
                lists.Add(staff);
            }

            return lists.ToString();

        }
    }
}