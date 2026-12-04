using Newtonsoft.Json;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRInvoiceItem
    {
        public static EMR_InvoiceItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InvoiceItemViews where c.InvoiceItemID == item_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteInvoiceItem(string invoice_item_id, string invoice_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                EMR_InvoiceItem schedule = new EMR_InvoiceItem();
                EMR_Invoice schedule_parent = new EMR_Invoice();
                schedule = (from c in dc.EMR_InvoiceItems where c.InvoiceItemID == invoice_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule_parent = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.Status == "Completed")
                {
                    return "Error~Voucher Have Been Completed";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_InvoiceItems.DeleteOnSubmit(schedule);
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();

                invoice.TotalCost -= Convert.ToDecimal(schedule.TotalCost);
                invoice.TotalDiscount = (invoice.TotalCost * (invoice.DiscountPercent / 100));
                invoice.TaxAmount = (invoice.TotalCost * (invoice.TaxPercent / 100));
                invoice.Balance = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.TotalDiscount) + Convert.ToDecimal(invoice.TaxAmount)+ Convert.ToDecimal(invoice.Other1Amount) + Convert.ToDecimal(invoice.Other2Amount);
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                CalCulateIncentiveAmount(invoice.InvoiceID, 0);
                //Expire Feature
                Controllers.Controller_INVExpireDate.DeleteExpireOut(schedule.InvoiceItemID, RequestID);

                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveInvoiceItem(string invoice_item_id, string user_id, string invoice_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID, string itemExpireSavePackage, string isNotIncentive, string foc_qty, string foc_unit, string is_foc,string isLuckydraw,string locationId,string comPercent,string comAmt)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_InvoiceItem the_record = new EMR_InvoiceItem();
                EMR_InvoiceItem check_name = new EMR_InvoiceItem();
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (invoice != null)
                {
                    if (invoice.Status == "Completed") return "Error~Voucher Have Been Completed";
                }
                if (invoice_item_id == "" || invoice_item_id == null)
                {
                    //EMR_InvoiceItem old_item = (from c in dc.EMR_InvoiceItems where c.ItemID == item_id && c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                    //if (old_item != null) throw new Exception("Record have been duplicated.");

                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InvoiceItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            InvoiceItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            AddedBy = user_id,
                            AddedOn = DateTime.Now,
                            IsCollected = false,

                        };
                        dc.EMR_InvoiceItems.InsertOnSubmit(the_record);
                        invoice_item_id = the_record.InvoiceItemID;


                        if (invoice.TotalCost == null)
                        {
                            invoice.TotalCost = 0;
                        }
                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_InvoiceItems where c.InvoiceItemID == invoice_item_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                EMR_ItemUOM record2 = (from c in nc.EMR_ItemUOMs
                                       where c.Active == true && c.ItemUOMID == unit_id
                                       select c).FirstOrDefault();
                //Customer Name Change
                //if (is_foc == "true")
                //{
                //   // price = "0";
                //    cost = "0";
                //    totalcost = "0";

                //}
                decimal.TryParse(price, out decimal Price);
                decimal.TryParse(cost, out decimal Cost);
                decimal.TryParse(discount, out decimal Discount);
                decimal.TryParse(dis_value, out decimal DiscountVal);

                decimal.TryParse(totalcost, out decimal Totalcost);
                decimal.TryParse(qty, out decimal Qty);
                decimal.TryParse(unit_qty, out decimal defaultqty);
                decimal.TryParse(total_qty, out decimal total_sale);
                decimal.TryParse(comPercent, out decimal com_percent);
                decimal.TryParse(comAmt, out decimal com_amt);

                if(total_qty == "0")
                {
                    throw new Exception("Total item quantity cannot be 0.");
                }

                //end Customer Name Change
                decimal Foc_Qty = 0;
                decimal.TryParse(foc_qty, out Foc_Qty);
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = record2.ItemID;
                the_record.InvoiceID = invoice_id;
                the_record.UnitID = unit_id;
                the_record.Price = Price;
                the_record.Cost = Cost;
                the_record.Qty = Qty;
                the_record.DefaultUnitQty = defaultqty;
                the_record.TotalQty = total_sale;
                the_record.DiscountValue = DiscountVal;
                the_record.ComissionPercentage = com_percent;
                the_record.ComissionValue = Cost*(com_percent/100);
                the_record.FOCQty = Foc_Qty;
                the_record.FOCUnit = foc_unit;
                the_record.LocationId = locationId;
                the_record.IsFOC = Convert.ToBoolean(is_foc);
                the_record.IsLuckyDraw = Convert.ToBoolean(isLuckydraw);
                if (dis_per == "true")
                {
                    the_record.DiscountPercentage = true;
                }
                else
                {
                    the_record.DiscountPercentage = false;
                }
                if (isNotIncentive == "true")
                {
                    the_record.isNotDoctorIncentive = true;
                }
                else
                {
                    the_record.isNotDoctorIncentive = false;
                }

                the_record.Discount = Discount;
                the_record.Remarks = remark == "undefined" ? "" : remark;

                the_record.ItemExpireSave = itemExpireSavePackage;

                decimal total_cost = 0;

                EMR_Item item = (from c in nc.EMR_Items where c.ItemID == item_id select c).FirstOrDefault();
                if (item.isLuckyDraw == true)
                {
                    the_record.IsLuckyDraw = true;
                }
                    if (the_record.TotalCost > Totalcost)
                {
                    if (item.isLuckyDraw==true)
                    {
                        total_cost = Convert.ToDecimal(the_record.TotalCost) - Totalcost;
                
                        invoice.LuckDrawAmount-= Convert.ToDecimal(total_cost);
                    }
                    else{
                        total_cost = Convert.ToDecimal(the_record.TotalCost) - Totalcost;
                        invoice.TotalCost -= Convert.ToDecimal(total_cost);
       
                    }
               
                  
                }
                else
                {
                    if (item.isLuckyDraw == true)
                    {
                        total_cost = Totalcost - Convert.ToDecimal(the_record.TotalCost);
               
                        invoice.LuckDrawAmount += Convert.ToDecimal(total_cost);

                    }
                    else
                    { total_cost = Totalcost - Convert.ToDecimal(the_record.TotalCost);
                        invoice.TotalCost += Convert.ToDecimal(total_cost);
              
                    }
                        
                }
                invoice.TotalDiscount = invoice.TotalCost * (invoice.DiscountPercent/100);
                invoice.TaxAmount =  invoice.TotalCost * (invoice.TaxPercent/100);
                invoice.Balance = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.TotalDiscount) - Convert.ToDecimal(invoice.Prepaid) + Convert.ToDecimal(invoice.TaxAmount) + Convert.ToDecimal(invoice.Other1Amount) + Convert.ToDecimal(invoice.Other2Amount);
                if (invoice.Balance < 0)
                {
                    invoice.Balance = 0;
                }

                the_record.TotalCost = Totalcost;
                the_record.AddedType = addtype;
                DateTime add_date = DateTime.Now;
                if (addon != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(addon, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out add_date);
                }

                #region update the log for Brand

                EMR_InvoiceItem log_obj = dc.GetChangeSet().Updates.OfType<EMR_InvoiceItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InvoiceItems.GetModifiedMembers(log_obj).ToList(), invoice_item_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                if (isNotIncentive == "false")
                {
                    CalCulateIncentiveAmount(invoice.InvoiceID, Totalcost);

                }
                else
                {
                    CalCulateIncentiveAmount(invoice.InvoiceID, 0);

                }
  
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.InvoiceItemID, RequestID);
   
                #region expiry Out

                if (itemExpireSavePackage != "[]")
                {
                    LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();

                    List<ExpiryOutObject> parExpiryOuts = JsonConvert.DeserializeObject<List<ExpiryOutObject>>(itemExpireSavePackage);
                    parExpiryOuts = (from c in parExpiryOuts where c.outQty >= 0 select c).ToList();

                    List<string> ExpiryOutIDs = (from c in parExpiryOuts select c.expireoutID).ToList();
                    //select from db
                    List<INV_ExpireOut> the_out_records = (from c in dc_inv.INV_ExpireOuts where ExpiryOutIDs.Contains(c.ExpireOutID) select c).ToList();
                    foreach (ExpiryOutObject parExpiryOut in parExpiryOuts)
                    {
                        INV_ExpireOut the_out_record = new INV_ExpireOut();
                        if (parExpiryOut.expireoutID == null || parExpiryOut.expireoutID == "")
                        {
                            the_out_record = new INV_ExpireOut()
                            {
                                ExpireOutID = Guid.NewGuid().ToString(),
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                ItemID = the_record.ItemID,
                                LocationID = invoice.LocationID,
                                RefType = invoice.VoucherType+" Sale",
                                RefID = the_record.InvoiceItemID,

                            };
                            dc_inv.INV_ExpireOuts.InsertOnSubmit(the_out_record);
                        }
                        else
                        {
                            the_out_record = (from c in the_out_records where c.ExpireOutID == parExpiryOut.expireoutID select c).FirstOrDefault();
                        }
                        the_out_record.ExpireInID = parExpiryOut.ExpireInID;
                        the_out_record.OutQty = parExpiryOut.outQty;

                        the_out_record.ModifiedBy = RequestID;
                        the_out_record.ModifiedOn = DateTime.Now;
                        the_out_record.LastAction = Guid.NewGuid().ToString();

                    }
                    dc_inv.SubmitChanges();

                }

                #endregion


                return "Success~" + the_record.InvoiceItemID + "~" + the_record.TotalQty + "~" + invoice.TotalCost + "~" + invoice.Balance + "~" + invoice.DoctorAmount;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        public class ExpiryOutObject
        {
            //ExpireInID:'', ExpireDate: '01-01-2022', InQty: 2, BatchNo: "2000B" },
            public string expireoutID { get; set; }
            public string ExpireInID { get; set; }
            public DateTime ExpireDate { get; set; }
            public DateTime SellingValidateDate { get; set; }
            public int SellingValidateYear { get; set; }
            public int InQty { get; set; }
            public int RemainQty { get; set; }
            public int? outQty { get; set; }
            public string BatchNo { get; set; }
        }
        public static string SaveClinicFee(string user_id, string invoice_id,string useClinicFee)
        {   
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_InvoiceItem the_record = new EMR_InvoiceItem();
                EMR_InvoiceItem check_name = new EMR_InvoiceItem();
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();

                List<EMR_InvoiceItem> old_item = (from c in dc.EMR_InvoiceItems where c.InvoiceID == invoice_id && (c.ItemID == "f4bf89a1-ac9b-4a48-8796-0c60bb39def7" || c.ItemID == "f4bf89a1-ac9b-4a48-8796-0c60bb29def7") && c.Active == true select c).ToList();
                if (old_item != null)
                {
                    foreach (EMR_InvoiceItem item in old_item)
                    {
                        invoice.UseClinicFee = false;
                        invoice.TotalCost -= item.TotalCost;
                        invoice.Balance -= item.TotalCost;
                        invoice.BalanceBeforePaid -= item.TotalCost;
                    }
                    invoice.TotalDiscount = invoice.TotalCost * (invoice.DiscountPercent / 100);
                    invoice.TaxAmount = invoice.TotalCost * (invoice.TaxPercent / 100);
                    dc.EMR_InvoiceItems.DeleteAllOnSubmit(old_item);
                    dc.SubmitChanges();
                }

                List<EMR_Item> item_list = (from c in nc.EMR_Items where (c.ItemID == "f4bf89a1-ac9b-4a48-8796-0c60bb39def7" || c.ItemID == "f4bf89a1-ac9b-4a48-8796-0c60bb29def7") && c.Active == true select c).ToList();
                if (item_list.Count > 0 && useClinicFee.ToLower()=="true")

                {
                    foreach (EMR_Item item in item_list)
                    {
                        {
                            EMR_ItemPrice record2 = (from c in nc.EMR_ItemPrices
                                                     where c.Active == true && c.ItemID == item.ItemID
                                                     select c).FirstOrDefault();
                            the_record = new EMR_InvoiceItem()
                            {
                                CreatedBy = user_id,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                InvoiceItemID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString(),
                                AddedBy = user_id,
                                AddedOn = DateTime.Now,
                                ModifiedBy = user_id,
                                ModifiedOn = DateTime.Now,
                                InvoiceID = invoice_id,
                                Qty = 1,
                                DefaultUnitQty = 1,
                                TotalQty = 1,
                                DiscountValue = 0,
                                ItemExpireSave = "[]",
                                DiscountPercentage = false,
                                isNotDoctorIncentive = false,
                                AddedType = "",
                                Discount = 0,
                                Remarks = "",
                                ItemID = record2.ItemID,
                                UnitID = record2.UnitID,
                                Price = record2.Price,
                                Cost = record2.Price,
                                TotalCost = record2.Price,

                            };
                            dc.EMR_InvoiceItems.InsertOnSubmit(the_record);
                        }

                        invoice.TotalCost += the_record.TotalCost;
                        invoice.UseClinicFee = true;
                        invoice.Balance = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.TotalDiscount) + Convert.ToDecimal(invoice.TaxAmount) - Convert.ToDecimal(invoice.Prepaid);
                        invoice.BalanceBeforePaid = Convert.ToDecimal(invoice.TotalCost) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.TotalDiscount) - Convert.ToDecimal(invoice.Prepaid);
                        invoice.TotalDiscount = invoice.TotalCost * (invoice.DiscountPercent / 100);
                        invoice.TaxAmount = invoice.TotalCost * (invoice.TaxPercent / 100);
                    }
                        if (invoice.Balance < 0)
                        {
                            invoice.Balance = 0;
                            invoice.BalanceBeforePaid = 0;
                        }

                        dc.SubmitChanges();
                    
                }


                return "Success~";

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }


        public static string SaveInvoiceResultItem(string ResultID, string user_id, string Result, string Reference, string isNotIncentive)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_LabResult the_record = new EMR_LabResult();



                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                the_record = (from c in dc.EMR_LabResults where c.ResultID == ResultID select c).FirstOrDefault();
                EMR_InvoiceItem invoiceItem = (from c in dc.EMR_InvoiceItems where c.Active == true && c.InvoiceItemID == the_record.InvoiceItemID select c).FirstOrDefault();
                if (the_record == null)
                {
                    throw new Exception("System cannot find the record");
                }
                the_record.Result = Result.ToLower() == "null" ? "" : Result;
                the_record.Reference = Reference.ToLower() == "null" ? "" : Reference;
                if (isNotIncentive == "true")
                {
                    the_record.isNotDoctorIncentive = true;
                    invoiceItem.isNotDoctorIncentive = true;
                }
                else
                {
                    the_record.isNotDoctorIncentive = false;
                    invoiceItem.isNotDoctorIncentive = false;
                }
                dc.SubmitChanges();
                if (isNotIncentive == "false")
                {
                    CalCulateIncentiveAmount(invoiceItem.InvoiceID, 0);

                }
                else
                {
                    CalCulateIncentiveAmount(invoiceItem.InvoiceID, 0);

                }
                return "Success~" + the_record.InvoiceItemID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static void CalCulateIncentiveAmount(string invoiceid, decimal amount)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoiceid && c.Active == true select c).FirstOrDefault();
            decimal? incentiveVoucherAmount = (from c in dc.EMR_InvoiceItems where c.InvoiceID == invoiceid && c.Active == true && c.isNotDoctorIncentive == false select c.TotalCost).Sum();
            decimal amount_De = 0;
            if (incentiveVoucherAmount != null)
            {
                amount_De = Convert.ToDecimal(incentiveVoucherAmount);
            }
            invoice.TotalCostBelongToDoctorIncentive = amount_De/* + amount*/;
            if (invoice.VoucherType == "lab" || invoice.VoucherType == "UltraSound" || invoice.VoucherType == "Xray")
            {
                invoice.DoctorAmount = invoice.TotalCostBelongToDoctorIncentive * invoice.DoctorPercent / 100;
            }
            if (invoice.VoucherType == "lab" || invoice.VoucherType == "UltraSound" || invoice.VoucherType == "Xray")
            {
                invoice.TechAmount = invoice.TotalCostBelongToDoctorIncentive * invoice.TechPercent / 100;
            }
            if (invoice.VoucherType == "lab" || invoice.VoucherType == "UltraSound" || invoice.VoucherType == "Xray")
            {
                invoice.radioAmount = invoice.TotalCostBelongToDoctorIncentive * invoice.radioPercent / 100;
            }
            dc.SubmitChanges();

        }
        public static string GetAllInvoiceItemDataJSONbyOrder(string invoice_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            List<EMR_InvoiceItemView> Query = (from c in dc.EMR_InvoiceItemViews
                                               where c.Active == true && (invoice_id == "All" || c.InvoiceID == invoice_id)
                                               orderby c.CreatedOn descending
                                               select new EMR_InvoiceItemView
                                               {
                                                   ItemID = c.ItemID,
                                                   ItemName = c.ItemName,
                                                   ItemNo = c.ItemNo,
                                                   InvoiceID = c.InvoiceID,
                                                   InvoiceItemID = c.InvoiceItemID,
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
                                                   isNotDoctorIncentive = c.isNotDoctorIncentive,
                                                   IsFOC = c.IsFOC,
                                                   IsLuckyDraw=c.IsLuckyDraw,
                                                   LocationId=c.LocationId,
                                                   LocationName=c.LocationName
                                               }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }
        public static string GetAllInvoiceResultDataJSONbyOrder(string invoice_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            List<EMR_LabResultView> Query = (from c in dc.EMR_LabResultViews
                                             where c.Active == true && (invoice_id == "All" || c.InvoiceID == invoice_id)
                                             orderby c.CreatedOn descending
                                             select new EMR_LabResultView
                                             {
                                                 ItemID = c.ItemID,
                                                 ItemName = c.ItemName,
                                                 ItemNo = c.ItemNo,
                                                 InvoiceID = c.InvoiceID,
                                                 InvoiceItemID = c.InvoiceItemID,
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
                                                 Result = c.Result,
                                                 Reference = c.Reference,
                                                 ResultID = c.ResultID,
                                                 isNotDoctorIncentive = c.isNotDoctorIncentive,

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


            List<EMR_InvoiceItemView> Query = (from c in dc.EMR_InvoiceItemViews
                                               where c.Active == true && c.VisitID == visit_id
                                               orderby c.CreatedOn descending
                                               select new EMR_InvoiceItemView
                                               {
                                                   ItemID = c.ItemID,
                                                   ItemName = c.ItemName,
                                                   ItemNo = c.ItemNo,
                                                   InvoiceID = c.InvoiceID,
                                                   InvoiceItemID = c.InvoiceItemID,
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
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceItemView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();
                the_record.ItemID = row.ItemID;
                the_record.ItemName = row.ItemName;
                the_record.ItemNo = row.ItemNo;
                the_record.InvoiceID = row.InvoiceID;
                the_record.InvoiceItemID = row.InvoiceItemID;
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

        public static string GetInvoiceItemDetailByItemID(string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            List<EMR_InvoiceItemView> Query = (from c in dc.EMR_InvoiceItemViews
                                               where c.Active == true && c.InvoiceItemID == item_id
                                               orderby c.CreatedOn descending
                                               select new EMR_InvoiceItemView
                                               {
                                                   ItemID = c.ItemID,
                                                   ItemName = c.ItemName,
                                                   ItemNo = c.ItemNo,
                                                   InvoiceID = c.InvoiceID,
                                                   InvoiceItemID = c.InvoiceItemID,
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