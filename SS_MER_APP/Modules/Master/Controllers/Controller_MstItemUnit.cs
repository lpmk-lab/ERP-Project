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
    public class Controller_MstItemUnit
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_ItemUnitView> GetAllItemUnit(string RequestID)
        {
            //Security Check
          //  if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemUnitViews
                    where c.Active == true
                    orderby c.UnitCode descending
                    select c).ToList();
        }

        public static Mst_ItemUnitView GetItemUnit(string unit_id, string RequestID)
        {

            //Security Check
          //  if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemUnitViews where c.ItemUnitID == unit_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteItemUnit(string unit_id, string user_id, string RequestID)
        {
           
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
           
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_ItemUnit schedule = new Mst_ItemUnit();
                schedule = (from c in dc.Mst_ItemUnits where c.ItemUnitID == unit_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string SaveItemUnit(
            string unit_id, 
            string user_id,
            string item_id, 
            string unit_code,
            string unit_des,
            string unit_qty,
            string unit_price,
            string is_default_unit,
            string remark,
           
            string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ItemUnit the_record = new Mst_ItemUnit();
                if (unit_id == "" || unit_id == null)
                {
                    the_record = (from c in dc.Mst_ItemUnits where (c.UnitCode == unit_code) && c.Active == true && ((unit_id == "") || (unit_id != "" && c.ItemUnitID != unit_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_ItemUnit()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUnitID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_ItemUnits.InsertOnSubmit(the_record);
                        unit_id = the_record.ItemUnitID;
                    }
                    else
                    {
                        if (the_record.UnitCode == unit_code)
                        {
                            return "Error~Duplicate Unit Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_ItemUnits where c.ItemUnitID == unit_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;                          
                the_record.UnitCode = unit_code;
                the_record.UnitDescription = unit_des;
                the_record.Remark = remark;
                the_record.DefaultUnit= System.Convert.ToBoolean(is_default_unit);

                decimal qty = 0;
                decimal.TryParse(unit_qty, out qty);
                the_record.UnitQty = qty;

                decimal price = 0;
                decimal.TryParse(unit_price, out price);
                the_record.Price = price;


                dc.SubmitChanges();
                return "Success~" + the_record.ItemUnitID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllItemUnitJSON(string RequestID, string item_id)
        {
            //Security Check
           // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
         //   SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemUnitViews
                         where c.Active == true
                         && ((item_id=="")|| (item_id!="" && item_id==c.ItemID))
                         orderby c.UnitCode descending
                         select new Mst_ItemUnitView
                         {
                             ItemUnitID = c.ItemUnitID,
                             
                             ItemName = c.ItemName,
                             UnitCode=c.UnitCode,
                             UnitDescription=c.UnitDescription,
                             UnitQty=c.UnitQty,
                             Price=c.Price,
                             DefaultUnit=c.DefaultUnit,
                             Remark=c.Remark,

                             
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
           // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_ItemUnitViews
                                        where
                       (
                        c.UnitCode.Contains(search_text)
                      || c.ItemName.Contains(search_text)
                    
                       )
                            && c.Active == true
                                        select c.ItemUnitID).ToList();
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