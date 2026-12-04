using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.IO;
using System.Data.SqlClient;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_MstCustomer
    {
        private static readonly string AccessProgramCode = "MASTER";
        public static List<Mst_CustomerView> GetAllCustomer(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error: You don't have permission to view this page.");
            }
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CustomerViews
                    where c.Active == true
                    orderby c.CustomerCode descending
                    select c).ToList();
        }

        public static Mst_CustomerView GetCustomer(string Customer_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("Error: You don't have permission to view this page.");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CustomerViews where c.CustomerID == Customer_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCustomer(string Customer_id, string user_id, string RequestID)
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
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return ("Error: You don't have permission to delete this record.");
                }

                Mst_Customer schedule = new Mst_Customer();
                schedule = (from c in dc.Mst_Customers where c.CustomerID == Customer_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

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
        public static string checkPhoNo(string PhoNo, string user_id, string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return ("Error: You don't have permission to View this record.");

                Mst_Customer schedule = new Mst_Customer();
                string trim = PhoNo.Replace(" ", "");
                string[] PhoNoList = trim.Split(',');
                foreach (string d in PhoNoList)
                {
                    schedule = (from c in dc.Mst_Customers where c.ContactPerson != "" && c.ContactPerson.Contains(d) && d.Length > 0 && c.Active == true select c).FirstOrDefault();
                    if (schedule != null)
                    {
                        return "False";
                    }
                }
                return "True";

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        //public static string SaveCustomer(
        //    string Customer_id,
        //    string user_id,
        //    string Customer_code,
        //    string Customer_name,
        //    string email,
        //    string contact_info,
        //    string contact_person,
        //    string source,
        //    string description,
        //    string dob,
        //    string YPL,
        //    string KPL,
        //    string TPL,
        //    string BPL,
        //    string PK,
        //    string KK,
        //    string SYK,
        //    string LPPL,
        //    string LPYH,
        //    string YHNKAK,
        //    string KMAS,
        //    string DMK,
        //    string TAM,
        //    string JPL,
        //    string LMPL,
        //    string LST,
        //    string LAW,
        //    string LPMK,
        //    string APBM,
        //    string STH,
        //    string GSMK,
        //    string RequestID)
        //{
        //    try
        //    {
        //        //bool check = Controller_User_Access.Controller_Check_Login(device_id);
        //        //if (check == false)
        //        //{
        //        //    return "AnotherUser";
        //        //}
        //        LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //        Mst_Customer the_record = new Mst_Customer();
        //        Mst_Customer check_name = new Mst_Customer();
        //        if (Customer_id == "" || Customer_id == null)
        //        {
        //            the_record = (from c in dc.Mst_Customers where (c.CustomerCode == Customer_code) && c.Active == true && ((Customer_id == "") || (Customer_id != "" && c.CustomerID != Customer_id)) select c).FirstOrDefault();
        //            if (the_record == null)
        //            {
        //                //Security Check
        //                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return ("Error: You don't have permission to create this record.");

        //                the_record = new Mst_Customer()
        //                {
        //                    CreatedBy = user_id,
        //                    CreatedOn = DateTime.Now,
        //                    Active = true,
        //                    CustomerID = Guid.NewGuid().ToString(),
        //                    CustomerCode = Controller_RunningNo.GetNewRunningCode("CustomerNo", user_id),
        //                    LastAction = Guid.NewGuid().ToString(),
        //                };
        //                dc.Mst_Customers.InsertOnSubmit(the_record);
        //                Customer_id = the_record.CustomerID;
        //                check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.Active == true select c).FirstOrDefault();
        //            }
        //            else
        //            {
        //                if (the_record.CustomerCode == Customer_code)
        //                {
        //                    return "Error~Duplicate Supplier Code";
        //                }
        //            }
        //        }
        //        else
        //        {
        //            //Security Check
        //            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return ("Error: You don't have permission to update this record.");

        //            the_record = (from c in dc.Mst_Customers where c.CustomerID == Customer_id select c).FirstOrDefault();
        //            if (the_record == null) throw new Exception("System cannot find the record");
        //            check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.CustomerID != Customer_id && c.Active == true select c).FirstOrDefault();
        //        }

        //        //Customer Name Change
        //        if (check_name != null)
        //        {
        //            int count = 1;
        //            string resultCustName = Customer_name;
        //            string NameOnly = Customer_name;
        //            bool findName = true;
        //            while (findName)
        //            {
        //                check_name = (from c in dc.Mst_Customers where c.CustomerName == resultCustName && c.Active == true select c).FirstOrDefault();
        //                if (check_name != null)
        //                {
        //                    string tempCustName = string.Format("{0}({1})", NameOnly, count++);
        //                    resultCustName = tempCustName;
        //                    findName = true;
        //                }
        //                else
        //                {
        //                    findName = false;
        //                }
        //            }

        //            Customer_name = resultCustName;
        //        }
        //        //end Customer Name Change

        //        System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
        //        DateTime DOB = DateTime.Today;
        //        DateTime.TryParseExact(dob, "yyyy/MM/dd", enUS, DateTimeStyles.None, out DOB);
        //        the_record.ModifiedBy = user_id;
        //        the_record.DOB = DOB;
        //        the_record.ModifiedOn = DateTime.Now;
        //        the_record.LastAction = Guid.NewGuid().ToString();
        //        // the_record.SupplierCode = Customer_code;
        //        the_record.CustomerName = Customer_name;
        //        the_record.Email = email;
        //        the_record.ContactInfo = contact_info;
        //        the_record.ContactPerson = contact_person;
        //        the_record.Source = source;
        //        the_record.Description = description;
        //        the_record.YPL = YPL;
        //        the_record.KPL = KPL;
        //        the_record.TPL = TPL;
        //        the_record.BPL = BPL;
        //        the_record.PK = PK;
        //        the_record.KK = KK;
        //        the_record.SYK = SYK;
        //        the_record.LPPL = LPPL;
        //        the_record.LPYH = LPYH;
        //        the_record.YHNKAK = YHNKAK;
        //        the_record.KMAS = KMAS;
        //        the_record.DMK = DMK;
        //        the_record.TAM = TAM;
        //        the_record.JPL = JPL;
        //        the_record.LST = LST;
        //        the_record.LAW = LAW;
        //        the_record.LPMK = LPMK;
        //        the_record.APBM = APBM;
        //        the_record.STH = STH;
        //        the_record.GSMK = GSMK;
        //        the_record.LMPL = LMPL;

        //        #region update the log for Brand
        //        Mst_Customer log_obj = dc.GetChangeSet().Updates.OfType<Mst_Customer>().FirstOrDefault();
        //        if (log_obj != null)
        //        {
        //            if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Customers.GetModifiedMembers(log_obj).ToList(), Customer_id, user_id) == false)
        //            {
        //                //Error fail to log.
        //            }
        //        }
        //        #endregion
        //        dc.SubmitChanges();
        //        return "Success~" + the_record.CustomerID;

        //    }
        //    catch (Exception ex)
        //    {
        //        return "Error~" + ex.Message;
        //    }
        //}


        public static string SaveCustomer(
            string Customer_id,
            string user_id,
            string Customer_code,
            string Customer_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string description,
            string dob,
            string nrc_no,
            string occuption,
            string gender,
            string creditLimit,
            string RequestID)
        {
            try
            {
                // Validate gender input
                if (string.IsNullOrEmpty(gender))
                {
                    return "Error~Gender is required.";
                }
                // Map gender string to boolean
                bool genderValue;
                if (gender.Equals("Male", StringComparison.OrdinalIgnoreCase))
                {
                    genderValue = true;
                }
                else if (gender.Equals("Female", StringComparison.OrdinalIgnoreCase))
                {
                    genderValue = false;
                }
                else
                {
                    return "Error~Invalid gender value. Expected 'Male' or 'Female'.";
                }
                // Parse DOB
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime DOB;

                if (string.IsNullOrEmpty(dob))
                {
                    // Set DOB to today's date if dob is empty
                    DOB = DateTime.Today;
                }
                else
                {
                    // If dob contains data, try to parse it
                    if (!DateTime.TryParseExact(dob, "yyyy/MM/dd", enUS, DateTimeStyles.None, out DOB))
                    {
                        // If parsing fails, set DOB to today's date
                        DOB = DateTime.Today;
                    }
                }
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Customer the_record = new Mst_Customer();
                Mst_Customer check_name = new Mst_Customer();
                if (Customer_id == "" || Customer_id == null)
                {
                    the_record = (from c in dc.Mst_Customers where (c.CustomerCode == Customer_code) && c.Active == true && ((Customer_id == "") || (Customer_id != "" && c.CustomerID != Customer_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                        {
                            return ("Error: You don't have permission to create this record.");
                        }

                        the_record = new Mst_Customer()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CustomerID = Guid.NewGuid().ToString(),
                          
                            LastAction = Guid.NewGuid().ToString(),
                        };

                        the_record. CustomerCode = Controller_RunningNo.GetNewRunningCode("CustomerNo", user_id);
                        int maxRetries = 10;
                        int attemptCount = 0;

                       

                        if (the_record.CustomerCode == "ERR") {

                            do
                            {
                                the_record.CustomerCode = Controller_RunningNo.GetNewRunningCode("CustomerNo", user_id);
                                attemptCount++;

                                if (attemptCount >= maxRetries)
                                {
                                    // Maximum retry ရောက်သွားရင် error handle လုပ်မယ်
                                    // the_record.CustomerCode = "ERROR_MAX_RETRY";
                                    return ("Error: Customer Code can not be generated.Please check connetion " +
                                        "and  try again .");
                                    //break;
                                }

                            } while (the_record.CustomerCode == "ERR");

                        }

                        dc.Mst_Customers.InsertOnSubmit(the_record);
                        Customer_id = the_record.CustomerID;
                        check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.Active == true select c).FirstOrDefault();
                    }
                    else
                    {
                        if (the_record.CustomerCode == Customer_code)
                        {
                            return "Error~Duplicate Supplier Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return ("Error: You don't have permission to update this record.");
                    }

                    the_record = (from c in dc.Mst_Customers where c.CustomerID == Customer_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }

                    check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.CustomerID != Customer_id && c.Active == true select c).FirstOrDefault();
                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = Customer_name;
                    string NameOnly = Customer_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_Customers where c.CustomerName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    Customer_name = resultCustName;
                }
                //end Customer Name Change

                //System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                //DateTime DOB = DateTime.Today;
                //DateTime.TryParseExact(dob, "yyyy/MM/dd", enUS, DateTimeStyles.None, out DOB);
                the_record.ModifiedBy = user_id;
                the_record.DOB = DOB;// Use the parsed or default DOB
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                // the_record.SupplierCode = Customer_code;
                if (string.IsNullOrEmpty(Customer_name))
                {
                    return "Error~Please Fill patient";
                }

                decimal creditLimitValue = 0;
                decimal.TryParse(creditLimit, out creditLimitValue);
                the_record.CreditLimit = creditLimitValue;
                the_record.CustomerName = Customer_name;
                the_record.Email = email;
                the_record.ContactInfo = contact_info;
                the_record.ContactPerson = contact_person;
                the_record.Source = source;
                the_record.Description = description;
                the_record.NRCNo = nrc_no;
                the_record.Occupation = occuption;
                // the_record.Gender = Convert.ToBoolean(gender);
                the_record.Gender = genderValue;// Use the mapped boolean value

                #region update the log for Brand
                Mst_Customer log_obj = dc.GetChangeSet().Updates.OfType<Mst_Customer>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Customers.GetModifiedMembers(log_obj).ToList(), Customer_id, user_id, "Customer- " + the_record.CustomerCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.CustomerID + "~" + the_record.CustomerCode;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string SaveNewCustomer(
            string Customer_id,
            string user_id,
            string Customer_code,
            string Customer_name,
            string email,
            string contact_info,
            string contact_person,
            string source,
            string description,
            string dob,
            string creditLimit,
            string RequestID)
        {
            try
            {
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Customer the_record = new Mst_Customer();
                Mst_Customer check_name = new Mst_Customer();
                if (Customer_id == "" || Customer_id == null)
                {
                    the_record = (from c in dc.Mst_Customers where (c.CustomerCode == Customer_code) && c.Active == true && ((Customer_id == "") || (Customer_id != "" && c.CustomerID != Customer_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                        {
                            return ("Error: You don't have permission to create this record.");
                        }

                        the_record = new Mst_Customer()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CustomerID = Guid.NewGuid().ToString(),
                            CustomerCode = Controller_RunningNo.GetNewRunningCode("CustomerNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.Mst_Customers.InsertOnSubmit(the_record);
                        Customer_id = the_record.CustomerID;
                        check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.Active == true select c).FirstOrDefault();
                    }
                    else
                    {
                        if (the_record.CustomerCode == Customer_code)
                        {
                            return "Error~Duplicate Supplier Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        return ("Error: You don't have permission to update this record.");
                    }

                    the_record = (from c in dc.Mst_Customers where c.CustomerID == Customer_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }

                    check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.CustomerID != Customer_id && c.Active == true select c).FirstOrDefault();
                }

                //Customer Name Change
                //if (check_name != null)
                //{
                //    int count = 1;
                //    string resultCustName = Customer_name;
                //    string NameOnly = Customer_name;
                //    bool findName = true;
                //    while (findName)
                //    {
                //        check_name = (from c in dc.Mst_Customers where c.CustomerName == resultCustName && c.Active == true select c).FirstOrDefault();
                //        if (check_name != null)
                //        {
                //            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                //            resultCustName = tempCustName;
                //            findName = true;
                //        }
                //        else
                //        {
                //            findName = false;
                //        }
                //    }

                //    Customer_name = resultCustName;
                //}
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime DOB = DateTime.Today;
                DateTime.TryParseExact(dob, "yyyy/MM/dd", enUS, DateTimeStyles.None, out DOB);
                the_record.ModifiedBy = user_id;
                the_record.DOB = DOB;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                // the_record.SupplierCode = Customer_code;
                the_record.CustomerName = Customer_name;
                the_record.Email = email;
                List<string> contact_infolist = contact_info.Split(',').ToList();
                if (contact_infolist.Count > 1)
                {
                    the_record.ContactInfo = contact_infolist[1];
                    the_record.ContactPerson = contact_infolist[0];
                }
                else
                {
                    the_record.ContactInfo = contact_infolist[0];
                    the_record.ContactPerson = contact_infolist[0];

                }

                decimal creditLimitValue = 0;
                decimal.TryParse(creditLimit, out creditLimitValue);
                the_record.CreditLimit = creditLimitValue;
                the_record.Source = source;
                the_record.Description = description;
                //the_record.YPL = YPL;
                //the_record.KPL = KPL;
                //the_record.TPL = TPL;
                //the_record.BPL = BPL;
                //the_record.PK = PK;
                //the_record.KK = KK;
                //the_record.SYK = SYK;
                //the_record.LPPL = LPPL;
                //the_record.LPYH = LPYH;
                //the_record.YHNKAK = YHNKAK;
                //the_record.KMAS = KMAS;
                //the_record.DMK = DMK;
                //the_record.TAM = TAM;
                //the_record.JPL = JPL;
                //the_record.LST = LST;
                //the_record.LAW = LAW;
                //the_record.LPMK = LPMK;
                //the_record.APBM = APBM;
                //the_record.STH = STH;
                //the_record.GSMK = GSMK;
                //the_record.LMPL = LMPL;

                #region update the log for Brand
                Mst_Customer log_obj = dc.GetChangeSet().Updates.OfType<Mst_Customer>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Customers.GetModifiedMembers(log_obj).ToList(), Customer_id, user_id, "Customer- " + the_record.CustomerCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                return "Success~" + the_record.CustomerID + "~" + the_record.CustomerName + "~" + the_record.CustomerCode;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCustomerDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return ("Error: You don't have permission to view this record.");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<Mst_CustomerView> Query = (from c in dc.Mst_CustomerViews
                                            where c.Active == true
                                            select new Mst_CustomerView
                                            {
                                                CustomerID = c.CustomerID,
                                                CustomerCode = c.CustomerCode,
                                                CustomerName = c.CustomerName,
                                                Email = c.Email,
                                                ContactInfo = c.ContactInfo,
                                                ContactPerson = c.ContactPerson,
                                                Source = c.Source,
                                                DOB = c.DOB,
                                                Description = c.Description,
                                                CreatedByCode = c.CreatedByCode,
                                            }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (Mst_CustomerView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CustomerID = row.CustomerID;
                the_record.CustomerCode = row.CustomerCode;
                the_record.CustomerName = row.CustomerName;
                the_record.Email = row.Email;
                the_record.ContactInfo = row.ContactInfo;
                the_record.ContactPerson = row.ContactPerson;
                the_record.Source = row.Source;
                the_record.Description = row.Description;
                the_record.CreatedOn = row.CreatedOn;
                the_record.DOB = row.DOB;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        public static string GetAllCustomerJSON(string RequestID, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return ("Error: You don't have permission to view this page.");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //    SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<Mst_CustomerView> Query = (from c in dc.Mst_CustomerViews
                                            where c.Active == true
                                            && (search_period == "false" || c.DOB.Value.AddYears(DateTime.Now.Year - c.DOB.Value.Year) >= DateTime.Now.Date && c.DOB.Value.AddYears(DateTime.Now.Year - c.DOB.Value.Year) <= DateTime.Now.Date.AddDays(7))
                                            select new Mst_CustomerView
                                            {
                                                CustomerID = c.CustomerID,
                                                CustomerCode = c.CustomerCode,
                                                CustomerName = c.CustomerName,
                                                Email = c.Email,
                                                ContactInfo = c.ContactInfo,
                                                ContactPerson = c.ContactPerson,
                                                Source = c.Source,
                                                Description = c.Description,
                                                DOB = c.DOB.Value,
                                                CreditLimit=c.CreditLimit

                                            }).ToList();
            //string return_str = new JavaScriptSerializer().Serialize(Query);

            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (Mst_CustomerView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CustomerID = row.CustomerID;
                the_record.CustomerCode = row.CustomerCode;
                the_record.CustomerName = row.CustomerName;
                the_record.Email = row.Email;
                the_record.ContactInfo = row.ContactInfo;
                the_record.ContactPerson = row.ContactPerson;
                the_record.Source = row.Source;
                the_record.Description = row.Description;
                the_record.CreatedOn = row.CreatedOn;
                the_record.DOB = row.DOB;
                the_record.Occupation = row.Occupation;
                the_record.NRCNo = row.NRCNo;
                the_record.Gender = row.Gender;
                the_record.CreditLimit = row.CreditLimit;
                lists.Add(the_record);
            }
            return lists.ToString();

        }

        public static string SearchAllCustomerDetailJSON(string RequestID, string searchText)
        {
            try
            {
                string successlog = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - Success Message ";
                LogError(successlog);
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
                {
                    throw new Exception("No Access.");
                }

                using (LINQ_MasterDataContext dc = new LINQ_MasterDataContext())
                {
                    //Get current user info
                    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

                    //Add into Query Statment

                    if (searchText == "" || searchText == null)
                    {
                        IOrderedEnumerable<Mst_Customer> Query = dc.Mst_Customers
                                                           .Where(c => c.Active == true &&
                                                                 (string.IsNullOrEmpty(searchText) ||
                                                                 (c.CustomerName.Contains(searchText) ||
                                                                  c.CustomerCode.Contains(searchText) ||
                                                                  c.Email.Contains(searchText) ||
                                                                  c.ContactInfo.Contains(searchText))))
                                                                  .OrderByDescending(c => c.CustomerName) // Sort by CustomerName in descending order
                                                                  .Take(100) // Take only the top 100 records
                                                                  .ToList() // Execute the query and load results into memory
                                                                  .OrderByDescending(c => c.CustomerName); // Ensure the result is IOrderedEnumerable

                        dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

                        foreach (Mst_Customer row in Query)
                        {
                            dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                            the_record.CustomerID = row.CustomerID;
                            the_record.CustomerCode = row.CustomerCode;
                            the_record.CustomerName = row.CustomerName;
                            the_record.Email = row.Email;
                            the_record.ContactInfo = row.ContactInfo;
                            the_record.CustomerName_Code = row.CustomerName + "(" + row.Description + ")";
                            lists.Add(the_record);
                        }
                        return lists.ToString();
                    }
                    else
                    {
                        IOrderedEnumerable<Mst_Customer> Query = dc.Mst_Customers
                                                           .Where(c => c.Active == true &&
                                                                 (string.IsNullOrEmpty(searchText) ||
                                                                 (c.CustomerName.Contains(searchText) ||
                                                                  c.CustomerCode.Contains(searchText) ||
                                                                  c.Email.Contains(searchText) ||
                                                                  c.ContactInfo.Contains(searchText))))
                                                                  .OrderByDescending(c => c.CustomerName) // Sort by CustomerName in descending order

                                                                  .ToList() // Execute the query and load results into memory
                                                                  .OrderByDescending(c => c.CustomerName); // Ensure the result is IOrderedEnumerable

                        dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

                        foreach (Mst_Customer row in Query)
                        {
                            dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                            the_record.CustomerID = row.CustomerID;
                            the_record.CustomerCode = row.CustomerCode;
                            the_record.CustomerName = row.CustomerName;
                            the_record.Email = row.Email;
                            the_record.ContactInfo = row.ContactInfo;
                            the_record.CustomerName_Code = row.CustomerName + "(" + row.Description + ")";
                            lists.Add(the_record);
                        }
                        return lists.ToString();
                    }


                }
            }

            catch (SqlException sqlEx)
            {
                // Log detailed SQL Exception information, including invoice_id
                string sqlErrorMessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - SQL Error occurred. Message: {sqlEx.Message}, " +
                                         $"Number: {sqlEx.Number}, " +
                                         $"State: {sqlEx.State}, " +
                                         $"Procedure: {sqlEx.Procedure}, " +
                                         $"LineNumber: {sqlEx.LineNumber}, " +
                                         $"StackTrace: {sqlEx.StackTrace}";

                // Log the error immediately to a file
                LogError(sqlErrorMessage);

                // Throw the exception with additional details
                throw new Exception("A database error occurred. See inner exception for details.", sqlEx);
            }
            catch (TimeoutException timeoutex)
            {
                // Create a detailed error message for logging, including invoice_id
                string timeouterrormessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - TimeoutException occurred. Message: {timeoutex.Message}, StackTrace: {timeoutex.StackTrace}";

                // Log the error immediately to a file
                LogError(timeouterrormessage);

                // Optionally, throw or handle gracefully depending on the scenario
                throw new Exception("The operation timed out. Please try again later.", timeoutex);
            }
            catch (InvalidOperationException invalidex)
            {
                // Create a detailed error message for logging, including invoice_id
                string errorMessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - InvalidOperationException occurred. Message: {invalidex.Message}, StackTrace: {invalidex.StackTrace}";

                // Log the error immediately to a file
                LogError(errorMessage);

                // Optionally, throw or handle gracefully
                throw new Exception("An invalid operation was attempted. Please check the request.", invalidex);
            }
            catch (OutOfMemoryException outofmemoryex)
            {
                // Create a detailed error message for logging, including invoice_id
                string errorMessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - OutOfMemoryException occurred. Message: {outofmemoryex.Message}, StackTrace: {outofmemoryex.StackTrace}";

                // Log the error immediately to a file
                LogError(errorMessage);

                // Optionally, throw or handle gracefully
                throw new Exception("The system has run out of memory. Please try again later.", outofmemoryex);
            }
            catch (OperationCanceledException opcancelex)
            {
                // Create a detailed error message for logging, including invoice_id
                string errorMessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - OperationCanceledException occurred. Message: {opcancelex.Message}, StackTrace: {opcancelex.StackTrace}";

                // Log the error immediately to a file
                LogError(errorMessage);

                // Optionally, return or handle gracefully
                return null;  // or another action based on your application logic
            }
            catch (Exception ex)
            {
                // Log detailed general exception information, including invoice_id
                string generalErrorMessage = $"SearchAllCustomerDetailJSON-RequestID: {RequestID} -SearchText:{searchText} - General Error occurred. Message: {ex.Message}, " +
                                             $"StackTrace: {ex.StackTrace}, " +
                                             $"InnerException: {ex.InnerException?.Message}";

                // Log the error immediately to a file
                LogError(generalErrorMessage);

                // Throw the exception with additional details
                throw new Exception("An unexpected error occurred. See inner exception for details.", ex);
            }
        }

        public static void LogError(string message)
        {
            try
            {
                string logFilePath = @"C:\STDLogs\ErrorLog.txt"; // Log file path (change as needed)
                string logMessage = $"{DateTime.Now:yyyy-MM-dd HH:mm:ss} - {message}";

                // Ensure the directory exists
                string directoryPath = Path.GetDirectoryName(logFilePath);
                if (!Directory.Exists(directoryPath))
                {
                    Directory.CreateDirectory(directoryPath);
                }

                // Append the error message to the log file
                File.AppendAllText(logFilePath, logMessage + Environment.NewLine);
            }
            catch (Exception logEx)
            {
                // If logging fails, output to console or event log
                Console.WriteLine($"Error while logging: {logEx.Message}");
            }
        }
        //public static string GetAllCustomerJSON_forAutoComplete(string RequestID)
        //{

        //    //Security Check
        //    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
        //    {
        //        return null;
        //    }

        //    LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //    //Get current user info
        //    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
        //    //Add into Query Statment
        //    var Query = (from c in dc.Mst_Customers
        //                 where c.Active == true
        //                 select new
        //                 {
        //                     c.CustomerID,
        //                     c.CustomerName,
        //                     c.CustomerCode,
        //                     c.Email,
        //                     c.ContactInfo,
        //                     c.ContactPerson
        //                 }).ToList();
        //    dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

        //    foreach (var row in Query)
        //    {
        //        dynamic the_record = new Newtonsoft.Json.Linq.JObject();
        //        the_record.CustomerID = row.CustomerID;
        //        the_record.CustomerName = row.CustomerName;
        //        the_record.CustomerName_Code = row.CustomerName + "(" + row.ContactPerson + ")";
        //        the_record.CustomerCode = row.CustomerCode;
        //        the_record.Email = row.Email;
        //        the_record.ContactInfo = row.ContactInfo;
        //        lists.Add(the_record);
        //    }
        //    return lists.ToString();
        //} 
        //public static string GetAllCustomerJSON_forAutoComplete(string RequestID)
        //{

        //    //Security Check
        //    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
        //    {
        //        return null;
        //    }

        //    LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //    //Get current user info
        //    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
        //    //Add into Query Statment
        //    var Query = (from c in dc.Mst_Customers
        //                 where c.Active == true
        //                 select new
        //                 {
        //                     c.CustomerID,
        //                     c.CustomerName,
        //                     c.CustomerCode,
        //                     c.Email,
        //                     c.ContactInfo,
        //                     c.ContactPerson
        //                 }).ToList();
        //    dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

        //    foreach (var row in Query)
        //    {
        //        dynamic the_record = new Newtonsoft.Json.Linq.JObject();
        //        the_record.CustomerID = row.CustomerID;
        //        the_record.CustomerName = row.CustomerName;
        //        the_record.CustomerName_Code = row.CustomerName + "(" + row.ContactPerson + ")";
        //        the_record.CustomerCode = row.CustomerCode;
        //        the_record.Email = row.Email;
        //        the_record.ContactInfo = row.ContactInfo;
        //        lists.Add(the_record);
        //    }
        //    return lists.ToString();
        //}

        public static string GetAllCustomerJSON_forAutoComplete(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return null;
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_Customers
                         where c.Active == true
                         select new
                         {
                             c.CustomerID,
                             c.CustomerName,
                             c.ContactPerson,
                             c.Description,
                         }).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerName_Code = row.CustomerName + "(" + row.Description + ")";

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //bool check = Controller_User_Access.Controller_Check_Login(device_id);
            //if (check == false)
            //{
            //    return "AnotherUser";
            //}
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                return ("Error: You don't have permission to view this record.");
            }

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Customers
                                        where
                       (
                        c.CustomerCode.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.ContactPerson.Contains(search_text)
                      || c.ContactInfo.Contains(search_text)
                      || c.Email.Contains(search_text)
                      || c.Description.Contains(search_text)
                      || c.Source.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.CustomerID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }
        public static string GetPatientCreditBalanceStatus(string customerId)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            DateTime search_date = DateTime.Today;
            List<GetPatientBalanceStatusResult> value = dc.GetPatientBalanceStatus(customerId).ToList();
            string return_str = new JavaScriptSerializer().Serialize(value);
            return return_str;
        }
        #region Excel Import
        public static string ExcelImportAllData(string parExcelRowDatas, string companyid, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                LINQ_EMRDataContext dc_emr = new LINQ_EMRDataContext();
                string log = "";

                string[] ExcelRowDatas = parExcelRowDatas.Split('^');
                foreach (string ExcelRowData in ExcelRowDatas)
                {
                    string[] excelData = ExcelRowData.Split('~');

                    int columnIndex_forCustomerName = 0;
                    int columnIndex_forPhoneNo = 1;
                    string Customer_Name = "";

                    #region Upload Customer
                    Mst_Customer upload_customer = new Mst_Customer();
                    Mst_Customer check_name = new Mst_Customer();
                    if (excelData[columnIndex_forCustomerName] != "")
                    {
                        Mst_Customer exit_customer = (from c in dc.Mst_Customers where c.CustomerName == excelData[columnIndex_forCustomerName] && c.Active == true select c).FirstOrDefault();
                        upload_customer = new Mst_Customer()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CustomerID = Guid.NewGuid().ToString(),
                            CustomerCode = Controller_RunningNo.GetNewRunningCode("CustomerNo", RequestID),
                            LastAction = Guid.NewGuid().ToString()
                        };

                        if (exit_customer == null)
                        {
                            Customer_Name = excelData[columnIndex_forCustomerName];
                        }
                        //Customer Name Change
                        else
                        {
                            int count = 1;
                            string resultCustName = excelData[columnIndex_forCustomerName];
                            string NameOnly = excelData[columnIndex_forCustomerName];
                            bool findName = true;
                            while (findName)
                            {
                                check_name = (from c in dc.Mst_Customers where c.CustomerName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                            Customer_Name = resultCustName;
                        }
                        //end Customer Name Change

                        System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                        upload_customer.ModifiedBy = RequestID;
                        upload_customer.ModifiedOn = DateTime.Now;
                        upload_customer.LastAction = Guid.NewGuid().ToString();

                        upload_customer.DOB = DateTime.Now;
                        upload_customer.CustomerName = Customer_Name;
                        upload_customer.ContactPerson = excelData[columnIndex_forPhoneNo];
                        dc.Mst_Customers.InsertOnSubmit(upload_customer);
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
        #endregion
    }
}