using System;
using System.Collections.Generic;
using System.Linq;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System.Web;
using System.Web.Script.Serialization;
using System.Data.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Mst_ServiceType_Person
    {
        static string AccessProgramCode = "MASTER";

        /* for get all Unit */
        public static List<Mst_ServiceTypePersonView> GetAllServiceTypePerson(string serviceperson_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypePersonViews
                    where c.Active == true && c.ServiceTypePersonID == serviceperson_id
                    orderby c.DoctorName ascending
                    select c).ToList();
        }



    

        public static string GetAllServiceTypePerson_forAutoComplete(string RequestID,string servicetype_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_ServiceTypePersonViews
                         where c.Active == true && c.ServiceTypeID==servicetype_id
                         orderby c.CreatedOn descending
                         select new Mst_ServiceTypePersonView
                         {
                             DoctorName = c.DoctorName,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             PersonID = c.PersonID,
                             ServiceTypeName = c.ServiceTypeName,
                             Price = c.Price,
                             DoctorNo = c.DoctorNo,
               
                             CreatedByCode = c.CreatedByCode

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllServiceTypePerson(string RequestID, string servicetype_id, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment          
             var Query = (from c in dc.Mst_ServiceTypePersonViews
                         where c.Active == true && (servicetype_id=="" || c.ServiceTypeID == servicetype_id)
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.ServiceTypeName.Contains(searchText)
                                    || c.DoctorName.Contains(searchText)
                                     || c.ServiceTypeCode.Contains(searchText)                                  
                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.DoctorName);

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ServiceTypePersonID = row.ServiceTypePersonID;
                the_record.ServiceTypeID = row.ServiceTypeID;
                the_record.ServiceTypeName = row.ServiceTypeName;
                the_record.PersonID = row.PersonID;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorNo = row.DoctorNo;
                the_record.Price = row.Price;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one Unit */
        public static Mst_ServiceTypePersonView GetServiceTypePerson(string serviceperson_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypePersonViews where c.ServiceTypePersonID == serviceperson_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Unit */
        public static string DeleteServiceTypePerson(string serviceperson_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Error : You don't have permission to delete this record";

                Mst_ServiceTypePerson schedule = new Mst_ServiceTypePerson();
                schedule = (from c in dc.Mst_ServiceTypePersons where c.ServiceTypePersonID == serviceperson_id && c.Active == true select c).FirstOrDefault();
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

        /* for save Unit */
        public static string SaveServiceTypePerson(string serviceperson_id, string user_id,string service_type_id, string personid, string price, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ServiceTypePerson the_record = new Mst_ServiceTypePerson();
                Mst_ServiceTypePerson check_name = new Mst_ServiceTypePerson();

                if (serviceperson_id == "" || serviceperson_id == null)
                {
                    Mst_ServiceTypePerson old_item = (from c in dc.Mst_ServiceTypePersons where c.PersonID == personid && c.ServiceTypeID == service_type_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    {
                        the_record = new Mst_ServiceTypePerson()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ServiceTypePersonID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            ServiceTypeID=service_type_id
                            
                        };
                        dc.Mst_ServiceTypePersons.InsertOnSubmit(the_record);
                        serviceperson_id = the_record.ServiceTypePersonID;
                    }
                 
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Mst_ServiceTypePersons where c.ServiceTypePersonID == serviceperson_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                  

                }
               
              

                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
      
                the_record.PersonID = personid;
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                the_record.Price = Price;

       
                #region update the log for Service Person

                Mst_ServiceTypePerson log_obj = dc.GetChangeSet().Updates.OfType<Mst_ServiceTypePerson>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_ServiceTypePersons.GetModifiedMembers(log_obj).ToList(), serviceperson_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ServiceTypePersonID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for Unit advance search */
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_ServiceTypePersonViews
                                        where
                       (
                        c.ServiceTypeName.Contains(search_text)


                      || c.ServiceTypeCode.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.ServiceTypeName).ToList();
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