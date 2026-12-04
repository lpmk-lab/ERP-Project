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
    public class Controller_MstCurrency
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_CurrencyView> GetAllCurrency(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CurrencyViews
                    where c.Active == true
                    orderby c.CurrencyCode descending
                    select c).ToList();
        }

        public static Mst_CurrencyView GetCurrency(string Currency_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CurrencyViews where c.CurrencyID == Currency_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCurrency(string Currency_id, string user_id, string RequestID)
        {
            
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
           
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Currency schedule = new Mst_Currency();
                schedule = (from c in dc.Mst_Currencies where c.CurrencyID == Currency_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveCurrency(string Currency_id, string user_id, string Currency_code, string Currency_name,string Currency_sign,string description, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Currency the_record = new Mst_Currency();
                if (Currency_id == "" || Currency_id == null)
                {
                    the_record = (from c in dc.Mst_Currencies where (c.CurrencyCode == Currency_code) && c.Active == true && ((Currency_id == "") || (Currency_id != "" && c.CurrencyID != Currency_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Currency()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CurrencyID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Currencies.InsertOnSubmit(the_record);
                        Currency_id = the_record.CurrencyID;
                    }
                    else
                    {
                        if (the_record.CurrencyCode == Currency_code)
                        {
                            return "Error~Duplicate Currency Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Currencies where c.CurrencyID == Currency_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CurrencyName = Currency_name;                          
                the_record.CurrencyCode = Currency_code;
                the_record.CurrencySign = Currency_sign;
                the_record.Description = description;

               
                dc.SubmitChanges();
                return "Success~" + the_record.CurrencyID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCurrencyJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
         //   SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CurrencyViews
                         where c.Active == true
                         orderby c.CurrencyCode descending
                         select new Mst_CurrencyView
                         {
                             CurrencyID = c.CurrencyID,
                             CurrencyName = c.CurrencyName,
                             CurrencyCode = c.CurrencyCode,
                             CurrencySign=c.CurrencySign,
                             Description=c.Description,
                             
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Currencies where
                        (
                        c.CurrencyCode.Contains(search_text) 
                        || c.CurrencyName.Contains(search_text) 
                         || c.CurrencySign.Contains(search_text)
                         
                        )
                        && c.Active == true select c.CurrencyID).ToList();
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