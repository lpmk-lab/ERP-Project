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
    /* Author :  NNH */
    public class Controller_EMRItemUOMConversion
    {
        static string AccessProgramCode = "MASTER";

        /* for get all Unit conversion */
        public static List<EMR_ItemUOMConversionView> GetAllUOMCoverstion(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemUOMConversionViews
                    where c.Active == true
                    orderby c.Name ascending
                    select c).ToList();
        }
        
        public static string GetAllUOMCovDataJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemUOMConversionViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new EMR_ItemUOMConversionView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemUOMCovID = c.ItemUOMCovID,
                             Name = c.Name,
                             FromUOM = c.FromUOM,
                             ToUOM = c.ToUOM,
                             Conversion = c.Conversion,
                             fromUOMID = c.fromUOMID,
                             toUOMID = c.toUOMID,
                             ShowSeq = c.ShowSeq,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllUOMCovDataJSONbyUOMID(string uom_id, string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ItemUOMConversionViews
                         where c.Active == true && c.ItemID == item_id
                         orderby c.CreatedOn descending
                         select new EMR_ItemUOMConversionView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemUOMCovID = c.ItemUOMCovID,
                             Name = c.Name,
                             FromUOM = c.FromUOM,
                             ToUOM = c.ToUOM,
                             Conversion = c.Conversion,
                             fromUOMID = c.fromUOMID,
                             fromUOMlabel = c.fromUOMlabel,
                             toUOMlabe = c.toUOMlabe,
                             toUOMID = c.toUOMID,
                             ShowSeq = c.ShowSeq,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllUOMCovJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemUOMConversionViews
                         where c.Active == true
                         orderby c.Name descending
                         select new EMR_ItemUOMConversionView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemUOMCovID = c.ItemUOMCovID,
                             Name = c.Name,
                             FromUOM = c.FromUOM,
                             ToUOM = c.ToUOM,
                             Conversion = c.Conversion,
                             fromUOMID = c.fromUOMID,
                             toUOMID = c.toUOMID,
                             ShowSeq = c.ShowSeq,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status



                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetUOMCovByUOM(string uom_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var price = (from c in dc.EMR_ItemUOMConversionViews
                         where c.Active == true && c.FromUOM == uom_id
                         select c.Conversion).FirstOrDefault();
            return price.ToString();

        }

        /* for get one Unit conversion */
        public static EMR_ItemUOMConversionView GetUOMCoverstion(string uom_cov_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemUOMConversionViews where c.ItemUOMCovID == uom_cov_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Unit  conversion*/
        public static string DeleteUOMConverstion(string uom_cov_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                EMR_ItemUOMConversion schedule = new EMR_ItemUOMConversion();
                schedule = (from c in dc.EMR_ItemUOMConversions where c.ItemUOMCovID == uom_cov_id && c.Active == true select c).FirstOrDefault();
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

        /* for save Unit conversion */
        public static string SaveUOMConverstion(string uom_cov_id, string user_id, string item_id, string fromuom, string touom, string conversion,string status, string seq, string name, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_ItemUOMConversion the_record = new EMR_ItemUOMConversion();
                EMR_ItemUOMConversion check_name = new EMR_ItemUOMConversion();

                EMR_ItemUOMConversion old_item = (from c in dc.EMR_ItemUOMConversions where c.FromUOM == fromuom && c.ToUOM == touom && c.ItemID == item_id && c.Conversion ==Convert.ToDecimal(conversion) && c.Active == true select c).FirstOrDefault();
                if (old_item != null) throw new Exception("Duplicate Data, Please check!");

                if (uom_cov_id == "" || uom_cov_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new EMR_ItemUOMConversion()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMCovID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ItemUOMConversions.InsertOnSubmit(the_record);
                        uom_cov_id = the_record.ItemUOMCovID;
                    }
                    check_name = (from c in dc.EMR_ItemUOMConversions where c.Name == name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.EMR_ItemUOMConversions where c.ItemUOMCovID == uom_cov_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                //Customer Name Change
                decimal Seq = 0;
                decimal.TryParse(seq, out Seq);
                decimal Con = 0;
                decimal.TryParse(conversion, out Con);
                //end Customer Name Change

             
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.Name = name;
              
                the_record.FromUOM = fromuom;
                the_record.ToUOM = touom;
                
                the_record.Conversion = Con;
                
                the_record.ShowSeq = Seq;

                the_record.Status = status == "undefined" ? "Active" : status;

                #region update the log for UOM

                EMR_ItemUOMConversion log_obj = dc.GetChangeSet().Updates.OfType<EMR_ItemUOMConversion>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ItemUOMConversions.GetModifiedMembers(log_obj).ToList(), uom_cov_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ItemUOMCovID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for Unit conversion single search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_ItemUOMConversionViews
                                        where
                       (
                        c.Status.Contains(search_text)


                      || c.Name.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemUOMCovID).ToList();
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