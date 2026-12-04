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
    public class Controller_MstCountry
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_CountryView> GetAllCountry(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
          //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CountryViews
                    where c.Active == true
                    orderby c.CountryCode descending
                    select c).ToList();
        }

        public static Mst_CountryView GetCountry(string Country_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CountryViews where c.CountryID == Country_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCountry(string Country_id, string user_id, string RequestID)
        {
            
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Country schedule = new Mst_Country();
                schedule = (from c in dc.Mst_Countries where c.CountryID == Country_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveCountry(string Country_id, string user_id, string Country_code,string Country_name,string description, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Country the_record = new Mst_Country();
                if (Country_id == "" || Country_id == null)
                {
                    the_record = (from c in dc.Mst_Countries where (c.CountryCode == Country_code) && c.Active == true && ((Country_id == "") || (Country_id != "" && c.CountryID != Country_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Country()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CountryID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Countries.InsertOnSubmit(the_record);
                        Country_id = the_record.CountryID;
                    }
                    else
                    {
                        if (the_record.CountryCode == Country_code)
                        {
                            return "Error~Duplicate Country Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Countries where c.CountryID == Country_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CountryName = Country_name;                          
                the_record.CountryCode = Country_code;
                the_record.Description = description;

               
                dc.SubmitChanges();
                return "Success~" + the_record.CountryID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCountryJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CountryViews
                         where c.Active == true
                         orderby c.CountryCode descending
                         select new Mst_CountryView
                         {
                             CountryID = c.CountryID,
                             CountryName = c.CountryName,
                             CountryCode = c.CountryCode,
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
            List<string> the_records = (from c in dc.Mst_Countries
                                        where
                       (
                        c.CountryCode.Contains(search_text)
                      || c.CountryName.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.CountryID).ToList();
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