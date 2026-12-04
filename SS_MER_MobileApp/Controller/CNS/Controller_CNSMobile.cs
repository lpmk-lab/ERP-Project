using SS_MER_MobileApp.Controller.MasterController;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using static SS_MER_MobileApp.Models.Model;
using SS_MER_MobileApp.LINQ;
using Newtonsoft.Json;
using System.Globalization;
using System.Data.Linq;

namespace SS_MER_MobileApp.Controller.CNS
{
    public class Controller_CNSMobile
    {                           
        private static bool IsSystemUserAlreadyExistByEmail(string email)
        {
            LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();            
            SysUser result = (from c in dc.SysUsers where c.Active && c.UserCode == email select c).FirstOrDefault();
            if (result != null)
                return true;
            return false;
        }

        public static string ForgotPassword(string to_mail , string sign)
        {

            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {
                string result = string.Empty;
                if (!IsSystemUserAlreadyExistByEmail(to_mail))
                {
                    result = "This user didn't register yet!";

                    str = new JavaScriptSerializer().Serialize(result);
                    responseInfo = Controller_Common.getMessage("107", "Fail ~ Didn't register yet!");
                    return_data = Controller_Common.getResponse(str, responseInfo);
                    return return_data;
                }
                else
                {
                    var password =Controller_Common.GeneratePassword();
                    string encryptpassword = SS_MER_MobileApp.Controller.Controller_TextEncryption.Encrypt(password, "");
                    SysUser user = new SysUser();
                    LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();

                    user = (from c in dc.SysUsers
                            where c.UserCode == to_mail && c.Active
                            select c).FirstOrDefault();

                    user.Password = encryptpassword;
                    user.LastAction = Guid.NewGuid().ToString();
                    user.ModifiedBy = "4";
                    user.ModifiedOn = DateTime.Now;
                    dc.SubmitChanges();

                    string EmailSubject = "Password Recovery";
                    string email_body = "Hi <UserName>,<br/><br/>Thank you for using Systematic Business Solution System.<br/<br/>You can login your account by new password <b><Password><b>.<br/<br/> Thank you. <br/><br/> ";

                    email_body = email_body.Replace("<UserName>", user.UserName).Replace("<Password>", password);

                    var result1 = SS_MER_MobileApp.Controller.Controller_EmailHelper.SendEmail(to_mail, EmailSubject, email_body, null, null);
                    if (result1 != "success")
                        throw new Exception(result1);

                    result = "success";
                    str = new JavaScriptSerializer().Serialize(result);
                    responseInfo = Controller_Common.getMessage("0", "Success");
                    return_data = Controller_Common.getResponse(str, responseInfo);
                    return return_data;
                }
            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }

        public static string Get_INV_ItemList(string name ,  string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {               
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                List<INV_Stock_Flow_Summary_By_Item_ForMobileResult> Query = dc.INV_Stock_Flow_Summary_By_Item_ForMobile(name,"").ToList();

                List<ItemSummary> return_Itemlist = new List<ItemSummary>();

                foreach (dynamic the_record in Query)
                {
                    ItemSummary record = GetReturn_INV_Item(the_record);

                    //get Manufacture info
                    INV_StockIn_By_Item_ForMobileResult result = dc.INV_StockIn_By_Item_ForMobile(record.RefNo).FirstOrDefault();
                    record.Manufacture = result.SupplierName;
                    record.Country = result.CountryName;
                 
                    //get Barcode info
                    var the_barCodeView = (from c in dc.EMR_ItemBarcodeViews
                                           where c.ItemID == record.ItemID &&
                                           c.Active == true
                                           select c).FirstOrDefault();

                    if(the_barCodeView !=null)
                        record.BarCode = the_barCodeView.BarcodeNo;                    


                    //get data by location
                    List<INV_Stock_Flow_Detail_By_Item_ForMobileResult> the_Query = dc.INV_Stock_Flow_Detail_By_Item_ForMobile(record.RefNo, "").ToList();
                    List<Item_Detail> return_ItemDetaillist = new List<Item_Detail>();

                    foreach (dynamic the_detail_record in the_Query)
                    {
                        Item_Detail item_record = GetReturn_INV_ItemDetail(the_detail_record);
                        return_ItemDetaillist.Add(item_record);
                    }

                    //add return list
                    record.ItemDetail = return_ItemDetaillist;
                    return_Itemlist.Add(record);
                }

                str = new JavaScriptSerializer().Serialize(return_Itemlist);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

        public static string Get_INV_ItemDetail(string barcode, string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {

                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                //get Barcode info
                var the_barCodeView = (from c in dc.EMR_ItemBarcodeViews
                                       where c.BarcodeNo == barcode &&
                                       c.Active == true
                                       select c).FirstOrDefault();

                var Query = (from c in dc.EMR_ItemVIews
                             where c.ItemID == the_barCodeView.ItemID &&
                             c.Active == true
                             select c).FirstOrDefault();

                INV_ItemDetailList final_result = new INV_ItemDetailList();
                final_result.ItemName = Query.ItemName;
                final_result.RefNo = Query.ItemNo;
                final_result.GenericName = Query.GenericName;


                INV_StockIn_By_Item_ForMobileResult result = dc.INV_StockIn_By_Item_ForMobile(the_barCodeView.ItemNo).FirstOrDefault();
                final_result.Manufacture = result.SupplierName;
                final_result.Country = result.CountryName;

                List<INV_Stock_Flow_Detail_By_Item_ForMobileResult> the_Query = dc.INV_Stock_Flow_Detail_By_Item_ForMobile(the_barCodeView.ItemNo, "").ToList();
                List<Item_Detail> return_Itemlist = new List<Item_Detail>();

                foreach (dynamic the_record in the_Query)
                {
                    Item_Detail record = GetReturn_INV_ItemDetail(the_record);
                    return_Itemlist.Add(record);
                }

                final_result.Item_Detail = return_Itemlist;

                str = new JavaScriptSerializer().Serialize(final_result);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

        public static ItemSummary GetReturn_INV_Item(dynamic record)
        {
            ItemSummary item = new ItemSummary()
            {
                ItemID = record.ItemID,
                ItemName = record.ItemName,
                GenericName = record.GenericName,
                RefNo = record.itemNo,            
                TotalQty = Convert.ToString(record.Balance)
            };
            return item;
        }

        public static Item_Detail GetReturn_INV_ItemDetail(dynamic the_record)
        {
            Item_Detail item_balance = new Item_Detail()
            {
                Location = the_record.LocationName,                
                Balance = Convert.ToString(the_record.InQty - the_record.OutQty)
            };
            return item_balance;
        }

        public static string GetAll_Items(string sign ,string modifiedOn)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                List<EMR_ItemVIew> the_records = new List<EMR_ItemVIew>();
                List<ItemsInfo> return_records = new List<ItemsInfo>();

                DateTime last_Date = DateTime.Today;
                if (modifiedOn != "")
                {
                    IFormatProvider culture = new CultureInfo("en-US", true);
                    last_Date = DateTime.ParseExact(modifiedOn, "yyyy-MM-dd HH:mm:ss.fff", culture);
                }

                the_records = (from c in dc.EMR_ItemVIews
                                   where c.Active == true &&
                                   ((modifiedOn != "" && c.ModifiedOn >= last_Date.Date) || (modifiedOn == ""))
                               select c).ToList();

                foreach (EMR_ItemVIew c in the_records)
                {
                    ItemsInfo ot = new ItemsInfo()
                    {
                        ItemID = c.ItemID,
                        ItemName = c.ItemName,
                        ItemNo = c.ItemNo,
                        GenericID = c.GenericID,
                        GenericName = c.GenericName,
                        CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                        ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff")
                    };
                    return_records.Add(ot);
                }

                str = new JavaScriptSerializer().Serialize(return_records);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch(Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
                
        }

        public static string GetAll_Generic(string sign,string modifiedOn)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                List<EMR_Generic> the_records = new List<EMR_Generic>();
                List<GenericInfo> return_records = new List<GenericInfo>();

                DateTime last_Date = DateTime.Today;
                if (modifiedOn != "")
                {
                    IFormatProvider culture = new CultureInfo("en-US", true);
                    last_Date = DateTime.ParseExact(modifiedOn, "yyyy-MM-dd HH:mm:ss.fff", culture);
                }

                the_records = (from c in dc.EMR_Generics
                               where c.Active == true &&
                               ((modifiedOn != "" && c.ModifiedOn >= last_Date.Date) || (modifiedOn == ""))
                               select c).ToList();

                foreach (EMR_Generic c in the_records)
                {
                    GenericInfo ot = new GenericInfo()
                    {
                        GenericID = c.GenericID,
                        GenericName = c.GenericName,
                        CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                        ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff")
                    };
                    return_records.Add(ot);
                }
                str = new JavaScriptSerializer().Serialize(return_records);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }

        public static string GetAll_ItemsUnit(string sign , string modifiedOn)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                List<EMR_ItemUOM> the_records = new List<EMR_ItemUOM>();
                List<ItemUnitInfo> return_records = new List<ItemUnitInfo>();

                DateTime last_Date = DateTime.Today;
                if (modifiedOn != "")
                {
                    IFormatProvider culture = new CultureInfo("en-US", true);
                    last_Date = DateTime.ParseExact(modifiedOn, "yyyy-MM-dd HH:mm:ss.fff", culture);
                }

                the_records = (from c in dc.EMR_ItemUOMs
                               where c.Active == true &&
                                ((modifiedOn != "" && c.ModifiedOn >= last_Date.Date) || (modifiedOn == ""))
                               select c).ToList();

                foreach (EMR_ItemUOM c in the_records)
                {
                    ItemUnitInfo ot = new ItemUnitInfo()
                    {
                        ItemUOMID = c.ItemUOMID,
                        ItemID = c.ItemID,
                        UomLabel = c.UomLabel,
                        CreatedOn = c.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff"),
                        ModifiedOn = c.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff")
                    };
                    return_records.Add(ot);
                }

                str = new JavaScriptSerializer().Serialize(return_records);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }
        }

        public static string Save_MR_Request(string info, string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {
                JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                var material_requerst_Info = JsonConvert.DeserializeObject<RequestItem>(info);      
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();

                INV_MR check_exist = (from c in dc.INV_MRs
                                      where c.MRID == material_requerst_Info.MRID && c.Active == true
                                         select c).FirstOrDefault();

                if (check_exist == null)
                {
                    check_exist = new INV_MR();
                    check_exist.MRID = material_requerst_Info.MRID;  // Guid.NewGuid().ToString();
                    check_exist.MRNo = Controller_RunningNo.GetNewRunningCode("INV_MR", material_requerst_Info.MRID);
                    check_exist.Active = true;
                    check_exist.CreatedBy = material_requerst_Info.CreatedBy;                
                    check_exist.CreatedOn = DateTime.Now;
                    check_exist.LastAction = Guid.NewGuid().ToString();
                    check_exist.MRStatus = "New";
                    check_exist.MRDate = DateTime.Now;
                    check_exist.ApprovedBy = "";
                    check_exist.SuperApprovedBy = "";
                    dc.INV_MRs.InsertOnSubmit(check_exist);
                }

                check_exist.RequestByID = material_requerst_Info.RequestByID;
                check_exist.RequestToID = material_requerst_Info.RequestToID;
                check_exist.ModifiedBy = material_requerst_Info.ModifiedBy;
                check_exist.ModifiedOn = DateTime.Now;
                check_exist.StationID = material_requerst_Info.StationID;
                check_exist.MRType = material_requerst_Info.MRType;
                check_exist.ApprovedRemark = material_requerst_Info.ApprovedRemark;
                check_exist.StatusRemark = material_requerst_Info.StatusRemark;

                dc.SubmitChanges();

                str = new JavaScriptSerializer().Serialize("");
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }

        public static string Save_MR_RequestItem(string info, string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];
            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {

                JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                var material_requerst_item_Info = JsonConvert.DeserializeObject<RequestItemDetail>(info);
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();

                INV_MRItem the_record = (from c in dc.INV_MRItems
                                          where c.MRItemID == material_requerst_item_Info.MRItemID && c.Active == true
                                      select c).FirstOrDefault();

                if (the_record == null)
                {
                    the_record = new INV_MRItem();
                    the_record.CreatedBy = material_requerst_item_Info.CreatedBy;
                    the_record.CreatedOn = DateTime.Now;
                    the_record.Active = true;
                    the_record.MRItemID = material_requerst_item_Info.MRItemID; // Guid.NewGuid().ToString();
                    the_record.LastAction = Guid.NewGuid().ToString();
                    dc.INV_MRItems.InsertOnSubmit(the_record);
                }

                decimal rq = 0;
                decimal.TryParse(material_requerst_item_Info.RequestQty, out rq);
                decimal iq = 0;
                decimal.TryParse(material_requerst_item_Info.IssueQty, out iq);
                decimal remain = 0;
                decimal.TryParse(material_requerst_item_Info.RemainQty, out remain);
                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.UnitID = material_requerst_item_Info.UnitID;
                the_record.ModifiedBy = material_requerst_item_Info.ModifiedBy;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.ItemID = material_requerst_item_Info.ItemID;
                the_record.MRID = material_requerst_item_Info.MRID;
                the_record.RequestQty = rq;
                the_record.GenericID = material_requerst_item_Info.GenericID;

                the_record.IssueQty = iq;

                decimal? uom_conversion = (from c in dc.EMR_ItemUOMConversions
                                           where c.Active == true && c.FromUOM == material_requerst_item_Info.UnitID
                                           orderby c.Conversion descending
                                           select c.Conversion).FirstOrDefault();
                uom_conversion = uom_conversion == null ? 1 : uom_conversion;
                string total_issue = (Convert.ToDecimal(iq) * uom_conversion).ToString();
                string total_qty = (Convert.ToDecimal(rq) * uom_conversion).ToString();

                the_record.TotalRemainQty = Convert.ToDecimal(total_qty) - Convert.ToDecimal(total_issue);
                the_record.RemainQty = rq - iq;
                the_record.Remark = material_requerst_item_Info.Remark == "undefined" ? " " : material_requerst_item_Info.Remark;
                dc.SubmitChanges();

                //Store Issue Update for Same MR
                List<INV_StoreIssueView> storeIssue = (from c in dc.INV_StoreIssueViews where c.Active == true && c.MRID == material_requerst_item_Info.MRID select c).ToList();
                if (storeIssue.Count > 0)
                {
                    decimal totalIssue = 0;
                    foreach (INV_StoreIssueView a in storeIssue)
                    {
                        var storeIssueItem = (from c in dc.INV_StoreIssueItems where c.Active == true && c.IssueID == a.IssueID && c.ItemID == material_requerst_item_Info.ItemID select c.IssuedQty).Sum();
                        totalIssue = Convert.ToDecimal(totalIssue + storeIssueItem);
                    }
                    the_record.IssueQty = totalIssue;
                    the_record.RemainQty = the_record.RequestQty - totalIssue;
                    dc.SubmitChanges();
                }

                str = new JavaScriptSerializer().Serialize("");
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch(Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }

        public static string Delete_MR_RequestItem(string info, string sign)
        {
            LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
            try
            {
                JavaScriptSerializer json_serializer = new JavaScriptSerializer();
                var material_requerst_item_Info = JsonConvert.DeserializeObject<RequestItemDetail>(info);
                INV_MRItem schedule = new INV_MRItem();
                schedule = (from c in dc.INV_MRItems where c.MRItemID == material_requerst_item_Info.MRItemID && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = "";
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        static decimal convertToDecimal(string value)
        {
            decimal amount = 0;
            if (decimal.TryParse(value, out amount))
                return amount;
            else
                return 0;
        }

        public static string SearchAllStationJSON(string searchText,string sign)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";
            try
            {
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                List<EMR_StationView> the_records = new List<EMR_StationView>();
                the_records = (from c in dc.EMR_StationViews
                             where c.Active == true
                            && (
                                (searchText == "") ||
                                (
                                    searchText != "" &&
                                    (
                                        c.StationName.Contains(searchText)
                                    )
                                )
                             )select c).OrderBy(c => c.StationName).ToList();

                str = new JavaScriptSerializer().Serialize(the_records);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }         

        }
                
        public static string Get_MR_ByMRNo(string sign, string requestNo)
        {
            string checking_result = Controller_Master.CheckingSignKey(sign);
            if (checking_result.Split('~')[0] != "Success")
                return checking_result.Split('~')[1];

            string str = "";
            string responseInfo = "";
            string return_data = "";

            try
            {
                LINQ_CNSMobileDataContext dc = new LINQ_CNSMobileDataContext();
                ReturnRequestItem return_Item_Info = new ReturnRequestItem();

                List<INV_MR> item_list = (from c in dc.INV_MRs
                                              where c.Active == true && 
                                              ((requestNo != "" && (c.MRNo.Contains(requestNo) || (c.MRID == requestNo))) || (requestNo == ""))
                                              select c).ToList();

                foreach (INV_MR var in item_list)
                {
                 

                    return_Item_Info.MRID = var.MRID;
                    return_Item_Info.MRNo = var.MRNo;
                    return_Item_Info.MRDate = var.MRDate.Value.ToString("yyyy-MM-dd HH:mm:ss.fff");
                    return_Item_Info.MRType = var.MRType;
                    return_Item_Info.RequestByID = var.RequestByID;
                    return_Item_Info.RequestToID = var.RequestToID;
                    return_Item_Info.StationID = var.StationID;
                    return_Item_Info.MRStatus = var.MRStatus;
                    return_Item_Info.ApprovedBy = var.ApprovedBy;
                    return_Item_Info.SuperApprovedBy = var.SuperApprovedBy;
                    return_Item_Info.ApprovedRemark = var.ApprovedRemark;
                    return_Item_Info.StatusRemark = var.StatusRemark;
                    return_Item_Info.CreatedBy = var.CreatedBy;
                    return_Item_Info.ModifiedBy = var.ModifiedBy;
                    return_Item_Info.CreatedOn = var.CreatedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");
                    return_Item_Info.ModifiedOn = var.ModifiedOn.ToString("yyyy-MM-dd HH:mm:ss.fff");

                    var Query = (from c in dc.INV_MRItemViews
                                 where c.Active == true && c.MRID == var.MRID
                                 orderby c.CreatedOn
                                 select new INV_MRItemView
                                 {
                                     UnitID = c.UnitID,
                                     MRNo = c.MRNo,
                                     StationName = c.StationName,
                                     MRDate = c.MRDate,
                                     MRType = c.MRType,
                                     MRItemID = c.MRItemID,
                                     ItemName = c.ItemName,
                                     ItemID = c.ItemID,
                                     MRID = c.MRID,
                                     GenericID = c.GenericID,
                                     GenericName = c.GenericName,
                                     ItemNo = c.ItemNo,
                                     RequestQty = c.RequestQty,
                                     IssueQty = c.IssueQty,
                                     CreatedByCode = c.CreatedByCode,
                                     TotalRemainQty = c.TotalRemainQty,
                                     RemainQty = c.RemainQty,
                                     Remark = c.Remark,
                                     UomLabel = c.UomLabel
                                 }).ToList();

                    return_Item_Info.ItemDetail = Query;
                    //return_Item_Info.Add(ot);
                }

                str = new JavaScriptSerializer().Serialize(return_Item_Info);
                responseInfo = Controller_Common.getMessage("0", "Success");
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;

            }
            catch (Exception ex)
            {
                responseInfo = Controller_Common.getMessage("107", ex.Message);
                return_data = Controller_Common.getResponse(str, responseInfo);
                return return_data;
            }

        }             
       

    }
}