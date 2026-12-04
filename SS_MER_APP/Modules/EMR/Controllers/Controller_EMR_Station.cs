using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using SS_MER_APP.Modules.SYSTEM.LINQS;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_Station
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_StationView> GetAllStation(string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_StationViews
                    where c.Active == true
                    orderby c.CreatedOn
                    select c).ToList();
        }

        public static EMR_StationView GetStation(string station_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("Error : You don't have permission to view this record.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            return (from c in dc.EMR_StationViews where c.StationID == station_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteStation(string station_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record.";

                EMR_Station schedule = new EMR_Station();
                schedule = (from c in dc.EMR_Stations where c.StationID == station_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveStation(string station_id, string user_id, string station_title, string remark, string address, string code, string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_Station the_record = new EMR_Station();
                EMR_Station check_name = new EMR_Station();

                if (station_id == "" || station_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return "Error : You don't have permission to create this record.";
                    {
                        the_record = new EMR_Station()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            StationID = Guid.NewGuid().ToString(),
                            StationCode = Controller_RunningNo.GetNewRunningCode("StationCode", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Stations.InsertOnSubmit(the_record);
                        station_id = the_record.StationID;
                    }
                    check_name = (from c in dc.EMR_Stations where c.StationName == station_title && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return "Error : You don't have permission to update this record.";

                    the_record = (from c in dc.EMR_Stations where c.StationID == station_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_Stations where c.StationName == station_title && c.StationID != station_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = station_title;
                    string NameOnly = station_title;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_Stations where c.StationName == resultCustName && c.Active == true select c).FirstOrDefault();
                        if (check_name != null)
                        {
                            string tempCustName = string.Format("{0}({1})", NameOnly, count++);
                            resultCustName = tempCustName;
                            findName = true;
                        }
                        else
                        {
                            findName = false;
                        }
                    }

                    station_title = resultCustName;
                }
                //end Customer Name Change
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.Remark = remark == "undefined" ? "" : remark; ;
                the_record.StationName = station_title == "undefined" ? "" : station_title; ;
                //  the_record.StationCode = code == "undefined" ? "" : code; ;
                the_record.Address = address == "undefined" ? "" : address; ;

                #region update the log for AllergyTypeGroup

                EMR_Station log_obj = dc.GetChangeSet().Updates.OfType<EMR_Station>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Stations.GetModifiedMembers(log_obj).ToList(), station_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.StationID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SearchAllStationDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this page.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            LINQ_SYSTEMDataContext dc_master = new LINQ_SYSTEMDataContext();          
            SysUserView the_user = (from c in dc_master.SysUserViews where c.UserID == RequestID where c.Active == true select c).FirstOrDefault();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = new List<EMR_StationView>();
            if (the_user.DepartmentName != "StationUser")
            {
                 Query = (from c in dc.EMR_StationViews
                             where c.Active == true
                            && (
                                (searchText == "") ||
                                (
                                    searchText != "" &&
                                    (
                                        c.StationName.Contains(searchText)
                                    )
                                )
                             )

                             select c).ToList();
            }
            else
            {
                Query = (from c in dc.EMR_StationViews
                         where
                           c.Active == true && (c.StationID == the_user.StationID)

                         select c).ToList();

            }



            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.StationID = row.StationID;

                the_record.StationName = row.StationName;
                the_record.Remark = row.Remark;
                the_record.StationCode = row.StationCode;
                the_record.Address = row.Address;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllStationJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_StationViews
                         where c.Active == true
                         orderby c.StationName
                         select new EMR_StationView
                         {
                             StationID = c.StationID,
                             StationName = c.StationName,
                             Remark = c.Remark,
                             StationCode = c.StationCode,
                             Address = c.Address,
                             CreatedByCode = c.CreatedByCode,


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            List<string> the_records = (from c in dc.EMR_StationViews
                                        where
                       (
                        c.StationName.Contains(search_text) ||
                        c.Address.Contains(search_text) ||
                        c.StationCode.Contains(search_text) ||
                        c.Remark.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.StationID).ToList();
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