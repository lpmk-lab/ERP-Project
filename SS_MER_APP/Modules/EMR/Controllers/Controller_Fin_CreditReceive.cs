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
    public class Controller_Fin_CreditReceive
    {
        private static IFormatProvider enUS;
        static string AccessProgramCode = "FINANCE";
        /* for get all CreditReceive data  */
        public static string GetAllCreditReceiveJSON(string RequestID, string from_date, string to_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", new System.Globalization.CultureInfo("en-US"), System.Globalization.DateTimeStyles.None, out to_date_search);

            var Query = (from c in dc.Fin_CreditReceiveViews
                         where
                            (((search_period == "true" && c.ReceivedDate.Date >= from_date_search.Date && c.ReceivedDate.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.ReceivedDate.Date == from_date_search.Date)))
                            && c.Active == true

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CreditReceivedID = row.CreditReceivedID;
                the_record.CreditReceivedNo = row.CreditReceivedNo;
                the_record.ReceivedDate = row.ReceivedDate;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                the_record.VouncherAmount = row.VouncherAmount;
                the_record.OtherTitle1 = row.OtherTitle1;
                the_record.OtherAmount1 = row.OtherAmount1;
                the_record.ReceivedAmount = row.ReceivedAmount;
                the_record.Remark = row.Remark;            
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                the_record.Status = row.Status;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get all Credit Receive data  */
        public static string GetAllCreditReceiveDataJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return "Error : You don't have permission to view this record.";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();

            var Query = (from c in dc.Fin_CreditReceiveViews
                         where c.Active == true
                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CreditReceivedID = row.CreditReceivedID;
                the_record.CreditReceivedNo = row.CreditReceivedNo;
                the_record.ReceivedDate = row.ReceivedDate;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                the_record.VouncherAmount = row.VouncherAmount;
                the_record.OtherTitle1 = row.OtherTitle1;
                the_record.OtherAmount1 = row.OtherAmount1;
                the_record.ReceivedAmount = row.ReceivedAmount;
                the_record.Remark = row.Remark;
                the_record.CreatedOn = row.CreatedOn;
                the_record.ModifiedOn = row.ModifiedOn;
                the_record.CreatedByCode = row.CreatedByCode;
                the_record.ModifiedByCode = row.ModifiedByCode;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        /* for get one Credit Receive data */
        public static Fin_CreditReceiveView GetCreditReceive(string receive_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_CreditReceiveViews where c.CreditReceivedID == receive_id && c.Active == true select c).FirstOrDefault();
        }

        /* for delete Credit Receive*/
        public static string DeleteCreditReceive(string receive_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) return "Permission : You don't have permission to delete this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                Fin_CreditReceive the_record = new Fin_CreditReceive();
                the_record = (from c in dc.Fin_CreditReceives where c.CreditReceivedID == receive_id && c.Active == true select c).FirstOrDefault();
                if (the_record == null)
                {
                    return "Error~We can't find";
                }
                else
                {
                    //delete credit receive items
                    the_record.Active = false;
                    the_record.ModifiedOn = DateTime.Now;
                    the_record.ModifiedBy = RequestID;
                    the_record.LastAction = Guid.NewGuid().ToString();
                    dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                    List<Fin_CreditReceiveItem> receiveItems = (from c in dc.Fin_CreditReceiveItems where c.CreditReceivedID == the_record.CreditReceivedID && c.Active == true select c).ToList();
                    foreach (var item in receiveItems)
                    {
                        Controller_Fin_CreditReceiveItem.DeleteCreditReceiveItem(item.CreditReceivedItemID, RequestID);
                    }
                }              
             
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        /* for save Credit Receive */
        public static string SaveCreditReceive(
            string receive_id,         
            string receive_date,
            string customer_id,
            string voucher_amt,
            string other1,
            string other1_amt,
            string receive_amt,
            string remark,       
            string status,
            string RequestID)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_CreditReceive the_record = new Fin_CreditReceive();
                if (receive_id == "" || receive_id == null)
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) return " Error : You don't have permission to create record";
                    the_record = new Fin_CreditReceive()
                    {
                        CreatedBy = RequestID,
                        CreatedOn = DateTime.Now,
                        Active = true,
                        CreditReceivedID = Guid.NewGuid().ToString(),
                        LastAction = Guid.NewGuid().ToString(),
                        CreditReceivedNo = Controller_RunningNo.GetNewRunningCode("CreditReceive", RequestID)
                    };
                    dc.Fin_CreditReceives.InsertOnSubmit(the_record);
                    receive_id = the_record.CreditReceivedID;
                }

                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.Fin_CreditReceives where c.CreditReceivedID == receive_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                the_record.ModifiedBy = RequestID;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                DateTime value_Receivedate = DateTime.Today;
                DateTime.TryParseExact(receive_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out value_Receivedate);
                if (value_Receivedate.Year < 2000)
                    value_Receivedate = DateTime.Now;
                the_record.ReceivedDate = value_Receivedate;
                the_record.CustomerID = customer_id;            
                the_record.VouncherAmount = string.IsNullOrEmpty(voucher_amt) ? 0 : Convert.ToDecimal(voucher_amt);
                the_record.OtherAmount1 = string.IsNullOrEmpty(other1_amt) ? 0 : Convert.ToDecimal(other1_amt);
                the_record.ReceivedAmount = string.IsNullOrEmpty(receive_amt) ? 0 : Convert.ToDecimal(receive_amt);
                the_record.OtherTitle1 = other1;              
                the_record.Remark = remark;
                the_record.Status = status;

                #region update the log for Receive

                Fin_CreditReceive log_obj = dc.GetChangeSet().Updates.OfType<Fin_CreditReceive>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_CreditReceives.GetModifiedMembers(log_obj).ToList(), receive_id, RequestID, "Credit Receive- " + the_record.CreditReceivedNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                #region update income
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_CreditReceive vouncher = (from c in dc.Fin_CreditReceives where c.CreditReceivedID == receive_id select c).FirstOrDefault();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.CreditReceivedID select c).FirstOrDefault();
                if (vouncher.Status == "Completed")
                {
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = RequestID,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.CreditReceivedID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income);
                    }
                    income.ModifiedBy = RequestID;
                    income.IncomeStatus = "Approved";
                    income.CustomerID = vouncher.CustomerID;
                    income.ModifiedOn = DateTime.Now;
                    income.LastAction = Guid.NewGuid().ToString();
                    income.Amount = vouncher.ReceivedAmount;
                    income.IncomeCode = "CR";
                    income.IncomeOn = vouncher.ReceivedDate;
                    income.IncomeNo = vouncher.CreditReceivedNo;
                    income.CustomerID = the_record.CustomerID;
                    income.IncomeSessionID = "bd227f65-6586-49a8-aac3-e8997a2b9955";
                    dc_fin.SubmitChanges();
                } 
                #endregion

                return "Success~" + the_record.CreditReceivedID + "~" + the_record.CreditReceivedNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return " Error : You don't have permission to view this record";
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_CreditReceiveViews
                                        where
                       (
                        c.CreditReceivedNo.Contains(search_text)


                       )
                            && c.Active == true
                                        select c.CreditReceivedID).ToList();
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