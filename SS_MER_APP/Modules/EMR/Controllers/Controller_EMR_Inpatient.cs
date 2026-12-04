using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_Inpatient
    {
        static string AccessProgramCode = "EMR";
        /* for get all OT data  */
        public static List<EMR_InPatientView> GetAllInPatient(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InPatientViews
                    where c.Active == true
                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }

        /* for get all OT data  */
        public static string GetAllInPatientJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.EMR_InPatientViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.VoucherDate.Value.Date >= from_date_search.Date && c.VoucherDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.VoucherDate.Value.Date == from_date_search.Date)))


                         select c).OrderByDescending(c => c.InPatientVoucherNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InPatientVoucherID = row.InPatientVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InPatientVoucherNo = row.InPatientVoucherNo;
                the_record.VoucherDate = row.VoucherDate;
                the_record.AdmissionDate = row.AdmissionDate;
                the_record.VoucherStatus = row.VoucherStatus;
                the_record.LocationName = row.LocationName;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.LocationID = row.LocationID;
                the_record.TotalCost = row.TotalCost;
                the_record.BranchName = row.BranchName;
                the_record.StaffByID = row.StaffByID;
                the_record.OperatorName = row.OperatorName;
                the_record.PayAmount = row.PayAmount;
                the_record.Remark = row.Remark;
                if(row.IsUseDeposit==true)
                    the_record.DepositAmount = row.DepositAmount;
                else
                    the_record.DepositAmount = 0;
                the_record.Remain = row.Remain;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one OT data */
        public static EMR_InPatientView GetInpatient(string inpatient_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InPatientViews where c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();
        }

        /* for get one OT data */
        public static EMR_InPatientView GetOTInovice(string ot_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InPatientViews where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
        }
        /* for delete OT*/
        public static string SearchAllInpatientInvoiceJSON(string RequestID, string searchText)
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
            IOrderedEnumerable<EMR_InPatientView> Query = (from c in dc.EMR_InPatientViews
                                                           where c.Active == true && c.VoucherStatus=="Completed"
                                                         && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.CustomerCode.Contains(searchText)
                                                                     || c.InPatientVoucherNo.Contains(searchText)
                                                                      || c.OTVoucherNo.Contains(searchText)
                                                                      || c.Remark.Contains(searchText)

                                                                )
                                                            )
                                                         )

                                                         select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InPatientView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InPatientVoucherID = row.InPatientVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InPatientVoucherNo = row.InPatientVoucherNo;
                the_record.VoucherDate = row.VoucherDate;
                the_record.AdmissionDate = row.AdmissionDate;
                the_record.VoucherStatus = row.VoucherStatus;
                the_record.LocationName = row.LocationName;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.LocationID = row.LocationID;
                the_record.TotalCost = row.TotalCost;

                the_record.PayAmount = row.PayAmount;
                the_record.DepositAmount = row.DepositAmount;
                the_record.Remain = row.Remain;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string DeleteInPatient(string inpatient_id, string user_id, string RequestID)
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

                EMR_InPatient schedule = new EMR_InPatient();
                schedule = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<EMR_InPatientItem> items = (from c in dc.EMR_InPatientItems where c.InPatientVoucherID == schedule.InPatientVoucherID select c).ToList();
                foreach (EMR_InPatientItem item in items)
                {
                    dc.EMR_InPatientItems.DeleteOnSubmit(item);
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                    //Expire Feature
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(item.InPatientItemID, RequestID);
                }
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT*/
        public static string SaveInpatient(
            string inpatient_id
          , string user_id
          , string patient_id
          , string start_on
          , string admission_on
          , string status
          , string totalcost
          , string deposit
          , string Payment
          , string Remain
          , string RequestID,
          string location_id,
          string remark,
          string ot_voucherId,
          string ot_amount,
          string final_amount,
          string staffBy_id,
          string use_deposit,
            string tax_amount,
          string tax_percent,
           string disc_amount,
          string disc_percent)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_InPatient the_record = new EMR_InPatient();
                EMR_InPatient check_name = new EMR_InPatient();

                if (inpatient_id == "" || inpatient_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_InPatient()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            InPatientVoucherID = Guid.NewGuid().ToString(),
                            InPatientVoucherNo = Controller_RunningNo.GetNewRunningCode("InPatient", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_InPatients.InsertOnSubmit(the_record);
                        inpatient_id = the_record.InPatientVoucherID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.PatientID = patient_id;
                DateTime starton = DateTime.Today;
                DateTime.TryParseExact(start_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out starton);
                the_record.VoucherDate = starton;

                DateTime admissionon = DateTime.Today;
                DateTime.TryParseExact(admission_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out admissionon);
                the_record.AdmissionDate = admissionon;
                the_record.VoucherStatus = status;
                if(the_record.VoucherStatus == "Completed")
                {
                    //List<EMR_InPatientItem> items = (from c in dc.EMR_InPatientItems where c.Active == true && c.InPatientVoucherID == the_record.InPatientVoucherID select c).ToList();
                    //if (items.Count == 0)
                    //{
                    //    throw new Exception("You can't complete invoice without products.");
                    //}
                }
                the_record.PatientID = patient_id;
                the_record.LocationID = location_id;

                decimal.TryParse(Payment, out decimal invoice_payment);
                decimal.TryParse(totalcost, out decimal TotalCost);
                decimal.TryParse(deposit, out decimal Deposit);
                decimal.TryParse(Remain, out decimal remain);
                decimal.TryParse(ot_amount, out decimal OT_Amount);
                decimal.TryParse(final_amount, out decimal Final_Amount);
                the_record.PayAmount = invoice_payment;
                the_record.OTAmount = OT_Amount;
                the_record.FinalAmount = Final_Amount;
                the_record.TotalCost = TotalCost;
                the_record.DepositAmount = Deposit;
                the_record.Remain = remain;
                the_record.OTVoucherID = ot_voucherId;
                the_record.IsUseDeposit = string.IsNullOrEmpty(use_deposit) ? false : Convert.ToBoolean(use_deposit);
                decimal.TryParse(tax_amount, out decimal tax);
                the_record.TaxAmount = tax;
                decimal.TryParse(tax_percent, out decimal tax_per);
                the_record.TaxPercent = tax_per;
                decimal.TryParse(disc_amount, out decimal desc);
                the_record.DiscountAmount = desc;
                decimal.TryParse(disc_percent, out decimal desc_per);
                the_record.DiscountPercent = desc_per;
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
                the_record.Remark = remark;

                #region update the log for OT

                EMR_InPatient log_obj = dc.GetChangeSet().Updates.OfType<EMR_InPatient>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_InPatients.GetModifiedMembers(log_obj).ToList(), inpatient_id, user_id, "InPatient Invoice- " + the_record.InPatientVoucherNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                EMR_InPatient vouncher = (from c in dc.EMR_InPatients where c.InPatientVoucherID == inpatient_id select c).FirstOrDefault();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.InPatientVoucherID select c).FirstOrDefault();
                if (vouncher.VoucherStatus == "Completed")
                {

                    if (vouncher.PayAmount > 0)
                    {
                        if (income == null)
                        {
                            income = new Fin_Income()
                            {
                                CreatedBy = user_id,
                                CreatedOn = DateTime.Now,
                                IncomeID = vouncher.InPatientVoucherID,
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
                        income.IncomeCode = "INP";
                        income.IncomeOn = DateTime.Now;
                        income.IncomeNo = vouncher.InPatientVoucherNo;
                        income.CustomerID = the_record.PatientID;
                        income.IncomeSessionID = "0754c456-1e32-4e17-a32c-79605a1a9da9";
                        dc_fin.SubmitChanges();

                    }
               

                    if (vouncher.IsUseDeposit == true && vouncher.DepositAmount>0)
                    {
                        Decimal useDeposit = 0;
                        Fin_Deposit Deposit_record = (from c in dc_fin.Fin_Deposits where c.CustomerID == vouncher.PatientID && c.VoucherStatus == "Received" && c.Active == true select c).FirstOrDefault();
                        if (vouncher.FinalAmount < vouncher.DepositAmount)
                        {
                            useDeposit =Convert.ToDecimal( vouncher.FinalAmount);
                           
                            Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.InPatientVoucherID select c).FirstOrDefault();
                            if (expense == null)
                            {
                                expense = new Fin_Expense()
                                {
                                    CreatedBy = user_id,
                                    CreatedOn = DateTime.Now,
                                    ExpenseID = vouncher.InPatientVoucherID,
                                    Active = true,
                                    SupplierID = "",
                                };
                                dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                            }
                            expense.ModifiedBy = user_id;
                            expense.ExpenseStatus = "Approved";
                            expense.ModifiedOn = DateTime.Now;
                            expense.LastAction = Guid.NewGuid().ToString();
                            expense.Amount = vouncher.DepositAmount-useDeposit;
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
                        Deposit_record.RefNO = vouncher.InPatientVoucherNo;
                        Deposit_record.VoucherStatus = "Completed";
                        dc_fin.SubmitChanges();
                    }
                    if(vouncher.OTVoucherID!=null && vouncher.OTVoucherID != "") {
                        EMR_OT OT_voucher = (from c in dc.EMR_OTs where c.OTVoucherID == vouncher.OTVoucherID && c.Active==true select c).FirstOrDefault();
                        if (OT_voucher != null)
                        {
                            OT_voucher.InPatientPayAmount = OT_voucher.Remain;
                            OT_voucher.Remain = 0;
                        }
                    }


                    dc.SubmitChanges();
                }

                return "Success~" + the_record.InPatientVoucherID + "~" + the_record.InPatientVoucherNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string do_single_search(string search_text, string RequestID)
        {

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_InPatientViews
                                        where
                       (
                        c.InPatientVoucherNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.LocationName.Contains(search_text)
                      || c.CustomerCode.Contains(search_text)



                       )
                            && c.Active == true
                                        select c.InPatientVoucherID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string GetInpatientReport(string invoice_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            EMR_InPatientView the_invoice = (from c in dc.EMR_InPatientViews where c.InPatientVoucherID == invoice_id select c).FirstOrDefault();
            Mst_Customer customer =(from c in dc_master.Mst_Customers where c.CustomerID==the_invoice.PatientID && c.Active==true select c).FirstOrDefault();
            Fin_Deposit deposit = (from c in dc_fin.Fin_Deposits where c.CustomerID == the_invoice.PatientID && the_invoice.DepositAmount > 0 && c.Active == true && c.VoucherStatus != "New" orderby c.CreatedOn descending select c).FirstOrDefault();
            var dep_date="";
            if (deposit!=null)
            { dep_date = deposit.depositDate.Value.ToString("dd/MM/yyyy"); }
            if (the_invoice != null)
            {
                InvoiceReportObject the_result = new InvoiceReportObject
                {
                    CustomerName = the_invoice.CustomerName,
                    CustomerCode = the_invoice.CustomerCode,
                    BranchType = the_invoice.BranchType,
                    BranchAddress = the_invoice.BranchAddress,
                    Date = the_invoice.VoucherDate.Value.ToString("dd/MM/yyyy"),
                    AdmissionDate = the_invoice.AdmissionDate.Value.ToString("dd/MM/yyyy"),
                    DepositDate = the_invoice.depositDate==null? dep_date: the_invoice.depositDate.Value.ToString("dd/MM/yyyy"),
                    Age = get_age(customer.DOB.Value),
                    OperationType = the_invoice.OperationType,

                    //the_result.AddressNo += the_invoice.AddressNo == "" ? " " : (the_invoice.AddressNo + ",");
                    //the_result.AddressNo += the_invoice.Building == "" ? " " : (the_invoice.Building + " Building ,");
                    //the_result.AddressNo += the_invoice.Lane == "" ? " " : (the_invoice.Lane + " Street  ,");
                    //the_result.AddressNo += the_invoice.City == "" ? " " : (the_invoice.City + " City  ,");
                    //the_result.AddressNo += the_invoice.Country == "" ? " " : (the_invoice.Country);
                    InvoiceNo = the_invoice.InPatientVoucherNo,
                    InpatientTotal = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                    OTTotal = Convert.ToDecimal(the_invoice.OTAmount).ToString("#,##0"),
                    //BillingDate = the_invoice.InvoiceDate.Value.ToString("dd/MM/yyyy hh:mm tt"),
                    TotalCost = Convert.ToDecimal(the_invoice.TotalCost+ the_invoice.OTAmount).ToString("#,##0"),
                    Discount = the_invoice.DepositAmount.Value.ToString("#,##0"),
                    Balance = the_invoice.Remain.Value.ToString("#,##0"),
                    Saleperson=the_invoice.CreatedByCode,
                };

                if (the_invoice.IsUseDeposit == false)
                {
                    the_result.Discount = "0";
                    the_result.Balance = the_result.TotalCost;
                }
                else
                {
                    the_result.Balance = (the_invoice.TotalCost + the_invoice.OTAmount - the_invoice.DepositAmount).Value.ToString("#,##0");

                }
                #region Item
                List<EMR_InPatientServiceView> the_service_types = (from c in dc.EMR_InPatientServiceViews
                                                where
                  c.InPatientVoucherID == invoice_id /*&& c.itemGroupType != null*/
                  && c.Active == true
                                                select c).OrderBy(c => c.CreatedOn).ToList();
                int count = 0;
                string set_item = "";
                string item = "";
                foreach (EMR_InPatientServiceView the_service_type in the_service_types)
                {


                    
             
                        decimal itemNo = count + 1;
                        set_item = set_item + "<td style='text-align:center;padding-right:10px;font-size:12px;'>" + itemNo + "." +
                              "</td style='font-size:12px;'><td>" + the_service_type.ServiceTypeName +
                              "</td style='font-size:12px;'><td>" + the_service_type.ServiceSubCateName + "("+the_service_type.ServicePrice.Value.ToString("#,##0.####")+ " + " + the_service_type.Price.Value.ToString("#,##0.####") + " )" + " * " + the_service_type.Time +

                         "</td><td style='text-align:right;padding-right:10px;font-size:12px;'>" + the_service_type.Total.Value.ToString("#,##0") + "</tr>";


                    count++;
                    
                

                }
                Decimal ItemTotalCost = 0;
                decimal.TryParse(((from c in dc.EMR_InPatientItems where c.InPatientVoucherID == invoice_id && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);
                if (ItemTotalCost > 0)
                {
                    set_item = set_item + "<td style='text-align:center;padding-right:10px;font-size:12px;'>" + Convert.ToDecimal(the_service_types.Count + 1)  + "." +
                                                "</td><td>" + "Post Ope: Drugs" +
                                                "</td><td>" +

                                           "</td><td style='text-align:right;padding-right:10px;font-size:12px;'>" + ItemTotalCost.ToString("#,##0")+ "</tr>";
                }
                item = set_item;
                set_item = "";
                the_result.Item = "<div class='row'> <table class='table table-bordered invoice-summary' > <thead><tr class='bg-trans-dark'> <th style='text-align:center; width: 6 %;font-size:12px;'>No.</th> <th colspan='2' style='font-size:12px;'>Particular</th><th class='text-right' style='font-size:12px;'>Fee</th></tr> </thead>" +
                    item + " </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.CustomerName = the_result.CustomerName;
                record.CustomerCode = the_result.CustomerCode;
             
                record.Date = the_result.Date;
                record.AdmissionDate = the_result.AdmissionDate;
                record.DepositDate = the_result.DepositDate;
                if(the_result.Age == 102)
                {
                    record.Age =0;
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
                record.Balance = the_result.Balance;
                record.OperationType = the_result.OperationType;
                record.Discount = the_result.Discount;
                record.Saleperson = the_result.Saleperson;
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
            public string OperationType { get; set; }
            public string Date { get; set; }
            public string AdmissionDate { get; set; }
            public string DepositDate { get; set; }
            public int Age { get; set; }
            public string InvoiceNo { get; set; }
            public string Item { get; set; }
            public string InpatientTotal { get; set; }
            public string OTTotal { get; set; }
            public string TotalCost { get; set; }
            public string Discount { get; set; }
            public string Balance { get; set; }
            public string Saleperson { get; set; }
            public string BranchType { get; set; }
            public string BranchAddress { get; set; }
           
        }
    }
}