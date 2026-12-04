using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Data.SqlClient;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_Clinic
    {
        static string AccessProgramCode = "EMR";
        public static List<EMR_ClinicView> GetAllClinic(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_ClinicViews
                    where c.Active == true
                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }

        public static EMR_ClinicView GetClinic(string clinic_id, string RequestID)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
                using (LINQ_BillingDataContext dc = new LINQ_BillingDataContext())
                {
                    return (from c in dc.EMR_ClinicViews where c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();
                }
            }
            catch (SqlException sqlEx)
            {
                // Log detailed SQL Exception information
                string errorMessage = $"SQL Error occurred. Message: {sqlEx.Message}, " +
                                      $"Number: {sqlEx.Number}, " +
                                      $"State: {sqlEx.State}, " +
                                      $"Procedure: {sqlEx.Procedure}, " +
                                      $"LineNumber: {sqlEx.LineNumber}, " +
                                      $"StackTrace: {sqlEx.StackTrace}";
                throw new Exception("A database error occurred. See inner exception for details.", sqlEx);
            }
            catch (Exception ex)
            {
                string errorMessage = $"General Error occurred. Message: {ex.Message}, " +
                                      $"StackTrace: {ex.StackTrace}, " +
                                      $"InnerException: {ex.InnerException?.Message}";
                throw new Exception("An unexpected error occurred. See inner exception for details.", ex);
            }
        }
        public static string DeleteClinic(string clinic_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";

                EMR_Clinic schedule = new EMR_Clinic();
                schedule = (from c in dc.EMR_Clinics where c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                Controller_SystemLog.WirteDeleteLog(clinic_id, user_id, "Clinic Invoice- " + schedule.ClinicVoucherNo);
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<EMR_ClinicItem> items = (from c in dc.EMR_ClinicItems where c.ClinicVoucherID == schedule.ClinicVoucherID select c).ToList();
                foreach (EMR_ClinicItem item in items)
                {
                    dc.EMR_ClinicItems.DeleteOnSubmit(item);
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                    //Expire Feature
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(item.ClinicVoucherItemID, RequestID);
                }              
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveClinic(string clinic_id
            , string user_id
            , string patient_id
            , string start_on
            , string status
            ,  string totalcost
            ,  string Payment
            , string Remain
            , string RequestID, 
            string location_id,
            string remark,
            string deposit,
            string visit_id,
            string staffBy_id,
          string use_deposit,
          string use_clinicFee,
          string tax_amount,
          string tax_percent,
           string disc_amount,
          string disc_percent)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_INVDataContext dc_inv = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_Clinic the_record = new EMR_Clinic();
                EMR_Clinic check_name = new EMR_Clinic();

                if (clinic_id == "" || clinic_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Clinic()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            ClinicVoucherID = Guid.NewGuid().ToString(),
                            ClinicVoucherNo = Controller_RunningNo.GetNewRunningCode("Clinic", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Clinics.InsertOnSubmit(the_record);
                        clinic_id = the_record.ClinicVoucherID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Clinics where c.ClinicVoucherID == clinic_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }
                if (status == "Completed")
                {
                    //EMR_ClinicItem item = (from c in dc.EMR_ClinicItems where c.ClinicVoucherID == clinic_id && c.Active == true select c).FirstOrDefault();
                    //if (item == null)
                    //{
                    //    throw new Exception("You can't complete invoice without products.");
                    //}
                    string NoStock = "";
                    string NoExpire = "";
                    bool isnotStockExit = false;
                    List<EMR_ClinicItemView> the_DO_items = (from c in dc.EMR_ClinicItemViews where c.ClinicVoucherID == the_record.ClinicVoucherID  && c.Active==true select c).ToList();
                    foreach(EMR_ClinicItemView the_DO_item in the_DO_items)
                    {
                        if (the_DO_item.isStockCount == false)
                        {
                          
                            INV_Stock_Flow_Summary_By_ItemResult ruselt = dc_inv.INV_Stock_Flow_Summary_By_Item(the_record.VoucherDate, the_record.VoucherDate, the_DO_item.ItemID, location_id, "").FirstOrDefault();
                            if(ruselt.Closing>= the_DO_item.TotalQty)
                            {
                                if (the_DO_item.isCheckExpire==true && the_DO_item.ItemExpireSave=="")
                                {
                                    NoExpire= ruselt.ItemName;
                                    isnotStockExit = true;

                                }
                            }
                            else
                            {
                                NoStock += ruselt.ItemName;
                                isnotStockExit = true;

                            }


                        }
                        
                    }
                    if (isnotStockExit == true)
                    {
                        if (NoStock != "")
                        {
                            NoStock += " are not enough in current Location .";
                        }
                        if (NoExpire != "")
                        {
                            NoExpire += "item are need to choose Expire Information";
                        }
                        return "Error~" + NoStock + "<br>" + NoExpire;
                    }
               
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                DateTime starton = DateTime.Today;
                DateTime.TryParseExact(start_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out starton);
                the_record.VoucherDate = starton;
                the_record.VoucherStatus = status;
        
                the_record.PatientID = patient_id;
                the_record.LocationID = location_id;
                the_record.VisitID = visit_id;
                decimal.TryParse(tax_amount, out decimal tax);
                the_record.TaxAmount = tax;
                decimal.TryParse(tax_percent, out decimal tax_per);
                the_record.TaxPercent = tax_per;
                decimal.TryParse(disc_amount, out decimal desc);
                the_record.DiscountAmount = desc;
                decimal.TryParse(disc_percent, out decimal desc_per);
                the_record.DiscountPercentage = desc_per;
                decimal.TryParse(Payment, out decimal invoice_payment);
                decimal.TryParse(totalcost, out decimal TotalCost);
                decimal.TryParse(Remain, out decimal remain);
                the_record.PayAmount = invoice_payment;
                the_record.TotalCost = TotalCost;
                the_record.Remain = remain;
                the_record.Remark = remark;
                the_record.IsUseDeposit = string.IsNullOrEmpty(use_deposit) ? false : Convert.ToBoolean(use_deposit);
                decimal.TryParse(deposit, out decimal Deposit);
                the_record.DepositAmount = Deposit;
                if (use_clinicFee.ToLower() == "true")
                {
                    the_record.UseClinicFee = true;

                }
                else
                {
                    the_record.UseClinicFee = false;
                }
                if (staffBy_id == "" || staffBy_id == null)
                {
                    Mst_Operator default_staff = (from c in dc_mst.Mst_Operators where c.UserID == the_record.CreatedBy && c.Active == true select c).FirstOrDefault();
                    if (default_staff != null)
                    {
                        the_record.StaffByID = default_staff.OperatorID;
                    }

                }
                else
                {
                    //Mst_Operator staff = (from c in dc_mst.Mst_Operators where c.Sta == staffBy_id && c.Active == true select c).FirstOrDefault();

                    //if (staff != null)
                    //{
                    the_record.StaffByID = staffBy_id;
                    //}
                }

                //#region Update Stock Move
                //if (status == "Ordered")
                //{
                //    string UpdateStockBalance_result = AddOrderToLocationMove(clinic_id);
                //    if (UpdateStockBalance_result.Split('~')[0] != "Success") throw new Exception(UpdateStockBalance_result.Split('~')[1]);
                //    else
                //    {
                //        the_record.OrderStatus = status;
                //        dc.SubmitChanges();
                //    }


                //} 
                //#endregion

                #region update the log for Brand

                EMR_Clinic log_obj = dc.GetChangeSet().Updates.OfType<EMR_Clinic>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Clinics.GetModifiedMembers(log_obj).ToList(), clinic_id, user_id, "Clinic Invoice-" + the_record.ClinicVoucherNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                else
                {
                    Controller_SystemLog.WirteCreateLog(clinic_id, user_id, "Clinic Invoice- " + the_record.ClinicVoucherNo);
                }
                #endregion
                dc.SubmitChanges();
                if (the_record.VoucherStatus == "Completed")
                {
                    Controllers.Controller_Stock.update_stock_transaction("clinic_sell", the_record.ClinicVoucherID);
                }
                    LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                EMR_Clinic vouncher = (from c in dc.EMR_Clinics where c.ClinicVoucherID == clinic_id select c).FirstOrDefault();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.ClinicVoucherID select c).FirstOrDefault();
                if (vouncher.VoucherStatus == "Completed")
                {
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.ClinicVoucherID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income);
                    }
                    income.ModifiedBy = user_id;
                    income.IncomeStatus = "Approved";
                    income.ModifiedOn = DateTime.Now;
                    income.LastAction = Guid.NewGuid().ToString();
                    income.Amount = vouncher.PayAmount;
                    income.IncomeCode = "CLI";
                    income.IncomeOn = DateTime.Now;
                    income.IncomeNo = vouncher.ClinicVoucherNo;
                    income.CustomerID = the_record.PatientID;
                    income.IncomeSessionID = "b6604448-3f11-4a32-a53a-8bd42ee229ad";
                    dc_fin.SubmitChanges();

                    if (vouncher.IsUseDeposit == true && vouncher.DepositAmount > 0)
                    {
                        Decimal useDeposit = 0;
                        Fin_Deposit Deposit_record = (from c in dc_fin.Fin_Deposits where c.CustomerID == vouncher.PatientID && c.VoucherStatus == "Received" && c.Active == true select c).FirstOrDefault();
                        if ((vouncher.TotalCost-vouncher.PayAmount) < vouncher.DepositAmount)
                        {
                            useDeposit = Convert.ToDecimal((vouncher.TotalCost - vouncher.PayAmount));

                            Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.ClinicVoucherID select c).FirstOrDefault();
                            if (expense == null)
                            {
                                expense = new Fin_Expense()
                                {
                                    CreatedBy = user_id,
                                    CreatedOn = DateTime.Now,
                                    ExpenseID = vouncher.ClinicVoucherID,
                                    Active = true,
                                    SupplierID = "",
                                };
                                dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                            }
                            expense.ModifiedBy = user_id;
                            expense.ExpenseStatus = "Approved";
                            expense.ModifiedOn = DateTime.Now;
                            expense.LastAction = Guid.NewGuid().ToString();
                            expense.Amount = vouncher.DepositAmount - useDeposit;
                            expense.ExpenseCode = "DEP";
                            expense.ExpenseOn = DateTime.Now;
                            expense.ExpenseNo = Deposit_record.DepositVoucherNo;
                            expense.CustomerID = Deposit_record.CustomerID;
                            expense.ExpenseSessionID = "97f885bf-40e5-4d04-b8a0-c5a0d6307a7d";
                            dc_fin.SubmitChanges();
                        }
                        else
                        {
                            useDeposit = Convert.ToDecimal(vouncher.DepositAmount);
                        }
                        Deposit_record.UseAmount = useDeposit;
                        Deposit_record.Remains = Deposit_record.Deposit - useDeposit;
                        Deposit_record.RefNO = vouncher.ClinicVoucherNo;
                        Deposit_record.VoucherStatus = "Completed";
                        dc_fin.SubmitChanges();
                    }

                    dc.SubmitChanges();
                }
             
                return "Success~" + the_record.ClinicVoucherID + "~" + the_record.ClinicVoucherNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }





        //public static string GetAllClinicJSON(string RequestID)
        //{
        //    //Security Check
        //    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
        //    LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
        //    //Get current user info
        //    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
        //    //Add into Query Statment
        //    var Query = (from c in dc.EMR_ClinicViews
        //                 where c.Active == true

        //                 select new EMR_ClinicView
        //                 {
        //                     ClinicVoucherID = c.ClinicVoucherID,
        //                     PatientID = c.PatientID,
        //                     CustomerName = c.CustomerName,
        //                     CustomerCode = c.CustomerCode,
        //                     ClinicVoucherNo = c.ClinicVoucherNo,
        //                     VoucherDate = c.VoucherDate,
        //                     VoucherStatus = c.VoucherStatus,
        //                     LocationName = c.LocationName,
        //                     LocationID = c.LocationID,
        //                     TotalCost = c.TotalCost,
        //                     PayAmount = c.PayAmount,
        //                     Remain = c.Remain
        //                 }).OrderByDescending(c => c.ClinicVoucherNo).ToList();
        //    string return_str = new JavaScriptSerializer().Serialize(Query);
        //    return return_str;
        //}
        public static string GetClinicByVisitID(string visit_id, string RequestID)
        {
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            string ClinicID = "";
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            var the_record = (from c in dc.EMR_ClinicViews where c.VisitID == visit_id && c.Active == true select c).OrderByDescending(x => x.CreatedOn).FirstOrDefault();
            if (the_record != null)
            {
                ClinicID = the_record.ClinicVoucherID;
            }
            return ClinicID;
        }
        public static EMR_ClinicView GetClinicJSONByVisitNo(string RequestID, string visit_id)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();


            //Add into Query Statment
            EMR_ClinicView row = (from c in dc.EMR_ClinicViews
                                  where c.Active == true
                                     && c.VisitID == visit_id

                                select c).OrderByDescending(c => c.CreatedOn).FirstOrDefault();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;

            return row;
        }
        public static string do_single_search(string search_text, string RequestID)
        {

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_ClinicViews
                                        where
                       (
                        c.ClinicVoucherNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.LocationName.Contains(search_text)
                      || c.CustomerCode.Contains(search_text)
                    


                       )
                            && c.Active == true
                                        select c.ClinicVoucherID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string SearchAllInvoiceJSON(string RequestID, string searchText)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<EMR_ClinicView> Query = (from c in dc.EMR_ClinicViews
                                                        where c.Active == true
                                                         && c.VoucherStatus=="Completed"&&(
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.CustomerCode.Contains(searchText)
                                                                     || c.ClinicVoucherNo.Contains(searchText)
                                                                      || c.DoctorName.Contains(searchText)
                                                                      || c.CustomerCode.Contains(searchText)

                                                                )
                                                            )
                                                         )

                                                         select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_ClinicView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ClinicVoucherID = row.ClinicVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.PatientName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.ClinicVoucherNo;
                the_record.InvoiceDate = row.VoucherDate;
                the_record.VoucherStatus = row.VoucherStatus;
        
           
                the_record.TotalCost = row.TotalCost;
      
               
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllClinicJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_ClinicServicesView> ServicePerson = (from c in dc.EMR_ClinicServicesViews where c.Active == true select c).ToList();
            
            var Query = (from c in dc.EMR_ClinicViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.VoucherDate.Value.Date >= from_date_search.Date && c.VoucherDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.VoucherDate.Value.Date == from_date_search.Date)))

                         select c).OrderByDescending(c => c.ClinicVoucherNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.ClinicVoucherID = row.ClinicVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.ClinicVoucherNo = row.ClinicVoucherNo;
                the_record.VoucherDate = row.VoucherDate;
                the_record.Remark = row.Remark;
                if (row.VoucherStatus == "New")
                {
                    the_record.VoucherStatus = " "+row.VoucherStatus;
                }
                else
                {
                    the_record.VoucherStatus = row.VoucherStatus;

                }
             
                the_record.LocationName = row.LocationName;
                the_record.LocationID = row.LocationID;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.VisitNo;
                the_record.TotalCost = row.TotalCost;

                var servicePersonsForVoucher = ServicePerson.Where(sp => sp.ClinicVoucherID == row.ClinicVoucherID);

                // Concatenate ServiceSubCateName values if there are any
                if (servicePersonsForVoucher.Any())
                {
                    the_record.DoctorName = string.Join(", ", servicePersonsForVoucher.Select(sp => sp.ServiceSubCateName));
                }

                //ServicePerson.Select(sp => sp.ServiceSubCateName);
                //the_record.DoctorName = string.Join(", ", );
                //the_record.DoctorName = ServicePerson.ServiceSubCateName;
                the_record.PayAmount = row.PayAmount;
                the_record.Remain = row.Remain;
                the_record.BranchName = row.BranchName;
                the_record.CreatedByCode = row.CreatedByCode;
           
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetInpatientReport(string invoice_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            EMR_ClinicView the_invoice = (from c in dc.EMR_ClinicViews where c.ClinicVoucherID == invoice_id select c).FirstOrDefault();
            EMR_ClinicItemView the_invoice_item = (from c in dc.EMR_ClinicItemViews where c.ClinicVoucherID == invoice_id select c).FirstOrDefault();
            Mst_Customer customer = (from c in dc_master.Mst_Customers where c.CustomerID == the_invoice.PatientID && c.Active == true select c).FirstOrDefault();
            if (the_invoice != null)
            {
                InvoiceReportObject the_result = new InvoiceReportObject
                {
                    CustomerName = the_invoice.CustomerName,
                    CustomerCode = the_invoice.CustomerCode,
                    BranchType = the_invoice.BranchType,
                    BranchAddress = the_invoice.BranchAddress,
                    Date = the_invoice.VoucherDate.Value.ToString("dd/MM/yyyy"),
                    Age = get_age(customer.DOB.Value),


                    //the_result.AddressNo += the_invoice.AddressNo == "" ? " " : (the_invoice.AddressNo + ",");
                    //the_result.AddressNo += the_invoice.Building == "" ? " " : (the_invoice.Building + " Building ,");
                    //the_result.AddressNo += the_invoice.Lane == "" ? " " : (the_invoice.Lane + " Street  ,");
                    //the_result.AddressNo += the_invoice.City == "" ? " " : (the_invoice.City + " City  ,");
                    //the_result.AddressNo += the_invoice.Country == "" ? " " : (the_invoice.Country);
                    InvoiceNo = the_invoice.ClinicVoucherNo,
                    InpatientTotal = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                    OTTotal = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                    //BillingDate = the_invoice.InvoiceDate.Value.ToString("dd/MM/yyyy hh:mm tt"),
                    TotalCost = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                    Discount = "0",
                    Balance = the_invoice.Remain.Value.ToString("#,##0"),
                    salePerson = the_invoice.CreatedByCode,
                    phone = customer.ContactPerson,
                    address = customer.ContactInfo,
                };

                #region Item
                List<EMR_ClinicServicesView> the_service_types = (from c in dc.EMR_ClinicServicesViews
                                                                  where
                                      c.ClinicVoucherID == invoice_id /*&& c.itemGroupType != null*/
                                      && c.Active == true
                                                                    select c).OrderBy(c => c.CreatedOn).ToList();
                int count = 0;
                string set_item = "";
                string item = "";
                string set_item_remark = "";
                decimal Total_serviceAmnt = 0;
                decimal discount_Amt = 0;
                foreach (EMR_ClinicServicesView the_service_type in the_service_types)
                {



                  
                    decimal itemNo = count + 1;
                    
                    if (the_service_type.IsShowInVoucher == true)
                    {
                        Total_serviceAmnt += the_service_type.total.Value;
                        discount_Amt += Convert.ToDecimal(the_service_type.total - the_service_type.Balance);
                        set_item = set_item +
                         "<tr style='border: 1px solid #5c5e5a;height: 20px'><td style='font-size:12px ;text-align:right;padding-right:6px'>" + itemNo +
                          "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:12px;padding-left:6px'>" + the_service_type.ServiceTypeName + " ( Doctor-" + the_service_type.ServiceSubCateName + ")" +
                           "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_service_type.ServicePrice.Value.ToString("#,##0") + "+" + the_service_type.Price.Value.ToString("#,##0") +
                        "</td><td style='border: 1px solid #5c5e5a;text-align:left;font-size:12px;padding-left:6px'>" +
                        "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_service_type.Time +

                        "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 12px;padding-right:6px'>" + the_service_type.total.Value.ToString("#,##0") + "</tr>";
                    }
                    else
                    {
                        set_item = set_item +
                             "<tr style='border: 1px solid #5c5e5a;height: 20px'><td style='font-size:12px ;text-align:right;padding-right:6px'>" + itemNo +
                         "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:12px;padding-left:6px'>"  + "ခွဲစိတ်ခန်းခနှင့် အထွေထွေအသုံးစရိတ်"  +
                             "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_service_type.total.Value.ToString("#,##0") +
                       "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_service_type.Time +

                   "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 12px;padding-right:6px'>" + the_service_type.total.Value.ToString("#,##0") + "</tr>";
                        Total_serviceAmnt += the_service_type.total.Value;
                        discount_Amt += Convert.ToDecimal(the_service_type.total - the_service_type.Balance);
                    }


                    count++;
                     


                }
                //Decimal ItemTotalCost = 0;
                //decimal.TryParse(((from c in dc.EMR_ClinicItems where c.ClinicVoucherID == invoice_id && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);
                //if (ItemTotalCost > 0)
                //{
                //    set_item = set_item + "<td style='text-align:right;padding-right:10px;'>" + Convert.ToDecimal(the_service_types.Count + 1) + "." +
                //                                "</td ><td style=' width: 22%;'>" + "Dressing and accessories use" +
                //                                "</td ><td style=' width: 49%;'>" +

                //                           "</td><td style='text-align:right;padding-right:10px; width: 49%;'>" + ItemTotalCost.ToString("#,##0") + "</tr>";
                //}
                //item = set_item;
                //set_item = "";

                List<EMR_ClinicItemView> the_items = (from c in dc.EMR_ClinicItemViews
                                                      where
                         c.ClinicVoucherID == invoice_id
                         && c.Active == true
                                                      select c).OrderBy(c => c.CreatedOn).ToList();

                decimal totalItemCost = 0;
                               
                foreach (EMR_ClinicItemView the_item in the_items)
                {
                    if(the_items.Count >= 1)
                    {
                        totalItemCost += Convert.ToDecimal(the_item.TotalCost);
                        discount_Amt += the_item.Cost.Value - the_item.TotalCost.Value;
                        set_item = set_item +
                          "<tr style='border: 1px solid #5c5e5a;height: 20px'><td style='font-size:12px ;text-align:right;padding-right:6px'>" + Convert.ToDecimal(count + 1) +
                                             "<td style='border: 1px solid #5c5e5a;text-align:left;font-size:12px;padding-left:6px'>" + the_item.ItemName +
                                                "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_item.Price.Value.ToString("#,##0") +
                                                "</td><td style='border: 1px solid #5c5e5a;text-align:left;font-size:12px;padding-left:6px'>" + the_item.UomLabel +
                                                "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size:12px;padding-right:6px'>" + the_item.Qty.Value.ToString("#,##0") +
                                          "</td><td style='border: 1px solid #5c5e5a;text-align:right;font-size: 12px;padding-right:6px'>" + (the_item.Price * the_item.Qty).Value.ToString("#,##0") + "</tr>";
                        count++;
                    }
                        
                }

                string tota_amtanddisText = "";
                if (discount_Amt>0)
                {
                    tota_amtanddisText = "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> Discount" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + discount_Amt.ToString("#,##0") + "</tr>" +


                          "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> ကျငွေ" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.TotalCost.Value.ToString("#,##0") + "</tr>" ;
                }
                set_item_remark = "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>ဝယ်ပြီးပစ္စည်းငွေပြန်မအမ်းပါ။" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                           "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> စုစုပေါင်းကျငွေ" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + (the_invoice.TotalCost+discount_Amt).Value.ToString("#,##0") + "</tr>" +
                          tota_amtanddisText +



                          "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>၃လ-ကျော်လျှင်တာဝန်မယူပါ" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> ငွေချေပမာဏ" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.PayAmount.Value.ToString("#,##0") + "</tr>" +


                          "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> အကြွေးဆပ်ငွေ" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + 0 + "</tr>" +

                           "<tr style='border-bottom: 1pt dotted  white;height: 20px'><td style='font-size:10px ;padding-left:6px'>" +
                               "<td style='text-align:left;font-size:10px;font-weight:bold'>လက်မှက်.............................." +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:10px;padding-right:6px'>" +
                          "</td><td style='text-align:right;font-size:12px;border: 1px solid #5c5e5a;text-align:right;padding-right:1px'> ကျန်ငွေ" +
                          //"</td><td style='text-align:right;'>" + the_item.Price.Value.ToString("#,##0") +
                          "</td><td style='text-align:right;font-size: 12px;border: 1px solid #5c5e5a;text-align:right;padding-right:6px'>" + the_invoice.Remain.Value.ToString("#,##0") + "</tr>" 
                          



                          ;
                item = set_item;
                set_item = "";
                the_result.Item = "<div class='row'> <table class='table-border invoice-summary'  style='margin-top:10px;width:100%'> <tr style='height: 20px'>  <td style='border: 1px solid #5c5e5a;width:5%;text-align:right;font-size:12px;padding-right:6px'>စဉ်</td> <td style='border: 1px solid #5c5e5a;width:40%;text-align:left;font-size:12px;padding-left:6px'>အမျိုးအမည်</td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:center;font-size:12px;padding-right:6px'>နှုန်း</td ><td style='border: 1px solid #5c5e5a;width:5%;text-align:left;font-size:12px;padding-left:6px'>Unit   </td><td style='border: 1px solid #5c5e5a;width:15%;text-align:right;font-size:12px;padding-right:6px'>Qty   </td><td  style='border: 1px solid #5c5e5a;width:10%;text-align:right;font-size:12px;padding-right:6px'>သင့်ငွေ</td></tr>" +
                       item + set_item_remark+" </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.CustomerName = the_result.CustomerName;
                record.CustomerCode = the_result.CustomerCode;

                record.Date = the_result.Date;
                if (the_result.Age == 102)
                {
                    record.Age = 0;
                }
                else
                {
                    record.Age = the_result.Age;
                }

                record.InvoiceNo = the_result.InvoiceNo;
                record.InpatientTotal = the_result.InpatientTotal;
                record.OTTotal = the_result.OTTotal;
                record.Item = the_result.Item;
                record.TotalCost = the_result.TotalCost;
                record.TotalCostWithoutDiscount = Convert.ToDecimal(the_result.TotalCost)- discount_Amt;
                record.Balance = the_result.Balance;
                record.salePerson = the_result.salePerson;
                record.phone = the_result.phone;
                record.address = the_result.address;
                record.Discount = discount_Amt;
                if (the_result.BranchType == "" || the_result.BranchType == null)
                {
                    the_result.BranchType = HCMst.DefaultAddressType;

                }
                else
                {
                    record.BranchType = the_result.BranchType;
                }
                if (the_result.BranchAddress == "" || the_result.BranchAddress == null)
                {
                    the_result.BranchAddress = HCMst.DefaultAddress;

                }
                else
                {
                    record.BranchAddress = the_result.BranchAddress;
                }


                return record.ToString();
            }
            else
            {
                return "";
            }
        }
        public static int get_age(DateTime dob)
        {
            int age = 0;
            age = DateTime.Now.Subtract(dob).Days;
            age = age / 365;
            return age;
        }
        public class InvoiceReportObject
        {
            public string CustomerName { get; set; }
            public string CustomerCode { get; set; }
            public string Date { get; set; }
            public int Age { get; set; }
            public string InvoiceNo { get; set; }
            public string Item { get; set; }
            public string InpatientTotal { get; set; }
            public string OTTotal { get; set; }
            public string TotalCost { get; set; }
            public string Discount { get; set; }
            public string TotalCostWithoutDiscount { get; set; }
            public string Balance { get; set; }
            public string salePerson { get; set; }
            public string phone { get; set; }
            public string address { get; set; }
            public string BranchAddress { get; set; }
            public string BranchType { get; set; }

        }
    }
}