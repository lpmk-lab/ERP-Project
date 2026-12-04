using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using System.Data.Linq;

namespace SS_MER_APP.Modules.SYSTEM.Controllers
{
    public class Controller_SysPosition
    {
        static string AccessProgramCode = "SYSTEM";


        public static SysUserPositionView GetPosition(string position_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            return (from c in dc.SysUserPositionViews where c.PositionID == position_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeletePosition(string position_id, string user_id, string RequestID)
        {
            

            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                SysUserPosition schedule = new SysUserPosition();
                schedule = (from c in dc.SysUserPositions where c.PositionID == position_id && c.Active == true select c).FirstOrDefault();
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

        public static string SavePosition(string position_id, string user_id, string position_name, string position_code, string description, string RequestID)
        {
            try
            {

                LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
                SysUserPosition the_record = new SysUserPosition();
                if (position_id == "" || position_id == null)
                {
                    the_record = (from c in dc.SysUserPositions where c.PositionID == position_id && c.Active == true select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new SysUserPosition()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            PositionID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),


                        };
                        dc.SysUserPositions.InsertOnSubmit(the_record);
                        position_id = the_record.PositionID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.SysUserPositions where c.PositionID == position_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.PositionName = position_name;
                the_record.PositionCode = position_code;
                the_record.Description = description;
                #region update the log for Bot_Promotion

                SysUserPosition log_obj = dc.GetChangeSet().Updates.OfType<SysUserPosition>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.SysUserPositions.GetModifiedMembers(log_obj).ToList(), position_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.PositionID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllPositionJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            //Get current user info          
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.SysUserPositionViews
                         where c.Active == true
                         orderby c.PositionName ascending
                         select new SysUserPositionView
                         {
                             PositionID = c.PositionID,
                             PositionName = c.PositionName,
                             PositionCode = c.PositionCode,
                             Description = c.Description,

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_records = new Newtonsoft.Json.Linq.JObject();

                the_records.PositionID = row.PositionID;
                the_records.PositionName = row.PositionName;
                the_records.PositionCode = row.PositionCode;
                the_records.Description = row.Description;

                lists.Add(the_records);
            }

            return lists.ToString();

        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_SYSTEMDataContext dc = new LINQ_SYSTEMDataContext();
            List<string> the_records = (from c in dc.SysUserPositions
                                        where (c.PositionName.Contains(search_text) || c.PositionCode.Contains(search_text))
                                        && c.Active == true
                                        select c.PositionID).ToList();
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