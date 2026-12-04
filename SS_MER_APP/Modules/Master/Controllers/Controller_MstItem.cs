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
    public class Controller_MstItem
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_ItemView> GetAllItem(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemViews
                    where c.Active == true
                    orderby c.Seq descending
                    select c).ToList();
        }

        public static Mst_ItemView GetItem(string Item_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemViews where c.ItemID == Item_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteItem(string Item_id, string user_id, string RequestID)
        {
            

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_Item schedule = new Mst_Item();
                schedule = (from c in dc.Mst_Items where c.ItemID == Item_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveItem(
            string Item_id, 
            string user_id,
            string Item_name, 
            string unit,
            string price,
            string ItemGroup_id,
            string seq,
            string search_code,
            string note,
            string joint_key,
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Item the_record = new Mst_Item();
                if (Item_id == "" || Item_id == null)
                {
                    the_record = (from c in dc.Mst_Items where (c.ItemName == Item_name) && c.Active == true && ((Item_id == "") || (Item_id != "" && c.ItemID != Item_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Item()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Items.InsertOnSubmit(the_record);
                        Item_id = the_record.ItemID;
                    }
                    else
                    {
                        if (the_record.ItemName == Item_name)
                        {
                            return "Error~Duplicate Item Name";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Items where c.ItemID == Item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemName = Item_name;                          
                the_record.ItemGroupID = ItemGroup_id;
                the_record.ItemNameSearchCode = search_code;
                the_record.Note = string.IsNullOrEmpty(note)?"" : note;
                the_record.JointItemKey =string.IsNullOrEmpty(joint_key) ? "" : joint_key;
                if (seq != "" || seq != null || seq != "undefined")
                {
                    the_record.Seq = System.Convert.ToInt32(seq);
                }
                else
                {
                    the_record.Seq = 0;
                }
                if (unit != "" || unit != null || unit != "undefined")
                {
                    the_record.Unit = System.Convert.ToInt32(unit);
                }
                else
                {
                    the_record.Unit = 0;
                }

                
                decimal item_price = 0;
                decimal.TryParse(price, out item_price);
                the_record.Price = item_price;

               
                dc.SubmitChanges();
                return "Success~" + the_record.ItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllItemJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemViews
                         where c.Active == true
                         orderby c.Seq descending
                         select new Mst_ItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             Unit = c.Unit,
                             Price = c.Price,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName=c.ItemGroupName,
                             Seq=c.Seq,
                             ItemNameSearchCode=c.ItemNameSearchCode,
                             Note=c.Note,
                             JointItemKey=c.JointItemKey,

                             
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Items
                                        where
                       (
                        c.ItemName.Contains(search_text)
                      || c.ItemNameSearchCode.Contains(search_text)
                      || c.JointItemKey.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemID).ToList();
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