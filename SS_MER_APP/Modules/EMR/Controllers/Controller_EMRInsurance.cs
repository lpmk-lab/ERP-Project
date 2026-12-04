using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Globalization;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;
using System.Data.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRInsurance
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_InsuranceView> GetAllInsurance(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_InsuranceViews
                    where c.Active == true
                    orderby c.InsuranceCode descending
                    select c).ToList();
        }

        public static EMR_InsuranceView GetInsurance(string insurance_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_InsuranceViews where c.InsuranceID == insurance_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteInsurance(string insurance_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                EMR_Insurance the_record = new EMR_Insurance();
                the_record = (from c in dc.EMR_Insurances where c.InsuranceID == insurance_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                    return "Error~We can't find";
                the_record.Active = false;
                the_record.ModifiedOn = DateTime.Now;
                the_record.ModifiedBy = RequestID;
                the_record.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveInsurance(
            string insurance_id,
            string insurance_code,
            string insurance_name,
            string dis_medicine,
            string person,
            string info,
            string email,
            string status,
            string remark,
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_Insurance the_record = new EMR_Insurance();
                if (insurance_id == "" || insurance_id == null)
                {
                    the_record = (from c in dc.EMR_Insurances where (c.InsuranceCode == insurance_code) && c.Active == true && ((insurance_id == "") || (insurance_id != "" && c.InsuranceID != insurance_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                        the_record = new EMR_Insurance()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            InsuranceID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.EMR_Insurances.InsertOnSubmit(the_record);
                        insurance_id = the_record.InsuranceID;
                    }
                    else
                    {
                        if (the_record.InsuranceCode == insurance_code)
                        {
                            return "Error~Duplicate Insurance Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");
                    the_record = (from c in dc.EMR_Insurances where c.InsuranceID == insurance_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.InsuranceName = insurance_name.Replace("%27", "'");
                the_record.InsuranceCode = string.IsNullOrEmpty(insurance_code) ? "" : insurance_code;
                the_record.DiscountMedicine = dis_medicine;
                the_record.ContactPerson = string.IsNullOrEmpty(person) ? "" : person;
                the_record.Status = status;
                the_record.ContactEmail = email;
                the_record.ContactInfo = info;
                the_record.Remark = remark.Replace("%27", "'");
              
                dc.SubmitChanges();
                return "Success~" + the_record.InsuranceID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllInsuranceDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_InsuranceViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_InsuranceView
                         {
                             InsuranceID = c.InsuranceID,
                             InsuranceName = c.InsuranceName,
                             InsuranceCode = c.InsuranceCode,
                             DiscountMedicine = c.DiscountMedicine,
                             ContactInfo = c.ContactInfo,
                             Status = c.Status,
                             ContactPerson = c.ContactPerson,
                             ContactEmail = c.ContactEmail,
                             Remark = c.Remark,
                          
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string SearchAllInsuranceDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.EMR_InsuranceViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.InsuranceName.Contains(searchText)
                                    || c.InsuranceCode.Contains(searchText)
                                     || c.DiscountMedicine.Contains(searchText)
                                      || c.ContactPerson.Contains(searchText)
                                    || c.ContactEmail.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.InsuranceCode);
            
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InsuranceID = row.InsuranceID;
                the_record.InsuranceName = row.InsuranceName;
                the_record.InsuranceCode = row.InsuranceCode;
                the_record.DiscountMedicine = row.DiscountMedicine;
                the_record.ContactInfo = row.ContactInfo;
                the_record.Status = row.Status;
                the_record.ContactPerson = row.ContactPerson;
                the_record.ContactEmail = row.ContactEmail;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }


        public static string GetAllInsuranceJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc.EMR_InsuranceViews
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

                the_record.InsuranceID = row.InsuranceID;
                the_record.InsuranceName = row.InsuranceName;
                the_record.InsuranceCode = row.InsuranceCode;
                the_record.DiscountMedicine = row.DiscountMedicine;
                the_record.ContactInfo = row.ContactInfo;
                the_record.Status = row.Status;
                the_record.ContactPerson = row.ContactPerson;
                the_record.ContactEmail = row.ContactEmail;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_InsuranceViews
                                        where
                       (
                        c.InsuranceCode.Contains(search_text)
                      || c.InsuranceName.Contains(search_text)
                      || c.ContactEmail.Contains(search_text)
                      || c.ContactPerson.Contains(search_text)
                      || c.ContactInfo.Contains(search_text)
                      || c.DiscountMedicine.Contains(search_text)
                      || c.Remark.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.InsuranceID).ToList();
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