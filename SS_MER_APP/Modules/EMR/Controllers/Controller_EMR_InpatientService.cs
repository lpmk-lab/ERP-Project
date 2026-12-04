using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_InpatientService
    {
          /* for get all OT Service data  */
        public static EMR_InPatientServiceView GetInpatientServices(string inpatient_service_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InPatientServiceViews where c.InPatientServiceID == inpatient_service_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get all OT Service data  */
        public static string GetAllInPatientServicesDataJSONbyOT(string inpatient_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_InPatientServiceViews
                         where c.Active == true && (inpatient_id == "All" || c.InPatientVoucherID == inpatient_id)
                         orderby c.CreatedOn descending
                         select new EMR_InPatientServiceView
                         {
                             InPatientServiceID = c.InPatientServiceID,
                             InPatientVoucherID = c.InPatientVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ServicePrice = c.ServicePrice,
                             InPatientVoucherNo = c.InPatientVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             Total = c.Total,
                             IsSTFOC = c.IsSTFOC,
                             IsSPFOC = c.IsSPFOC,
                             DiscountPercentage = c.DiscountPercentage,
                             Balance = c.Balance,
                             DiscountAmount = c.DiscountAmount,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        /* for get all OT Service data  atuto complete*/
        public static string GetAllInPatientServicesDataJSONbyComplete(string inpatient_id, string RequestID, string searchText)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_InPatientServiceViews
                         where c.Active == true && (c.InPatientVoucherID == inpatient_id)
&& (searchText == "All" || c.DoctorName.Contains(searchText))
                         orderby c.CreatedOn descending
                         select new EMR_InPatientServiceView
                         {
                             InPatientServiceID = c.InPatientServiceID,
                             InPatientVoucherID = c.InPatientVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ServicePrice = c.ServicePrice,
                             InPatientVoucherNo = c.InPatientVoucherNo,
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

        public static string GetInpatientServicesDetailByItemID(string inpatient_service_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_InPatientServiceViews
                         where c.Active == true && c.InPatientServiceID == inpatient_service_id
                         orderby c.CreatedOn descending
                         select new EMR_InPatientServiceView
                         {
                             InPatientServiceID = c.InPatientServiceID,
                             InPatientVoucherID = c.InPatientVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ServicePrice = c.ServicePrice,
                             InPatientVoucherNo = c.InPatientVoucherNo,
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
        public static string DeleteInPatientServices(string inpatient_service_id, string inpatient_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                EMR_InPatientService schedule = new EMR_InPatientService();
                EMR_InPatient schedule_parent = new EMR_InPatient();
                schedule = (from c in dc.EMR_InPatientServices where c.InPatientServiceID == inpatient_service_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";

                schedule_parent = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.VoucherStatus == "Completed")
                    return "Error~Voucher Have Been Completed";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_InPatientServices.DeleteOnSubmit(schedule);



                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<Mst_ServiceTypeItem> serviceType = (from c in dc_mst.Mst_ServiceTypeItems
                                                         where c.ServiceTypeID == schedule.ServiceTypeID
                                                         select c).ToList();
                foreach (Mst_ServiceTypeItem item in serviceType)
                {


                    EMR_InPatientItem items = (from c in dc.EMR_InPatientItems where c.InPatientVoucherID == schedule.InPatientVoucherID && c.ItemID == item.ItemID select c).FirstOrDefault();
                    if (items != null)
                    {
                        dc.EMR_InPatientItems.DeleteOnSubmit(items);
                        dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                        //Expire Feature
                        Controllers.Controller_INVExpireDate.DeleteExpireOut(items.InPatientVoucherID, RequestID);
                    }
                }
                var list = CalculateTotal(schedule.InPatientVoucherID);
                EMR_InPatient OT = (from c in dc.EMR_InPatients where c.InPatientVoucherID == schedule.InPatientVoucherID && c.Active == true select c).FirstOrDefault();
                return "Success~" + list[0] + "~" + list[1]+ "~" + list[2] + "~" + list[3] + "~" + list[4];
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT Service*/
        public static string SaveInpatientServices(string inpatient_service_id, string user_id, string inpatient_id, string servicetype_id, string price, string time, string service_person_id, string service_type_sub_name, string totalcost, string service_price, string RequestID, string Is_STFOC, string Is_SPFOC, string discount_percent, string balance_item, string disc_amount)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_InPatientService the_record = new EMR_InPatientService();
                EMR_InPatientService check_name = new EMR_InPatientService();
                EMR_InPatient invoice = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();

                if (inpatient_service_id == "" || inpatient_service_id == null)
                {
                    //EMR_InPatientService old_item = (from c in dc.EMR_InPatientServices where c.InPatientServiceID == inpatient_service_id && c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();
                    //if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InPatientService()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            InPatientServiceID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_InPatientServices.InsertOnSubmit(the_record);
                        inpatient_service_id = the_record.InPatientServiceID;

                        List<Mst_ServiceTypeItem> theServiceItems = (from c in nc.Mst_ServiceTypeItems where c.Active == true && c.ServiceTypeID == servicetype_id select c).ToList();
                        foreach (Mst_ServiceTypeItem serviceItem in theServiceItems)
                        {
                            EMR_InPatientItem the_recordItem = new EMR_InPatientItem()
                            {
                                CreatedBy = user_id,
                                ModifiedBy = user_id,
                                AddedBy = user_id,
                                CreatedOn = DateTime.Now,
                                ModifiedOn = DateTime.Now,
                                AddedOn = DateTime.Now,
                                Discount = 0,
                                AddedType = "",
                                ItemExpireSave = "",
                                Qty = serviceItem.DefaultItemQty,
                                InPatientVoucherID = inpatient_id,
                                ItemID = serviceItem.ItemID,
                                UnitID = serviceItem.UnitID,
                                Price = serviceItem.ItemPrice,
                                DefaultUnitQty = serviceItem.DefaultUnitQty,
                                TotalQty = serviceItem.TotalQty,
                                Cost = serviceItem.ItemCost,
                                TotalCost = serviceItem.ItemCost,
                                DiscountPercentage = false,
                                DiscountValue = 0,
                                Remarks = "",
                                Active = true,
                                InPatientItemID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };
                            dc.EMR_InPatientItems.InsertOnSubmit(the_recordItem);


                        }
                        
                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_InPatientServices where c.InPatientServiceID == inpatient_service_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }


                //Customer Name Change
                //if (Is_STFOC == "True")
                //{
                //    service_price = "0";
                    
                //}
                //if (Is_SPFOC == "True")
                //{
                //    price = "0";

                //}
                decimal.TryParse(price, out decimal Price);
                decimal Cost = 0;
                decimal.TryParse(service_price, out decimal Service_price);
                decimal Totalcost = 0;
                decimal discount_per = 0;
                decimal.TryParse(discount_percent, out discount_per);
                decimal balance = 0;
                decimal.TryParse(balance_item, out balance);
                decimal discount_amount = 0;
                decimal.TryParse(disc_amount, out discount_amount);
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
                
                the_record.Time = Time;
                the_record.InPatientVoucherID = inpatient_id;
                the_record.ServiceTypeID = servicetype_id;
                the_record.ServiceTypePersonID = service_person_id;
                the_record.ServiceTypeSubName = service_type_sub_name;
                the_record.ServicePrice = Convert.ToDecimal(Service_price);
                the_record.DiscountPercentage = discount_per;
                the_record.IsSTFOC = Convert.ToBoolean(Is_STFOC);
                the_record.IsSPFOC = Convert.ToBoolean(Is_SPFOC);
                the_record.DiscountAmount = discount_amount;
                if (the_record.IsSTFOC==true)
                {
                    if (discount_amount <= 0 || discount_per <= 0)
                    {
                        Totalcost = Price * Time;
                        balance = Totalcost;
                    }
                    if (discount_amount > 0)
                    {
                        Totalcost = Price * Time;
                        balance = Totalcost - discount_amount;
                    }
                    if (discount_per > 0)
                    {
                        Totalcost = Price * Time;
                        balance = Totalcost - ((Totalcost * discount_per) / 100);
                    }
                }
                if (the_record.IsSPFOC == true)
                {
                    if (discount_amount <= 0 || discount_per <= 0)
                    {
                        Totalcost = Service_price * Time;
                        balance = Totalcost;
                    }
                    if (discount_amount > 0)
                    {
                        Totalcost = Service_price * Time;
                        balance = Totalcost - discount_amount;
                    }
                    if (discount_per > 0)
                    {
                        Totalcost = Service_price * Time;
                        balance = Totalcost - ((Totalcost * discount_per) / 100);
                    }
                }
                
                //the_record.Balance = (Totalcost - (Totalcost * discount_per) / 100);
                the_record.Balance = balance;
                the_record.Total = Totalcost;
                #region update the log for OT Service

                EMR_InPatientService log_obj = dc.GetChangeSet().Updates.OfType<EMR_InPatientService>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InPatientServices.GetModifiedMembers(log_obj).ToList(),inpatient_service_id, user_id, "InPatient Service-" + the_record.InPatientVoucherID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var List = CalculateTotal(the_record.InPatientVoucherID);
                EMR_InPatient Clinic = (from c in dc.EMR_InPatients where c.InPatientVoucherID == the_record.InPatientVoucherID && c.Active == true select c).FirstOrDefault();

                return "Success~" + the_record.InPatientServiceID + "~" + List[0] + "~" + List[1]+ "~" + List[2] + "~" + List[3] + "~" + List[4];


            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static ArrayList CalculateTotal(string inpatient_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            EMR_InPatient invoice = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();
            Decimal ServiceTotalcost = 0;
            decimal.TryParse(((from c in dc.EMR_InPatientServices where c.InPatientVoucherID == inpatient_id && c.Active == true select c.Balance).Sum()).ToString(), out ServiceTotalcost);
            Decimal ItemTotalCost = 0;
            decimal.TryParse(((from c in dc.EMR_InPatientItems where c.InPatientVoucherID == inpatient_id && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);

            if (invoice.IsUseDeposit == true)
            {
                invoice.Remain = invoice.OTAmount + ServiceTotalcost + ItemTotalCost - Convert.ToDecimal(invoice.PayAmount) - invoice.DepositAmount;
            }
            else
            {
                invoice.Remain = invoice.OTAmount + ServiceTotalcost + ItemTotalCost - Convert.ToDecimal(invoice.PayAmount);
            }
            invoice.TotalCost = ServiceTotalcost + ItemTotalCost;
            invoice.FinalAmount = invoice.TotalCost + invoice.OTAmount;
            invoice.DiscountAmount = invoice.TotalCost * (invoice.DiscountPercent / 100);
            invoice.TaxAmount = invoice.TotalCost * (invoice.TaxPercent / 100);
            if (invoice.Remain < 0)
            {
                invoice.Remain = 0;
            }
            var arlist1 = new ArrayList();
            arlist1.Add(ServiceTotalcost + ItemTotalCost);
            arlist1.Add(invoice.Remain);
            arlist1.Add(invoice.FinalAmount);
            arlist1.Add(invoice.DiscountAmount);
            arlist1.Add(invoice.TaxAmount);
            dc.SubmitChanges();
            return arlist1;
        }
    }
}