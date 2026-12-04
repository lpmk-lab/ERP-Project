using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.EMR.LINQs;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_ServiceType
    {
        static string AccessProgramCode = "MASTER";
        public static string GetAllServiceTypeDataJSONbyVisitID(string visit_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ServiceTypeViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_ServiceTypeView
                         {
                             EMRServiceTypeID = c.EMRServiceTypeID,
                             VisitID = c.VisitID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypeName = c.ServiceTypeName,
                             VisitNo = c.VisitNo

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.EMRServiceTypeID = row.EMRServiceTypeID;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.ServiceTypeID = row.ServiceTypeID;
                the_record.ServiceTypeName = row.ServiceTypeName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SaveServiceType(
        string emr_serviceType_id,
        string serviceType_id,
        string user_id,
        string visit_id,
        string RequestID)
        {
            try
            {
                LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
                EMR_ServiceType the_record = new EMR_ServiceType();

                if (emr_serviceType_id == "" || emr_serviceType_id == null)
                {
                    EMR_ServiceType old_serviceType = (from c in dc.EMR_ServiceTypes where c.ServiceTypeID == serviceType_id && c.VisitID == visit_id && c.Active == true select c).FirstOrDefault();
                    if (old_serviceType != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_ServiceType()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            EMRServiceTypeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ServiceTypes.InsertOnSubmit(the_record);
                        emr_serviceType_id = the_record.EMRServiceTypeID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_ServiceTypes where c.EMRServiceTypeID == emr_serviceType_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.VisitID = visit_id;
                the_record.ServiceTypeID = serviceType_id;

                #region update the log for Brand

                EMR_ServiceType log_obj = dc.GetChangeSet().Updates.OfType<EMR_ServiceType>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ServiceTypes.GetModifiedMembers(log_obj).ToList(), emr_serviceType_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.EMRServiceTypeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string DeleteServiceType(string emr_serviceType_id, string user_id, string RequestID)
        {
            LINQ_EMRDataContext dc = new LINQ_EMRDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_ServiceType schedule = new EMR_ServiceType();
                schedule = (from c in dc.EMR_ServiceTypes where c.EMRServiceTypeID == emr_serviceType_id && c.Active == true select c).FirstOrDefault();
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

    }
}