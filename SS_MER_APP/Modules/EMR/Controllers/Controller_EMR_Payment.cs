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
    public class Controller_EMR_Payment
    {
        public static List<EMR_PaymentView> GetAllPayment(string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_PaymentViews
                    where c.Active == true

                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }

        public static EMR_PaymentView GetPayment(string payment_id, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            return (from c in dc.EMR_PaymentViews where c.PaymentID == payment_id && c.Active == true select c).FirstOrDefault();
        }
        public static string DeletePayment(string payment_id, string invoice_id, string user_id, string RequestID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");

                EMR_Payment schedule = new EMR_Payment();
                schedule = (from c in dc.EMR_Payments where c.PaymentID == payment_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";


                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (invoice != null)
                {
                    if (invoice.Status == "Completed") return "Error~Voucher Have Been Completed";
                }
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();

                //EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                //var currency_rate = (from c in dc_mst.Mst_CurrencyExchanges where c.CurrencyExchangeID == schedule.CurrencyExchangeID select c.CurrencyExchangeRate).FirstOrDefault();

                //invoice.InvoicePayment -= Convert.ToDecimal(schedule.PaymentAmount * currency_rate);
                //invoice.Balance += Convert.ToDecimal(schedule.PaymentAmount * currency_rate);

                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                CalculateInvoiceAmount(schedule.InvoiceID);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SavePayment(
            string payment_id,
            string user_id,
            string invoice_id,
            string payment_on,
            string amount,
            string remark,
            string currency,
            string RequestID)
        {
            try
            {
                LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                EMR_Payment the_record = new EMR_Payment();
                EMR_Payment check_name = new EMR_Payment();
                decimal invoice_payment = 0;
                decimal.TryParse(amount, out invoice_payment);
                EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == invoice_id && c.Active == true select c).FirstOrDefault();
                if (invoice != null)
                {
                    if (invoice.Status == "Completed") return "Error~Voucher Have Been Completed";
                    decimal totalpayment = 0;
                    if((from c in dc.EMR_Payments where c.InvoiceID == invoice_id && c.PaymentID != payment_id && c.Active == true select c.PaymentAmount).ToList().Count() > 0)
                    {
                        decimal.TryParse((from c in dc.EMR_Payments where c.InvoiceID == invoice_id && c.PaymentID != payment_id && c.Active == true select c.PaymentAmount).Sum().ToString(), out totalpayment);
                         
                    }

                    //totalpayment=(from c in dc.EMR_Payments where c.InvoiceID == invoice_id && c.PaymentID != payment_id && c.Active == true select c.PaymentAmount).Sum().ToString();
                    if ((invoice.TotalCost+invoice.TaxAmount-invoice.TotalDiscount+invoice.Other1Amount+invoice.Other2Amount-invoice.LuckDrawAmount) < invoice_payment + totalpayment) return "Error~ Total Payment is more than  Voucher Remain Balance! ";


                }
                if (payment_id == "" || payment_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");
                    {
                        the_record = new EMR_Payment()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            PaymentAmount = 0,
                            PaymentID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.EMR_Payments.InsertOnSubmit(the_record);
                        payment_id = the_record.PaymentID;

                        if (invoice.InvoicePayment == null)
                            invoice.InvoicePayment = 0;

                    }
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.EMR_Payments where c.PaymentID == payment_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                //the_record.PatientID = patient_id;
                //the_record.VisitID = visit_id;
                the_record.InvoiceID = invoice_id;
                DateTime payment_date = DateTime.Today;
                DateTime.TryParseExact(payment_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out payment_date);
                the_record.PaymentDate = payment_date;
                the_record.Remark = remark == "undefined" ? "" : remark;
              
                
                //decimal payment = 0;
                //var currency_rate = (from c in dc_mst.Mst_CurrencyExchanges where c.CurrencyExchangeID == currency select c.CurrencyExchangeRate).FirstOrDefault();
                //var old_currency_rate = (from c in dc_mst.Mst_CurrencyExchanges where c.CurrencyExchangeID == the_record.CurrencyExchangeID select c.CurrencyExchangeRate).FirstOrDefault();
                //if (the_record.CurrencyExchangeID != currency && the_record.CurrencyExchangeID != null)
                //{
                //    invoice.InvoicePayment -= (the_record.PaymentAmount * old_currency_rate);
                //    invoice.InvoicePayment += (the_record.PaymentAmount * currency_rate);
                //}
                //if (the_record.PaymentAmount > invoice_payment)
                //{
                //    payment = Convert.ToDecimal(the_record.PaymentAmount) - invoice_payment;
                //    invoice.InvoicePayment -= Convert.ToDecimal(payment * currency_rate);
                //}
                //else
                //{
                //    payment = invoice_payment - Convert.ToDecimal(the_record.PaymentAmount);
                //    invoice.InvoicePayment += Convert.ToDecimal(payment * currency_rate);
                //}
                ////invoice.Balance = Convert.ToDecimal(invoice.TotalCost) -Convert.ToDecimal(invoice.TotalDiscount) - Convert.ToDecimal(invoice.InvoicePayment) - Convert.ToDecimal(invoice.Prepaid);
                //invoice.Balance = Convert.ToDecimal(invoice.BalanceBeforePaid) - Convert.ToDecimal(invoice.InvoicePayment);
                the_record.PaymentAmount = invoice_payment;
                the_record.CurrencyExchangeID = currency;
                #region update the log for Brand

                EMR_Payment log_obj = dc.GetChangeSet().Updates.OfType<EMR_Payment>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.EMR_Payments.GetModifiedMembers(log_obj).ToList(), payment_id, user_id, "") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                CalculateInvoiceAmount(the_record.InvoiceID);

                return "Success~" + the_record.PaymentID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
        private static void CalculateInvoiceAmount(string InvoiceID)
        {
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<EMR_Payment> payementList = (from c in dc.EMR_Payments where c.InvoiceID == InvoiceID && c.Active == true select c).ToList();
            EMR_Invoice invoice = (from c in dc.EMR_Invoices where c.InvoiceID == InvoiceID && c.Active == true select c).FirstOrDefault();
            decimal paymentamt = 0;
            if (invoice != null)
            {
                foreach (EMR_Payment row in payementList)
                {
                    paymentamt += row.PaymentAmount;


                }
                invoice.InvoicePayment = paymentamt;
                invoice.Balance = invoice.TotalCost - invoice.TotalDiscount + invoice.TaxAmount + invoice.Other1Amount + invoice.Other2Amount - invoice.InvoicePayment-invoice.LuckDrawAmount;
                dc.SubmitChanges();
            }

        }
        public static string SearchAllPaymentJSON(string RequestID, string searchText, string invoice_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            var Query = (from c in dc.EMR_PaymentViews
                         where c.Active == true && c.InvoiceID == invoice_id
                         && (
                            (searchText == "") ||
                            (
                                searchText != "" &&
                                (
                                    c.InvoiceNo.Contains(searchText)
                                      || c.Remark.Contains(searchText)

                                )
                            )
                         )

                         select c).ToList().OrderByDescending(c => c.PaymentAmount);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.PaymentID = row.PaymentID;
                the_record.PatientID = row.PatientID;
                the_record.PaymentAmount = row.PaymentAmount;
                the_record.PaymentDate = row.PaymentDate;
                the_record.CurrencyExchangeCode = row.CurrencyExchangeCode;
                the_record.CurrencyExchangeID = row.CurrencyExchangeID;
                the_record.VisitID = row.VisitID;
                the_record.InvoiceID = row.InvoiceID;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_BillingDataContext dc = new LINQ_BillingDataContext();
            List<string> the_records = (from c in dc.EMR_PaymentViews
                                        where
                       (
                        c.InvoiceNo.Contains(search_text)
                      || c.Remark.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.PaymentAmount.ToString()).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
    }
}