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
    public class Controller_MstBrand
    {
        static string AccessProgramCode = "MASTER";
        public static List<Mst_BrandView> GetAllBrand(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_BrandViews
                    where c.Active == true
                    orderby c.BrandCode descending
                    select c).ToList();
        }

        public static Mst_BrandView GetBrand(string Brand_id, string RequestID)
        {

            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            return (from c in dc.Mst_BrandViews where c.BrandID == Brand_id && c.Active == true select c).FirstOrDefault();
        }

        public static string DeleteBrand(string Brand_id, string user_id, string RequestID)
        {
            //Security Check
            

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            try
            {
                if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "delete")) throw new Exception("No Access.");
                Mst_Brand schedule = new Mst_Brand();
                schedule = (from c in dc.Mst_Brands where c.BrandID == Brand_id && c.Active == true select c).FirstOrDefault();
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
                return "Error~"+ ex.Message;
            }
        }

        public static string SaveBrand(string Brand_id, string user_id, string Brand_code, string Brand_name, string description, string RequestID)
        {
            try
            {
                LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
                Mst_Brand the_record = new Mst_Brand();
                Mst_Brand the_record_check = (from c in dc.Mst_Brands where c.BrandID != Brand_id && c.Active==true && (c.BrandCode==Brand_code || c.BrandName==Brand_name)  select c).FirstOrDefault();
                if (the_record_check != null)
                {
                    return ("Duplicate Brand name or Code");

                }
                if (Brand_id == "" || Brand_id == null)
                {
                    //the_record = (from c in dc.Mst_Brands where (c.BrandCode == Brand_code) && c.Active == true && ((Brand_id == "") || (Brand_id != "" && c.BrandID != Brand_id)) select c).FirstOrDefault();
                    //if (the_record == null)
                    //{
                        //Security Check
                        if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "create")) throw new Exception("No Access.");

                        the_record = new Mst_Brand()
                        {
                            CreatedBy = user_id,
                            CreatedOn = DateTime.Now,
                            Active = true,
                            BrandID = Guid.NewGuid().ToString(),
                            LastAction = Guid.NewGuid().ToString(),
                        };
                        dc.Mst_Brands.InsertOnSubmit(the_record);
                        Brand_id = the_record.BrandID;
                    
                    //else
                    //{
                    //    if (the_record.BrandCode == Brand_code )
                    //    {
                    //        return "Error~Duplicate Brand Code";
                    //    }
                    //}
                }
                else
                {
                    //Security Check
                    if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "update")) throw new Exception("No Access.");

                    the_record = (from c in dc.Mst_Brands where c.BrandID == Brand_id select c).FirstOrDefault();
                    if (the_record == null) throw new Exception("System cannot find the record");
                }
                the_record.ModifiedBy = user_id;
                the_record.ModifiedOn = DateTime.Now;
                the_record.LastAction = Guid.NewGuid().ToString();
                the_record.BrandName = Brand_name;
                the_record.BrandCode = Brand_code;
                the_record.Description = description;

                dc.SubmitChanges();
                return "Success~" + the_record.BrandID;

            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string GetAllBrandJSON(string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
          

            //Add into Query Statment
            var Query = (from c in dc.Mst_BrandViews
                         where c.Active == true
                         orderby c.BrandCode descending
                         select new Mst_BrandView
                         {
                             BrandID = c.BrandID,
                             BrandName = c.BrandName,
                             BrandCode = c.BrandCode,
                             Description = c.Description

                         }).ToList();
            string return_str = new JavaScriptSerializer().Serialize(Query);
            return return_str;
        }

        public static string do_single_search(string search_text, string RequestID)
        {
            //Security Check
            if (!Controller_User_Access.CheckProgramAccess(AccessProgramCode, RequestID, "read")) throw new Exception("No Access.");
            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            List<string> the_records = (from c in dc.Mst_Brands
                                        where
                       (
                        c.BrandCode.Contains(search_text)
                      || c.BrandName.Contains(search_text)
                      

                       )
                            && c.Active == true
                                        select c.BrandID).ToList();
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