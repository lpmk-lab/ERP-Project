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
    public class Controller_Mst_CurrencyExchange
    {
        public static string GetAllCurrencyExchangeJSON(string RequestID)
        {
            //Security Check
            // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_CurrencyExchangeViews
                         where c.Active == true
                         orderby c.CurrencyExchangeCode descending
                         select new Mst_CurrencyExchangeView
                         {
                             CurrencyExchangeID = c.CurrencyExchangeID,
                             CurrencyExchangeCode = c.CurrencyExchangeCode,
                             CurrencyExchangeName = c.CurrencyExchangeName,
                             CurrencyExchangeRate = c.CurrencyExchangeRate,
                             CreatedByCode = c.CreatedByCode,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static List<Mst_CurrencyExchangeView> GetAllCurrencyExchange(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CurrencyExchangeViews
                    where c.Active == true
                    orderby c.CurrencyExchangeName descending
                    select c).ToList();
        }

        public static Mst_CurrencyExchangeView GetCurrency(string currency_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CurrencyExchangeViews where c.CurrencyExchangeID == currency_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCurrency(string currency_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                Mst_CurrencyExchange the_record = new Mst_CurrencyExchange();
                the_record = (from c in dc.Mst_CurrencyExchanges where c.CurrencyExchangeID == currency_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveCurrency(
            string currency_id,
            string currency_code,
            string currency_name,
            string currency_rate,
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_CurrencyExchange the_record = new Mst_CurrencyExchange();
                if (currency_id == "" || currency_id == null)
                {
                    the_record = (from c in dc.Mst_CurrencyExchanges where (c.CurrencyExchangeCode == currency_code) && c.Active == true && ((currency_id == "") || (currency_id != "" && c.CurrencyExchangeID != currency_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                        the_record = new Mst_CurrencyExchange()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CurrencyExchangeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.Mst_CurrencyExchanges.InsertOnSubmit(the_record);
                        currency_id = the_record.CurrencyExchangeID;
                    }
                    else
                    {
                        if (the_record.CurrencyExchangeCode == currency_code)
                        {
                            return "Error~Duplicate Currency Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");
                    the_record = (from c in dc.Mst_CurrencyExchanges where c.CurrencyExchangeID == currency_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                if (currency_name.Length > 50)
                    return "Error~" + "Exchange Name allow  maximun 50 characters.";
                else if (currency_code.Length > 20)
                {
                    return "Error~" + "Currency Code allow  maximun 20 characters.";
                }
                else if(currency_rate.Length>20)
                {
                    return "Error~" + "Currency Rate allow  maximun 20 characters.";
                }

                the_record.CurrencyExchangeName = currency_name.Replace("%27", "'");
                the_record.CurrencyExchangeCode = string.IsNullOrEmpty(currency_code) ? "" : currency_code;
                decimal rq = 0;
                decimal.TryParse(currency_rate, out rq);
                the_record.CurrencyExchangeRate = rq;
                dc.SubmitChanges();
                return "Success~" + the_record.CurrencyExchangeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCurrencyDataJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CurrencyExchangeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Mst_CurrencyExchangeView
                         {
                             CurrencyExchangeID = c.CurrencyExchangeID,
                             CurrencyExchangeCode = c.CurrencyExchangeCode,
                             CurrencyExchangeName = c.CurrencyExchangeName,
                             CurrencyExchangeRate = c.CurrencyExchangeRate,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string SearchAllCurrencyDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.Mst_CurrencyExchangeViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.CurrencyExchangeName.Contains(searchText)
                                    || c.CurrencyExchangeCode.Contains(searchText)
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.CurrencyExchangeCode);

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CurrencyExchangeID = row.CurrencyExchangeID;
                the_record.CurrencyExchangeCode = row.CurrencyExchangeCode;
                the_record.CurrencyExchangeName = row.CurrencyExchangeName;
                the_record.CurrencyExchangeRate = row.CurrencyExchangeRate;

                lists.Add(the_record);
            }
            return lists.ToString();
        }




        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_CurrencyExchangeViews
                                        where
                       (
                         c.CurrencyExchangeName.Contains(search_text)
                                    || c.CurrencyExchangeCode.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.CurrencyExchangeID).ToList();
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