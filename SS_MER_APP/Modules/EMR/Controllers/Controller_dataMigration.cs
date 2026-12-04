using SS_MER_APP.Modules.EMR.LINQs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace SS_MER_APP.Modules.EMR.Controllers
{
    public class Controller_dataMigration
    {
        public static string Datamigrate_ServicePackageItem(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_ServicePackageItemnew> the_service_package_item_records = (from c in dc_old.Mst_ServicePackageItemnews where c.Active == true select c).ToList();
                foreach(Mst_ServicePackageItemnew the_service_package_item_record in the_service_package_item_records)
                {
                    
                    Mst_ServiceTypeItem the_record = new Mst_ServiceTypeItem()
                    {
                        ServiceTypeItemID = the_service_package_item_record.ServicePackageItemID,
                        ServiceTypeID = the_service_package_item_record.ServicePackageID,
                        ItemID = the_service_package_item_record.ItemID,
                        UnitID = "",
                        DefaultItemQty = the_service_package_item_record.DefaultItemQty,
                        ItemPrice = the_service_package_item_record.ItemPrice,
                        ItemCost = the_service_package_item_record.ItemCost,
                        TotalQty = the_service_package_item_record.DefaultItemQty,
                        DefaultUnitQty = 0,
                        CreatedBy = the_service_package_item_record.ServicePackageItemID,
                        CreatedOn = the_service_package_item_record.CreatedOn,
                        ModifiedBy = the_service_package_item_record.ModifiedBy,
                        ModifiedOn = the_service_package_item_record.ModifiedOn,
                        LastAction = the_service_package_item_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_ServiceTypeItems.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_ServicePackageFee(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_ServicePackageFee> the_service_package_fee_records = (from c in dc_old.Mst_ServicePackageFees where c.Active == true select c).ToList();
                foreach(Mst_ServicePackageFee the_service_package_fee_record in the_service_package_fee_records)
                {
                    
                    Mst_ServiceTypePerson the_record = new Mst_ServiceTypePerson()
                    {
                        ServiceTypePersonID = the_service_package_fee_record.ServicePackageFeeID,
                        ServiceTypeID = the_service_package_fee_record.ServicePackageID,
                        PersonID = the_service_package_fee_record.ServicePersonID,
                        Price = Convert.ToDecimal(the_service_package_fee_record.DefaultServiceFee),
                        CreatedBy = the_service_package_fee_record.ServicePackageFeeID,
                        CreatedOn = the_service_package_fee_record.CreatedOn,
                        ModifiedBy = the_service_package_fee_record.ModifiedBy,
                        ModifiedOn = the_service_package_fee_record.ModifiedOn,
                        LastAction = the_service_package_fee_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_ServiceTypePersons.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_ServicePackagePerson(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_ServicePersonnew> the_service_package_person_records = (from c in dc_old.Mst_ServicePersonnews where c.Active == true select c).ToList();
                foreach(Mst_ServicePersonnew the_service_package_person_record in the_service_package_person_records)
                {
                    
                    Mst_Doctor the_record = new Mst_Doctor()
                    {
                        DoctorID = the_service_package_person_record.ServicePersonID,
                        DoctorName = the_service_package_person_record.ServicePersonName,
                        Speciality = the_service_package_person_record.Position,
                        DoctorNo = the_service_package_person_record.ServicePersonName,
                        CreatedBy = the_service_package_person_record.ServicePersonID,
                        CreatedOn = the_service_package_person_record.CreatedOn,
                        ModifiedBy = the_service_package_person_record.ModifiedBy,
                        ModifiedOn = the_service_package_person_record.ModifiedOn,
                        LastAction = the_service_package_person_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_Doctors.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_ServicePackage(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_ServicePackagenew> the_service_package_records = (from c in dc_old.Mst_ServicePackagenews where c.Active == true select c).ToList();
                foreach(Mst_ServicePackagenew the_service_package_record in the_service_package_records)
                {
                    
                    Mst_ServiceType the_record = new Mst_ServiceType()
                    {
                        ServiceTypeID = the_service_package_record.ServicePackageID,
                        ServiceTypeName = the_service_package_record.ServicePackageLabel,
                        ServiceTypeCode = the_service_package_record.ServicePackageLabel,
                        Price = the_service_package_record.AdditionalFeeAmount1,
                        CreatedBy = the_service_package_record.ServicePackageID,
                        CreatedOn = the_service_package_record.CreatedOn,
                        ModifiedBy = the_service_package_record.ModifiedBy,
                        ModifiedOn = the_service_package_record.ModifiedOn,
                        LastAction = the_service_package_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_ServiceTypes.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_Location(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_Locationnew> the_location_records = (from c in dc_old.Mst_Locationnews where c.Active == true select c).ToList();
                foreach(Mst_Locationnew the_location_record in the_location_records)
                {
                    Mst_Location the_record = new Mst_Location()
                    {
                        LocationID = the_location_record.StockLocationID,
                        LocationName = the_location_record.LocationName,
                        Status = "Active",
                        LocationCode = the_location_record.LocationCode,
                        Description = the_location_record.Remark,
                        CreatedBy = the_location_record.StockLocationID,
                        CreatedOn = the_location_record.CreatedOn,
                        ModifiedBy = the_location_record.ModifiedBy,
                        ModifiedOn = the_location_record.ModifiedOn,
                        LastAction = the_location_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_Locations.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_Customer(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_Customernew> the_customer_records = (from c in dc_old.Mst_Customernews where c.Active == true select c).ToList();
                foreach(Mst_Customernew the_customer_record in the_customer_records)
                {
                    Mst_Customer the_record = new Mst_Customer()
                    {
                        CustomerID = the_customer_record.CustomerID,
                        CustomerName = the_customer_record.CustomerName,
                        ContactPerson = the_customer_record.PhoneNo,
                        ContactInfo = the_customer_record.Address,
                        DOB = the_customer_record.ContactDate,
                        CustomerCode = the_customer_record.CustomerName + the_customer_record.ShortCode1,
                        Description = the_customer_record.Remark,
                        CreatedBy = the_customer_record.CustomerID,
                        CreatedOn = the_customer_record.CreatedOn,
                        ModifiedBy = the_customer_record.ModifiedBy,
                        ModifiedOn = the_customer_record.ModifiedOn,
                        LastAction = the_customer_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_Customers.InsertOnSubmit(the_record);
                }

                dc.SubmitChanges();
                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_Brand(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_Brandnew> the_brand_records = (from c in dc_old.Mst_Brandnews where c.Active == true select c).ToList();
                foreach(Mst_Brandnew  the_brand_record in the_brand_records)
                {
                    Mst_Brand the_record = new Mst_Brand()
                    {
                        BrandID = the_brand_record.BrandID,
                        BrandName = the_brand_record.BrandName,
                        BrandCode = the_brand_record.BrandName +the_brand_record.ShortCode1,
                        Description = the_brand_record.Remark,
                        CreatedBy = the_brand_record.BrandID,
                        CreatedOn = the_brand_record.CreatedOn,
                        ModifiedBy = the_brand_record.ModifiedBy,
                        ModifiedOn = the_brand_record.ModifiedOn,
                        LastAction = the_brand_record.LastAction,
                        Active = true,

                    };
                    dc.Mst_Brands.InsertOnSubmit(the_record);



                }
                dc.SubmitChanges();


                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }

        public static string Datamigrate_Item(string RequestID)
        {

            LINQ_MasterDataContext dc = new LINQ_MasterDataContext();
            LINQ_STDOriginalDataContext dc_old = new LINQ_STDOriginalDataContext();

            try
            {
                List<Mst_ItemnewView> the_item_records = (from c in dc_old.Mst_ItemnewViews where c.Active == true select c).ToList();
                foreach (Mst_ItemnewView the_item_record in the_item_records)
                {
                    EMR_Item the_record = new EMR_Item()
                    {
                        ItemID = the_item_record.ItemID,
                        ItemNo = the_item_record.ItemNo,
                        ItemName = the_item_record.ItemName,
                        ItemGroupID = the_item_record.ItemTypeID,
                        GenericID = the_item_record.ItemTypeName,
                        DefaultItemPrice = the_item_record.ItemPrice,
                        AlertNote = "",
                        Remark = the_item_record.Remark,
                        WarningLevelQuantity = the_item_record.WarningLevelQuantity,
                        Active = true,
                        CreatedBy = "1",
                        CreatedOn = the_item_record.CreatedOn,
                        ModifiedBy = "1",
                        ModifiedOn = the_item_record.ModifiedOn,
                        LastAction = the_item_record.LastAction,
                        ShortCode = the_item_record.ShortCode1+ the_item_record.ShortCode2,
                        Status = "Active",
                        InventUOMID = "",
                        ShowSeq = "",
                        isMaterial = false,
                        isStockCount =true,
                        isCheckExpire = the_item_record.IsExpiryDateCheck,
                        CsParentItemID = "",
                        isCS =false,
                        CSSupplierID = "",
                        BrandID = the_item_record.BrandID,
                        SupplierID = the_item_record.SupplierID,

                    };
                    dc.EMR_Items.InsertOnSubmit(the_record);

                    if(the_item_record.PackageLevel1Name=="" && the_item_record.PackageLevel2Name == ""  && the_item_record.PackageLevel3Name == "")
                    {
                        string firstUOMID = "";
                        firstUOMID =( ControllerINV_MRItem.SaveUOM("", "1","PCs", "Active ","1", the_item_record.ItemID, "1")).ToString().Split('~')[1];
                        Controller_EMRItemPrice.SavePrice("", "1", the_item_record.ItemID, firstUOMID, the_item_record.ItemPrice.ToString(), the_item_record.ItemPrice.ToString(), "1");

                    }
                    else
                    {
                        string firstUOMID = "";
                        if (the_item_record.PackageLevel1Name != "")
                        {
                            firstUOMID =( ControllerINV_MRItem.SaveUOM("", "1", the_item_record.PackageLevel1Name, "Active ", "1", the_item_record.ItemID, "1")).ToString().Split('~')[1];

                            decimal itemPrice = 0;
                            if (the_item_record.PackageLevel1SellPrice > 0)
                            {
                                itemPrice = Convert.ToDecimal(the_item_record.PackageLevel1SellPrice);

                            }
                            else
                            {
                                itemPrice = the_item_record.ItemPrice;
                            }

                            Controller_EMRItemPrice.SavePrice("", "1", the_item_record.ItemID, firstUOMID, itemPrice.ToString(),itemPrice.ToString(), "1");
                        }

                        if (the_item_record.PackageLevel2Name != "")
                        {
                            string secondUOMID = "";
                            secondUOMID=(ControllerINV_MRItem.SaveUOM("", "1", the_item_record.PackageLevel2Name, "Active ", "2", the_item_record.ItemID, "1")).ToString().Split('~')[1];

                            decimal itemPrice = 0;
                           
                                itemPrice = Convert.ToDecimal(the_item_record.PackageLevel2SellPrice);

                           

                            Controller_EMRItemPrice.SavePrice("", "1", the_item_record.ItemID, secondUOMID, itemPrice.ToString(),itemPrice.ToString(), "1");
                            Controller_EMRItemUOMConversion.SaveUOMConverstion("", "1", the_item_record.ItemID, secondUOMID, firstUOMID, the_item_record.PackageLevel2Qty.ToString(), "Active", "2", "", "1");



                        }

                        if (the_item_record.PackageLevel3Name != "")
                        {
                            string secondUOMID = "";
                            secondUOMID = (ControllerINV_MRItem.SaveUOM("", "1", the_item_record.PackageLevel3Name, "Active ", "3", the_item_record.ItemID, "1")).ToString().Split('~')[1];

                            decimal itemPrice = 0;

                            itemPrice = Convert.ToDecimal(the_item_record.PackageLevel3SellPrice);



                            Controller_EMRItemPrice.SavePrice("", "1", the_item_record.ItemID, secondUOMID, itemPrice.ToString(),itemPrice.ToString(), "1");
                            Controller_EMRItemUOMConversion.SaveUOMConverstion("", "1", the_item_record.ItemID, secondUOMID, firstUOMID, the_item_record.PackageLevel3Qty.ToString(), "Active", "3", "", "1");



                        }


                    }

                }
                dc.SubmitChanges();


                return "!";
            }
            catch (Exception ex)
            {
                return "Error~" + ex.Message;
            }
        }
    }
}