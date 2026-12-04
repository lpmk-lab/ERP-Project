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
    public class Controller_EMR_doctorSpeciality
    {
        public static string DeletedoctorSpeciality(string doc_spe_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_DotorSpeciality schedule = new EMR_DotorSpeciality();
                schedule = (from c in dc.EMR_DotorSpecialities where c.DoctorSpecialityID == doc_spe_id && c.Active == true select c).FirstOrDefault();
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

        public static string SavedoctorSpeciality(string doc_spe_id, string user_id, string doc_id, string spe_id, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                EMR_DotorSpeciality the_record = new EMR_DotorSpeciality();
                EMR_DotorSpeciality check_name = new EMR_DotorSpeciality();

                if (doc_spe_id == "" || doc_spe_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_DotorSpeciality()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            DoctorSpecialityID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_DotorSpecialities.InsertOnSubmit(the_record);
                        doc_spe_id = the_record.DoctorSpecialityID;
                    }
                    check_name = (from c in dc.EMR_DotorSpecialities where c.DoctorSpecialityID == doc_spe_id && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_DotorSpecialities where c.DoctorSpecialityID == doc_spe_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                //Customer Name Change

                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.DoctorID = doc_id;
                the_record.SpecialityID = spe_id;



                #region update the log for Speciality

                EMR_DotorSpeciality log_obj = dc.GetChangeSet().Updates.OfType<EMR_DotorSpeciality>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_DotorSpecialities.GetModifiedMembers(log_obj).ToList(), doc_spe_id, user_id, "Doctor Speciality- " + the_record.DoctorID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.DoctorSpecialityID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAlldoctorSpecialityDataJSONbyUOMID(string doc_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_DotorSpecialityViews
                         where c.Active == true && c.DoctorID == doc_id
                         orderby c.CreatedOn descending
                         select new EMR_DotorSpecialityView
                         {
                             DoctorID = c.DoctorID,
                             DoctorSpecialityID = c.DoctorSpecialityID,
                             SpecialityID = c.SpecialityID,
                             SpecialityTitle = c.SpecialityTitle,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
        public static List<EMR_SpecialityView> GetAllSpeciality(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.EMR_SpecialityViews
                    where c.Active == true
                    orderby c.CreatedBy ascending
                    select c).ToList();
        }
    }
}