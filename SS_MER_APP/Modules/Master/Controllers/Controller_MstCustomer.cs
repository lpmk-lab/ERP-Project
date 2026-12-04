using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.Master.LINQS;



namespace SS_MER_APP.Modules.Master.Controllers
{
    public class Controller_MstCustomer
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_CustomerView> GetAllCustomer(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
          //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CustomerViews
                    where c.Active == true
                    orderby c.CustomerName descending
                    select c).ToList();
        }

        public static Mst_CustomerView GetCustomer(string Customer_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CustomerViews where c.CustomerID == Customer_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCustomer(string Customer_id, string user_id, string RequestID)
        {
           
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Customer schedule = new Mst_Customer();
                schedule = (from c in dc.Mst_Customers where c.CustomerID == Customer_id && c.Active == true select c).FirstOrDefault();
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
                return "Error~"+ex.Message;
            }
        }

        public static string SaveCustomer(string Customer_id, string user_id,string customer_code,string Customer_name, string Customer_eng,string Township_id,string phone,string description,string note,string email,string address, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Customer the_record = new Mst_Customer();
                Mst_Customer check_name = new Mst_Customer();

                if (Customer_id == "" || Customer_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Mst_Customer()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CustomerID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            Password = Controller_TextEncryption.Encrypt("1234", ""),
                        };
                        dc.Mst_Customers.InsertOnSubmit(the_record);
                        Customer_id = the_record.CustomerID;
                    }
                    check_name = (from c in dc.Mst_Customers where c.CustomerName == Customer_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Customers where c.CustomerID == Customer_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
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

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CustomerName = Customer_name.Replace("%27", "'");
                the_record.CustomerNameEnglish = Customer_eng;
                the_record.TownshipID = Township_id;
                the_record.Description = description;
                the_record.CustomerCode = string.IsNullOrEmpty(customer_code) ? "" : customer_code;
                the_record.Note = string.IsNullOrEmpty(note) ? "" : note;
                the_record.Phone = string.IsNullOrEmpty(phone) ? "" : phone;
                the_record.Email = string.IsNullOrEmpty(email) ? "" : email;
                the_record.Address = address.Replace("%27", "'");
                dc.SubmitChanges();
                return "Success~" + the_record.CustomerID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCustomerJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
          //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CustomerViews
                         where c.Active == true
                         orderby c.CustomerName descending
                         select new Mst_CustomerView
                         {
                             CustomerID = c.CustomerID,
                             CustomerName = c.CustomerName,
                             CustomerNameEnglish = c.CustomerNameEnglish,
                             TownshipID=c.TownshipID,
                             TownshipName=c.TownshipName,
                             Description=c.Description,
                             Note=c.Note,
                             
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Customers
                                        where
                       (
                        c.CustomerName.Contains(search_text)
                      || c.CustomerNameEnglish.Contains(search_text)
                      || c.Description.Contains(search_text)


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
    }
}