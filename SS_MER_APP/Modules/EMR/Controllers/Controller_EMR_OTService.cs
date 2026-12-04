using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_OTService
    {
        /* for get all OT Service data  */
        public static EMR_OTServicesView GetOTServices(string ot_service_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OTServicesViews where c.OTServiceID == ot_service_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get all OT Service data  */
        public static string GetAllOTServicesDataJSONbyOT(string ot_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OTServicesViews
                         where c.Active == true && (ot_id == "All" || c.OTVoucherID == ot_id)
                         orderby c.CreatedOn descending
                         select new EMR_OTServicesView
                         {
                             OTServiceID = c.OTServiceID,
                             OTVoucherID = c.OTVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             OTVoucherNo = c.OTVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             Total = c.Total,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        /* for get all OT Service data  atuto complete*/
        public static string GetAllOTServicesDataJSONbyComplete(string ot_id, string RequestID, string searchText)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_OTServicesViews
                         where c.Active == true && (c.OTVoucherID == ot_id)
&& (searchText == "All" || c.DoctorName.Contains(searchText))
                         orderby c.CreatedOn descending
                         select new EMR_OTServicesView
                         {
                             OTServiceID = c.OTServiceID,
                             OTVoucherID = c.OTVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             OTVoucherNo = c.OTVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             Total = c.Total,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static string GetOTServicesDetailByItemID(string ot_service_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_OTServicesViews
                         where c.Active == true && c.OTServiceID == ot_service_id
                         orderby c.CreatedOn descending
                         select new EMR_OTServicesView
                         {
                             OTServiceID = c.OTServiceID,
                             OTVoucherID = c.OTVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             OTVoucherNo = c.OTVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             Total = c.Total,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        /* for delete OT Service*/
        public static string DeleteOTServices(string ot_service_id, string ot_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                EMR_OTService schedule = new EMR_OTService();
                EMR_OT schedule_parent = new EMR_OT();
                schedule = (from c in dc.EMR_OTServices where c.OTServiceID == ot_service_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_OTServices.DeleteOnSubmit(schedule);



                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var list = CalculateTotal(schedule.OTVoucherID);
                EMR_OT OT = (from c in dc.EMR_OTs where c.OTVoucherID == schedule.OTVoucherID && c.Active == true select c).FirstOrDefault();
                return "Success~" + list[0] + "~" + list[1];
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT Service*/
        public static string SaveOTServices(string ot_service_id, string user_id, string ot_id, string servicetype_id, string price, string time, string service_person_id, string service_type_sub_name, string totalcost, string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_OTService the_record = new EMR_OTService();
                EMR_OTService check_name = new EMR_OTService();
                EMR_OT invoice = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();

                if (ot_service_id == "" || ot_service_id == null)
                {
                    EMR_OTService old_item = (from c in dc.EMR_OTServices where c.OTServiceID == ot_service_id && c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_OTService()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OTServiceID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_OTServices.InsertOnSubmit(the_record);
                        ot_service_id = the_record.OTServiceID;


                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_OTServices where c.OTServiceID == ot_service_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }


                //Customer Name Change
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                decimal Cost = 0;


                decimal Totalcost = 0;


                decimal.TryParse(totalcost, out Totalcost);
                decimal Time = 0;
                decimal.TryParse(time, out Time);
                decimal defaultqty = 0;

                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Price = Price;
                the_record.Total = Totalcost;
                the_record.Time = Time;
                the_record.OTVoucherID = ot_id;
                the_record.ServiceTypeID = servicetype_id;
                the_record.ServiceTypePersonID = service_person_id;
                the_record.ServiceTypeSubName = service_type_sub_name;


                #region update the log for OT Service

               EMR_OTService log_obj = dc.GetChangeSet().Updates.OfType<EMR_OTService>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_OTServices.GetModifiedMembers(log_obj).ToList(),ot_service_id, user_id, "OT Service- " + the_record.OTVoucherID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var List = CalculateTotal(the_record.OTVoucherID);
                EMR_OT Clinic = (from c in dc.EMR_OTs where c.OTVoucherID == the_record.OTVoucherID && c.Active == true select c).FirstOrDefault();

                return "Success~" + the_record.OTServiceID + "~" + List[0] + "~" + List[1];


            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static ArrayList CalculateTotal(string ဿOT_ID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            EMR_OT invoice = (from c in dc.EMR_OTs where c.OTVoucherID == ဿOT_ID && c.Active == true select c).FirstOrDefault();
            Decimal ServiceTotalcost = 0;
            decimal.TryParse(((from c in dc.EMR_OTServices where c.OTVoucherID == ဿOT_ID && c.Active == true select c.Total).Sum()).ToString(), out ServiceTotalcost);
            Decimal ItemTotalCost = 0;
            decimal.TryParse(((from c in dc.EMR_OTItems where c.OTVoucherID == ဿOT_ID && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);

            invoice.Remain = ServiceTotalcost + ItemTotalCost - Convert.ToDecimal(invoice.PayAmount);
            invoice.TotalCost = ServiceTotalcost + ItemTotalCost;
            if (invoice.Remain < 0)
            {
                invoice.Remain = 0;
            }
            var arlist1 = new ArrayList();
            arlist1.Add(ServiceTotalcost + ItemTotalCost);
            arlist1.Add(invoice.Remain);
            dc.SubmitChanges();
            return arlist1;
        }
    }
}