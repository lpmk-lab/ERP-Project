using SS_MER_APP.Controllers;
using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_Location_Staff
    {
        static string AccessProgramCode = "MASTER";
        public static string SaveLocationAccessItem(string access_item_id, string user_id, string staff_id, string location_id, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_LocationStaff the_record = new Mst_LocationStaff();

                if (access_item_id == "" || access_item_id == null)
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");
                    {
                        the_record = new Mst_LocationStaff()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            LocationStaffID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString()
                        };
                        dc.Mst_LocationStaffs.InsertOnSubmit(the_record);
                        access_item_id = the_record.LocationStaffID;
                    }

                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");

                    the_record = (from c in dc.Mst_LocationStaffs where c.LocationStaffID == access_item_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("Error : No Record found"); ;

                }

                System.Globalization.CultureInfo enUS = new System.Globalization.CultureInfo("en-US");
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();

                the_record.StaffID = staff_id;
                the_record.LocationID = location_id;

                #region update the log for Wallet Access Location Item

                Mst_LocationStaff log_obj = dc.GetChangeSet().Updates.OfType<Mst_LocationStaff>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_LocationStaffs.GetModifiedMembers(log_obj).ToList(), access_item_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                
                #endregion
                dc.SubmitChanges();

                return "Success~" + the_record.LocationStaffID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string DeleteLocationAccessItem(string access_item_id, string user_id, string RequestID)
        {
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("Error : ဤ Page ကို ကြည့်ရန် သင့်တွင် User Permission မရှိပါ။");

                Mst_LocationStaff record = new Mst_LocationStaff();
                record = (from c in dc.Mst_LocationStaffs where c.LocationStaffID == access_item_id && c.Active == true select c).FirstOrDefault();
                if (record == null)
                    return "Error~No record found.";
                record.Active = false;
                record.ModifiedOn = DateTime.Now;
                record.ModifiedBy = user_id;
                record.LastAction = Guid.NewGuid().ToString();
               
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllLocationAccessItem(string staff_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<Mst_LocationStaffView> Query = (from c in dc.Mst_LocationStaffViews
                                                 where c.Active == true
                                               && c.StaffID == staff_id
                                                 select new Mst_LocationStaffView
                                                 {
                                                     LocationStaffID = c.LocationStaffID,
                                                     LocationID = c.LocationID,
                                                     StaffName = c.StaffName,
                                                     LocationName = c.LocationName
                                                 }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string GetLocationAccessItem(string access_item_id, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) return null;
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            Mst_LocationStaffView Query = (from c in dc.Mst_LocationStaffViews
                                           where c.Active == true
                                         && c.LocationStaffID == access_item_id
                                           select new Mst_LocationStaffView
                                           {
                                               LocationStaffID = c.LocationStaffID,
                                               LocationID = c.LocationID,
                                               StaffID = c.StaffID,
                                               StaffName = c.StaffName,
                                               StaffCode = c.StaffCode,
                                               LocationName = c.LocationName,
                                               CreatedOn = c.CreatedOn,
                                               ModifiedOn = c.ModifiedOn,
                                               CreatedByCode = c.CreatedByCode,
                                               ModifiedByCode = c.ModifiedByCode,
                                           }).FirstOrDefault();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
    }
}