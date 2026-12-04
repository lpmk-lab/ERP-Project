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
    public class Controller_MstCity
    {
        //static string AccessProgramCode = "MASTER";
        public static List<Mst_CityView> GetAllCity(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CityViews
                    where c.Active == true
                    orderby c.CityCode descending
                    select c).ToList();
        }

        public static Mst_CityView GetCity(string City_id, string RequestID)
        {

            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CityViews where c.CityID == City_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCity(string City_id, string user_id, string RequestID)
        {
            

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
           
           
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_City schedule = new Mst_City();
                schedule = (from c in dc.Mst_Cities where c.CityID == City_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveCity(string City_id, string user_id, string City_code, string City_name,string stage_id,string note,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_City the_record = new Mst_City();
                if (City_id == "" || City_id == null)
                {
                    the_record = (from c in dc.Mst_Cities where (c.CityCode == City_code) && c.Active == true && ((City_id == "") || (City_id != "" && c.CityID != City_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_City()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CityID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Cities.InsertOnSubmit(the_record);
                        City_id = the_record.CityID;
                    }
                    else
                    {
                        if (the_record.CityCode == City_code)
                        {
                            return "Error~Duplicate City Code";
                        }
                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Cities where c.CityID == City_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CityCode = City_code;                          
                the_record.CityName = City_name;
                the_record.StageID = stage_id == null ? "" : stage_id;
                the_record.Note = note;
               
                dc.SubmitChanges();
                return "Success~" + the_record.CityID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCityJSON(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CityViews
                         where c.Active == true
                         orderby c.CityCode descending
                         select new Mst_CityView
                         {
                             CityID = c.CityID,
                             CityCode = c.CityCode,
                             CityName = c.CityName,
                             StageID = c.StageID,
                             StageName = c.StageName,
                             Note = c.Note,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_CityViews
                                        where
                       (
                        c.CityCode.Contains(search_text)
                      || c.CityName.Contains(search_text) || c.StageName.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.CityID).ToList();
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