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
    public class Controller_MstTownship
    {
        //static string AccessProgramCode = "MASTER";
        public static List<Mst_TownshipView> GetAllTownship(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_TownshipViews
                    where c.Active == true
                    orderby c.TownshipCode descending
                    select c).ToList();
        }

        public static Mst_TownshipView GetTownship(string Township_id, string RequestID)
        {

            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_TownshipViews where c.TownshipID == Township_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteTownship(string Township_id, string user_id, string RequestID)
        {
           
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
           
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_Township schedule = new Mst_Township();
                schedule = (from c in dc.Mst_Townships where c.TownshipID == Township_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveTownship(string Township_id, string user_id, string Township_code, string Township_name,string Township_name2,string City_id,string note,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Township the_record = new Mst_Township();
                if (Township_id == "" || Township_id == null)
                {
                    the_record = (from c in dc.Mst_Townships where (c.TownshipCode == Township_code) && c.Active == true && ((Township_id == "") || (Township_id != "" && c.TownshipID != Township_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Township()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            TownshipID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Townships.InsertOnSubmit(the_record);
                        Township_id = the_record.TownshipID;
                    }
                    else
                    {
                        if (the_record.TownshipCode == Township_code)
                        {
                            return "Error~Duplicate Township Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Townships where c.TownshipID == Township_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.TownshipCode = Township_code;                          
                the_record.TownshipName = Township_name;
                the_record.TownshipName2 = Township_name2;
                the_record.CityID = City_id;
                the_record.Note = note;

               
                dc.SubmitChanges();
                return "Success~" + the_record.TownshipID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllTownshipJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
           // SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_TownshipViews
                         where c.Active == true
                         orderby c.TownshipCode descending
                         select new Mst_TownshipView
                         {
                             TownshipID = c.TownshipID,
                            
                             TownshipCode = c.TownshipCode,
                             TownshipName=c.TownshipName,
                             TownshipName2=c.TownshipName2,
                             CityID=c.CityID,
                             CityName=c.CityName,
                             Note=c.Note,


                             
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Townships
                                        where
                       (
                        c.TownshipCode.Contains(search_text)
                      || c.TownshipName.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.TownshipID).ToList();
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