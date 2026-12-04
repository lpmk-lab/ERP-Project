using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using NPT_DC_App.LINQs;

namespace NPT_DC_App.Controllers
{
    public class Controller_Job_IndustrialType
    {
        static string AccessProgramCode = "UserControl";
        public static List<Job_IndustrialTypeView> GetAllIndustrialType(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);                   
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_IndustrialTypeViews
                    where c.Active == true
                    orderby c.IndustrialTypeName_EN 
                    select c).ToList();
        }                

        public static Job_IndustrialTypeView GetIndustrialType(string industrial_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            return (from c in dc.Job_IndustrialTypeViews where c.IndustrialTypeID == industrial_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteIndustrialType(string industrial_id, string user_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            try
            {
                Job_IndustrialType dep = new Job_IndustrialType();
                dep = (from c in dc.Job_IndustrialTypes where c.IndustrialTypeID == industrial_id && c.Active == true select c).FirstOrDefault();
                if (dep == null)
                    return "Error~We can't find";
                dep.Active = false;
                dep.ModifiedOn = DateTime.Now;
                dep.ModifiedBy = user_id;
                dep.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (ChangeConflictException ex)
            {
                return "Success~";
            }
        }

        public static string SaveIndustrialType(string industrial_id,
            string user_id, 
            string name_mm,
            string name_eng, 
            string protocol,
            string about,           
            string status,            
            string remark,           
            string RequestID)
        {
            try
            {

                LINQ_JobDataContext dc = new LINQ_JobDataContext();
                Job_IndustrialType the_record = new Job_IndustrialType();
                if (industrial_id == "" || industrial_id == null)
                {
                    the_record = (from c in dc.Job_IndustrialTypes where (c.IndustrialTypeName_EN == name_eng ) && c.Active == true && ((industrial_id == "") || (industrial_id != "" && c.IndustrialTypeID != industrial_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Job_IndustrialType()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            IndustrialTypeID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Job_IndustrialTypes.InsertOnSubmit(the_record);
                        industrial_id = the_record.IndustrialTypeID;
                    }
                   
                    else
                    {
                        if (the_record.IndustrialTypeName_EN == name_eng)
                        {
                            return "Error~Duplicate IndustrialType Name";
                        }
                        else
                        {
                            return "Error1~Duplicate AboutIndustrial";
                        }
                    }
                        
                   
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Job_IndustrialTypes where c.IndustrialTypeID == industrial_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.IndustrialTypeName_EN = name_eng;
                the_record.IndustrialTypeName_MM = name_mm;
                decimal the_protocol = 0; decimal.TryParse(protocol, out the_protocol);
                the_record.Protocol = the_protocol;
                the_record.AboutIndustrial = about;
                the_record.Status = status;               
                the_record.Remark = string.IsNullOrEmpty(remark) ? "" : remark.Replace("%27", "");
                dc.SubmitChanges();
                return "Success~" + the_record.IndustrialTypeID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllIndustrialTypeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_JobDataContext dc = new LINQ_JobDataContext();
            //Get current user info          
            SYS_UserView current_user = Controller_User.GetUser(RequestID, RequestID);
            //Add into Query Statment
            var Query = (from c in dc.Job_IndustrialTypeViews
                         where c.Active == true
                         orderby c.IndustrialTypeName_EN ascending
                         select new Job_IndustrialTypeView
                         {
                             IndustrialTypeID = c.IndustrialTypeID,
                             IndustrialTypeName_EN = c.IndustrialTypeName_EN,
                             IndustrialTypeName_MM = c.IndustrialTypeName_MM,
                             Protocol = c.Protocol,
                             AboutIndustrial = c.AboutIndustrial,
                             Status = c.Status,
                             Remark = c.Remark                           

                         }).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic ind_type = new Newtonsoft.Json.Linq.JObject();

                ind_type.IndustrialTypeID = row.IndustrialTypeID;
                ind_type.IndustrialTypeName_EN = row.IndustrialTypeName_EN;
                ind_type.CompanyType = row.IndustrialTypeName_MM;
                ind_type.Protocol = row.Protocol;
                ind_type.AboutIndustrial = row.AboutIndustrial;
                ind_type.Status = row.Status;
                ind_type.Remark = row.Remark;               
                lists.Add(ind_type);
            }

            return lists.ToString();

        }
       
    }
}