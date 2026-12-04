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
    public class ControllerINV_MRItem
    {
        static string AccessProgramCode = "MASTER";

        /* for get all Unit */
        public static List<EMR_ItemUOMView> GetAllUOM(string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemUOMViews
                    where c.Active == true && c.ItemID== item_id
                    orderby c.UomLabel ascending
                    select c).ToList();
        }

        /* for get all Unit */
        public static List<EMR_ItemUOMView> GetAllUOMWithoutFromUOM(string item_id,string fromuom_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemUOMViews
                    where c.Active == true && c.ItemID == item_id && c.ItemUOMID!= fromuom_id
                    orderby c.UomLabel ascending
                    select c).ToList();
        }
        
        public static string GetAllUOMDataJSON(string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemUOMViews
                         where (item_id == "All" || c.ItemID == item_id) && c.Active == true
                         orderby c.ShowSeq

                         select new EMR_ItemUOMView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             ShowSeq = c.ShowSeq,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status,
                             isReportUnit = c.isReportUnit,

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.ShowSeq = row.ShowSeq;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isReportUnit = row.isReportUnit;

                the_record.Status = row.Status;
               
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllUOMJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_ItemUOMViews
                         where c.Active == true
                         orderby c.UomLabel descending
                         select new EMR_ItemUOMView
                         {
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             isReportUnit = c.isReportUnit,


                             ShowSeq = c.ShowSeq,
                             CreatedByCode = c.CreatedByCode,
                             Status = c.Status

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.ShowSeq = row.ShowSeq;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.isReportUnit = row.isReportUnit;

                the_record.Status = row.Status;

                lists.Add(the_record);
            }
            return lists.ToString();
        }
        
        /* for get one Unit */
        public static EMR_ItemUOMView GetUOM(string uom_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_ItemUOMViews where c.ItemUOMID == uom_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Unit */
        public static string DeleteUOM(string uom_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                EMR_ItemUOM schedule = new EMR_ItemUOM();
                schedule = (from c in dc.EMR_ItemUOMs where c.ItemUOMID == uom_id && c.Active == true select c).FirstOrDefault();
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

        /* for save Unit */
        public static string SaveUOM(string uom_id, string user_id, string uom_label, string status , string seq, string item_id, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_ItemUOM the_record = new EMR_ItemUOM();
                EMR_ItemUOM check_name = new EMR_ItemUOM();
                check_name = (from c in dc.EMR_ItemUOMs where c.UomLabel == uom_label && c.ItemID == item_id && c.ItemUOMID != uom_id && c.Active == true select c).FirstOrDefault();
                if (check_name != null) throw new Exception("Duplicate UOM Label");
                if (uom_id == "" || uom_id == null)
                { 

                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new EMR_ItemUOM()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemUOMID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ItemUOMs.InsertOnSubmit(the_record);
                        uom_id = the_record.ItemUOMID;
                    }
                    check_name = (from c in dc.EMR_ItemUOMs where c.UomLabel == uom_label && c.ItemID == item_id && c.ItemUOMID != uom_id && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.EMR_ItemUOMs where c.ItemUOMID == uom_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                   


                }
                //Customer Name Change
                //if (check_name != null)
                //{
                //    int count = 1;
                //    string resultUOMName = uom_label;
                //    string NameOnly = uom_label;
                //    bool findName = true;
                //    while (findName)
                //    {
                //        check_name = (from c in dc.EMR_ItemUOMs where c.UomLabel == resultUOMName && c.Active == true && c.ItemID == item_id select c).FirstOrDefault();
                //        if (check_name != null)
                //        {
                //            string tempUOMName = string.Format("{0}({1})", NameOnly, count++);
                //            resultUOMName = tempUOMName;
                //            findName = true;
                //        }
                //        else
                //        {
                //            findName = false;
                //        }
                //    }

                //    uom_label = resultUOMName;
                //
                //end Customer Name Change

                decimal Seq = 0;
                decimal.TryParse(seq, out Seq);
           

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = item_id;
                the_record.UomLabel = uom_label;
                the_record.ShowSeq = Seq;
                //the_record.isReportUnit = isReportUnit.ToLower() == "true" ? true : false;
                the_record.Status = status;

                #region update the log for UOM

                EMR_ItemUOM log_obj = dc.GetChangeSet().Updates.OfType<EMR_ItemUOM>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ItemUOMs.GetModifiedMembers(log_obj).ToList(), uom_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ItemUOMID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for Unit advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_ItemUOMViews
                                        where
                       (
                        c.Status.Contains(search_text)


                      || c.UomLabel.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemUOMID).ToList();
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