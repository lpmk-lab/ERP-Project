using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;
using System.Web.Script.Serialization;
using System.IO;
using System.Data.SqlClient;
using System.Drawing;
using QRCoder;
namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_EMRInvoice
    {
        private static readonly string AccessProgramCode = "EMR";
        public static List<EMR_InvoiceView> GetAllInvoice(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InvoiceViews
                    where c.Active == true

                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }
        public static EMR_InvoiceView GetOrderInvoice(string order_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_InvoiceViews where c.VisitID == order_id && c.Active == true select c).FirstOrDefault();
        }
        public static EMR_InvoiceView GetInvoice(string invoice_id, string RequestID)
        {
            try
            {
                // Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
                {
                    throw new Exception("No Access.");
                }
                string successlog = $"GetInvoice-InvoiceID: {invoice_id} - Success Message ";
                LogError(successlog);

                using (LINQ_BillingDataContext dc = new LINQ_BillingDataContext())
                {
                    return (from c in dc.EMR_InvoiceViews
                            where c.InvoiceID == invoice_id && c.Active == true
                            select c).FirstOrDefault();
                }
            }
            catch (SqlException sqlEx)
            {
                string sqlErrorMessage = $"GetInvoice-InvoiceID: {invoice_id} - SQL Error occurred. Message: {sqlEx.Message}, " +
                                         $"Number: {sqlEx.Number}, " +
                                         $"State: {sqlEx.State}, " +
                                         $"Procedure: {sqlEx.Procedure}, " +
                                         $"LineNumber: {sqlEx.LineNumber}, " +
                                         $"StackTrace: {sqlEx.StackTrace}";
                LogError(sqlErrorMessage);
                throw new Exception("A database error occurred. See inner exception for details.", sqlEx);
            }
            catch (TimeoutException timeoutex)
            {
                string timeouterrormessage = $"GetInvoice-InvoiceID: {invoice_id} - TimeoutException occurred. Message: {timeoutex.Message}, StackTrace: {timeoutex.StackTrace}";

                LogError(timeouterrormessage);

                throw new Exception("The operation timed out. Please try again later.", timeoutex);
            }
            catch (InvalidOperationException invalidex)
            {
                string errorMessage = $"GetInvoice-InvoiceID: {invoice_id} - InvalidOperationException occurred. Message: {invalidex.Message}, StackTrace: {invalidex.StackTrace}";

                LogError(errorMessage);

                throw new Exception("An invalid operation was attempted. Please check the request.", invalidex);
            }
            catch (OutOfMemoryException outofmemoryex)
            {
                string errorMessage = $"GetInvoice-InvoiceID: {invoice_id} - OutOfMemoryException occurred. Message: {outofmemoryex.Message}, StackTrace: {outofmemoryex.StackTrace}";

                LogError(errorMessage);

                throw new Exception("The system has run out of memory. Please try again later.", outofmemoryex);
            }
            catch (OperationCanceledException opcancelex)
            {
                string errorMessage = $"GetInvoice-InvoiceID: {invoice_id} - OperationCanceledException occurred. Message: {opcancelex.Message}, StackTrace: {opcancelex.StackTrace}";

                LogError(errorMessage);
                return null;
            }
            catch (Exception ex)
            {
                string generalErrorMessage = $"GetInvoice-InvoiceID: {invoice_id} - General Error occurred. Message: {ex.Message}, " +
                                             $"StackTrace: {ex.StackTrace}, " +
                                             $"InnerException: {ex.InnerException?.Message}";
                LogError(generalErrorMessage);
                throw new Exception("An unexpected error occurred. See inner exception for details.", ex);
            }
        }

        public static void LogError(string message)
        {
            try
            {
                string logFilePath = @"C:\STDLogs\ErrorLog.txt";
                string logMessage = $"{DateTime.Now:yyyy-MM-dd HH:mm:ss} - {message}";
                string directoryPath = Path.GetDirectoryName(logFilePath);
                if (!Directory.Exists(directoryPath))
                {
                    Directory.CreateDirectory(directoryPath);
                }
                File.AppendAllText(logFilePath, logMessage + Environment.NewLine);
            }
            catch (Exception logEx)
            {
                Console.WriteLine($"Error while logging: {logEx.Message}");
            }
        }
        public static string DeleteInvoice(string invoice_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return "Permission : You don't have permission to delete this record";
                }

                EMR_Invoice schedule = new EMR_Invoice();
                schedule = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                List<EMR_InvoiceItem> items = (from c in dc.EMR_InvoiceItems where c.InvoiceID == schedule.InvoiceID select c).ToList();
                foreach (EMR_InvoiceItem item in items)
                {
                    dc.EMR_InvoiceItems.DeleteOnSubmit(item);
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);

                    //Expire Feature
                    Controllers.Controller_INVExpireDate.DeleteExpireOut(item.InvoiceItemID, RequestID);
                }

                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == invoice_id && c.Active == true select c).FirstOrDefault();
                {
                    if (income != null)
                    {
                        dc_fin.Fin_Incomes.DeleteOnSubmit(income);
                        dc_fin.SubmitChanges(ConflictMode.ContinueOnConflict);
                    }
                }
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveInvoice(
            string invoice_id,
            string user_id,
            string invoice_no,
            string visit_id,
            string patient_id,
            string invoice_on,
            string status,
            string payment,
            string total_cost,
            string disc_per,
            string disc,
            string balance,
            string other1,
            string other1_amount,
            string other2,
            string other2_amount,
            string remark,
            string currency,
            string location_id,
            string prepaid,
            string doctor_id,
            string doctor_per,
            string doctor_amt,
            string tech_id,
            string tech_per,
            string tech_amt,
            string radio_id,
            string radio_per,
            string radio_amt,
            string voucher_type,
            string creditpaid,
            string due_date,
            string patient_sub_name,
            string RequestID,
            string patient_age,
            string tax,
            string tax_percent,
            string balance_item,
            string staffBy_id,
            string use_clinicFee)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_Invoice the_record = new EMR_Invoice();
                EMR_Invoice check_name = new EMR_Invoice();

                if (invoice_id == "" || invoice_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        throw new Exception("No Access.");
                    }

                    {
                            the_record = new EMR_Invoice()
                            {
                                CreatedBy = user_id,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                TotalCost = 0,
                                InvoicePayment = 0,
                                Balance = 0,
                                InvoiceID = Guid.NewGuid().ToString(),
                                InvoiceNo = Controller_RunningNo.GetNewRunningCode("LabInvoiceNo", user_id),
                                LastAction = Guid.NewGuid().ToString(),
                                TotalCostBelongToDoctorIncentive = 0,
                                LuckDrawAmount = 0

                            };
                            dc.EMR_Invoices.InsertOnSubmit(the_record);
                            invoice_id = the_record.InvoiceID;
                        
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        throw new Exception("No Access.");
                    }

                    the_record = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;

                the_record.PatientID = patient_id;
                the_record.PatientSubName = patient_sub_name;
                the_record.DoctorID = doctor_id;
                the_record.TechID = tech_id;
                the_record.radioID = radio_id;
                the_record.VoucherType = voucher_type;
                the_record.VisitID = visit_id;

                DateTime invoice_date = DateTime.Today;
                DateTime.TryParseExact(invoice_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out invoice_date);

                the_record.InvoiceDate = invoice_date;

                DateTime credit_due_date = DateTime.Today;
                DateTime.TryParseExact(due_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out credit_due_date);

                the_record.CreditDueDate = credit_due_date;

                if ((the_record.Status != null && !the_record.Status.Contains("Completed")) || (the_record.Status == null && status.Contains("Completed")))
                {
                    if (status.Contains("Completed"))
                    {
                        the_record.LastAction = Guid.NewGuid().ToString() + "~" + DateTime.Now.ToString("dd/MM/yyyy hh:mm tt");
                    }
                    else
                    {
                        the_record.LastAction = Guid.NewGuid().ToString();
                    }
                }
                the_record.Status = status;
                if(the_record.Status== "Completed")
                {
                    List<EMR_InvoiceItem> items = (from c in dc.EMR_InvoiceItems where c.Active == true && c.InvoiceID == the_record.InvoiceID select c).ToList();
                    if (items.Count == 0)
                    {
                        throw new Exception("You can't complete invoice without products.");
                    }
                }
                decimal.TryParse(total_cost, out decimal cost);
                if (the_record.TotalCost == 0)
                {

                    the_record.TotalCost = cost;
                }
                decimal.TryParse(payment, out decimal invoice_payment);
                if (the_record.InvoicePayment == 0)
                {

                    the_record.InvoicePayment = invoice_payment;
                }


                decimal.TryParse(disc_per, out decimal disc_percent);
                the_record.DiscountPercent = disc_percent;

                decimal.TryParse(disc, out decimal disc_amount);
                the_record.TotalDiscount = disc_amount;
                decimal.TryParse(prepaid, out decimal Prepaid);
                the_record.Prepaid = Prepaid;
                decimal.TryParse(doctor_per, out decimal doct_per);
                the_record.DoctorPercent = doct_per;
                decimal.TryParse(doctor_amt, out decimal doct_amt);
                the_record.DoctorAmount = doct_amt;
                decimal.TryParse(tech_per, out decimal te_per);
                the_record.TechPercent = te_per;
                decimal.TryParse(tech_amt, out decimal te_amt);
                the_record.TechAmount = te_amt;
                decimal.TryParse(radio_per, out decimal rdo_per);
                the_record.radioPercent = rdo_per;
                decimal.TryParse(radio_amt, out decimal rdo_amt);
                the_record.radioAmount = rdo_amt;
                decimal.TryParse(creditpaid, out decimal credit_paid);
                the_record.CreditReceivedAmount = credit_paid;
                the_record.PatientAge = patient_age;
                the_record.Other1Remark = other1;


                decimal.TryParse(other1_amount, out decimal other_1);
                the_record.Other1Amount = other_1;

                the_record.Other2Remark = other2;

                decimal.TryParse(other2_amount, out decimal other_2);
                the_record.Other2Amount = other_2;

                the_record.Remark = remark;
                the_record.CurrencyExchangeID = currency;
                the_record.LocationID = location_id;
                the_record.StaffByID = staffBy_id;
                decimal.TryParse(tax, out decimal tax_amt);
                the_record.TaxAmount = tax_amt;
                decimal.TryParse(tax_percent, out decimal tax_per);
                the_record.TaxPercent = tax_per;
            


                decimal.TryParse(balance_item, out decimal balanceitem);
                the_record.BalanceBeforePaid = Convert.ToDecimal(balanceitem);

                the_record.Balance = the_record.TotalCost - the_record.InvoicePayment - disc_amount - Prepaid + the_record.TaxAmount + the_record.Other1Amount + the_record.Other2Amount ;

                if (the_record.Balance < 0)
                {
                    the_record.Balance = 0;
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
                        the_record.StaffByID =staffBy_id;
                    //}
                }

               
               // staff.OperatorName = staffName;
                #region update the log for Brand

                EMR_Invoice log_obj = dc.GetChangeSet().Updates.OfType<EMR_Invoice>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Invoices.GetModifiedMembers(log_obj).ToList(), invoice_id, user_id, "Invoice Voucher- " + the_record.InvoiceNo) == false)
                    {
                        //Error fail to log.
                    }
                }
        
                #endregion
                dc.SubmitChanges();
                if (the_record.Status == "Completed" && voucher_type== "pharmacy")
                {
                    Controllers.Controller_Stock.update_stock_transaction("stock_sell", the_record.InvoiceID);
                }else if(the_record.Status == "Completed" && voucher_type == "glasses")
                {
                    Controllers.Controller_Stock.update_stock_transaction("lab_sell", the_record.InvoiceID);
                }

                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                EMR_Invoice vouncher = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id select c).FirstOrDefault();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.InvoiceID select c).FirstOrDefault();
                if (vouncher.Status == "Completed" && vouncher.InvoicePayment>0)
                {
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.InvoiceID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income);
                    }
                    income.ModifiedBy = user_id;
                    income.IncomeStatus = "Approved";
                    income.ModifiedOn = DateTime.Now;
                    income.LastAction = Guid.NewGuid().ToString();
                    income.Amount = vouncher.InvoicePayment;
                    income.IncomeCode = "INV";
                    income.IncomeOn = DateTime.Now;
                    income.IncomeNo = vouncher.InvoiceNo;
                    income.CustomerID = the_record.PatientID;
                    income.IncomeSessionID = "e98d461d-db2e-47ac-af64-f4b7790bbed3";
                    dc_fin.SubmitChanges();

                    EMR_Order order = (from c in dc.EMR_Orders where c.PatientID == patient_id && c.OrderStatus != "Completed" && c.Active == true select c).FirstOrDefault();
                    if (order != null)
                    {
                        order.OrderStatus = "Completed";
                    }

                    dc.SubmitChanges();
                }
                if (vouncher?.Status == "Completed" && vouncher.LuckDrawAmount > 0)
                {
                    decimal CreditCount = (from c in dc.EMR_InvoiceViews
                                     where c.Active == true && c.Status == "Completed" && c.Balance > 0 && c.PatientID == patient_id
                                     select c).Count();
                    if (CreditCount > 0)
                    {
                         
                        Fin_CreditReceive the_recordcrd = new Fin_CreditReceive();

                        the_recordcrd = new Fin_CreditReceive()
                            {
                                CreatedBy = RequestID,
                                CreatedOn = DateTime.Now,
                                Active = true,
                                CreditReceivedID = Guid.NewGuid().ToString(),
                                LastAction = Guid.NewGuid().ToString(),
                                CreditReceivedNo = Controller_RunningNo.GetNewRunningCode("CreditReceive", RequestID)
                            };
                            dc_fin.Fin_CreditReceives.InsertOnSubmit(the_recordcrd);


                        the_recordcrd.ModifiedBy = RequestID;
                        the_recordcrd.ModifiedOn = DateTime.Now;
                        the_recordcrd.LastAction = Guid.NewGuid().ToString();
                      
                        the_recordcrd.ReceivedDate = the_record.CreatedOn;
                        the_recordcrd.CustomerID = patient_id;
                        the_recordcrd.VouncherAmount = vouncher.LuckDrawAmount.Value;
                        the_recordcrd.OtherAmount1 =0;
                        the_recordcrd.ReceivedAmount = vouncher.LuckDrawAmount.Value;
                        the_recordcrd.OtherTitle1 = other1;
                        the_recordcrd.Remark = remark;
                        the_recordcrd.Status = status;
                        dc_fin.SubmitChanges();
                        List<EMR_Invoice> creditInvoices = (from c in dc.EMR_Invoices
                                                            where c.Active == true
                                                                  && c.Status == "Completed"
                                                                  && c.Balance > 0
                                                                  && c.PatientID == patient_id
                                                            select c)
                                                           .OrderBy(c => c.CreatedOn)
                                                           .ToList();

                        decimal totalVoucherAmt = vouncher.LuckDrawAmount.Value;

                        foreach (EMR_Invoice creditInvoice in creditInvoices)
                        {
                            if (totalVoucherAmt <= 0)
                                break;

                            decimal invoiceBalance = creditInvoice.Balance.Value;

                            if (invoiceBalance > totalVoucherAmt)
                            {
                                // Voucher only partially pays this invoice
                                Controller_Fin_CreditReceiveItem.SaveCreditReceiveItem("", the_recordcrd.CreditReceivedID, creditInvoice.InvoiceID, (creditInvoice.Balance- totalVoucherAmt).ToString(), totalVoucherAmt.ToString(), (0).ToString(), creditInvoice.InvoiceID, user_id);
                                totalVoucherAmt = 0;
                           
                            }
                            else
                            {
                                Controller_Fin_CreditReceiveItem.SaveCreditReceiveItem("", the_recordcrd.CreditReceivedID, creditInvoice.InvoiceID, (0).ToString(), creditInvoice.Balance.ToString(), (0).ToString(), creditInvoice.InvoiceID, user_id);
                                // Voucher completely pays this invoice
                           
                                totalVoucherAmt -= invoiceBalance;
                            }

               
                        }
                        if (totalVoucherAmt > 0)
                        {
                            Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.InvoiceID select c).FirstOrDefault();
                            if (expense == null)
                            {
                                expense = new Fin_Expense()
                                {
                                    CreatedBy = user_id,
                                    CreatedOn = DateTime.Now,
                                    ExpenseID = vouncher.InvoiceID,
                                    Active = true,
                                    ExpenseCode = Controller_RunningNo.GetNewRunningCode("ExpenseNo", user_id),
                                    LastAction = Guid.NewGuid().ToString()

                                };
                                dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                            }
                            expense.ModifiedBy = user_id;
                            expense.ExpenseStatus = "Approved";
                            expense.ModifiedOn = DateTime.Now;
                            expense.LastAction = Guid.NewGuid().ToString();
                            expense.Amount = totalVoucherAmt;
                            expense.ExpenseCode = "INV";
                            expense.ExpenseOn = DateTime.Now;
                            expense.ExpenseNo = vouncher.InvoiceNo;
                            expense.CustomerID = the_record.PatientID;
                            expense.ExpenseSessionID = "b8a8d7fa-134d-4255-ad19-162ae3f40717";
                            dc_fin.SubmitChanges();
                   
                        }

                        dc.SubmitChanges();
                        #region update income

                        income = (from c in dc_fin.Fin_Incomes where c.IncomeID == the_recordcrd.CreditReceivedID select c).FirstOrDefault();
                       
                            if (income == null)
                            {
                                income = new Fin_Income()
                                {
                                    CreatedBy = RequestID,
                                    CreatedOn = DateTime.Now,
                                    IncomeID = the_recordcrd.CreditReceivedID,
                                    Active = true,
                                    SupplierID = "",
                                    IncomeNo = Controller_RunningNo.GetNewRunningCode("ExpenseNo", user_id),
                                    LastAction = Guid.NewGuid().ToString()
                                };
                                dc_fin.Fin_Incomes.InsertOnSubmit(income);
                          
                            income.ModifiedBy = RequestID;
                            income.IncomeStatus = "Approved";
                            income.CustomerID = the_recordcrd.CustomerID;
                            income.ModifiedOn = DateTime.Now;
                            income.LastAction = Guid.NewGuid().ToString();
                            income.Amount = the_recordcrd.ReceivedAmount;
                            income.IncomeCode = "CR";
                            income.IncomeOn = the_recordcrd.ReceivedDate;
                            income.IncomeNo = the_recordcrd.CreditReceivedNo;
                            income.CustomerID = the_recordcrd.CustomerID;
                            income.IncomeSessionID = "bd227f65-6586-49a8-aac3-e8997a2b9955";
                            dc_fin.SubmitChanges();
                        }
                        #endregion

                      
                    }
                    else
                    {
                        Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.InvoiceID select c).FirstOrDefault();
                        if (expense == null)
                        {
                            expense = new Fin_Expense()
                            {
                                CreatedBy = user_id,
                                CreatedOn = DateTime.Now,
                                ExpenseID = vouncher.InvoiceID,
                                Active = true,
                     
                                ExpenseNo = Controller_RunningNo.GetNewRunningCode("ExpenseNo", user_id),
                                LastAction = Guid.NewGuid().ToString()

                            };
                            dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                        }
                        expense.ModifiedBy = user_id;
                        expense.ExpenseStatus = "Approved";
                        expense.ModifiedOn = DateTime.Now;
                        expense.LastAction = Guid.NewGuid().ToString();
                        expense.Amount = vouncher.LuckDrawAmount;
                        expense.ExpenseCode = "INV";
                        expense.ExpenseOn = DateTime.Now;
                        expense.ExpenseNo = vouncher.InvoiceNo;
                        expense.CustomerID = the_record.PatientID;
                        expense.ExpenseSessionID = "b8a8d7fa-134d-4255-ad19-162ae3f40717";
                        dc_fin.SubmitChanges();
                    

                    }
                }
                Fin_Income income_prepaid = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.InvoiceID && c.IncomeCode == "INV-Prepaid" select c).FirstOrDefault();
                if (vouncher.Status == "Pending")
                {
                    if (income_prepaid == null)
                    {
                        income_prepaid = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.InvoiceID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income_prepaid);
                    }
                    income_prepaid.ModifiedBy = user_id;
                    income_prepaid.IncomeStatus = "Approved";
                    income_prepaid.ModifiedOn = DateTime.Now;
                    income_prepaid.LastAction = Guid.NewGuid().ToString();
                    income_prepaid.Amount = vouncher.Prepaid;
                    income_prepaid.IncomeCode = "INV-Prepaid";
                    income_prepaid.IncomeOn = DateTime.Now;
                    income_prepaid.IncomeNo = vouncher.InvoiceNo;
                    income.CustomerID = the_record.PatientID;
                    income_prepaid.IncomeSessionID = "e98d461d-db2e-47ac-af64-f4b7790bbed3";
                    dc_fin.SubmitChanges();

                    EMR_Order order = (from c in dc.EMR_Orders where c.PatientID == patient_id && c.OrderStatus != "Completed" && c.Active == true select c).FirstOrDefault();
                    if (order != null)
                    {
                        order.OrderStatus = "Completed";
                    }

                    dc.SubmitChanges();
                }

                return "Success~" + the_record.InvoiceID + "~" + the_record.InvoiceNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetOrderItem(string customer_id, string order_id, string user_id, string invoice_id, string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                EMR_Invoice the_record = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                EMR_Order order = (from c in dc.EMR_Orders where c.PatientID == customer_id && c.Active == true && c.OrderStatus == "Ordered" && c.OrderID == order_id select c).FirstOrDefault();
                if (the_record == null)
                {
                    return "Error~" + "Please save the invoice first.";
                }
                if (order != null)
                {
                    //List<EMR_InvoiceItemView> invoice_list = (from c in dc.EMR_InvoiceItemViews where c.VisitID == visit_id && c.InvoiceID == invoice_id && c.Active == true select c).ToList();
                    //if (invoice_list.Count == 0)
                    //{
                    List<EMR_OrderItemView> order_item_list = (from c in dc.EMR_OrderItemViews where c.ReferenceID == customer_id && c.OrderID == order_id && c.Active == true orderby c.CreatedOn select c).ToList();
                    if (order_item_list.Count == 0)
                    {
                        return "Error~" + "No order item for this customer.";
                    }
                    string[] Stock_Run_out_Items = new string[order_item_list.Count];
                    int stock_check = 0;
                    foreach (EMR_OrderItemView item in order_item_list)
                    {
                        decimal item_balance_in_stock = get_item_balance((the_record.InvoiceDate.Value).ToString("dd/MM/yyyy"), item.ItemID, the_record.LocationID);

                        if (item.TotalQty > item_balance_in_stock)
                        {

                            Stock_Run_out_Items[0 + stock_check] = item.ItemName;
                            stock_check++;

                        }
                    }
                    if (stock_check == 0)
                    {
                        foreach (EMR_OrderItemView item in order_item_list)
                        {
                            {
                                EMR_InvoiceItem invoice = (from c in dc.EMR_InvoiceItems where c.InvoiceID == invoice_id && c.InvoiceItemID == item.OrderItemID && c.Active == true orderby c.CreatedOn select c).FirstOrDefault();
                                EMR_InvoiceItem invoice_item = new EMR_InvoiceItem();
                                if (invoice == null)
                                {
                                    invoice_item.InvoiceItemID = item.OrderItemID;
                                    dc.EMR_InvoiceItems.InsertOnSubmit(invoice_item);
                                    the_record.TotalCost += item.TotalCost;
                                    the_record.Balance = Convert.ToDecimal(the_record.TotalCost) - Convert.ToDecimal(the_record.InvoicePayment) - Convert.ToDecimal(the_record.TotalDiscount);
                                }
                                invoice_item.ItemID = item.ItemID;
                                invoice_item.InvoiceID = invoice_id;
                                invoice_item.UnitID = item.UnitID;
                                invoice_item.Price = item.Price;
                                invoice_item.Qty = item.Qty.Value;
                                invoice_item.Cost = item.Cost;
                                invoice_item.TotalCost = item.TotalCost;
                                invoice_item.DiscountPercentage = item.DiscountPercentage;
                                invoice_item.Discount = item.Discount;
                                invoice_item.DiscountValue = item.DiscountValue;
                                invoice_item.DefaultUnitQty = item.DefaultUnitQty;
                                invoice_item.TotalQty = item.TotalQty;
                                invoice_item.TotalCost = item.TotalCost;
                                invoice_item.Remarks = item.Remarks;
                                invoice_item.AddedType = item.AddedType;
                                invoice_item.AddedBy = item.AddedBy;
                                invoice_item.CreatedBy = user_id;
                                invoice_item.Active = true;
                                invoice_item.CreatedOn = DateTime.Now;
                                invoice_item.ModifiedBy = user_id;
                                invoice_item.ModifiedOn = DateTime.Now;
                                invoice_item.LastAction = user_id;

                            }
                        }
                    }

                    else
                    {
                        string Text = " ";
                        for (int i = 0; i < stock_check; i++)
                        {
                            Text += Stock_Run_out_Items[i] + " ,";


                        }
                        if (stock_check > 1)
                        {
                            return "Error~" + Text + " are not enough in stock. ";
                        }
                        else
                        {
                            return "Error~" + Text + " is not enough in stock.";
                        }

                    }

                    order.OrderStatus = "Invoice Pending";
                }

                else
                {
                    return "Error~" + "No order item for this customer.";
                }
                dc.SubmitChanges();
                return "Success~";
                //}
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static decimal get_item_balance(string inovoice_date, string itemid, string location_id)
        {
            decimal ret = 0;
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime invoicedate = DateTime.Today;
            DateTime.TryParseExact(inovoice_date, "dd/MM/yyyy", enUS, DateTimeStyles.None, out invoicedate);
            LINQ_INVDataContext dc_pos = new LINQ_INVDataContext();
            INV_Stock_Flow_Summary_By_ItemResult ruselt = dc_pos.INV_Stock_Flow_Summary_By_Item(invoicedate.Date, invoicedate.Date, itemid, location_id, "").FirstOrDefault();
            if (ruselt != null)
            {
                ret = ruselt.Closing;
            }
            return ret;
        }

        public static string GetAllInvoiceDataJSON(string visit_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && (visit_id == "All" || c.VisitID == visit_id)

                                           select new EMR_InvoiceView
                                           {
                                               InvoiceID = c.InvoiceID,
                                               PatientID = c.PatientID,
                                               CustomerName = c.CustomerName,
                                               CustomerCode = c.CustomerCode,
                                               InvoiceNo = c.InvoiceNo,
                                               InvoiceDate = c.InvoiceDate,
                                               Status = c.Status,
                                               VisitID = c.VisitID,
                                               OrderNo = c.OrderNo,
                                               TotalCost = c.TotalCost,
                                               DiscountPercent = c.DiscountPercent,
                                               CurrencyExchangeCode = c.CurrencyExchangeCode,
                                               CurrencyExchangeID = c.CurrencyExchangeID,
                                               LocationName = c.LocationName,
                                               LocationCode = c.LocationCode,
                                               TotalDiscount = c.TotalDiscount,
                                               Balance = c.Balance,
                                               CreatedOn = c.CreatedOn,
                                               DoctorName = c.DoctorName,
                                               DoctorPercent = c.DoctorPercent,
                                               DoctorAmount = c.DoctorAmount,
                                               VoucherType = c.VoucherType
                                           }).OrderByDescending(c => c.CreatedOn).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_InvoiceViews
                                        where
                       (
                        c.InvoiceNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)
                      || c.CustomerCode.Contains(search_text)
                      || c.Status.Contains(search_text)
                      || c.OrderNo.Contains(search_text)

                       )
                            && c.Active == true
                                        select c.InvoiceNo).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string GetAllInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.PatientSubName = row.PatientSubName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllInvoiceByPatientJSON(string RequestID, string patient_id)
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
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true
                                           && c.PatientID == patient_id
                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();
            List<EMR_InPatientView> InPatientQuery = (from c in dc.EMR_InPatientViews
                                             where c.Active == true
                                           && c.PatientID == patient_id
                                           select c).OrderByDescending(c => c.InPatientVoucherNo).ToList();
            List<EMR_ClinicView> ClinicQuery = (from c in dc.EMR_ClinicViews
                                                        where c.Active == true
                                                            && c.PatientID == patient_id
                                                select c).OrderByDescending(c => c.ClinicVoucherNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.PatientSubName = row.PatientSubName;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.BranchName = row.BranchName;
                switch (row.VoucherType?.ToLower())
                {
                    case "pharmacy":
                        the_record.InvoiceType = "Pharmacy";
                        break;
                    case "glasses":
                        the_record.InvoiceType = "Glasses";
                        break;
                    default:
                        the_record.InvoiceType = "Other";
                        break;
                }

                lists.Add(the_record);
            }
            foreach (var row in InPatientQuery)
            {
                dynamic the_record_inpatient = new Newtonsoft.Json.Linq.JObject();

                the_record_inpatient.InvoiceID = row.InPatientVoucherID;
                the_record_inpatient.PatientID = row.PatientID;
                the_record_inpatient.PatientSubName = row.CustomerName;
                the_record_inpatient.CustomerCode = row.CustomerCode;
                the_record_inpatient.InvoiceNo = row.InPatientVoucherNo;
                the_record_inpatient.InvoiceDate = row.VoucherDate;
                the_record_inpatient.Status = row.VoucherStatus;
                the_record_inpatient.LocationName = row.LocationName;
                the_record_inpatient.CreatedByCode = row.CreatedByCode;
                the_record_inpatient.LocationID = row.LocationID;
                the_record_inpatient.TotalCost = row.TotalCost;
                the_record_inpatient.Balance = row.Remain;
                the_record_inpatient.BranchName = row.BranchName;
                the_record_inpatient.StaffByID = row.StaffByID;
                the_record_inpatient.OperatorName = row.OperatorName;
                the_record_inpatient.InvoicePayment = row.PayAmount;
                the_record_inpatient.Remark = row.Remark;
                the_record_inpatient.CreatedByCode = row.CreatedByCode;
                the_record_inpatient.InvoiceType = "In Patient Invoice";
                lists.Add(the_record_inpatient);
            }
            foreach (var row in ClinicQuery)
            {
                dynamic the_record_clinic = new Newtonsoft.Json.Linq.JObject();

                the_record_clinic.InvoiceID = row.ClinicVoucherID;
                the_record_clinic.PatientID = row.PatientID;
                the_record_clinic.PatientSubName = row.CustomerName;
                the_record_clinic.CustomerCode = row.CustomerCode;
                the_record_clinic.InvoiceNo = row.ClinicVoucherNo;
                the_record_clinic.InvoiceDate = row.VoucherDate;
                the_record_clinic.Remark = row.Remark;
                the_record_clinic.Status = row.VoucherStatus;
                the_record_clinic.LocationName = row.LocationName;
                the_record_clinic.LocationID = row.LocationID;
                the_record_clinic.VisitID = row.VisitID;
                the_record_clinic.VisitNo = row.VisitNo;
                the_record_clinic.TotalCost = row.TotalCost;
                the_record_clinic.InvoicePayment = row.PayAmount;
                the_record_clinic.Balance = row.Remain;
                the_record_clinic.BranchName = row.BranchName;
                the_record_clinic.CreatedByCode = row.CreatedByCode;
                the_record_clinic.InvoiceType = "Clinic Invoice";
                lists.Add(the_record_clinic);
            }
            return lists.ToString();
        }

        public static string GetAllPharmacyInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
                {
                    throw new Exception("No Access.");
                }

                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                //Get current user info
                //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                DateTime from_date_search = DateTime.Today;
                DateTime to_date_search = DateTime.Today;
                DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
                DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
                //Add into Query Statment
                List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                               where c.Active == true && c.VoucherType == "pharmacy"
                                                  &&
                                                  (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                    <= to_date_search.Date)
                                               || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                               && (
                                                  (searchText == "") ||
                                                  (
                                                      searchText != "" &&
                                                      (
                                                          c.CustomerName.Contains(searchText)
                                                          || c.CustomerCode.Contains(searchText)
                                                            || c.OrderNo.Contains(searchText)
                                                             || c.InvoiceNo.Contains(searchText)
                                                      )
                                                  )
                                               )

                                               select c).OrderByDescending(c => c.InvoiceNo).ToList();

                //string return_str = new JavaScriptSerializer().Serialize(Query);
                //return return_str;
                dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

                foreach (EMR_InvoiceView row in Query)
                {
                    dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                    the_record.InvoiceID = row.InvoiceID;
                    the_record.PatientID = row.PatientID;
                    the_record.CustomerName = row.CustomerName;
                    the_record.CustomerCode = row.CustomerCode;
                    the_record.InvoiceNo = row.InvoiceNo;
                    the_record.InvoiceDate = row.InvoiceDate;
                    the_record.Status = row.Status;
                    the_record.VisitID = row.VisitID;
                    the_record.VisitNo = row.OrderNo;
                    the_record.TotalCost = row.TotalCost;
                    the_record.DiscountPercent = row.DiscountPercent;
                    the_record.TotalDiscount = row.TotalDiscount;
                    the_record.Balance = row.Balance;
                    the_record.CreatedOn = row.CreatedOn;
                    the_record.CreatedByCode = row.CreatedByCode;
                    the_record.InvoicePayment = row.InvoicePayment;
                    the_record.DoctorName = row.DoctorName;
                    the_record.DoctorPercent = row.DoctorPercent;
                    the_record.DoctorAmount = row.DoctorAmount;
                    the_record.VoucherType = row.VoucherType;
                    the_record.CreditDueDate = row.CreditDueDate;
                    the_record.Prepaid = row.Prepaid;
                    the_record.CreditReceivedAmount = row.CreditReceivedAmount;
                    the_record.PatientSubName = row.PatientSubName;
                    the_record.SaleReturn = row.SaleReturn;
                    the_record.BranchName = row.BranchName;
                    the_record.TotalCostAfterSaleReturn = row.TotalCostAfterSaleReturn;
                    the_record.StaffByID = row.StaffByID;
                    the_record.OperatorName = row.OperatorName;
                    the_record.Remark = row.Remark;
                    lists.Add(the_record);
                }
                return lists.ToString();
            }
            catch(Exception e)
            {
                return e.Message;
            }
        }

        public static string GetAlLabInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && c.VoucherType == "glasses"
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.LocationName = row.LocationName;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.Prepaid = row.Prepaid;
                the_record.CreditReceivedAmount = row.CreditReceivedAmount;
                the_record.PatientSubName = row.PatientSubName;
                the_record.BranchName = row.BranchName;
                the_record.StaffByID = row.StaffByID;
                the_record.OperatorName = row.OperatorName;
                the_record.Remark = row.Remark;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAlLabResultInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && c.VoucherType != "pharmacy" && c.Status == "Completed"
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.Prepaid = row.Prepaid;
                the_record.CreditReceivedAmount = row.CreditReceivedAmount;
                the_record.PatientSubName = row.PatientSubName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllXrayInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && c.VoucherType == "Xray"
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.Prepaid = row.Prepaid;
                the_record.CreditReceivedAmount = row.CreditReceivedAmount;
                the_record.PatientSubName = row.PatientSubName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }
        public static string GetAllUltraSoundInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && c.VoucherType == "UltraSound"
                                              &&
                                              (((search_period == "true" && c.InvoiceDate.Value.Date >= from_date_search.Date && c.InvoiceDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.InvoiceDate.Value.Date == from_date_search.Date)))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.Prepaid = row.Prepaid;
                the_record.CreditReceivedAmount = row.CreditReceivedAmount;
                the_record.PatientSubName = row.PatientSubName;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllCreditInvoiceJSON(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period, string tmr_due_date)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            DateTime tmr_due_date_search = DateTime.Today;
            string due_date = DateTime.Today.AddDays(1).ToString("yyyy-MM-dd");
            DateTime due_date_search = DateTime.Today.AddDays(1);
            //Add into Query Statment
            List<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                           where c.Active == true && c.Status == "Completed" && c.Balance > 0
                                              &&
                                                ((search_period == "true" && c.CreditDueDate >= from_date_search.Date && c.CreditDueDate <= to_date_search.Date)
                                           || (search_period == "false")) &&
                          ((tmr_due_date == "true" && (c.CreditDueDate >= due_date_search && due_date_search <= c.CreditDueDate))
                            || (tmr_due_date == "false"))

                                           && (
                                              (searchText == "") ||
                                              (
                                                  searchText != "" &&
                                                  (
                                                      c.CustomerName.Contains(searchText)
                                                      || c.CustomerCode.Contains(searchText)
                                                        || c.OrderNo.Contains(searchText)
                                                         || c.InvoiceNo.Contains(searchText)
                                                  )
                                              )
                                           )

                                           select c).OrderByDescending(c => c.InvoiceNo).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName + " ( "+row.CustomerCode+" )";
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.InvoicePayment = row.InvoicePayment;
                the_record.DoctorName = row.DoctorName;
                the_record.DoctorPercent = row.DoctorPercent;
                the_record.DoctorAmount = row.DoctorAmount;
                the_record.VoucherType = row.VoucherType;
                the_record.CreditDueDate = row.CreditDueDate;
                the_record.CreatedByCode = row.CreatedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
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
            IOrderedEnumerable<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                                         where c.Active == true
                                                         && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.CustomerCode.Contains(searchText)
                                                                     || c.InvoiceNo.Contains(searchText)
                                                                      || c.OrderNo.Contains(searchText)
                                                                      || c.Status.Contains(searchText)

                                                                )
                                                            )
                                                         )

                                                         select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.VoucherType = row.VoucherType;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string SearchAllCreditInvoiceJSON(string RequestID, string searchText, string customer_id)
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
            IOrderedEnumerable<EMR_InvoiceView> Query = (from c in dc.EMR_InvoiceViews
                                                         where c.Active == true && c.Status == "Completed" && c.Balance > 0 && c.PatientID == customer_id
                                                         && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.CustomerCode.Contains(searchText)
                                                                     || c.InvoiceNo.Contains(searchText)
                                                                      || c.OrderNo.Contains(searchText)
                                                                      || c.Status.Contains(searchText)

                                                                )
                                                            )
                                                         )

                                                         select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (EMR_InvoiceView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.InvoiceID = row.InvoiceID;
                the_record.PatientID = row.PatientID;
                the_record.CustomerName = row.CustomerName;
                the_record.CustomerCode = row.CustomerCode;
                the_record.InvoiceNo = row.InvoiceNo;
                the_record.InvoiceDate = row.InvoiceDate;
                the_record.Status = row.Status;
                the_record.VisitID = row.VisitID;
                the_record.VisitNo = row.OrderNo;
                the_record.TotalCost = row.TotalCost;
                the_record.DiscountPercent = row.DiscountPercent;
                the_record.TotalDiscount = row.TotalDiscount;
                the_record.Balance = row.Balance;
                the_record.CreatedOn = row.CreatedOn;
                the_record.VoucherType = row.VoucherType;
                the_record.VoucherNoAndAmount = row.InvoiceNo + " ( " + row.Balance + " )";
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetInvoiceReport(string invoice_id,string ishowLocation)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_master = new LINQ_MasterDataContext();
            EMR_InvoiceView the_invoice = (from c in dc.EMR_InvoiceViews where c.InvoiceID == invoice_id   select c).FirstOrDefault();
            bool ishow = ishowLocation.ToLower() == "true" ? true : false;
            if (the_invoice != null)
            {
                InvoiceReportObject the_result = new InvoiceReportObject
                {
                    CustomerName = the_invoice.PatientSubName,
                    CustomerCode = the_invoice.CustomerCode,
                    SalePerson = the_invoice.CreatedByCode,
                    Address = the_invoice.ContactInfo,
                    Phone = the_invoice.ContactPerson,
                    BranchAddress = the_invoice.BranchAddress,
                    BranchType = the_invoice.BranchType,

                    InvoiceNo = the_invoice.InvoiceNo,
                    LocationName = the_invoice.LocationName,
                    PatientAge = the_invoice.PatientAge,
                    InvoiceType = the_invoice.Balance > 0?"Credit":"Cash",
                    InvoicePayment = Convert.ToDecimal(the_invoice.InvoicePayment).ToString("#,##0"),
                    InvoiceStatus = the_invoice.Status,
                    // BillingDate = the_invoice.InvoiceDate.Value.ToString("dd/MM/yyyy hh:mm tt"),
                    BillingDate = the_invoice.InvoiceDate.Value.ToString("dd/MM/yyyy"),
                    SubTotal = the_invoice.TotalCost.Value.ToString("#,##0"),
                    Discount = the_invoice.TotalDiscount.Value.ToString("#,##0"),
                    Balance = (the_invoice.TotalCost - the_invoice.TotalDiscount).Value.ToString("#,##0"),
                    Credit = the_invoice.CreditReceivedAmount .Value.ToString("#,##0"),
                    Other1 = the_invoice.Other1Amount.Value.ToString("#,##0"),
                    Other2 = the_invoice.Other2Amount.Value.ToString("#,##0"),
                    Tax = the_invoice.TaxAmount.Value.ToString("#,##0"),
                    NetAmt = the_invoice.Balance.Value.ToString("#,##0"),
                    Change = the_invoice.Balance.Value.ToString("#,##0"),
                    LuckDrawAmount = the_invoice.LuckDrawAmount.Value.ToString("#,##0")
                };
                double tax = (Convert.ToDouble(the_invoice.TotalCost));
                the_result.Total = (Convert.ToDouble(the_invoice.TotalCost)).ToString("#,##0");
                // the_result.Total = (Convert.ToDouble(the_invoice.TotalCost) + tax).ToString("#,##0") + " MMK";
                the_result.Cur_total = Convert.ToDouble(the_invoice.TotalCost).ToString();
                the_result.doctor = the_invoice.DoctorName;
                List<GetPatientBalanceStatusResult> value = dc_master.GetPatientBalanceStatus(the_invoice.PatientID).ToList();
                if (the_invoice.CurrencyExchangeID != "b2162f4c-1b0b-4f94-aef9-51bf95057e22" && the_invoice.CurrencyExchangeID != null)
                {

                    the_result.Currency = the_invoice.Remark;
                }
                else
                {
                    the_result.Currency = "MMR";
                }
                #region Item
                List<string> the_item_typees = (from c in dc.EMR_InvoiceItemViews
                                                where
                                                  c.InvoiceID == invoice_id /*&& c.itemGroupType != null*/
                                                  && c.Active == true
                                                select c.itemGroupType).ToList();
                List<string> the_item_types = the_item_typees.Distinct().ToList();
                string item = "";
                string item_remark = "";
                decimal weight = 0;
                foreach (string the_item_type in the_item_types)
                {
                    string item_group = "";
                    List<EMR_InvoiceItemView> the_items = (from c in dc.EMR_InvoiceItemViews
                                                           where
                                                             c.InvoiceID == invoice_id/* && c.itemGroupType == the_item_type*/
                                                             && c.Active == true /* && c.ItemID != "f4bf89a1-ac9b-4a48-8796-0c60bb29def7"*/
                                                             && c.IsItemLuckDraw==false
                                                           select c).OrderBy(c => c.CreatedOn).ToList();
                    int count = 0;
                    decimal totalAmt = 0;
                    decimal totalQty = 0;
                    string set_item = "";
                    string set_item_remark = "";
                   
                    foreach (EMR_InvoiceItemView the_item in the_items)
                    {

                        var itemRecord = (from c in dc_master.EMR_Items where c.ItemID == the_item.ItemID select c).FirstOrDefault();
                       
                        decimal price = the_item.IsLuckyDraw == true ? 0 : the_item.Price.Value;
                        decimal itemNo = count + 1;
                        totalQty += the_item.Qty.Value;
                        totalAmt += the_item.TotalCost.Value;
                        decimal wei = 0;
                        decimal.TryParse(itemRecord.ShowSeq, out wei);
                        weight += the_item.Qty.Value * wei;
                        // Conditionally render the Location cell
                        string locationTd = ishow ? $"<td>{the_item.LocationName}</td>" : "";

                        set_item +=
                $@"
<tr>
<td>{itemNo}</td>

<td>
{the_item.ItemName}
</td>
{locationTd}
<td align='right'>
{the_item.Qty.Value:#,##0.####}
</td>
<td align='center'>
{the_item.UomLabel}
</td>



<td align='right'>
{price:#,##0.####}
</td>

<td align='right'>
{the_item.TotalCost.Value:#,##0}
</td>

</tr>";

                        set_item_remark = set_item_remark +
                                                            "<td style='font-size:16px'>" + the_item.ItemName +
                                                                "</td><td style='text-align:left;font-size:16px'>" + the_item.Result +
                                                                "</td><td style='text-align:left;font-size:16px'>" + the_item.Reference +

                                                             "</td><td style='text-align:right;font-size: 16px;'>" + (the_item.Qty).Value.ToString("#,#") + "  " + the_item.UomLabel + "</tr>";

                        count++;
                    }

                    // Dynamic layout adjustment for Total row based on whether Location column is displayed
                    string totalRowLeadingCells = ishow
                        ? "<td style='font-size:18px ;padding-left:6px'></td><td style='text-align:left;font-size:18px;font-weight:bold'>Total</td><td></td>"
                        : "<td style='font-size:18px ;padding-left:6px'></td><td style='text-align:left;font-size:18px;font-weight:bold'>Total</td>";

                    item_group = "<tr style='border-bottom: 1pt dotted  white;height: 20px'>" +
                                     totalRowLeadingCells +
                                        "<td style='text-align:right;font-size:18px;padding-right:6px;font-weight:bold'>" + totalQty.ToString("#,##0.####") +
                                      "</td><td style='text-align:right;font-size:18px;'>" +
                              
                                 "</td><td style='text-align:right;font-size:18px;'>" +
                                 "</td><td style='text-align:right;font-size: 18px;font-weight:bold'>" + totalAmt.ToString("#,##0") + "</td></tr>";

                    item = set_item + item_group;
                    item_remark = set_item_remark;
                    set_item = "";
                }
                
                // Conditionally insert the Location Header Column
                string locationHeader = ishow ? "<th>Location</th>" : "";

                // Adjust width percentages dynamically so the table formatting remains balanced
                string nameHeaderWidth = ishow ? "25%" : "40%";

                the_result.Item =
                 $@"
<table class='invoice-table'>

<tr>
<th style='width:5%'>No</th>
<th style='width:{nameHeaderWidth}'>Particular</th>
{locationHeader}
<th>Qty</th>

<th>Unit</th>
<th>Price</th>
<th>Amount</th>
</tr>

"
                 + item +

                 $@"

</table>";

                the_result.ItemRemark = "<div class='row'> <table class='table table-bordered invoice-summary' > <thead     border-bottom: black 2px solid;><tr class='bg-trans-dark'>  <th style='width:40%'>Items</th><th class='text-left' style='width:20%'>Result   </th><th class='text-right' style='width:20%'>Reference</th><th class='text-right' style='width:20%'>Unit</th></tr> </thead>" +
                    item_remark + " </table></ div > ";
                #endregion

                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.CustomerName = the_result.CustomerName;
                record.CustomerCode = the_result.CustomerCode;
                record.SalePerson = the_result.SalePerson;
                record.Phone = the_result.Phone;
                record.BranchAddress = the_result.BranchAddress;

                if (the_result.BranchType=="" || the_result.BranchType == null)
                {
                    the_result.BranchType = HCMst.DefaultAddressType;

                }
                else
                {
                    record.BranchType = the_result.BranchType;
                }
                if (the_result.Address == "" || the_result.Address == null)
                {
                    the_result.Address = HCMst.DefaultAddress;

                }
                else
                {
                    record.Address = the_result.Address;
                }
                
                record.AddressNo = the_result.AddressNo;
                record.InvoiceNo = the_result.InvoiceNo;
                record.InvoiceStatus = the_result.InvoiceStatus;
                record.BillingDate = the_result.BillingDate;
                record.Item = the_result.Item;
                record.SubTotal = the_result.SubTotal;
                record.Balance = the_result.Balance;
                record.InvoicePayment = the_result.InvoicePayment;
                record.Discount = the_result.Discount;
                record.Total = the_result.Total;
                record.Cur_total = the_result.Cur_total;
                record.ItemRemark = the_result.ItemRemark;
                record.Currency = the_result.Currency;
                record.doctor = the_result.doctor;
                record.PatientAge = the_result.PatientAge;
                record.Credit = the_result.Credit;
                record.NetAmt = the_result.NetAmt;
                record.Change = the_result.Change;
                record.Other1 = the_result.Other1;
                record.Other2 = the_result.Other2;
                record.weight = weight;
               
                record.Tax = the_result.Tax;
                record.InvoiceType = the_result.InvoiceType;
                decimal bal = 0;
                decimal.TryParse(the_result.Balance, out bal);  
                decimal ldAmt = 0;
                decimal.TryParse(the_result.LuckDrawAmount, out ldAmt);
                record.CreditTotal = (value.FirstOrDefault().RemainingBalance*(-1))- bal + ldAmt;
                record.LuckyDraw = the_result.LuckDrawAmount;
                record.CreditTotalAmt = the_invoice.Balance + (value.FirstOrDefault().RemainingBalance * (-1))- bal ;
                record.QRCode =
GenerateQRCode(the_result.InvoiceNo);
                return record.ToString();
            }
            else
            {
                return "";
            }
        }
   


public static string GenerateQRCode(string invoiceNo)
    {

        string data =
        $"Invoice:{invoiceNo}";


        QRCodeGenerator qrGenerator =
            new QRCodeGenerator();


        QRCodeData qrCodeData =
            qrGenerator.CreateQrCode(
                data,
                QRCodeGenerator.ECCLevel.Q);


        QRCode qrCode =
            new QRCode(qrCodeData);


        Bitmap bitmap =
            qrCode.GetGraphic(20);


        using (var ms = new MemoryStream())
        {
            bitmap.Save(ms,
            System.Drawing.Imaging.ImageFormat.Png);


            return
            "data:image/png;base64," +
            Convert.ToBase64String(ms.ToArray());
        }

    }
    public static string GetDoctoerIncentive(string RequestID, string searchText, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            DateTime search_from_date = DateTime.Today;
            DateTime search_to_date = DateTime.Today;
            CultureInfo culture = new CultureInfo("en-US");
            if (from_date != "" || from_date != null)
            {
                search_from_date = DateTime.ParseExact(from_date, "yyyy-MM-dd", culture);
            }
            if (to_date != "" || to_date != null)
            {
                search_to_date = DateTime.ParseExact(to_date, "yyyy-MM-dd", culture);
            }

            List<POS_REPORT_SUMMARY_BY_DOCTORResult> result_list = dc.POS_REPORT_SUMMARY_BY_DOCTOR(search_from_date, search_to_date, searchText, search_period).ToList();
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;
            foreach (POS_REPORT_SUMMARY_BY_DOCTORResult row in result_list)
            {
                dynamic record = new Newtonsoft.Json.Linq.JObject();

                record.DoctorID = row.DoctorID;
                record.DoctorName = row.DoctorName;
                record.InvoiceDate = row.InvoiceDate;
                record.CreditDueDate = row.CreditDueDate;
                record.Status = row.Status;
                record.Balance = row.Balance;
                record.DoctorPercent = row.DoctorPercent;
                record.DoctorAmount = row.TotalCost * (row.DoctorPercent / 100);
                record.ItemName = row.ItemName;
                record.Cost = row.TotalCost;
                record.ItemGroupName = row.ItemGroupName;
                record.GenericName = row.GenericName;
                record.InvoiceNo = row.InvoiceNo;

                lists.Add(record);
            }

            return lists.ToString();

        }


        public class InvoiceReportObject
        {
            public string CustomerName { get; set; }
            public string CustomerCode { get; set; }
            public string SalePerson { get; set; }
            public string Phone { get; set; }
            public string Address { get; set; }
            public string LocationName { get; set; }
            public string AddressNo { get; set; }
            public string InvoiceNo { get; set; }
            public string InvoiceStatus { get; set; }
            public string BillingDate { get; set; }
            public string Item { get; set; }
            public string SubTotal { get; set; }
            public string InvoicePayment { get; set; }
            public string customer { get; set; }
            public string Total { get; set; }
            public string ItemRemark { get; set; }
            public string Discount { get; set; }
            public string Balance { get; set; }
            public string Cur_total { get; set; }
            public string Currency { get; set; }
            public string doctor { get; set; }
            public string PatientAge { get; set; }
            public string Credit { get; set; }
            public string NetAmt { get; set; }
            public string Change { get; set; }
            public string Other1 { get; set; }
            public string Other2 { get; set; }
            public string Tax { get; set; }
            public string BranchAddress { get; set; }
            public string BranchType { get; set; }
            public string InvoiceType { get; set; }
            public string LuckDrawAmount { get; set; }
            public string weight { get; set; }

        }
    }
}