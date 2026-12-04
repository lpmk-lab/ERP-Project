using Newtonsoft.Json;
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
    public class Controller_EMR_InpatientItem
    {
        static string AccessProgramCode = "EMR";

        /* for get all OT Item data  */
        public static EMR_InPatientItemView GetItem(string item_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InPatientItemViews where c.InPatientItemID == item_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get all OT data  */
        public static string GetAllInPatientItemDataJSONbyOrder(string Inpatient_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_InPatientItemViews
                         where c.Active == true && (Inpatient_id == "All" || c.InPatientVoucherID == Inpatient_id)
                         orderby c.CreatedOn descending
                         select new EMR_InPatientItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InPatientVoucherID = c.InPatientVoucherID,
                             InPatientItemID = c.InPatientItemID,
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
                             ModifiedOn = c.ModifiedOn,
                             CreatedOn = c.CreatedOn,
                             CreatedBy = c.CreatedBy,
                             ModifiedBy = c.ModifiedBy,
                             UOMCombineIDs = c.UOMCombineIDs,
                             UOMCombineLabels = c.UOMCombineLabels,
                             isCheckExpire = c.isCheckExpire,
                             FOCUnit = c.FOCUnit,
                             FOCQty = c.FOCQty,
                             ItemExpireSave = c.ItemExpireSave,
                             IsFOC = c.IsFOC
                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);

            return return_str;
        }

        public static string GetAllInPatientItemDataJSONbyOTID(string Inpatient_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment


            var Query = (from c in dc.EMR_InPatientItemViews
                         where c.Active == true && c.InPatientVoucherID == Inpatient_id
                         orderby c.CreatedOn descending
                         select new EMR_InPatientItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InPatientVoucherID = c.InPatientVoucherID,
                             InPatientItemID = c.InPatientItemID,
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
                the_record.InPatientVoucherID = row.InPatientVoucherID;
                the_record.InPatientItemID = row.InPatientItemID;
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

        public static string GetInPatientItemDetailByItemID(string item_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment

            var Query = (from c in dc.EMR_InPatientItemViews
                         where c.Active == true && c.InPatientItemID == item_id
                         orderby c.CreatedOn descending
                         select new EMR_InPatientItemView
                         {
                             ItemID = c.ItemID,
                             ItemName = c.ItemName,
                             ItemNo = c.ItemNo,
                             InPatientVoucherID = c.InPatientVoucherID,
                             InPatientItemID = c.InPatientItemID,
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

        /* for delete OT Item*/
        public static string DeleteInPatientItem(string Inpatient_item_id, string Inpatient_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                EMR_InPatientItem schedule = new EMR_InPatientItem();
                EMR_InPatient schedule_parent = new EMR_InPatient();
                schedule = (from c in dc.EMR_InPatientItems where c.InPatientItemID == Inpatient_item_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule_parent = (from c in dc.EMR_InPatients where c.InPatientVoucherID == Inpatient_id && c.Active == true select c).FirstOrDefault();
                if (schedule_parent.VoucherStatus == "Completed")
                    return "Error~Voucher Have Been Completed";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.EMR_InPatientItems.DeleteOnSubmit(schedule);

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                var list = CalculateTotal(schedule.InPatientVoucherID);
                EMR_InPatient Clinic = (from c in dc.EMR_InPatients where c.InPatientVoucherID == schedule.InPatientVoucherID && c.Active == true select c).FirstOrDefault();
                Controllers.Controller_INVExpireDate.DeleteExpireOut(schedule.InPatientItemID, RequestID);
                return "Success~" + list[0] + "~" + list[1]+ "~" + list[2] + "~" + list[3] + "~" + list[4];
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT Item*/
        public static string SaveInPatientItem(string Inpatient_item_id, string user_id, string Inpatient_id, string item_id, string unit_id, string price, string qty, string cost, string discount, string dis_per, string dis_value, string remark, string totalcost, string addby, string addon, string addtype, string unit_qty, string total_qty, string RequestID,string itemExpireSavePackage,string foc_qty,string foc_unit, string is_foc)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext nc = new LINQ_MasterDataContext();
                EMR_InPatientItem the_record = new EMR_InPatientItem();
                EMR_InPatientItem check_name = new EMR_InPatientItem();
                EMR_InPatient invoice = (from c in dc.EMR_InPatients where c.InPatientVoucherID == Inpatient_id && c.Active == true select c).FirstOrDefault();

                if (Inpatient_item_id == "" || Inpatient_item_id == null)
                {
                    //EMR_InPatientItem old_item = (from c in dc.EMR_InPatientItems where c.ItemID == item_id && c.InPatientVoucherID == Inpatient_id && c.Active == true select c).FirstOrDefault();
                    //if (old_item != null) throw new Exception("Record have been duplicated.");
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InPatientItem()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            InPatientItemID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                            AddedBy = user_id,
                            AddedOn = DateTime.Now
                        };
                        dc.EMR_InPatientItems.InsertOnSubmit(the_record);
                        Inpatient_item_id = the_record.InPatientItemID;


                        if (invoice.TotalCost == null)
                            invoice.TotalCost = 0;

                    }

                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_InPatientItems where c.InPatientItemID == Inpatient_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");


                }

                EMR_ItemUOM record2 = (from c in nc.EMR_ItemUOMs
                                       where c.Active == true && c.ItemUOMID == unit_id
                                       select c).FirstOrDefault();
                //Customer Name Change
                //if (is_foc == "true")
                //{
                //    price = "0";
                //    cost = "0";
                //    totalcost = "0";

                //}
                decimal Price = 0;
                decimal.TryParse(price, out Price);
                decimal Cost = 0;
                decimal.TryParse(cost, out Cost);
                decimal Discount = 0;
                decimal.TryParse(discount, out Discount);
                decimal Totalcost = 0;
                decimal DiscountVal = 0;
                decimal.TryParse(dis_value, out DiscountVal);
                decimal Foc_Qty = 0;
                decimal.TryParse(foc_qty, out Foc_Qty);

                decimal.TryParse(totalcost, out Totalcost);
                decimal Qty = 1;

                decimal.TryParse(qty, out Qty);
                decimal defaultqty = 0;
                if (Qty == 0)
                {
                    Qty = 1;
                }
                decimal.TryParse(unit_qty, out defaultqty);
                decimal total_sale = 0;
                decimal.TryParse(total_qty, out total_sale);
                //end Customer Name Change

                if (total_qty == "0")
                {
                    throw new Exception("Total item quantity cannot be 0.");
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = record2.ItemID;
                the_record.InPatientVoucherID = Inpatient_id;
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
                the_record.ItemExpireSave = itemExpireSavePackage;
                the_record.FOCQty = Foc_Qty;
                the_record.FOCUnit = foc_unit;
                the_record.IsFOC = Convert.ToBoolean(is_foc);
                decimal total_cost = 0;


                the_record.TotalCost = Totalcost;
                the_record.AddedType = addtype;
                DateTime add_date = DateTime.Now;
                if (addon != "NaN/NaN/NaN 12:NaN:00 AM")
                {
                    DateTime.TryParseExact(addon, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out add_date);
                }


                #region update the log for OT Item

                EMR_InPatientItem log_obj = dc.GetChangeSet().Updates.OfType<EMR_InPatientItem>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InPatientItems.GetModifiedMembers(log_obj).ToList(), Inpatient_item_id, user_id, "InPatient Item- " + the_record.InPatientVoucherID) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                var List = CalculateTotal(the_record.InPatientVoucherID);
                //Update Expire Date
                Controllers.Controller_INVExpireDate.DeleteExpireOut(the_record.InPatientItemID, RequestID);
                //List<string> first_loop = itemExpireSavePackage.Split('/').ToList();
                //foreach (string c in first_loop)
                //{
                //    List<string> second_loop = c.Split('~').ToList();

                //    if (second_loop.Count > 1)
                //    {
                //        //if (invoice.VoucherType == "lab")
                //        //{
                //            Controllers.Controller_INVExpireDate.SaveExpireOut("", the_record.ItemID, invoice.LocationID, second_loop[1], second_loop[0], the_record.InPatientItemID, RequestID, "In Patient Sale", "");
                //        //}
                //        //else
                //        //{
                //        //    Controllers.Controller_INVExpireDate.SaveExpireOut("", the_record.ItemID, invoice.LocationID, second_loop[1], second_loop[0], the_record.InvoiceItemID, RequestID, "Pharmacy Sale", "");
                //        //}
                //    }
                //}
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
                                RefType = "In Patient" + " Sale",
                                RefID = the_record.InPatientItemID,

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
                return "Success~" + the_record.InPatientItemID + "~" + List[0] + "~" + List[1]+ "~" + List[2] + "~" + List[3] + "~" + List[4];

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
        public static ArrayList CalculateTotal(string Inpatient_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();

            EMR_InPatient invoice = (from c in dc.EMR_InPatients where c.InPatientVoucherID == Inpatient_id && c.Active == true select c).FirstOrDefault();
            Decimal ServiceTotalcost = 0;
            decimal.TryParse(((from c in dc.EMR_InPatientServices where c.InPatientVoucherID == Inpatient_id && c.Active == true select c.Balance).Sum()).ToString(), out ServiceTotalcost);
            Decimal ItemTotalCost = 0;
            decimal.TryParse(((from c in dc.EMR_InPatientItems where c.InPatientVoucherID == Inpatient_id && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);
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