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
    public class Controller_Mst_ServiceType
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_ServiceTypeView> GetAllServiceType(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypeViews
                    where c.Active == true
                    orderby c.CreatedOn descending
                    select c).ToList();
        }

        public static Mst_ServiceTypeView GetServiceType(string service_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_ServiceTypeViews where c.ServiceTypeID == service_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteServiceType(string service_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                Mst_ServiceType schedule = new Mst_ServiceType();
                schedule = (from c in dc.Mst_ServiceTypes where c.ServiceTypeID == service_id && c.Active == true select c).FirstOrDefault();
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

        public static string SaveServiceType(string service_id, string user_id, string servicename, string service_price, string is_show_voucher,string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_ServiceType the_record = new Mst_ServiceType();
                Mst_ServiceType check_name = new Mst_ServiceType();

                if (service_id == "" || service_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new Mst_ServiceType()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ServiceTypeID = Guid.NewGuid().ToString(),
                            ServiceTypeCode = Controller_RunningNo.GetNewRunningCode("Service", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Mst_ServiceTypes.InsertOnSubmit(the_record);
                        service_id = the_record.ServiceTypeID;
                    }
                    check_name = (from c in dc.Mst_ServiceTypes where c.ServiceTypeName == servicename && c.Active == true select c).FirstOrDefault();
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_ServiceTypes where c.ServiceTypeID == service_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                    check_name = (from c in dc.Mst_ServiceTypes where c.ServiceTypeName == servicename && c.ServiceTypeID != service_id && c.Active == true select c).FirstOrDefault();

                }

                //Customer Name Change
                if (check_name != null)
                {
                    int count = 1;
                    string resultCustName = servicename;
                    string NameOnly = servicename;
                    bool findName = true;
                    while (findName)
                    {
                        check_name = (from c in dc.Mst_ServiceTypes where c.ServiceTypeName == resultCustName && c.Active == true select c).FirstOrDefault();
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

                    servicename = resultCustName;
                }
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ServiceTypeName = servicename.Replace("%27", "'");
                the_record.Price = Convert.ToDecimal(service_price);
                the_record.IsShowInVoucher = Convert.ToBoolean(is_show_voucher);

                #region update the log for Brand

                Mst_ServiceType log_obj = dc.GetChangeSet().Updates.OfType<Mst_ServiceType>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_ServiceTypes.GetModifiedMembers(log_obj).ToList(), service_id, user_id, "Service Type- " + the_record.ServiceTypeCode) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ServiceTypeID + "~" + the_record.ServiceTypeCode;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllServiceTypeDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_ServiceTypeViews
                         where c.Active == true
                         orderby c.CreatedOn descending
                         select new Mst_ServiceTypeView
                         {
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             IsShowInVoucher = c.IsShowInVoucher,
                       
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetAllServiceTypeJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
            //Add into Query Statment
            var Query = (from c in dc.Mst_ServiceTypeViews
                         where c.Active == true
                         orderby c.ServiceTypeName descending
                         select new Mst_ServiceTypeView
                         {
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             Price = c.Price,
                             IsShowInVoucher = c.IsShowInVoucher,
                             CreatedByCode = c.CreatedByCode,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        //public static string SearchAllServiceTypeDataJSON(string RequestID, string searchText, string speciality_id)
        //{
        //    //Security Check
        //    // if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
        //    LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
        //    //Get current user info
        //    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
        //    //Add into Query Statment
        //    var Query = (from c in dc.EMR_DotorSpecialityViews
        //                 where c.Active == true && c.SpecialityID == speciality_id
        //                    && (
        //                    (searchText == "") ||
        //                    (
        //                        searchText != "" &&
        //                        (
        //                            c.DoctorName.Contains(searchText)
        //                            || c.DoctorNameEnglish.Contains(searchText)
        //                            || c.DoctorNo.Contains(searchText)
        //                            || c.ContactInfo.Contains(searchText)
        //                            || c.Email.Contains(searchText)
        //                            || c.EmergencyContact.Contains(searchText)
        //                            || c.Title.Contains(searchText)
        //                        )
        //                    )
        //                 )
        //                 orderby c.DoctorName descending
        //                 select new Mst_ServiceTypeView
        //                 {
        //                     DoctorID = c.DoctorID,
        //                     DoctorName = c.DoctorName,
        //                     DoctorNo = c.DoctorNo,
        //                     DoctorNameEnglish = c.DoctorNameEnglish,
        //                     ContactInfo = c.ContactInfo,
        //                     Email = c.Email,
        //                     Title = c.Title,
        //                     CreatedByCode = c.CreatedByCode,


        //                 }).ToList();
        //    string return_str = new JavaScriptSerializer().Serialize(Query);
        //    return return_str;
        //}

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_ServiceTypes
                                        where
                       (
                        c.ServiceTypeName.Contains(search_text)
                      || c.ServiceTypeCode.Contains(search_text)
       

                       )
                            && c.Active == true
                                        select c.ServiceTypeID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }



        }
        public static string GetAllServiceDataJSONAutoComplete(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();

            //Add into Query Statment
            var Query = (from c in dc.Mst_ServiceTypeViews
                         where c.Active == true &&(searchText =="" || c.ServiceTypeName.Contains(searchText))
                         select c).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();


                the_record.ServiceTypeID = row.ServiceTypeID;
                the_record.ServiceTypeName = row.ServiceTypeName;
                the_record.ServiceTypeCode = row.ServiceTypeCode;
                the_record.Price = row.Price;

                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
    }
}