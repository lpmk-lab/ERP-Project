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
    public class Controller_MstItemGroup
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_ItemGroupView> GetAllItemGroup(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemGroupViews
                    where c.Active == true
                    orderby c.ItemGroupCode descending
                    select c).ToList();
        }

        public static Mst_ItemGroupView GetItemGroup(string ItemGroup_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ItemGroupViews where c.ItemGroupID == ItemGroup_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteItemGroup(string ItemGroup_id, string user_id, string RequestID)
        {
            
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
           
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_ItemGroup schedule = new Mst_ItemGroup();
                schedule = (from c in dc.Mst_ItemGroups where c.ItemGroupID == ItemGroup_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveItemGroup(string ItemGroup_id, string user_id, string ItemGroup_code, string ItemGroup_name,string seq,string note,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ItemGroup the_record = new Mst_ItemGroup();
                if (ItemGroup_id == "" || ItemGroup_id == null)
                {
                    the_record = (from c in dc.Mst_ItemGroups where (c.ItemGroupCode ==ItemGroup_code) && c.Active == true && ((ItemGroup_id == "") || (ItemGroup_id != "" && c.ItemGroupID != ItemGroup_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_ItemGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ItemGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_ItemGroups.InsertOnSubmit(the_record);
                        ItemGroup_id = the_record.ItemGroupID;
                    }
                    else
                    {
                        if (the_record.ItemGroupCode == ItemGroup_code)
                        {
                            return "Error~Duplicate ItemGroup Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_ItemGroups where c.ItemGroupID == ItemGroup_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemGroupCode = ItemGroup_code;                          
                the_record.ItemGroupName = ItemGroup_name;
                the_record.ItemGroupSeq = System.Convert.ToInt32(seq);
                the_record.Note = note;
               
                dc.SubmitChanges();
                return "Success~" + the_record.ItemGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllItemGroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_ItemGroupViews
                         where c.Active == true
                         orderby c.ItemGroupSeq descending
                         select new Mst_ItemGroupView
                         {
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupCode = c.ItemGroupCode,
                             ItemGroupName = c.ItemGroupName,
                             ItemGroupSeq=c.ItemGroupSeq,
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
            List<string> the_records = (from c in dc.Mst_ItemGroups
                                        where
                       (
                        c.ItemGroupCode.Contains(search_text)
                      || c.ItemGroupName.Contains(search_text)
                      || c.Note.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ItemGroupID).ToList();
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