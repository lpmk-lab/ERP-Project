using SS_MER_APP.Commons.HardCode;
using SS_MER_APP.Commons.Method.StaffBranchRelationship;
using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Globalization;
using System.Linq;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Fin_Deposit
    {
        private static readonly string AccessProgramCode = "EMR";
        public static List<Fin_DepositView> GetAllDeposit(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_DepositViews
                    where c.Active == true
                    select c).OrderByDescending(c => c.CreatedOn).ToList();
        }

        public static Fin_DepositView GetDeposit(string deposit_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_DepositViews where c.DepositID == deposit_id && c.Active == true select c).FirstOrDefault();
        }
        public static Fin_DepositView GetDepositbyCustomer(string customer_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            return (from c in dc.Fin_DepositViews where c.CustomerID == customer_id && c.VoucherStatus == "Received" && c.Active == true select c).FirstOrDefault();
        }
        public static string DeleteDeposit(string deposit_id, string user_id, string RequestID)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            try
            {
                //bool check = Controller_User_Access.Controller_Check_Login(device_id);
                //if (check == false)
                //{
                //    return "AnotherUser";
                //}
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete"))
                {
                    return "Permission : You don't have permission to delete this record";
                }

                Fin_Deposit schedule = new Fin_Deposit();
                schedule = (from c in dc.Fin_Deposits where c.DepositID == deposit_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                {
                    return "Error~We can't find";
                }

                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveDeposit(string deposit_id
            , string user_id
            , string patient_id
            , string start_on
            , string status
            , string use
            , string Payment
            , string RequestID,
            string approveBy_iD,
            string remark)
        {
            try
            {
                LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
                Fin_Deposit the_record = new Fin_Deposit();
                Fin_Deposit check_name = new Fin_Deposit();

                Fin_Deposit the_deposit = (from c in dc.Fin_Deposits where c.CustomerID == patient_id && c.VoucherStatus == "Received" && c.DepositID != deposit_id && c.Active == true select c).FirstOrDefault();
                if (the_deposit != null)
                {
                    throw new Exception("This customer is already opened deposit form. Pls complete first deposit voucher.");
                }

                if (deposit_id == "" || deposit_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create"))
                    {
                        throw new Exception("No Access.");
                    }

                    {
                        the_record = new Fin_Deposit()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            DepositID = Guid.NewGuid().ToString(),
                            DepositVoucherNo = Controller_RunningNo.GetNewRunningCode("Deposit", user_id),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Fin_Deposits.InsertOnSubmit(the_record);
                        deposit_id = the_record.DepositID;
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update"))
                    {
                        throw new Exception("No Access.");
                    }

                    the_record = (from c in dc.Fin_Deposits where c.DepositID == deposit_id select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        throw new Exception("System cannot find the record");
                    }
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CustomerID = patient_id;
                DateTime starton = DateTime.Today;
                DateTime.TryParseExact(start_on, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out starton);
                the_record.depositDate = starton;
                the_record.VoucherStatus = status;

                the_record.CustomerID = patient_id;
                the_record.ApprovedbyID = approveBy_iD;

                decimal.TryParse(Payment, out decimal deposit);
                decimal.TryParse(use, out decimal Use);

                the_record.Deposit = deposit;
                the_record.UseAmount = Use;
                the_record.Remains = deposit - Use;
                the_record.Remark = remark;


                //#region Update Stock Move
                //if (status == "Ordered")
                //{
                //    string UpdateStockBalance_result = AddOrderToLocationMove(deposit_id);
                //    if (UpdateStockBalance_result.Split('~')[0] != "Success") throw new Exception(UpdateStockBalance_result.Split('~')[1]);
                //    else
                //    {
                //        the_record.OrderStatus = status;
                //        dc.SubmitChanges();
                //    }


                //} 
                //#endregion

                #region update the log for Brand

                Fin_Deposit log_obj = dc.GetChangeSet().Updates.OfType<Fin_Deposit>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Fin_Deposits.GetModifiedMembers(log_obj).ToList(), deposit_id, user_id, "Deposit- " + the_record.DepositVoucherNo) == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();
                LINQ_FinanceDataContext dc_fin = new LINQ_FinanceDataContext();
                Fin_Deposit vouncher = (from c in dc.Fin_Deposits where c.DepositID == deposit_id select c).FirstOrDefault();
                Fin_Income income = (from c in dc_fin.Fin_Incomes where c.IncomeID == vouncher.DepositID select c).FirstOrDefault();
                if (vouncher.VoucherStatus == "Received")
                {
                    if (income == null)
                    {
                        income = new Fin_Income()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            IncomeID = vouncher.DepositID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Incomes.InsertOnSubmit(income);
                    }
                    income.ModifiedBy = user_id;
                    income.IncomeStatus = "Approved";
                    income.ModifiedOn = DateTime.Now;
                    income.LastAction = Guid.NewGuid().ToString();
                    income.Amount = deposit;
                    income.IncomeCode = "DEP";
                    income.IncomeOn = DateTime.Now;
                    income.IncomeNo = vouncher.DepositVoucherNo;
                    income.CustomerID = the_record.CustomerID;
                    income.IncomeSessionID = "4ee4ff01-aefa-4607-b509-351041fe8ce5";
                    dc_fin.SubmitChanges();

                }
                //Fin_Deposit vouncher = (from c in dc.Fin_Deposits where c.DepositID == deposit_id select c).FirstOrDefault();
                Fin_Expense expense = (from c in dc_fin.Fin_Expenses where c.ExpenseID == vouncher.DepositID select c).FirstOrDefault();
                if (vouncher.VoucherStatus == "Completed" && vouncher.Remains > 0)
                {
                    if (expense == null)
                    {
                        expense = new Fin_Expense()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            ExpenseID = vouncher.DepositID,
                            Active = true,
                            SupplierID = "",
                        };
                        dc_fin.Fin_Expenses.InsertOnSubmit(expense);
                    }
                    expense.ModifiedBy = user_id;
                    expense.ExpenseStatus = "Approved";
                    expense.ModifiedOn = DateTime.Now;
                    expense.LastAction = Guid.NewGuid().ToString();
                    expense.Amount = the_record.Remains;
                    expense.ExpenseCode = "DEP";
                    expense.ExpenseOn = DateTime.Now;
                    expense.ExpenseNo = vouncher.DepositVoucherNo;
                    expense.CustomerID = the_record.CustomerID;
                    expense.ExpenseSessionID = "97f885bf-40e5-4d04-b8a0-c5a0d6307a7d";
                    dc_fin.SubmitChanges();



                }
                dc.SubmitChanges();

                return "Success~" + the_record.DepositID + "~" + the_record.DepositVoucherNo;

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
        //    LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
        //    //Get current user info
        //    //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);           
        //    //Add into Query Statment
        //    var Query = (from c in dc.Fin_DepositViews
        //                 where c.Active == true

        //                 select new Fin_DepositView
        //                 {
        //                     DepositID = c.DepositID,
        //                     PatientID = c.PatientID,
        //                     CustomerName = c.CustomerName,
        //                     CustomerCode = c.CustomerCode,
        //                     ClinicVoucherNo = c.ClinicVoucherNo,
        //                     VoucherDate = c.VoucherDate,
        //                     VoucherStatus = c.VoucherStatus,
        //                     LocationName = c.LocationName,
        //                     LocationID = c.LocationID,
        //                     use = c.use,
        //                     PayAmount = c.PayAmount,
        //                     Remain = c.Remain
        //                 }).OrderByDescending(c => c.ClinicVoucherNo).ToList();
        //    string return_str = new JavaScriptSerializer().Serialize(Query);
        //    return return_str;
        //}

        public static string do_single_search(string search_text, string RequestID)
        {

            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            List<string> the_records = (from c in dc.Fin_DepositViews
                                        where
                       (
                        c.DepositVoucherNo.Contains(search_text)
                      || c.CustomerName.Contains(search_text)



                       )
                            && c.Active == true
                                        select c.DepositID).ToList();
            if (the_records.Count == 1)
            {
                return "1~" + the_records[0];
            }
            else
            {
                return string.Format("0~Found {0} record(s).", the_records.Count.ToString("N0"));
            }
        }
        public static string SearchAllDepositDataJSON(string RequestID, string searchText)
        {          
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   

            //Add into Query Statment
            IOrderedEnumerable<Fin_DepositView> Query = (from c in dc.Fin_DepositViews
                                                         where c.Active == true
                                                         && (
                                                            (searchText == "") ||
                                                            (
                                                                searchText != "" &&
                                                                (
                                                                    c.CustomerName.Contains(searchText)
                                                                    || c.DepositVoucherNo.Contains(searchText)
                                                                     || c.OperatorName.Contains(searchText)
                                                                      || c.CreatedByCode.Contains(searchText)
                                                                      || c.RefNO.Contains(searchText)
                                                                )
                                                            )
                                                         )

                                                         select c).ToList().OrderByDescending(c => c.CustomerName);

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Fin_DepositView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.DepositID = row.DepositID;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                the_record.DepositVoucherNo = row.DepositVoucherNo;
                the_record.depositDate = row.depositDate;
                the_record.Deposit = row.Deposit;
                the_record.VoucherStatus = row.VoucherStatus;
                the_record.RefNO = row.RefNO;
                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetAllDepositJSON(string RequestID, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read"))
            {
                throw new Exception("No Access.");
            }

            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            //Get current user info
            //  SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);   
            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            List<Fin_DepositView> Query = (from c in dc.Fin_DepositViews
                                           where c.Active == true
                                           &&
                                              (((search_period == "true" && c.depositDate.Value.Date >= from_date_search.Date && c.depositDate.Value.Date
                                                <= to_date_search.Date)
                                           || (search_period == "false" && c.depositDate.Value.Date == from_date_search.Date)))


                                           select c).OrderByDescending(c => c.depositDate).ToList();

            //string return_str = new JavaScriptSerializer().Serialize(Query);
            //return return_str;
            dynamic lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (Fin_DepositView row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.DepositID = row.DepositID;
                the_record.CustomerID = row.CustomerID;
                the_record.CustomerName = row.CustomerName;
                the_record.DepositVoucherNo = row.DepositVoucherNo;
                the_record.Deposit = row.Deposit;
                the_record.depositDate = row.depositDate;
                the_record.VoucherStatus = row.VoucherStatus;
                the_record.RefNO = row.RefNO;
                the_record.UseAmount = row.UseAmount;
                the_record.CreatedBy = row.CreatedByCode;
                the_record.Remains = row.Remains;
                the_record.Remark = row.Remark;


                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static string GetDepositReport(string deposit_id)
        {
            LINQ_FinanceDataContext dc = new LINQ_FinanceDataContext();
            Fin_DepositView the_deposit = (from c in dc.Fin_DepositViews where c.DepositID == deposit_id select c).FirstOrDefault();
            string item = "";
            if (the_deposit != null)
            {
                string BranchInfo = StaffBranchRelationship.getAddressOfBranchByStaff(the_deposit.CreatedBy);
                DepositReportObject the_result = new DepositReportObject
                {
                    DepositID = the_deposit.DepositID,
                    DepositVoucherNo = the_deposit.DepositVoucherNo,
                    BranchAddress = BranchInfo.Split('~')[0],
                    BranchType = BranchInfo.Split('~')[1],
                };
                item = "<tr><td>Deposit Date: </td><td>" + the_deposit.depositDate.Value.ToString("dd/MM/yyyy hh:mm tt") +"</td>"+
                          "</tr><tr><td>Voucher No: </td><td>" + the_deposit.DepositVoucherNo + "</td>" +
                          "</tr><tr><td>Customer Name: </td><td>" + the_deposit.CustomerName + " ( " + the_deposit.CustomerCode + " ) " + "</td>" +
                          "</tr><tr><td>Sale Person: </td><td>" + the_deposit.CreatedByCode + "</td>" +
                     "</tr><tr><td>Amount: </td><td>" + the_deposit.Deposit.Value.ToString("#,##0.####") + "</td>" +
                      "</tr><tr><td>Receive By: </td><td>" + the_deposit.OperatorName + "</td>" +
                       "</tr><tr><td>Remark : </td><td>" + the_deposit.Remark + "</tr></td>";
                the_result.Item = "<div class='row'> <table class='table table-borderless invoice-summary' > <thead> </thead>" +
                    item + " </table></ div > ";
                dynamic record = new Newtonsoft.Json.Linq.JObject();
                record.Item = the_result.Item;
                record.DepositID = the_result.DepositID;
                record.DepositVoucherNo = the_result.DepositVoucherNo;
                if (the_result.BranchType == "" || the_result.BranchType == "-" || the_result.BranchType == null)
                {
                    the_result.BranchType = HCMst.DefaultAddressType;

                }
                else
                {
                    record.BranchType = the_result.BranchType;
                }
                if (the_result.BranchAddress == "" || the_result.BranchAddress == "-" || the_result.BranchAddress == null)
                {
                    the_result.BranchAddress = HCMst.DefaultAddress;

                }
                else
                {
                    record.Address = the_result.BranchAddress;
                }
                return record.ToString();
            }
            else
            {
                return "";
            }
        }

        public class DepositReportObject
        {
            public string DepositID { get; set; }
            public string DepositVoucherNo { get; set; }
            public string Item { get; set; }
            public string BranchType { get; set; }
            public string BranchAddress { get; set; }
        }
    }
}