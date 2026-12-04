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
    public class Controller_Stage
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_StageView> GetAllStage(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StageViews
                    where c.Active == true
                    orderby c.StageCode descending
                    select c).ToList();
        }

        public static Mst_StageView GetStage(string stage_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_StageViews where c.StageID == stage_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteStage(string stage_id, string user_id, string RequestID)
        {


            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_Stage schedule = new Mst_Stage();
                schedule = (from c in dc.Mst_Stages where c.StageID == stage_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveStage(string stage_id, string user_id, string stage_code, string stage_name, string seq, string country_id,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Stage the_record = new Mst_Stage();
                if (stage_id == "" || stage_id == null)
                {
                    the_record = (from c in dc.Mst_Stages where (c.StageCode == stage_code) && c.Active == true && ((stage_id == "") || (stage_id != "" && c.StageID != stage_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Stage()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StageID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.Mst_Stages.InsertOnSubmit(the_record);
                        stage_id = the_record.StageID;
                    }
                    else
                    {
                        if (the_record.StageCode == stage_code)
                        {
                            return "Error~Duplicate Stage Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Stages where c.StageID == stage_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.StageCode = stage_code;
                the_record.StageName = stage_name;
                the_record.CountryID = country_id;

                if (seq == "" || seq == null || seq == "undefined")
                {
                    the_record.StageSeq = 0;
                }
                else
                    the_record.StageSeq = Convert.ToDecimal(seq);

                #region update the log for Stage

                Mst_Stage log_obj = dc.GetChangeSet().Updates.OfType<Mst_Stage>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Stages.GetModifiedMembers(log_obj).ToList(), stage_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.StageID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllStageJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_StageViews
                         where c.Active == true
                         orderby c.StageCode descending
                         select new Mst_StageView
                         {
                             StageID = c.StageID,
                             StageCode = c.StageCode,
                             StageName = c.StageName,
                             StageSeq = c.StageSeq,
                             CountryID = c.CountryID,
                             CountryName = c.CountryName

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_StageViews
                                        where
                       (
                        c.StageCode.Contains(search_text) || c.StageName.Contains(search_text)
                      || c.StageSeq.ToString().Contains(search_text) || c.CountryID.Contains(search_text) || c.CountryName.Contains(search_text)
                      

                       )
                            && c.Active == true
                                        select c.StageID).ToList();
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