using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMR_OT
    {
        static string AccessProgramCode = "EMR";
        /* for get all OT data  */
        public static List<EMR_OTView> GetAllOT(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OTViews
                    where c.Active == true
                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }

        /* for get all OT data  */
        public static string GetAllOTJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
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
            var Query = (from c in dc.EMR_OTViews
                         where c.Active == true
                         &&
                            (((search_period == "true" && c.VoucherDate.Value.Date >= from_date_search.Date && c.VoucherDate.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.VoucherDate.Value.Date == from_date_search.Date)))


                         select c).OrderByDescending(c => c.OTVoucherNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.OTVoucherID = row.OTVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.OTVoucherNo = row.OTVoucherNo;
                the_record.VoucherDate = row.VoucherDate;
                the_record.AdmissionDate = row.AdmissionDate;
                the_record.VoucherStatus = row.VoucherStatus;
                the_record.LocationName = row.LocationName;
                the_record.LocationID = row.LocationID;
                the_record.TotalCost = row.TotalCost;
                the_record.CreatedByCode = row.CreatedByCode;

                the_record.PayAmount = row.PayAmount;

                if(row.UseDeposit==true)
                the_record.DepositAmount = row.DepositAmount;
                else
                    the_record.DepositAmount = 0;
                the_record.Remain = row.Remain;
                the_record.UseDeposit = row.UseDeposit;
                the_record.InPatientPayAmount = row.InPatientPayAmount;
                the_record.OperationType = row.OperationType;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one OT data */
        public static EMR_OTView GetOT(string ot_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_OTViews where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete OT*/
        public static string DeleteOT(string ot_id, string user_id, string RequestID)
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

                EMR_OT schedule = new EMR_OT();
                schedule = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                List<EMR_OTItem> items = (from c in dc.EMR_OTItems where c.OTVoucherID == schedule.OTVoucherID select c).ToList();
                foreach (EMR_OTItem item in items)
                {
                    dc.EMR_OTItems.DeleteOnSubmit(item);
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                    //Expire Feature
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(item.OTVoucherItemID, RequestID);
                }
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save OT*/
        public static string SaveOT(string ot_id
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
          string use_deposit,
          string deposit_id,
          string inPatient_amt,
          string ot_type,
          string remark)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                EMR_OT the_record = new EMR_OT();
                EMR_OT check_name = new EMR_OT();

                if (ot_id == "" || ot_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_OT()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            OTVoucherID = Guid.NewGuid().ToString(),
                            OTVoucherNo = Controller_RunningNo.GetNewRunningCode("OT", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_OTs.InsertOnSubmit(the_record);
                        ot_id = the_record.OTVoucherID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id select c).FirstOrDefault();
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

                the_record.PatientID = patient_id;
                the_record.LocationID = location_id;
                the_record.DepositID = deposit_id;

                decimal.TryParse(Payment, out decimal invoice_payment);
                decimal.TryParse(totalcost, out decimal TotalCost);
                decimal.TryParse(deposit, out decimal Deposit);
                decimal.TryParse(Remain, out decimal remain);
                decimal.TryParse(inPatient_amt, out decimal in_amt);
                the_record.PayAmount = invoice_payment;
                the_record.TotalCost = TotalCost;
                the_record.DepositAmount = Deposit;
                the_record.Remain = remain;
                the_record.InPatientPayAmount = in_amt;
                the_record.OperationType = ot_type;
                the_record.Remark = remark;
                the_record.UseDeposit = string.IsNullOrEmpty(use_deposit) ? false : Convert.ToBoolean(use_deposit);

                #region update the log for OT

                EMR_OT log_obj = dc.GetChangeSet().Updates.OfType<EMR_OT>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_OTs.GetModifiedMembers(log_obj).ToList(), ot_id, user_id, "EMR OT- " + the_record.OTVoucherNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                EMR_OT vouncher = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id select c).FirstOrDefault();              
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.OTVoucherID select c).FirstOrDefault();

                if (status == "Completed")
                {
                    #region Update income
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.OTVoucherID,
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
                    income.IncomeNo = vouncher.OTVoucherNo;
                    income.CustomerID = the_record.PatientID;
                    income.IncomeSessionID = "00df289b-7a71-415d-a7e9-768505cc8efe";
                    dc_fin.SubmitChanges();
                    dc.SubmitChanges();
                    #endregion
                    EMR_OT vouncher_deposit = (from c in dc.EMR_OTs where c.OTVoucherID == ot_id && c.UseDeposit == true select c).FirstOrDefault();
                    if (vouncher_deposit != null)
                    {
                        Fin_Deposit Deposit_record = (from c in dc_fin.Fin_Deposits where c.CustomerID == vouncher_deposit.PatientID && c.VoucherStatus == "Received" && c.Active==true select c).FirstOrDefault();
                        if (Deposit_record != null)
                        {
                            var check = vouncher_deposit.TotalCost;
                            if (check >= Deposit_record.Deposit)
                            {
                                Deposit_record.UseAmount = Deposit_record.Deposit;
                                Deposit_record.Remains = 0;
                                Deposit_record.VoucherStatus = "Completed";
                            }
                            else
                            {
                                Deposit_record.UseAmount = check;
                                Deposit_record.Remains = Deposit_record.Deposit - check;
                                Deposit_record.VoucherStatus = "Completed";

                                Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.OTVoucherID select c).FirstOrDefault();
                                if (expense == null)
                                {
                                    expense = new Fin_Expense()
                                    {
                                        CreatedBy = user_id,
                                        CreatedOn = DateTime.Now,
                                        ExpenseID = vouncher.OTVoucherID,
                                        Active = true,
                                        SupplierID = "",
                                    };
                                    dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                                }
                                expense.ModifiedBy = user_id;
                                expense.ExpenseStatus = "Approved";
                                expense.ModifiedOn = DateTime.Now;
                                expense.LastAction = Guid.NewGuid().ToString();
                                expense.Amount = Deposit_record.Deposit - check;
                                expense.ExpenseCode = "DEP";
                                expense.ExpenseOn = DateTime.Now;
                                expense.ExpenseNo = Deposit_record.DepositVoucherNo;
                                expense.CustomerID = Deposit_record.CustomerID;
                                expense.ExpenseSessionID = "97f885bf-40e5-4d04-b8a0-c5a0d6307a7d";
                                dc_fin.SubmitChanges();
                            }
                            Deposit_record.RefNO = vouncher_deposit.OTVoucherNo;
                            dc_fin.SubmitChanges();


                        }
                    }
                }

                return "Success~" + the_record.OTVoucherID + "~" + the_record.OTVoucherNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SearchAllOTInvoiceJSON(string RequestID, string searchText)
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
            IOrderedEnumerable<EMR_OTView> Query = (from c in dc.EMR_OTViews
                                                    where c.Active == true && c.VoucherStatus == "Completed"
                                                         && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.CustomerCode.Contains(searchText)
                                                                     || c.OTVoucherNo.Contains(searchText)
                                                                      || c.OTVoucherNo.Contains(searchText)
                                                                      || c.Remark.Contains(searchText)

                                                                )
                                                            )
                                                         )

                                                           select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_OTView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.OTVoucherID = row.OTVoucherID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.OTVoucherNo = row.OTVoucherNo;
                the_record.OperationType = row.OperationType;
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

        public static string do_single_search(string search_text, string RequestID)
        {

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_OTViews
                                        where
                       (
                        c.OTVoucherNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.LocationName.Contains(search_text)
                      || c.CustomerCode.Contains(search_text)



                       )
                            && c.Active == true
                                        select c.OTVoucherID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }

        public static string GetOTFormReport(string invoice_id)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            EMR_OTView the_invoice = (from c in dc.EMR_OTViews where c.OTVoucherID == invoice_id select c).FirstOrDefault();
            Mst_Customer customer = (from c in dc_master.Mst_Customers where c.CustomerID == the_invoice.PatientID && c.Active == true select c).FirstOrDefault();
            Fin_Deposit deposit = (from c in dc_fin.Fin_Deposits where c.CustomerID == the_invoice.PatientID && the_invoice.DepositAmount>0 && c.Active == true && c.VoucherStatus != "New" orderby c.CreatedOn descending select c).FirstOrDefault();
            var dep_date = "";
            if (deposit != null)
            { dep_date = deposit.depositDate.Value.ToString("dd/MM/yyyy"); }
            if (the_invoice != null)
            {
                InvoiceReportObject the_result = new InvoiceReportObject
                {
                    CustomerName = the_invoice.CustomerName,
                    CustomerCode = the_invoice.CustomerCode,
                    SalePerson = the_invoice.CreatedByCode,
                    Date = the_invoice.VoucherDate.Value.ToString("dd/MM/yyyy"),
                    AdmissionDate = the_invoice.AdmissionDate.Value.ToString("dd/MM/yyyy"),
                    DepositDate = the_invoice.depositDate==null? dep_date : the_invoice.depositDate.Value.ToString("dd/MM/yyyy"),
                    Age = get_age(customer.DOB.Value),
                    InvoiceNo = the_invoice.OTVoucherNo,
                    OperationType = the_invoice.OperationType,
                    OTTotal = Convert.ToDecimal(the_invoice.TotalCost).ToString("#,##0"),
                    //BillingDate = the_invoice.InvoiceDate.Value.ToString("dd/MM/yyyy hh:mm tt"),
                    DepositAmount = Convert.ToDecimal(the_invoice.DepositAmount).ToString("#,##0"),
                    UseDeposit = Convert.ToBoolean(the_invoice.UseDeposit),
                    Balance = the_invoice.PayAmount.Value.ToString("#,##0"),
                    Refund = Convert.ToDecimal(the_invoice.DepositAmount + the_invoice.InPatientPayAmount - the_invoice.TotalCost).ToString("#,##0"),
                };

                #region Item
                List<EMR_OTServicesView> the_service_types = (from c in dc.EMR_OTServicesViews
                                                              where
                                      c.OTVoucherID == invoice_id /*&& c.itemGroupType != null*/
                                      && c.Active == true
                                                                    select c).OrderBy(c => c.CreatedOn).ToList();
                int count = 0;
                string set_item = "";
                string item = "";
                foreach (EMR_OTServicesView the_service_type in the_service_types)
                {




                    decimal itemNo = count + 1;
                    set_item = set_item + "<td style='text-align:center;padding-right:10px;'>" + itemNo + "." +
                          "</td><td>" + the_service_type.ServiceTypeName +
                          "</td><td>" + the_service_type.ServiceSubCateName + "(" + the_service_type.Price.Value.ToString("#,##0.####") + " * " + the_service_type.Time + " )" +

                     "</td><td style='text-align:right;padding-right:10px;'>" + the_service_type.Total.Value.ToString("#,##0") + "</tr>";


                    count++;



                }
                Decimal ItemTotalCost = 0;
                decimal.TryParse(((from c in dc.EMR_OTItems where c.OTVoucherID == invoice_id && c.Active == true select c.TotalCost).Sum()).ToString(), out ItemTotalCost);
                if (ItemTotalCost > 0)
                {
                    set_item = set_item + "<td style='text-align:center;padding-right:10px;'>" + Convert.ToDecimal(the_service_types.Count + 1 )+ "." +
                                                "</td><td>" + "Drugs used in OT" +
                                                "</td><td>" +

                                           "</td><td style='text-align:right;padding-right:10px;'>" + ItemTotalCost.ToString("#,##0") + "</tr>";
                }
                item = set_item;
                set_item = "";
                the_result.Item = "<div class='row'> <table class='table table-bordered invoice-summary' > <thead><tr class='bg-trans-dark'> <th style='text-align:center; width: 6 %;'>No.</th> <th colspan='2'>Particular</th><th class='text-right'>Fee</th></tr> </thead>" +
                    item + " </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.CustomerName = the_result.CustomerName;
                record.CustomerCode = the_result.CustomerCode;
                record.SalePerson = the_result.SalePerson;

                if (the_result.Age == 102)
                {
                    record.Age = 0;
                }
                else
                {
                    record.Age = the_result.Age;
                }

                record.InvoiceNo = the_result.InvoiceNo;
                record.AdmissionDate = the_result.AdmissionDate;
                record.Date = the_result.Date;
                record.DepositDate = the_result.DepositDate;
                record.OperationType = the_result.OperationType;
                record.OTTotal = the_result.OTTotal;
                record.Item = the_result.Item;
                record.DepositAmount = the_result.DepositAmount;
                record.UseDeposit = the_result.UseDeposit;
                record.Balance = the_result.Balance;
                record.Refund = the_result.Refund;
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
            public string SalePerson { get; set; }
            public string OperationType { get; set; }
            public string Date { get; set; }
            public string AdmissionDate { get; set; }
            public string DepositDate { get; set; }
            public int Age { get; set; }
            public string InvoiceNo { get; set; }
            public string Item { get; set; }
            public string OTTotal { get; set; }
            public string DepositAmount { get; set; }
            public bool UseDeposit { get; set; }
            public string Balance { get; set; }
            public string Refund { get; set; }
        }
    }
}