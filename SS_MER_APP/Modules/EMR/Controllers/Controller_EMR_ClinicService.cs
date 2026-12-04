using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_ClinicServices
    {
        public static EMR_ClinicServicesView GetItem(string ClinicServicesID, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_ClinicServicesViews where c.ClinicServicesID == ClinicServicesID && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteInvoiceItem(string ClinicServicesID, string clinic_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                EMR_ClinicService schedule = new EMR_ClinicService();
                EMR_Clinic schedule_parent = new EMR_Clinic();
                schedule = (from c in dc.EMR_ClinicServices where c.ClinicServicesID == ClinicServicesID && c.Active == true select c).FirstOrDefault();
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
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == clinic_id && c.Active == true select c).FirstOrDefault();

                invoice.TotalCost -= Convert.ToDecimal(schedule.TotalCost);
                invoice.Balance = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment);
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveInvoiceItem(string invoice_ClinicServicesID, string user_id, string clinic_id, string ClinicServicesID, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_ClinicServices the_record = new EMR_ClinicServices();
                EMR_ClinicServices check_name = new EMR_ClinicServices();
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == clinic_id && c.Active == true select c).FirstOrDefault();

                if (invoice_ClinicServicesID == "" || invoice_ClinicServicesID == null)
                {
                    EMR_ClinicServices old_item = (from c in dc.EMR_ClinicServicess where c.ItemID == ClinicServicesID && c.InvoiceID == clinic_id && c.Active == true select c).FirstOrDefault();
                    if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_ClinicServices()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ClinicServicesID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            AddedBy = user_id,
                            AddedOn = DateTime.Now
                        };
                        dc.EMR_ClinicServicess.InsertOnSubmit(the_record);
                        invoice_ClinicServicesID = the_record.ClinicServicesID;


                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_ClinicServicess where c.ClinicServicesID == invoice_ClinicServicesID select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                EMR_ItemUOM record2 = (from c in nc.EMR_ItemUOMs
                                       where c.Active == true && c.ItemUOMID == unit_id
                                       select c).FirstOrDefault();
                //Customer Name Change
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                decimal Cost = 0;
                decimal.TryParse(cost, out Cost);
                decimal Discount = 0;
                decimal.TryParse(discount, out Discount);
                decimal Totalcost = 0;
                decimal DiscountVal = 0;
                decimal.TryParse(dis_value, out DiscountVal);

                decimal.TryParse(totalcost, out Totalcost);
                decimal Qty = 0;
                decimal.TryParse(qty, out Qty);
                decimal defaultqty = 0;
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_sale = 0;
                decimal.TryParse(total_qty, out total_sale);
                //end Customer Name Change

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = record2.ItemID;
                the_record.InvoiceID = clinic_id;
                the_record.UnitID = unit_id;
                the_record.Price = Price;
                the_record.Cost = Cost;
                the_record.Qty = Qty;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalQty = total_sale;
                the_record.DiscountValue = DiscountVal;
                if (dis_per == "true")
                    the_record.DiscountPercentage = true;
                else
                    the_record.DiscountPercentage = false;
                the_record.Discount = Discount;
                the_record.Remarks = remark == "undefined" ? "" : remark;

                decimal total_cost = 0;

                if (the_record.TotalCost > Totalcost)
                {
                    total_cost = Convert.ToDecimal(the_record.TotalCost) - Totalcost;
                    invoice.TotalCost -= Convert.ToDecimal(total_cost);
                }
                else
                {
                    total_cost = Totalcost - Convert.ToDecimal(the_record.TotalCost);
                    invoice.TotalCost += Convert.ToDecimal(total_cost);
                }
                invoice.Balance = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.TotalDiscount) - Convert.ToDecimal(invoice.Prepaid);
                if (invoice.Balance < 0)
                {
                    invoice.Balance = 0;
                }
                if (invoice.VoucherType == "lab")
                {
                    invoice.DoctorAmount = invoice.TotalCost * invoice.DoctorPercent / 100;
                }
                the_record.TotalCost = Totalcost;
                the_record.AddedType = addtype;
                DateTime add_date = DateTime.Now;
                if (addon != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(addon, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out add_date);
                }




                //the_record.AddedOn = add_date;

                #region update the log for Brand

                EMR_ClinicServices log_obj = dc.GetChangeSet().Updates.OfType<EMR_ClinicServices>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_ClinicServicess.GetModifiedMembers(log_obj).ToList(), invoice_ClinicServicesID, user_id) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.ClinicServicesID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public static string GetAllInvoiceItemDataJSONbyOrder(string clinic_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && (clinic_id == "All" || c.InvoiceID == clinic_id)
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InvoiceID = c.InvoiceID,
                             ClinicServicesID = c.ClinicServicesID,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             Price = c.Price,
                             Qty = c.Qty,
                             CreatedByCode = c.CreatedByCode,
                             Cost = c.Cost,
                             Discount = c.Discount,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountValue = c.DiscountValue,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalQty = c.TotalQty,
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             GenericName = c.GenericName,
                             AddedByCode = c.AddedByCode,
                             itemGroupType = c.itemGroupType,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static string GetAllInvoiceItemDataJSONbyVisitID(string visit_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && c.VisitID == visit_id
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InvoiceID = c.InvoiceID,
                             ClinicServicesID = c.ClinicServicesID,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             Price = c.Price,
                             Qty = c.Qty,
                             CreatedByCode = c.CreatedByCode,
                             Cost = c.Cost,
                             Discount = c.Discount,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountValue = c.DiscountValue,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalQty = c.TotalQty,
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             AddedByCode = c.AddedByCode

                         }).ToList();
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.InvoiceID = row.InvoiceID;
                the_record.ClinicServicesID = row.ClinicServicesID;
                the_record.UnitID = row.UnitID;
                the_record.ItemUOMID = row.ItemUOMID;
                the_record.UomLabel = row.UomLabel;
                the_record.Price = row.Price;
                the_record.Qty = row.Qty;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.Cost = row.Cost;
                the_record.Discount = row.Discount;
                the_record.DiscountPercentage = row.DiscountPercentage;
                the_record.DiscountValue = row.DiscountValue;
                the_record.DefaultUnitQty = row.DefaultUnitQty;
                the_record.TotalQty = row.TotalQty;
                the_record.Remarks = row.Remarks;
                the_record.TotalCost = row.TotalCost;
                the_record.AddedBy = row.AddedBy;
                the_record.AddedOn = row.AddedOn;
                the_record.AddedType = row.AddedType;
                the_record.AddedByCode = row.AddedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetInvoiceItemDetailByItemID(string ClinicServicesID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_ClinicServicesViews
                         where c.Active == true && c.ClinicServicesID == ClinicServicesID
                         orderby c.CreatedOn descending
                         select new EMR_ClinicServicesView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InvoiceID = c.InvoiceID,
                             ClinicServicesID = c.ClinicServicesID,
                             UnitID = c.UnitID,
                             ItemUOMID = c.ItemUOMID,
                             UomLabel = c.UomLabel,
                             Price = c.Price,
                             Qty = c.Qty,
                             CreatedByCode = c.CreatedByCode,
                             Cost = c.Cost,
                             Discount = c.Discount,
                             DiscountPercentage = c.DiscountPercentage,
                             DiscountValue = c.DiscountValue,
                             DefaultUnitQty = c.DefaultUnitQty,
                             TotalQty = c.TotalQty,
                             Remarks = c.Remarks,
                             TotalCost = c.TotalCost,
                             AddedBy = c.AddedBy,
                             AddedOn = c.AddedOn,
                             AddedType = c.AddedType,
                             GenericName = c.GenericName,
                             AddedByCode = c.AddedByCode,
                             itemGroupType = c.itemGroupType,
                             ItemGroupID = c.ItemGroupID,
                             ItemGroupName = c.ItemGroupName,
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
    }
}