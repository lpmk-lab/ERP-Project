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
    public class Controller_INVConsignment
    {
        static string AccessProgramCode = "CONSIGNMENT";

        public static string GetAllConsignmentJSON(string request_id, string from_date, string to_date, string search_date, string search_period)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "read")) return "Error : You don't have permission to view this record.";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
            DateTime from_date_search = DateTime.Today;
            DateTime to_date_search = DateTime.Today;
            DateTime.TryParseExact(from_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out from_date_search);
            DateTime.TryParseExact(to_date, "yyyy-MM-dd", enUS, DateTimeStyles.None, out to_date_search);
            //Add into Query Statment
            var Query = (from c in dc.INV_ConsignmentViews

                         where
                            (((search_period == "true" && c.Date.Value.Date >= from_date_search.Date && c.Date.Value.Date
                              <= to_date_search.Date)
                         || (search_period == "false" && c.Date.Value.Date == from_date_search.Date)))
                         && c.Active == true

                         select c).ToList();

            var lists = new Newtonsoft.Json.Linq.JArray() as dynamic;

            foreach (var row in Query)
            {
                dynamic the_record = new Newtonsoft.Json.Linq.JObject();

                the_record.CSID = row.CSID;
                the_record.CSNo = row.CSNo;
                the_record.Date = row.Date;
                the_record.SupplierName = row.SupplierName;
                the_record.SupplierID = row.SupplierID;
                the_record.StoreID = row.StoreID;
                the_record.LocationName = row.LocationName;
                the_record.Remark = row.Remark;
                the_record.Terms = row.Terms;
                the_record.Active = row.Active;
                the_record.Status = row.Status;

                lists.Add(the_record);
            }
            return lists.ToString();
        }

        public static INV_ConsignmentView GetConsignmentDetail(string cs_id, string request_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "read")) return null;
            LINQ_INVDataContext dc = new LINQ_INVDataContext();

            INV_ConsignmentView st = (from c in dc.INV_ConsignmentViews where c.CSID == cs_id && c.Active == true select c).FirstOrDefault();
            return st;
        }

        public static string DeleteConsignment(string cs_id, string user_id, string request_id)
        {
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            try
            {
                //Security Check
                //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "delete")) return "Error : You don't have permission to delete this record";

                INV_Consignment consignment = new INV_Consignment();
                consignment = (from c in dc.INV_Consignments where c.CSID == cs_id && c.Active == true select c).FirstOrDefault();
                if (consignment == null)
                    return "Error~We can't find";
                DateTime previousFiveDay = DateTime.Now;
                if (previousFiveDay.AddDays(-5) > consignment.Date)
                {
                    return "Error~Only allow to Cancel Vouchers  which are opened within Five Day ";
                }
                consignment.ModifiedOn = DateTime.Now;
                consignment.ModifiedBy = user_id;
                consignment.Status = "Cancelled";

                consignment.LastAction = Guid.NewGuid().ToString();
                List<INV_ConsignmentItem> consignment_items = (from c in dc.INV_ConsignmentItems where c.CSID == cs_id && c.Active == true select c).ToList();
                foreach (INV_ConsignmentItem c in consignment_items)
                {
                    c.ModifiedOn = DateTime.Now;
                    c.ModifiedBy = user_id;
                    c.LastAction = Guid.NewGuid().ToString();
                    //List<INV_ExpireIn> item_exp = (from e in dc.INV_ExpireIns where e.RefID == c.StockInItemID select e).ToList();
                    //if (item_exp != null)
                    //    dc.INV_ExpireIns.DeleteAllOnSubmit(item_exp);
                    dc.SubmitChanges();
                }

                //List<INV_StockFlow> strockFlow_record = (from c in dc.INV_StockFlows where c.RefID == stockIn_id select c).ToList();
                //foreach (INV_StockFlow c in strockFlow_record)
                //{
                //    dc.INV_StockFlows.DeleteOnSubmit(c);
                //}
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~" + consignment.CSID;
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string SaveConsignment(
           string cs_id,
           string user_id,
           string cs_no,
           string cs_date,
           string status,
           string location_id,
           string supplier_id,
           string remark,
           string terms,
           string request_id)
        { 
            try
            {
                LINQ_INVDataContext dc = new LINQ_INVDataContext();
                LINQ_MasterDataContext dc_mst = new LINQ_MasterDataContext();
                INV_Consignment  the_record = new INV_Consignment();

                if (string.IsNullOrEmpty(cs_id))
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "create")) return " Error : You don't have permission to create record";
                    //{
                        the_record = new INV_Consignment()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CSID = Guid.NewGuid().ToString(),
                            CSNo = Controller_RunningNo.GetNewRunningCode("ConsignmentNo", user_id),
                            LastAction = Guid.NewGuid().ToString(),

                        };
                        dc.INV_Consignments.InsertOnSubmit(the_record);
                        cs_id = the_record.CSID;
                    //}
                }
                else
                {
                    //Security Check
                    //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "update")) return " Error : You don't have permission to update this record";

                    the_record = (from c in dc.INV_Consignments where c.CSID == cs_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.Remark = remark.Replace("%27", "'");
                the_record.Terms = terms.Replace("%27", "'");

                the_record.Status = status;
                DateTime converted_date = DateTime.Today;
                DateTime.TryParseExact(cs_date, "yyyy/MM/dd hh:mm:ss tt", enUS, DateTimeStyles.None, out converted_date);
                if (converted_date.Year < 2000)
                    converted_date = DateTime.Now;
                the_record.Date = converted_date;
                the_record.StoreID = location_id;
                the_record.SupplierID = supplier_id;
               
                #region update the log for consignment

                INV_Consignment log_obj = dc.GetChangeSet().Updates.OfType<INV_Consignment>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.INV_Consignments.GetModifiedMembers(log_obj).ToList(), cs_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.CSID + "~" + the_record.CSNo;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string do_single_search(string search_text, string request_id)
        {
            //Security Check
            //if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, request_id, "read")) return " Error : You don't have permission to view this record";
            LINQ_INVDataContext dc = new LINQ_INVDataContext();
            List<string> the_records = (from c in dc.INV_Consignments
                                        where
                                        (
                                        c.CSNo.Contains(search_text)
                                        || c.Status.Contains(search_text)
                                        || c.Remark.ToString().Contains(search_text)
                                        || c.Terms.ToString().Contains(search_text)
                                        )
                                        && c.Active == true
                                        select c.CSID).ToList();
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