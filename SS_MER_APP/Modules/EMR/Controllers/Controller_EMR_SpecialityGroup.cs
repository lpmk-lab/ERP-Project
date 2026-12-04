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
    public class Controller_EMR_SpecialityGroup
    {
        static string AccessProgramCode = "MASTER";
        public static List<EMR_SpecialityGroupView> GetAllSpecialityGroup(string spe_group_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_SpecialityGroupViews
                    where c.Active == true && c.SpecialityGroupID == spe_group_id
                    orderby c.CreatedOn ascending
                    select c).ToList();
        }

  
        public static EMR_SpecialityGroupView GetSpecialityGroup(string spe_group_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_SpecialityGroupViews where c.SpecialityGroupID == spe_group_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteUOM(string spe_group_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_SpecialityGroup schedule = new EMR_SpecialityGroup();
                schedule = (from c in dc.EMR_SpecialityGroups where c.SpecialityGroupID == spe_group_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveSpecialityGroup(string spe_group_id, string user_id, string spe_group_name, string show_seq, string desc, string status, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_SpecialityGroup the_record = new EMR_SpecialityGroup();
                EMR_SpecialityGroup check_name = new EMR_SpecialityGroup();

                if (spe_group_id == "" || spe_group_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_SpecialityGroup()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            SpecialityGroupID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_SpecialityGroups.InsertOnSubmit(the_record);
                        spe_group_id = the_record.SpecialityGroupID;
                    }
                    check_name = (from c in dc.EMR_SpecialityGroups where c.SpecialityGroupName == spe_group_name && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_SpecialityGroups where c.SpecialityGroupID == spe_group_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_SpecialityGroups where c.SpecialityGroupName == spe_group_name && c.SpecialityGroupID != spe_group_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = spe_group_name;
                    string NameOnly = spe_group_name;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_SpecialityGroups where c.SpecialityGroupName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    spe_group_name = resultCustName;
                }
                //end Customer Name Change


                //Customer Name Change
                decimal Seq = 0;
                decimal.TryParse(show_seq, out Seq);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.SpecialityGroupName = spe_group_name;
                the_record.Description = desc == "undefined" ? "" : desc;
                the_record.Status = status;
                the_record.ShowSeq = Seq;

                the_record.Status = status;

                #region update the log for UOM

                EMR_SpecialityGroup log_obj = dc.GetChangeSet().Updates.OfType<EMR_SpecialityGroup>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_SpecialityGroups.GetModifiedMembers(log_obj).ToList(), spe_group_id, user_id, "Speciality Group- " + the_record.SpecialityGroupName) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.SpecialityGroupID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetAllSpecialityGroupJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_SpecialityGroupViews
                         where c.Active == true
                         select new EMR_SpecialityGroupView
                         {
                             SpecialityGroupID = c.SpecialityGroupID,
                             SpecialityGroupName = c.SpecialityGroupName,
                             ShowSeq = c.ShowSeq,
                             Description = c.Description,

                             Status = c.Status,
                             CreatedByCode = c.CreatedByCode,

                         }).OrderByDescending(c => c.ShowSeq).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.EMR_SpecialityGroupViews
                                        where
                       (
                        c.Status.Contains(search_text)


                      || c.SpecialityGroupName.Contains(search_text)
                      || c.ShowSeq.ToString().Contains(search_text)
                      || c.Description.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.SpecialityGroupID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }
        public static string SearchAllSpecialityGroupDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.EMR_SpecialityGroupViews
                         where c.Active == true
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.SpecialityGroupName.Contains(searchText)
                                    || c.ShowSeq.ToString().Contains(searchText)
                                   
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.ShowSeq);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
             
                the_record.SpecialityGroupID = row.SpecialityGroupID;
                the_record.SpecialityGroupName = row.SpecialityGroupName;
                the_record.ShowSeq = row.ShowSeq;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
              
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}