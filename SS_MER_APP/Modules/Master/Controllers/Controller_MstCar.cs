using System;
using System.Collections.Generic;
using System.Data.Linq;
using System.Linq;
using System.Web;
using System.Web.Script.Serialization;
using SS_MER_APP.Controllers;
using SS_MER_APP.LINQs;
using SS_MER_APP.Modules.Master.LINQS;



namespace SS_MER_APP.Modules.Master.Controllers
{
    public class Controller_MstCar
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_CarView> GetAllCar(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CarViews
                    where c.Active == true
                    orderby c.CarNo descending
                    select c).ToList();
        }

        public static Mst_CarView GetCar(string car_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_CarViews where c.CarID == car_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteCar(string car_id, string user_id, string RequestID)
        {
            

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            
            try
            {
                //Security Check
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_Car schedule = new Mst_Car();
                schedule = (from c in dc.Mst_Cars where c.CarID == car_id && c.Active == true select c).FirstOrDefault();
                if (schedule == null)
                    return "Error~We can't find";
                schedule.Active = false;
                schedule.ModifiedOn = DateTime.Now;
                schedule.ModifiedBy = user_id;
                schedule.LastAction = Guid.NewGuid().ToString();
                dc.SubmitChanges(ConflictMode.ContinueOnConflict);
                return "Success~";
            }
            catch (Exception ex)
            {
                return "Error~"+ex.Message;
            }
        }

        public static string SaveCar(string car_id, string user_id, string car_no, string car_code, string driver_name, string driver_code, string sale_name, string sale_code, string helper_name, string helper_code, string vehicle_name, string vehicle_code, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Car the_record = new Mst_Car();
                if (car_id == "" || car_id == null)
                {
                    the_record = (from c in dc.Mst_Cars where (c.CarNo == car_no) && c.Active == true && ((car_id == "") || (car_id != "" && c.CarID != car_id)) select c).FirstOrDefault();
                    if (the_record == null)
                    {
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Car()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            CarID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),                           
                        };
                        dc.Mst_Cars.InsertOnSubmit(the_record);
                        car_id = the_record.CarID;
                    }
                    else
                    {
                        if (the_record.CarNo == car_no)
                        {
                            return "Error~Duplicate Car No";
                        }
                    }
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Cars where c.CarID == car_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.CarNo = car_no;                          
                the_record.CarCode = car_code;
                the_record.DriverCode = driver_code;
                the_record.DriverName = driver_name;
                the_record.SaleManCode = sale_code;
                the_record.SaleManName = sale_name;
                the_record.HelperCode = helper_code;
                the_record.HelperName = helper_name;
                the_record.VehicleCode = vehicle_code;
                the_record.VehicleName = vehicle_name;

                #region update the log for Car

                Mst_Car log_obj = dc.GetChangeSet().Updates.OfType<Mst_Car>().FirstOrDefault();
                if (log_obj != null)
                {
                    if (Controller_SystemLog.WirteUpdateLog(dc.Mst_Cars.GetModifiedMembers(log_obj).ToList(), car_id, user_id,"") == false)
                    {
                        //Error fail to log.
                    }
                }
                #endregion

                dc.SubmitChanges();
                return "Success~" + the_record.CarID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllCarJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            //Get current user info
            //SysUserView current_user = Controller_User.GetUser(RequestID, RequestID);

            //Add into Query Statment
            var Query = (from c in dc.Mst_CarViews
                         where c.Active == true
                         orderby c.CarNo descending
                         select new Mst_CarView
                         {
                             CarID = c.CarID,
                             CarNo = c.CarNo,
                             CarCode = c.CarCode,
                             DriverName = c.DriverName,
                             DriverCode = c.DriverCode,
                             SaleManName = c.SaleManName,
                             SaleManCode = c.SaleManCode,
                             HelperName = c.HelperName,
                             HelperCode = c.HelperCode,
                             VehicleName = c.VehicleName,
                             VehicleCode = c.VehicleCode


                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }
        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Cars
                                        where
                       (
                        c.CarCode.Contains(search_text) || c.CarNo.Contains(search_text)
                      || c.DriverName.Contains(search_text) || c.DriverCode.Contains(search_text) || c.SaleManName.Contains(search_text) || c.SaleManCode.Contains(search_text) || c.HelperName.Contains(search_text)
                      || c.HelperCode.Contains(search_text) || c.VehicleName.Contains(search_text) || c.VehicleCode.Contains(search_text) 


                       )
                            && c.Active == true
                                        select c.CarID).ToList();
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