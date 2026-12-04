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
    public class Controller_EMR_Clinic_Service
    {
        public static EMR_ClinicServicesView GetClinicServices(string clinic_service_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_ClinicServicesViews where c.ClinicServicesID == clinic_service_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteClinicServices(string clinic_service_id, string clinic_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                EMR_ClinicService schedule = new EMR_ClinicService();
                EMR_Clinic schedule_parent = new EMR_Clinic();
                schedule = (from c in dc.EMR_ClinicServices where c.ClinicServicesID == clinic_service_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";

                schedule_parent = (from c in dc.EMR_Clinics where c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.VoucherStatus == "Completed")
                    return "Error~Voucher Have Been Completed";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_ClinicServices.DeleteOnSubmit(schedule);
             

                
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                List<Mst_ServiceTypeItem> serviceType = (from c in dc_mst.Mst_ServiceTypeItems
                                                   where c.ServiceTypeID == schedule.ServiceTypeID
                                               select c).ToList();
                foreach (Mst_ServiceTypeItem item in serviceType)
                {


                    EMR_ClinicItem items = (from c in dc.EMR_ClinicItems where c.ClinicVoucherID == schedule.ClinicVoucherID && c.ItemID== item.ItemID select c).FirstOrDefault();
                    if(items!=null)
                    {
                        dc.EMR_ClinicItems.DeleteOnSubmit(items);
                        dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                        //Expire Feature
                        Controllers.Controller_INVExpireDate.DeleteExpireOut(items.ClinicVoucherID, RequestID);
                    }
                }
                
             
                var list=CalculateTotal(schedule.ClinicVoucherID);
                EMR_Clinic Clinic = (from c in dc.EMR_Clinics where c.ClinicVoucherID == schedule.ClinicVoucherID && c.Active == true select c).FirstOrDefault();
                return "Success~" + list[0] + "~" + list[1] + "~" + list[2] + "~" + list[3];
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string GetServiceType(string servicetype_id)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var price = (from c in dc.Mst_ServiceTypes
                         where c.Active == true && c.ServiceTypeID == servicetype_id
                         select c.Price).FirstOrDefault();
            return price.ToString();
        }

        public static string GetServicePersonType(string servicetype_id, string service_person_id)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            var price = (from c in dc.Mst_ServiceTypePersons
                         where c.Active == true && c.ServiceTypeID == servicetype_id && c.ServiceTypePersonID == service_person_id
                         select c.Price).FirstOrDefault();
            return price.ToString();
        }


        public static string SaveClinicServices(
            string clinic_service_id, 
            string user_id, 
            string clinic_id, 
            string servicetype_id, 
            string price, 
            string time, 
            string service_person_id, 
            string service_type_sub_name, 
            string totalcost, 
            string service_price, 
            string is_service_type_foc,
            string is_service_price_foc,
            string discount_percent,
            string balance_item,
            string disc_amount,
            string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_ClinicService the_record = new EMR_ClinicService();
                EMR_ClinicService check_name = new EMR_ClinicService();
                EMR_Clinic invoice = (from c in dc.EMR_Clinics where c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();

                if (clinic_service_id == "" || clinic_service_id == null)
                {
                    //EMR_ClinicService old_item = (from c in dc.EMR_ClinicServices where c.ClinicServicesID == clinic_service_id && c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();
                    //if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_ClinicService()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ClinicServicesID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_ClinicServices.InsertOnSubmit(the_record);
                        clinic_service_id = the_record.ClinicServicesID;


                        List<Mst_ServiceTypeItem> theServiceItems = (from c in nc.Mst_ServiceTypeItems where c.Active == true && c.ServiceTypeID == servicetype_id select c).ToList();
                        foreach(Mst_ServiceTypeItem serviceItem in theServiceItems)
                        {
                           EMR_ClinicItem the_recordItem = new EMR_ClinicItem()
                            {
                                CreatedBy = user_id,
                               ModifiedBy = user_id,
                               AddedBy = user_id,
                                CreatedOn = DateTime.Now,
                               ModifiedOn = DateTime.Now,
                               AddedOn = DateTime.Now,
                               Discount =0,
                               AddedType = "",
                               ItemExpireSave = "",
                               Qty= serviceItem.DefaultItemQty,
                               ClinicVoucherID = clinic_id,
                               ItemID = serviceItem.ItemID,
                               UnitID = serviceItem.UnitID,
                               Price = serviceItem.ItemPrice,
                               DefaultUnitQty = serviceItem.DefaultUnitQty,
                               TotalQty = serviceItem.TotalQty,
                               Cost = serviceItem.ItemCost,
                               TotalCost = serviceItem.ItemCost,
                               DiscountPercentage =false,
                               DiscountValue = 0,
                               Remarks = "",
                                Active = true,
                                ClinicVoucherItemID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString()
                            };
                            dc.EMR_ClinicItems.InsertOnSubmit(the_recordItem);
                          

                        }

                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_ClinicServices where c.ClinicServicesID == clinic_service_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                bool foc = true;
                //Customer Name Change
                //if (is_service_type_foc == "True")
                //{
                //    service_price = "0";
                //}
                //if (is_service_price_foc == "True")
                //{
                //    price = "0";
                //}
                //else if(is_service_price_foc == "False" && Convert.ToDecimal(price) == 0)
                //{
                  
                //    Mst_ServiceTypePerson servicetypeperson = (from c in nc.Mst_ServiceTypePersons
                //                                               where c.Active == true && c.ServiceTypeID == servicetype_id && c.ServiceTypePersonID== service_person_id
                //                                               select c).FirstOrDefault();
                //    if (servicetypeperson != null)
                //    {
                //        foc = false;
                //        price = Convert.ToString(servicetypeperson.Price);
                //    }
                //}

                //if (is_service_type_foc == "False" && Convert.ToDecimal(service_price) == 0)
                //{                    
                //    Mst_ServiceType servicetype = (from c in nc.Mst_ServiceTypes
                //                                   where c.Active == true && c.ServiceTypeID == servicetype_id
                //                                   select c).FirstOrDefault();
                //    if (servicetype != null)
                //    {
                //        foc = false;
                //        service_price = Convert.ToString(servicetype.Price);
                //    }
                   
                //}
                //if(foc==false)
                //{
                //    totalcost = Convert.ToString(Convert.ToDecimal(service_price) + Convert.ToDecimal(price));
                //    if (Convert.ToDecimal(discount_percent) > 0)
                //    {
                //        disc_amount = Convert.ToString(Convert.ToDecimal(totalcost) * (Convert.ToDecimal(discount_percent) / 100));
                //    }

                //    if (Convert.ToDecimal(disc_amount) > 0)
                //    {
                //        balance_item = Convert.ToString(Convert.ToDecimal(totalcost) - Convert.ToDecimal(disc_amount));
                //    }
                //    else
                //    {
                //        balance_item = totalcost;
                //    }
                //}
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                decimal Cost = 0;
                decimal discount_per = 0;
                decimal.TryParse(discount_percent, out discount_per);
                decimal balance = 0;
                decimal.TryParse(balance_item, out balance);
                decimal discount_amount = 0;
                decimal.TryParse(disc_amount, out discount_amount);
                decimal Totalcost = 0;
                decimal.TryParse(service_price, out decimal Service_price);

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
                the_record.ClinicVoucherID = clinic_id;
                the_record.ServiceTypeID = servicetype_id;
                the_record.ServiceTypePersonID = service_person_id;
                the_record.ServiceTypeSubName = service_type_sub_name;
                the_record.total = Totalcost;
                the_record.ServicePrice = Convert.ToDecimal(Service_price);
                the_record.DiscountPercentage = discount_per;
                the_record.IsServiceTypeFoc = Convert.ToBoolean(is_service_type_foc);
                the_record.IsServicePriceFoc = Convert.ToBoolean(is_service_price_foc);
                the_record.DiscountAmount = discount_amount;
                if (the_record.IsServiceTypeFoc == true)
                {
                    if(discount_amount <= 0 || discount_per <= 0)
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
                        balance = Totalcost - ((Totalcost * discount_per)/100);
                    }
                }
                 if (the_record.IsServicePriceFoc == true)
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
                the_record.total = Totalcost;
                the_record.Balance = balance;
                #region update the log for Brand

                EMR_ClinicService log_obj = dc.GetChangeSet().Updates.OfType<EMR_ClinicService>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ClinicServices.GetModifiedMembers(log_obj).ToList(), clinic_service_id, user_id, "Clinic Service- " + invoice.ClinicVoucherNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var List=CalculateTotal(the_record.ClinicVoucherID);
                EMR_Clinic Clinic = (from c in dc.EMR_Clinics where c.ClinicVoucherID == the_record.ClinicVoucherID && c.Active == true select c).FirstOrDefault();

                return "Success~" + the_record.ClinicServicesID+"~"+ List[0] + "~" + List[1] + "~" + List[2] + "~" + List[3];


            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static ArrayList CalculateTotal(string Clinic_ID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
 
            EMR_Clinic invoice = (from c in dc.EMR_Clinics where c.ClinicVoucherID == Clinic_ID && c.Active == true select c).FirstOrDefault();
            Decimal ServiceTotalcost = 0;
            decimal.TryParse(((from c in dc.EMR_ClinicServices where c.ClinicVoucherID == Clinic_ID && c.Active == true select c.Balance).Sum()).ToString(), out ServiceTotalcost);
            Decimal ItemTotalCost = 0;
            decimal.TryParse(((from c in dc.EMR_ClinicItems where c.ClinicVoucherID == Clinic_ID && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);
          
            invoice.Remain = ServiceTotalcost + ItemTotalCost - Convert.ToDecimal(invoice.PayAmount);
            invoice.TotalCost = ServiceTotalcost+ ItemTotalCost;
            invoice.DiscountAmount = invoice.TotalCost * (invoice.DiscountPercentage / 100);
            invoice.TaxAmount = invoice.TotalCost * (invoice.TaxPercent / 100);

            if (invoice.Remain < 0)
            {
                invoice.Remain = 0;
            }
            var Doctor_Name = "";
            var DoctorList = (from c in dc.EMR_ClinicServicesViews where c.Active == true && c.ServiceTypeName == "Doctor"  && c.ClinicVoucherID==invoice.ClinicVoucherID select c.ServiceSubCateName).ToList();
            foreach(var c in DoctorList)
            {
                Doctor_Name += c;
            }
            invoice.DoctorName = Doctor_Name;
            var arlist1 = new ArrayList();
            arlist1.Add(ServiceTotalcost+ItemTotalCost);
            arlist1.Add(invoice.Remain);
            arlist1.Add(invoice.DiscountAmount);
            arlist1.Add(invoice.TaxAmount);
            dc.SubmitChanges();
            return arlist1;
        }
        public static string GetAllClinicServicesDataJSONbyOrder(string clinic_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && (clinic_id == "All" || c.ClinicVoucherID == clinic_id)
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ClinicServicesID = c.ClinicServicesID,
                             ClinicVoucherID = c.ClinicVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ClinicVoucherNo = c.ClinicVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             ServicePrice = c.ServicePrice,
                             IsServiceTypeFoc = c.IsServiceTypeFoc,
                             IsServicePriceFoc = c.IsServicePriceFoc,
                             total = c.total,
                             Balance = c.Balance,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountAmount = c.DiscountAmount,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
        public static string GetAllClinicServicesDataJSONbyComplete(string clinic_id, string RequestID,string searchText)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && (c.ClinicVoucherID == clinic_id)
&& (searchText == "All" || c.DoctorName.Contains(searchText))
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ClinicServicesID = c.ClinicServicesID,
                             ClinicVoucherID = c.ClinicVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ClinicVoucherNo = c.ClinicVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             total = c.total,

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
        public static string GetClinicServicesDetailByItemID(string clinic_service_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && c.ClinicServicesID == clinic_service_id
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ClinicServicesID = c.ClinicServicesID,
                             ClinicVoucherID = c.ClinicVoucherID,
                             ServiceTypeID = c.ServiceTypeID,
                             ServiceTypePersonID = c.ServiceTypePersonID,
                             ServiceTypeSubName = c.ServiceTypeSubName,
                             Price = c.Price,
                             Time = c.Time,
                             ClinicVoucherNo = c.ClinicVoucherNo,
                             ServiceTypeName = c.ServiceTypeName,
                             ServiceTypeCode = c.ServiceTypeCode,
                             DoctorName = c.DoctorName,
                             DoctorNo = c.DoctorNo,
                             ServiceSubCateName = c.ServiceSubCateName,
                             total = c.total,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
    }
}