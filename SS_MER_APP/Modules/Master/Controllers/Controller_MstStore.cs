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
    public class Controller_MstStore
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_StoreView> GetAllStore(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StoreViews
                    where c.Active == true
                    orderby c.StoreCode descending
                    select c).ToList();
        }

        public static Mst_StoreView GetStore(string Store_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StoreViews where c.StoreID == Store_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteStore(string Store_id, string user_id, string RequestID)
        {
          
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_Store schedule = new Mst_Store();
                schedule = (from c in dc.Mst_Stores where c.StoreID == Store_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveStore(string Store_id, string user_id,  string Store_code, string Store_name, string place_row,string place_column,string description,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Store the_record = new Mst_Store();
                if (Store_id == "" || Store_id == null)
                {
                    the_record = (from c in dc.Mst_Stores where (c.StoreCode == Store_code) && c.Active == true && ((Store_id == "") || (Store_id != "" && c.StoreID != Store_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Store()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StoreID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Stores.InsertOnSubmit(the_record);
                        Store_id = the_record.StoreID;
                    }
                    else
                    {
                        if (the_record.StoreCode == Store_code)
                        {
                            return "Error~Duplicate Store Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Stores where c.StoreID == Store_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.StoreName = Store_name;                          
                the_record.StoreCode = Store_code;
                decimal column = 0;
                decimal.TryParse(place_column, out column);
                the_record.PlaceColumn = column;

                decimal row = 0;
                decimal.TryParse(place_row, out row);
                the_record.PlaceRow = row;

                the_record.Description = description;

               
                dc.SubmitChanges();
                return "Success~" + the_record.StoreID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllStoreJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_StoreViews
                         where c.Active == true
                         orderby c.StoreCode descending
                         select new Mst_StoreView
                         {
                             StoreID = c.StoreID,
                             StoreName = c.StoreName,
                             StoreCode = c.StoreCode,
                             PlaceRow=c.PlaceRow,
                             PlaceColumn=c.PlaceColumn,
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
            List<string> the_records = (from c in dc.Mst_Stores
                                        where
                       (
                        c.StoreCode.Contains(search_text)
                      || c.StoreName.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.StoreID).ToList();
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