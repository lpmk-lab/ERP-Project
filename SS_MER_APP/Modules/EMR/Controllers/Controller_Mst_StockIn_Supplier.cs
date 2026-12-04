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
    public class Controller_Mst_StockIn_Supplier
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_SupplierView> GetAllSupplier(string RequestID)
        {
            
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error: You don't have permission to view this page.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_SupplierViews
                    where c.Active == true
                    orderby c.SupplierCode descending
                    select c).ToList();
        }

        public static Mst_SupplierView GetSupplier(string Supplier_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error: You don't have permission to view this page.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_SupplierViews where c.SupplierID == Supplier_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteSupplier(string Supplier_id, string user_id, string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return ("Error: You don't have permission to delete this record.");

                Mst_Supplier schedule = new Mst_Supplier();
                schedule = (from c in dc.Mst_Suppliers where c.SupplierID == Supplier_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveSupplier(
            string Supplier_id,
            string user_id,
            string Supplier_code,
            string Supplier_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string start_date,
            string description,
            string isCS,
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Supplier the_record = new Mst_Supplier();
          Mst_Supplier check_name = new Mst_Supplier();
                if (Supplier_id == "" || Supplier_id == null)
                {
                    //the_record = (from c in dc.Mst_Suppliers where (c.SupplierCode == Supplier_code) && c.Active == true && ((Supplier_id == "") || (Supplier_id != "" && c.SupplierID != Supplier_id)) select c).FirstOrDefault();
                    //if (the_record == null)
                    //{
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return ("Error: You don't have permission to create this record.");

                        the_record = new Mst_Supplier()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            SupplierID = Guid.NewGuid().ToString(),
                            SupplierCode = Controller_RunningNo.GetNewRunningCode("SupplierStock_InCode", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
              
                    dc.Mst_Suppliers.InsertOnSubmit(the_record);
                        Supplier_id = the_record.SupplierID;
                    check_name = (from c in dc.Mst_Suppliers where c.SupplierName == Supplier_name && c.Active == true select c).FirstOrDefault();
                    //}
                    //else
                    //{
                    //    if (the_record.SupplierCode == Supplier_code)
                    //    {
                    //        return "Error~Duplicate Supplier Code";
                    //    }
                    //}
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return ("Error: You don't have permission to update this record.");

                    the_record = (from c in dc.Mst_Suppliers where c.SupplierID == Supplier_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_Suppliers where c.SupplierName == Supplier_name &&  c.SupplierID != Supplier_id && c.Active == true select c).FirstOrDefault();
                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = Supplier_name;
                    string NameOnly = Supplier_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Suppliers where c.SupplierName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    Supplier_name = resultCustName;
                }
                //end Customer Name Change
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                // the_record.SupplierCode = Supplier_code;
                the_record.SupplierName = Supplier_name;
                the_record.Email = email;
                the_record.ContactInfo = contact_info;
                the_record.ContactPerson = contact_person;
                the_record.Source = source;
                the_record.Description = description;
                if (isCS == "true")
                {
                    the_record.Is_CS = true;
                }
                else
                {
                    the_record.Is_CS = false;
                }
                if (isCS == "true" && (the_record.CS_No==""|| the_record.CS_No == null))
                {
                    the_record.CS_No = Controller_RunningNo.GetNewRunningCode("CS_Supplier", user_id);
                }
                
                DateTime date;
                DateTime.TryParseExact(start_date, "yyyy/MM/dd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out date);
                the_record.StartDate = date;

                #region update the log for Brand
                Mst_Supplier log_obj = dc.GetChangeSet().Updates.OfType<Mst_Supplier>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Suppliers.GetModifiedMembers(log_obj).ToList(), Supplier_id, user_id, "Supplier- " + the_record.SupplierCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.SupplierID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllSupplierDataJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_SupplierViews
                         where c.Active == true                    
                         orderby c.SupplierName
                         select new Mst_SupplierView
                         {
                             SupplierID = c.SupplierID,
                             SupplierCode = c.SupplierCode,
                             SupplierName = c.SupplierName + "("+c.Description+")",
                             Email = c.Email,
                             ContactInfo = c.ContactInfo,
                             ContactPerson = c.ContactPerson,
                             Source = c.Source,
                             StartDate = c.StartDate,
                             Description = c.Description,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllSupplierDataJSONOnlyConsigment(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_SupplierViews
                         where c.Active == true && c.Is_CS==true
                         orderby c.SupplierName
                         select new Mst_SupplierView
                         {
                             SupplierID = c.SupplierID,
                             SupplierCode = c.SupplierCode,
                             SupplierName = c.SupplierName,
                             Email = c.Email,
                             ContactInfo = c.ContactInfo,
                             ContactPerson = c.ContactPerson,
                             Source = c.Source,
                             StartDate = c.StartDate,
                             Description = c.Description,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string GetAllSupplierJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return ("Error: You don't have permission to view this page.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //    SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_SupplierViews
                         where c.Active == true
                         select new Mst_SupplierView
                         {
                             SupplierID = c.SupplierID,
                             SupplierCode = c.SupplierCode,
                             SupplierName = c.SupplierName,
                             Email = c.Email,
                             ContactInfo = c.ContactInfo,
                             ContactPerson = c.ContactPerson,
                             Source = c.Source,
                             StartDate = c.StartDate,
                             Description = c.Description,


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return ("Error: You don't have permission to view this record.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Suppliers
                                        where
                       (
                        c.SupplierCode.Contains(search_text)
                      || c.SupplierName.Contains(search_text)
                      || c.SupplierCode.Contains(search_text)
                      || c.ContactPerson.Contains(search_text)
                      || c.ContactInfo.Contains(search_text)
                      || c.Email.Contains(search_text)
                      || c.Description.Contains(search_text)
                      || c.Source.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.SupplierID).ToList();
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