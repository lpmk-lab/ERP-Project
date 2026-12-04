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
    public class Controller_EMRItemPrice
    {
        public static string GetPriceByUOM(string uom_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var price = (from c in dc.EMR_ItemPriceViews
                         where c.Active == true && c.UnitID == uom_id
                         select c.Price).FirstOrDefault();
            return price.ToString();

        }   
        public static string GetBuyPriceByUOM(string uom_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var price = (from c in dc.EMR_ItemPriceViews
                         where c.Active == true && c.UnitID == uom_id
                         select c.BuyPrice).FirstOrDefault();
            return price.ToString();

        }
        public static List<EMR_ItemPriceView> GetAllPrice(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemPriceViews
                    where c.Active == true
                    orderby c.UomLabel ascending
                    select c).ToList();
        }

        public static EMR_ItemPriceView GetPrice(string price_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemPriceViews where c.ItemPriceID == price_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeletePrice(string price_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_ItemPrice schedule = new EMR_ItemPrice();
                schedule = (from c in dc.EMR_ItemPrices where c.ItemPriceID == price_id && c.Active == true select c).FirstOrDefault();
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

        public static string SavePrice(string price_id, string user_id, string item_id, string unit_id, string price,string buyPrice,  string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_ItemPrice the_record = new EMR_ItemPrice();
                EMR_ItemPrice check_name = new EMR_ItemPrice();

                EMR_ItemPrice old_item = (from c in dc.EMR_ItemPrices where /*c.Price ==Convert.ToDecimal(price) &&*/ c.ItemID == item_id && c.UnitID == unit_id && c.ItemPriceID!= price_id && c.Active == true select c).FirstOrDefault();
                if (old_item != null) throw new Exception("Duplicate Data, Please check!");

                if (price_id == "" || price_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_ItemPrice()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemPriceID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ItemPrices.InsertOnSubmit(the_record);
                        price_id = the_record.ItemPriceID;
                    }
                 
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_ItemPrices where c.ItemPriceID == price_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                //Customer Name Change
                decimal item_price = 0;
                decimal.TryParse(price, out item_price);  
                
                decimal item_buyprice = 0;
                decimal.TryParse(buyPrice, out item_buyprice);

                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.UnitID = unit_id;
                the_record.Price = item_price;
                the_record.BuyPrice = item_buyprice;
                
                
                
                #region update the log for Price

                EMR_ItemPrice log_obj = dc.GetChangeSet().Updates.OfType<EMR_ItemPrice>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ItemPrices.GetModifiedMembers(log_obj).ToList(), price_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
               
                dc.SubmitChanges();
                ChangeAllPrice(the_record.ItemID, the_record.UnitID, item_price, item_buyprice,user_id);
                return "Success~" + the_record.ItemPriceID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string ChangeAllPrice(string itemid,string UnitID,decimal price,decimal buyPrice,string userId)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<EMR_ItemUOMConversion> uom_con_list = (from c in dc.EMR_ItemUOMConversions where c.ItemID == itemid && c.FromUOM == UnitID && c.Active == true select c).ToList();
            foreach(EMR_ItemUOMConversion uom_con in uom_con_list)
            {
                EMR_ItemPrice old_item = (from c in dc.EMR_ItemPrices where  c.ItemID == itemid && c.UnitID == uom_con.ToUOM && c.Active == true select c).FirstOrDefault();
                if (old_item != null)
                {
                    old_item.Price =price / uom_con.Conversion;
                    old_item.BuyPrice = buyPrice/ uom_con.Conversion   ;
                    dc.SubmitChanges();
                }
                else
                {
                    SavePrice("", userId, itemid, uom_con.FromUOM, (uom_con.Conversion * price).ToString(), (uom_con.Conversion * buyPrice).ToString(), userId);
                }
               
            }
           
            return "True";
        }
        public static string GetAllPriceDataJSON(string item_id,string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemPriceViews
                         where c.Active == true && c.ItemID == item_id
                         orderby c.CreatedOn
                         select new EMR_ItemPriceView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemPriceID = c.ItemPriceID,
                             UomLabel = c.UomLabel,
                             UnitID=c.UnitID,
                             Price = c.Price,
                             CreatedByCode = c.CreatedByCode,
                             BuyPrice = c.BuyPrice
                         
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllPriceJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemPriceViews
                         where c.Active == true
                         orderby c.UomLabel descending
                         select new EMR_ItemPriceView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemPriceID = c.ItemPriceID,
                             UomLabel = c.UomLabel,
                             UnitID = c.UnitID,
                             Price = c.Price,
                             CreatedByCode = c.CreatedByCode
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_ItemPriceViews
                                        where
                       (
                        c.UomLabel.Contains(search_text)
                      || c.Price.ToString().Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemPriceID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }

        public static EMR_ItemPriceView GetPriceByItemWithUnit(string item_id, string unit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemPriceViews where c.ItemID == item_id &&  c.UnitID==unit_id && c.Active == true select c).FirstOrDefault();
        }

    }
}