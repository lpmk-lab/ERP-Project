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
    public class Controller_EMR_Speciality
    {

        static string AccessProgramCode = "MASTER";
        public static List<EMR_SpecialityView> GetAllSpeciality(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_SpecialityViews
                    where c.Active == true
                    orderby c.ShowSeq ascending
                    select c).ToList();
        }

        public static EMR_SpecialityView GetSpeciality(string special_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_SpecialityViews where c.SpecialityID == special_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteSpeciality(string special_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Speciality schedule = new EMR_Speciality();
                schedule = (from c in dc.EMR_Specialities where c.SpecialityID == special_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveSpeciality(string special_id, string user_id, string special_group_id, string status, string seq, string desc, string special_title, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_Speciality the_record = new EMR_Speciality();
                EMR_Speciality check_name = new EMR_Speciality();

                if (special_id == "" || special_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Speciality()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            SpecialityID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Specialities.InsertOnSubmit(the_record);
                        special_id = the_record.SpecialityID;
                    }
                    check_name = (from c in dc.EMR_Specialities where c.SpecialityTitle == special_title && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Specialities where c.SpecialityID == special_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.EMR_Specialities where c.SpecialityTitle == special_title && c.SpecialityID != special_id && c.Active == true select c).FirstOrDefault();

                }
                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = special_title;
                    string NameOnly = special_title;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.EMR_Specialities where c.SpecialityTitle == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    special_title = resultCustName;
                }
                //end Customer Name Change

                decimal Seq = 0;
            
                decimal.TryParse(seq, out Seq);


                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.SpecialityGroupID = special_group_id;
                the_record.Status = status;

                the_record.ShowSeq = Seq;
                the_record.Description = desc;
                the_record.SpecialityTitle = special_title;

                the_record.Status = status;

                #region update the log for Speciality

                EMR_Speciality log_obj = dc.GetChangeSet().Updates.OfType<EMR_Speciality>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Specialities.GetModifiedMembers(log_obj).ToList(), special_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.SpecialityID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string SearchAllSpecialityDetailJSON(string RequestID, string searchText)
        {
            //Security Check
            // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_SpecialityViews
                         where c.Active == true
                        && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.SpecialityTitle.Contains(searchText)
                                    || c.SpecialityGroupName.Contains(searchText)
                                )
                            )
                         )

                         select c).OrderBy(c => c.SpecialityTitle).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.SpecialityID = row.SpecialityID;
                the_record.SpecialityGroupID = row.SpecialityGroupID;
                the_record.SpecialityGroupName = row.SpecialityGroupName;
                the_record.SpecialityTitle = row.SpecialityTitle;
                the_record.ShowSeq = row.ShowSeq;
                the_record.Description = row.Description;
                the_record.Status = row.Status;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllSpecialityJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.EMR_SpecialityViews
                         where c.Active == true

                         select new EMR_SpecialityView
                         {
                             SpecialityID = c.SpecialityID,
                             SpecialityGroupID = c.SpecialityGroupID,
                             SpecialityGroupName = c.SpecialityGroupName,
                             SpecialityTitle = c.SpecialityTitle,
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
            List<string> the_records = (from c in dc.EMR_SpecialityViews
                                        where
                       (
                        c.Status.Contains(search_text)


                      || c.SpecialityTitle.Contains(search_text)
                      || c.ShowSeq.ToString().Contains(search_text)
                      || c.SpecialityGroupName.Contains(search_text)
                      || c.Description.Contains(search_text)



                       )
                            && c.Active == true
                                        select c.SpecialityID).ToList();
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