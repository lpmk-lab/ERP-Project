using System;
using System.Web;
using System.Web.Routing;
using System.Web.SessionState;

namespace SS_MER_UI
{
    public class Global : System.Web.HttpApplication
    {

        protected void Application_Start(object sender, EventArgs e)
        {
            RouteTable.Routes.MapPageRoute("portal/login", "portal/login", "~/PortalAdministration/userInterfaces/moduleSystem/login/pageLogin.aspx");
            RouteTable.Routes.MapPageRoute("portal/forget", "portal/forget", "~/PortalAdministration/userInterfaces/moduleSystem/login/pagePasswordForget.aspx");
            RouteTable.Routes.MapPageRoute("portal/changepassword", "portal/changepassword", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysChangePassword/pagechangePassword.aspx");
            RouteTable.Routes.MapPageRoute("portal/modules", "portal/modules", "~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/pageModules.aspx");
            RouteTable.Routes.MapPageRoute("portal/companyprofile", "portal/companyprofile", "~/PortalAdministration/userInterfaces/moduleSystem/systemCompanyProfile/pageCompanyProfile.aspx");
            RouteTable.Routes.MapPageRoute("portal/userdetail", "portal/userdetail", "~/PortalAdministration/userInterfaces/moduleSystem/systemUsers/pageSystemUserDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/users", "portal/users", "~/PortalAdministration/userInterfaces/moduleSystem/systemUsers/pageSystemUsers.aspx");
            RouteTable.Routes.MapPageRoute("portal/roles", "portal/roles", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysUserRole/pageSystemUserRoles.aspx");
            RouteTable.Routes.MapPageRoute("portal/roledetail", "portal/roledetail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysUserRole/pageSystemUserRoleDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/programs", "portal/programs", "~/PortalAdministration/userInterfaces/moduleSystem/systemProgram/pageSystemProgram.aspx");
            RouteTable.Routes.MapPageRoute("portal/organizations", "portal/organizations", "~/PortalAdministration/userInterfaces/moduleSystem/systemOrganization/pageSystemOrganization.aspx");
            RouteTable.Routes.MapPageRoute("portal/organization", "portal/organization", "~/PortalAdministration/userInterfaces/moduleSystem/systemOrganization/pageSystmeOrganizationDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/menus", "portal/menus", "~/PortalAdministration/userInterfaces/moduleSystem/systemMenu/pageSystemMenu.aspx");
            RouteTable.Routes.MapPageRoute("portal/menugroup", "portal/menugroup", "~/PortalAdministration/userInterfaces/moduleSystem/systemMenu/pageSystemMenu.aspx");
            RouteTable.Routes.MapPageRoute("portal/logs", "portal/logs", "~/PortalAdministration/userInterfaces/moduleSystem/systemLog/pageSystemLog.aspx");
            RouteTable.Routes.MapPageRoute("portal/logsuser", "portal/logsuser", "~/PortalAdministration/userInterfaces/moduleSystem/systemLog/pageSystemLogByUser.aspx");
            RouteTable.Routes.MapPageRoute("portal/Attachment", "portal/Attachment", "~/PortalAdministration/userInterfaces/moduleSystem/systemImage/pageAttachment.aspx");

            RouteTable.Routes.MapPageRoute("portal/Attachmentv2", "portal/Attachmentv2", "~/PortalAdministration/userInterfaces/moduleSystem/systemImage/pageAttachmentv2.aspx");

            RouteTable.Routes.MapPageRoute("portal/sysrunningNos", "portal/sysrunningNos", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemRunningNo/pageSystemRunningCode.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysrunningNo", "portal/sysrunningNo", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemRunningNo/pageSystemRunningCodeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/email_templates", "portal/email_templates", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemEmailTemplate/pageSysEmailTemplate.aspx");
            RouteTable.Routes.MapPageRoute("portal/emailTemp_detail", "portal/emailTemp_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemEmailTemplate/pageSysEmailTemplateDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/programGroups", "portal/programGroups", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysProgramGroup/pageProgramGroups.aspx");
            RouteTable.Routes.MapPageRoute("portal/programGroup", "portal/programGroup", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysProgramGroup/pageProgramGroupDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysmenu_detail", "portal/sysmenu_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysMenu/page_systemMenu.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysmenu_list", "portal/sysmenu_list", "~/PortalAdministration/userInterfaces/moduleSystemSingle/SysMenu/page_systemMenus.aspx");

            RouteTable.Routes.MapPageRoute("portal/position", "portal/position", "~/PortalAdministration/userInterfaces/moduleSystemSingle/sysUserPosition/pageSysUserPosition.aspx");
            RouteTable.Routes.MapPageRoute("portal/position_detail", "portal/position_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/sysUserPosition/pageSysUserPositionDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/printandpreview", "portal/printandpreview", "~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/PagePreviewAndPrint.aspx");
            RouteTable.Routes.MapPageRoute("portal/news", "portal/news", "~/PortalAdministration/userInterfaces/moduleSinglePortal/moduleNews/pageNews.aspx");
            RouteTable.Routes.MapPageRoute("portal/news_detail", "portal/news_detail", "~/PortalAdministration/userInterfaces/moduleSinglePortal/moduleNews/pageNewsDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/newsgroup", "portal/newsgroup", "~/PortalAdministration/userInterfaces/moduleSinglePortal/moduleNewsGroup/pageNewsGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/newsgroup_detail", "portal/newsgroup_detail", "~/PortalAdministration/userInterfaces/moduleSinglePortal/moduleNewsGroup/pageNewsGroupDetail.aspx");


            RouteTable.Routes.MapPageRoute("portal/activityType", "portal/activityType", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticActivityType/pageActivityTypes.aspx");
            RouteTable.Routes.MapPageRoute("portal/activityType_detail", "portal/activityType_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticActivityType/pageActivityTypeDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/project_detail", "portal/project_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticProject/pageProjectDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/projects", "portal/projects", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticProject/pageProjects.aspx");

            RouteTable.Routes.MapPageRoute("portal/support", "portal/support", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticSupport/pageSupports.aspx");
            RouteTable.Routes.MapPageRoute("portal/support_detail", "portal/support_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticSupport/pageSupportDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/knowledge_group", "portal/knowledge_group", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticKnowledgeBaseGroup/pageKnowledgeBaseGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/knowledge_group_detail", "portal/knowledge_group_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticKnowledgeBaseGroup/pageKnowledgeBaseGroupDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/knowledge", "portal/knowledge", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticKnowledgeBase/pageKnowledgeBase.aspx");
            RouteTable.Routes.MapPageRoute("portal/knowledge_detail", "portal/knowledge_detail", "~/PortalAdministration/userInterfaces/moduleSystemSingle/ticKnowledgeBase/pageKnowledgeBaseDetail.aspx");



            //Master

            RouteTable.Routes.MapPageRoute("portal/positions", "portal/positions", "~/PortalAdministration/userInterfaces/moduleMaster/masterPosition/pagePosition.aspx");

            RouteTable.Routes.MapPageRoute("portal/companytypes", "portal/companytypes", "~/PortalAdministration/userInterfaces/moduleMaster/masterCompanyType/pageCompanyType.aspx");
            RouteTable.Routes.MapPageRoute("portal/companytypedetail", "portal/companytypedetail", "~/PortalAdministration/userInterfaces/moduleMaster/masterCompanyType/pageCompanyTypeDetail.aspx");
            //sYSTEM

            RouteTable.Routes.MapPageRoute("portal/sysprograms", "portal/sysprograms", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemProgramHR/pageSysProgram.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysprogram", "portal/sysprogram", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemProgramHR/pageSysProgramDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/syssetting", "portal/syssetting", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemSetting/pageSysSettingDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysusers", "portal/sysusers", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemUserHR/pageSysUser.aspx");
            RouteTable.Routes.MapPageRoute("portal/sysuser", "portal/sysuser", "~/PortalAdministration/userInterfaces/moduleSystemSingle/systemUserHR/pageSysUserDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/platform", "portal/platform", "~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/PlatformPage.aspx");


            //Master
            RouteTable.Routes.MapPageRoute("portal/mst_stages", "portal/mst_stages", "~/PortalAdministration/userInterfaces/moduleMaster/MstStage/pageMstStage.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstStage_detail", "portal/mstStage_detail", "~/PortalAdministration/userInterfaces/moduleMaster/MstStage/pageMstStageDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_countries", "portal/mst_countries", "~/PortalAdministration/userInterfaces/moduleMaster/MstCountry/pageMstCountry.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstCountry_detail", "portal/mstCountry_detail", "~/PortalAdministration/userInterfaces/moduleMaster/MstCountry/pageMstCountryDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/mst_townships", "portal/mst_townships", "~/PortalAdministration/userInterfaces/moduleMaster/MstTownship/pageMstTownship.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstTownship_detail", "portal/mstTownship_detail", "~/PortalAdministration/userInterfaces/moduleMaster/MstTownship/pageMstTownshipDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_cities", "portal/mst_cities", "~/PortalAdministration/userInterfaces/moduleMaster/MstCity/pageMstCity.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstCity_detail", "portal/mstCity_detail", "~/PortalAdministration/userInterfaces/moduleMaster/MstCity/pageMstCityDetail.aspx");


            RouteTable.Routes.MapPageRoute("portal/lettertype", "portal/lettertype", "~/PortalAdministration/userInterfaces/moduleMaster/EMR_LetterType/pageEMR_LetterType.aspx");
            RouteTable.Routes.MapPageRoute("portal/lettertype_detail", "portal/lettertype_detail", "~/PortalAdministration/userInterfaces/moduleMaster/EMR_LetterType/pageEMR_LetterTypeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/item_group", "portal/item_group", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstGeneric/pageEMRGenerics.aspx");
            RouteTable.Routes.MapPageRoute("portal/item_Branch", "portal/item_Branch", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstBranch/pageMstBranch.aspx");

            RouteTable.Routes.MapPageRoute("portal/station", "portal/station", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstStation/page_MER_Station.aspx");
            RouteTable.Routes.MapPageRoute("portal/countries", "portal/countries", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstCountry/page_MER_Country.aspx");

            //Armo
            RouteTable.Routes.MapPageRoute("portal/market", "portal/market", "~/PortalAdministration/userInterfaces/moduleArmo/market/page_market.aspx");
            RouteTable.Routes.MapPageRoute("portal/category", "portal/category", "~/PortalAdministration/userInterfaces/moduleArmo/category/page_category.aspx");
            RouteTable.Routes.MapPageRoute("portal/price", "portal/price", "~/PortalAdministration/userInterfaces/moduleArmo/price/page_priceList.aspx");
            RouteTable.Routes.MapPageRoute("portal/price_detail", "portal/price_detail", "~/PortalAdministration/userInterfaces/moduleArmo/price/page_priceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/units", "portal/units", "~/PortalAdministration/userInterfaces/moduleArmo/unit/page_unit.aspx");
            RouteTable.Routes.MapPageRoute("portal/commodities", "portal/commodities", "~/PortalAdministration/userInterfaces/moduleArmo/commodity/page_commodity.aspx");
            RouteTable.Routes.MapPageRoute("portal/commodity_detail", "portal/commodity_detail", "~/PortalAdministration/userInterfaces/moduleArmo/commodity/page_commoditydetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/faqs", "portal/faqs", "~/PortalAdministration/userInterfaces/moduleArmo/faq/page_faq.aspx");
            RouteTable.Routes.MapPageRoute("portal/faq_detail", "portal/faq_detail", "~/PortalAdministration/userInterfaces/moduleArmo/faq/page_faqdetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/ads", "portal/ads", "~/PortalAdministration/userInterfaces/moduleArmo/ads/page_ads.aspx");
            RouteTable.Routes.MapPageRoute("portal/ads_detail", "portal/ads_detail", "~/PortalAdministration/userInterfaces/moduleArmo/ads/page_adsdetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/newspage_detail", "portal/newspage_detail", "~/PortalAdministration/userInterfaces/moduleArmo/News/page_NewsDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/news_list", "portal/news_list", "~/PortalAdministration/userInterfaces/moduleArmo/News/page_NewsList.aspx");
            RouteTable.Routes.MapPageRoute("portal/news_category", "portal/news_category", "~/PortalAdministration/userInterfaces/moduleArmo/newsCategory/page_newsCategory.aspx");
            RouteTable.Routes.MapPageRoute("portal/prize_list", "portal/prize_list", "~/PortalAdministration/userInterfaces/moduleArmo/prize/page_prizeList.aspx");
            RouteTable.Routes.MapPageRoute("portal/prize_detail", "portal/prize_detail", "~/PortalAdministration/userInterfaces/moduleArmo/prize/page_prizeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/survey_list", "portal/survey_list", "~/PortalAdministration/userInterfaces/moduleArmo/survey/page_surveyList.aspx");
            RouteTable.Routes.MapPageRoute("portal/survey_detail", "portal/survey_detail", "~/PortalAdministration/userInterfaces/moduleArmo/survey/page_surveyDetail.aspx");
            //Notification
            RouteTable.Routes.MapPageRoute("portal/notification", "portal/notification", "~/PortalAdministration/userInterfaces/moduleArmo/welcome_notification/page_Notification.aspx");
            RouteTable.Routes.MapPageRoute("portal/notification_detail", "portal/notification_detail", "~/PortalAdministration/userInterfaces/moduleArmo/welcome_notification/page_NotificationDetail.aspx");

            //Question
            RouteTable.Routes.MapPageRoute("portal/question_list", "portal/question_list", "~/PortalAdministration/userInterfaces/moduleArmo/question/page_question.aspx");
            RouteTable.Routes.MapPageRoute("portal/question_detail", "portal/question_detail", "~/PortalAdministration/userInterfaces/moduleArmo/question/page_questionDetail.aspx");

            //Armo Ordering
            RouteTable.Routes.MapPageRoute("portal/city_list", "portal/city_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/city/page_city.aspx");
            RouteTable.Routes.MapPageRoute("portal/city_detail", "portal/city_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/city/page_citydetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/country_list", "portal/country_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/country/page_country.aspx");
            RouteTable.Routes.MapPageRoute("portal/country_detail", "portal/country_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/country/page_countrydetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/township_list", "portal/township_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/township/page_township.aspx");
            RouteTable.Routes.MapPageRoute("portal/saleperson_list", "portal/saleperson_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/salePerson/page_salePerson.aspx");

            RouteTable.Routes.MapPageRoute("portal/itemGroup", "portal/itemGroup", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/itemGroup/page_itemGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_items", "portal/mst_items", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/item/page_Item.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstItem_detail", "portal/mstItem_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/item/page_ItemDetail.aspx");
           
            RouteTable.Routes.MapPageRoute("portal/mst_car", "portal/mst_car", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/car/page_Car.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstCar_detail", "portal/mstCar_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/car/page_CarDetail.aspx");
            //RouteTable.Routes.MapPageRoute("portal/order_detail", "portal/order_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/order/page_OrderDetail.aspx");
            //RouteTable.Routes.MapPageRoute("portal/order_list", "portal/order_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/order/page_OrderList.aspx");
            //RouteTable.Routes.MapPageRoute("portal/invoice_list", "portal/invoice_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/invoice/page_SaleInvoices.aspx");
            //RouteTable.Routes.MapPageRoute("portal/invoice_detail", "portal/invoice_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/invoice/page_SaleInvoiceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/leader_detail", "portal/leader_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/ordLeader/page_LeaderDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/leader_list", "portal/leader_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/ordLeader/page_Leader.aspx");
            RouteTable.Routes.MapPageRoute("portal/warehouse", "portal/warehouse", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/ordWarehouse/page_Warehouse.aspx");
            RouteTable.Routes.MapPageRoute("portal/surveyAnswer_list", "portal/surveyAnswer_list", "~/PortalAdministration/userInterfaces/moduleArmo/surveyAnswer/page_surveyAnswerList.aspx");
            RouteTable.Routes.MapPageRoute("portal/surveyAnswer_detail", "portal/surveyAnswer_detail", "~/PortalAdministration/userInterfaces/moduleArmo/surveyAnswer/page_surveyAnswerDetail.aspx");

            //Favourite
            RouteTable.Routes.MapPageRoute("portal/favourite_detail", "portal/favourite_detail", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/ordFavourite/page_FavouriteDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/favourite_list", "portal/favourite_list", "~/PortalAdministration/userInterfaces/moduleArmoOrdering/ordFavourite/page_Favourite.aspx");

            //EMR
            RouteTable.Routes.MapPageRoute("portal/service_person", "portal/service_person", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_doctor/pageMstDoctorDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/service_persons", "portal/service_persons", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_doctor/pageMstDoctor.aspx");
            RouteTable.Routes.MapPageRoute("portal/location", "portal/location", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_location/pageMst_location.aspx");
            RouteTable.Routes.MapPageRoute("portal/location_detail", "portal/location_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_location/pageMst_locationDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/service_types", "portal/service_types", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstServiceType/pageServiceTypes.aspx");
            RouteTable.Routes.MapPageRoute("portal/service_type", "portal/service_type", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstServiceType/pageServiceType.aspx");

            RouteTable.Routes.MapPageRoute("portal/mst_patients", "portal/mst_patients", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstCustomer/pageMstCustomers.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_patient", "portal/mst_patient", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstCustomer/pageMstCustomer.aspx");
            RouteTable.Routes.MapPageRoute("portal/customer_importExcel", "portal/customer_importExcel", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstCustomer/pageCustomerExcelImport.aspx");

            RouteTable.Routes.MapPageRoute("portal/item_category", "portal/item_category", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_itemgroup/pageMstItemGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/item_category_detial", "portal/item_category_detial", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_itemgroup/pageMstItemGroupDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/patient_list", "portal/patient_list", "~/PortalAdministration/userInterfaces/moduleEMR/patientDetail/pagePatient.aspx");
            RouteTable.Routes.MapPageRoute("portal/patient_detail", "portal/patient_detail", "~/PortalAdministration/userInterfaces/moduleEMR/patientDetail/pagePatientDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_suppliers", "portal/mst_suppliers", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstSupplier/pageMstSupplier.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstSupplier_detail", "portal/mstSupplier_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstSupplier/pageMstSupplierDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/mst_brands", "portal/mst_brands", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstBrand/pageMstBrand.aspx");
            RouteTable.Routes.MapPageRoute("portal/mstBrand_detail", "portal/mstBrand_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstBrand/pageMstBrandDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/items", "portal/items", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstItem/pageMstItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/item", "portal/item", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstItem/pageMstItemDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/itemExcel", "portal/itemExcel", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstItem/pageItemExcelImport.aspx");
            RouteTable.Routes.MapPageRoute("portal/item_price_change", "portal/item_price_change", "~/PortalAdministration/userInterfaces/moduleEMRMaster/ItemPriceChange/pageItemPriceChange.aspx");

            //RouteTable.Routes.MapPageRoute("portal/staff", "portal/staff", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstStaff/pageMstStaff.aspx");
            //RouteTable.Routes.MapPageRoute("portal/stafsf", "portal/staffs", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstStaff/pageMstStaffs.aspx");



            RouteTable.Routes.MapPageRoute("portal/visit_list", "portal/visit_list", "~/PortalAdministration/userInterfaces/moduleEMR/visit/pageVisit.aspx");
            RouteTable.Routes.MapPageRoute("portal/visit_detail", "portal/visit_detail", "~/PortalAdministration/userInterfaces/moduleEMR/visit/pageVisitDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/visitRecord_list", "portal/visitRecord_list", "~/PortalAdministration/userInterfaces/moduleEMR/visitRecord/pageVisitRecord.aspx");
            RouteTable.Routes.MapPageRoute("portal/visitRecord_detail", "portal/visitRecord_detail", "~/PortalAdministration/userInterfaces/moduleEMR/visitRecord/pageVisitRecordDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/inPatientReport", "portal/inPatientReport", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageInPatientMedicalReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/letterReport", "portal/letterReport", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageLettersPeport.aspx");
            RouteTable.Routes.MapPageRoute("portal/Product_sticker", "portal/Product_sticker", "~/PortalAdministration/userInterfaces/moduleEMR/visit/rpt_Visit_Sticker.aspx");
            RouteTable.Routes.MapPageRoute("portal/tonodata_list", "portal/tonodata_list", "~/PortalAdministration/userInterfaces/moduleEMR/TONO/page_tonoList.aspx");
            RouteTable.Routes.MapPageRoute("portal/tonodata_detail", "portal/tonodata_detail", "~/PortalAdministration/userInterfaces/moduleEMR/TONO/page_tonoDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/eyeTest_list", "portal/eyeTest_list", "~/PortalAdministration/userInterfaces/moduleEMR/EyeTest/page_eyeTestList.aspx");
            RouteTable.Routes.MapPageRoute("portal/eyeTest_detail", "portal/eyeTest_detail", "~/PortalAdministration/userInterfaces/moduleEMR/EyeTest/page_eyeTestDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/itemuom_convertion_detial", "portal/itemuom_convertion_detial", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_ItemConverstion/pageItemUOMConverstionDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/itemuom_convertion", "portal/itemuom_convertion", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_ItemConverstion/pageItemUOMConverstion.aspx");
            RouteTable.Routes.MapPageRoute("portal/itembarcode_detial", "portal/itembarcode_detial", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_ItemBarCode/pageMstItemBarcodeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/itembarcode_report", "portal/itembarcode_report", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_ItemBarCode/pageReportBarcode.aspx");
            RouteTable.Routes.MapPageRoute("portal/itembarcode", "portal/itembarcode", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_ItemBarCode/pageMstItemBarcode.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_certificate", "portal/report_certificate", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageMedicalCertificate.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_opdRecord", "portal/report_opdRecord", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageOPDRecord.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_patienthistory", "portal/report_patienthistory", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageHistorySearch.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_airtrival", "portal/report_airtrival", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageAirtravel_Medicalcertificate.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_invoice", "portal/report_invoice", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageInvoiceReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_labInvoice", "portal/report_labInvoice", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageLabInvoiceReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_labResult", "portal/report_labResult", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageLabResult.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_clinic_invoice", "portal/report_clinic_invoice", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageClinicReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/speciality_group", "portal/speciality_group", "~/PortalAdministration/userInterfaces/moduleEMRMaster/SpecialityGroup/pageSpecialityGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/speciality", "portal/speciality", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Speciality/pageEMRSpeciality.aspx");
            RouteTable.Routes.MapPageRoute("portal/speciality_detail", "portal/speciality_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Speciality/pageEMRSpecialitiyDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/allergytype", "portal/allergytype", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstAllergyType/pageEMRAllergyType.aspx");
            RouteTable.Routes.MapPageRoute("portal/allergytype_detail", "portal/allergytype_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstAllergyType/pageEMRAllergyTypeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/allergytype_group", "portal/allergytype_group", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstAllergyTypeGroup/pageEMRAllergyTypeGroup.aspx");
            RouteTable.Routes.MapPageRoute("portal/currency_exchange", "portal/currency_exchange", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstCurrencyExchange/pageExchangeCurrency.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_deposit", "portal/report_deposit", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageDepositReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_po_voucher", "portal/report_po_voucher", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pagePurchaseOrderVoucher.aspx");

            RouteTable.Routes.MapPageRoute("portal/emrhistory_search", "portal/emrhistory_search", "~/PortalAdministration/userInterfaces/moduleEMR/EMRHistorySearch/pageEMRHistorySearch.aspx");

            RouteTable.Routes.MapPageRoute("portal/vitalSign_list", "portal/vitalSign_list", "~/PortalAdministration/userInterfaces/moduleEMR/vitalSign/page_VitalSign.aspx");
            RouteTable.Routes.MapPageRoute("portal/vitalSign_detail", "portal/vitalSign_detail", "~/PortalAdministration/userInterfaces/moduleEMR/vitalSign/page_VitalSignDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/staffs", "portal/staffs", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstOperator/page_operator.aspx");
            RouteTable.Routes.MapPageRoute("portal/staff", "portal/staff", "~/PortalAdministration/userInterfaces/moduleEMRMaster/MstOperator/page_operatorDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/patient_visit_count", "portal/patient_visit_count", "~/PortalAdministration/userInterfaces/moduleEMR/patientVisitCount/pagePatientVisit.aspx");

            RouteTable.Routes.MapPageRoute("portal/insurance", "portal/insurance", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_Insurance/page_Insurance.aspx");
            RouteTable.Routes.MapPageRoute("portal/insurance_detail", "portal/insurance_detail", "~/PortalAdministration/userInterfaces/moduleEMRMaster/Mst_Insurance/page_InsuranceDetail.aspx");
            //Fin_Module
            RouteTable.Routes.MapPageRoute("portal/expense_session_list", "portal/expense_session_list", "~/PortalAdministration/userInterfaces/moduleFinance/FinExpenseSession/pageFinExpenseSession.aspx");
            RouteTable.Routes.MapPageRoute("portal/expense_session_detail", "portal/expense_session_detail", "~/PortalAdministration/userInterfaces/moduleFinance/FinExpenseSession/pageFinExpenseSessionDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/deposits", "portal/deposits", "~/PortalAdministration/userInterfaces/moduleFinance/FinDeposit/pageFinDeposits.aspx");
            RouteTable.Routes.MapPageRoute("portal/deposit", "portal/deposit", "~/PortalAdministration/userInterfaces/moduleFinance/FinDeposit/pageFinDeposit.aspx");

            RouteTable.Routes.MapPageRoute("portal/daily_expenses", "portal/daily_expenses", "~/PortalAdministration/userInterfaces/moduleFinance/FinExpense/pageFinExpense.aspx");
            RouteTable.Routes.MapPageRoute("portal/daily_expense", "portal/daily_expense", "~/PortalAdministration/userInterfaces/moduleFinance/FinExpense/pageFinExpenseDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/cashFlow_db", "portal/cashFlow_db", "~/PortalAdministration/userInterfaces/moduleFinance/CashFlowDashboard/pageCashFlowDashboard.aspx");
            RouteTable.Routes.MapPageRoute("portal/yearly_db", "portal/yearly_db", "~/PortalAdministration/userInterfaces/moduleFinance/CashFlowDashboard/pageYearlyDashboard.aspx");
            RouteTable.Routes.MapPageRoute("portal/monthly_db", "portal/monthly_db", "~/PortalAdministration/userInterfaces/moduleFinance/CashFlowDashboard/pageMonthlyAdjustIncomeDashboard.aspx");

            RouteTable.Routes.MapPageRoute("portal/income_session_list", "portal/income_session_list", "~/PortalAdministration/userInterfaces/moduleFinance/FinIncomeSession/pageFinIncomeSession.aspx");
            RouteTable.Routes.MapPageRoute("portal/income_session_detail", "portal/income_session_detail", "~/PortalAdministration/userInterfaces/moduleFinance/FinIncomeSession/pageFinIncomeSessionDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/daily_incomes", "portal/daily_incomes", "~/PortalAdministration/userInterfaces/moduleFinance/FinIncome/pageFinIncome.aspx");
            RouteTable.Routes.MapPageRoute("portal/daily_income", "portal/daily_income", "~/PortalAdministration/userInterfaces/moduleFinance/FinIncome/pageFinIncomeDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/purchase_orders", "portal/purchase_orders", "~/PortalAdministration/userInterfaces/moduleFinance/PurchaceOrder/pagePurchaseOrder.aspx");
            RouteTable.Routes.MapPageRoute("portal/purchase_order", "portal/purchase_order", "~/PortalAdministration/userInterfaces/moduleFinance/PurchaceOrder/pagePurchaseOrderDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/purchase_order_report", "portal/purchase_order_report", "~/PortalAdministration/userInterfaces/moduleFinance/PurchaceOrder/pagePurchaseOrderReport.aspx");

            RouteTable.Routes.MapPageRoute("portal/salereturns", "portal/salereturns", "~/PortalAdministration/userInterfaces/moduleFinance/SaleReturn/pageSaleReturn.aspx");
            RouteTable.Routes.MapPageRoute("portal/salereturn", "portal/salereturn", "~/PortalAdministration/userInterfaces/moduleFinance/SaleReturn/pageSaleReturnDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/report_stockmove_voucher", "portal/report_stockmove_voucher", "~/PortalAdministration/userInterfaces/moduleEMR/reports/page_StockTransferVoucher.aspx");
            //Inventory Module
            RouteTable.Routes.MapPageRoute("portal/issue_list", "portal/issue_list", "~/PortalAdministration/userInterfaces/moduleInventory/storeIssue/pageStoreIssue.aspx");
            RouteTable.Routes.MapPageRoute("portal/issue_detail", "portal/issue_detail", "~/PortalAdministration/userInterfaces/moduleInventory/storeIssue/pageStoreIssueDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/mr_list", "portal/mr_list", "~/PortalAdministration/userInterfaces/moduleInventory/MaterialRequest/pageMaterialRequest.aspx");
            RouteTable.Routes.MapPageRoute("portal/mr_detail", "portal/mr_detail", "~/PortalAdministration/userInterfaces/moduleInventory/MaterialRequest/pageMaterialRequestDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/store_receives", "portal/store_receives", "~/PortalAdministration/userInterfaces/moduleInventory/storeReceipt/pageStoreReceipt.aspx");
            RouteTable.Routes.MapPageRoute("portal/store_receive", "portal/store_receive", "~/PortalAdministration/userInterfaces/moduleInventory/storeReceipt/pageStoreReceiptDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/stockIns", "portal/stockIns", "~/PortalAdministration/userInterfaces/moduleInventory/stockIn/pageStockIn.aspx");
            RouteTable.Routes.MapPageRoute("portal/stockIn", "portal/stockIn", "~/PortalAdministration/userInterfaces/moduleInventory/stockIn/pageStockInDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/consignments", "portal/consignments", "~/PortalAdministration/userInterfaces/moduleInventory/consignment/pageConsignment.aspx");
            RouteTable.Routes.MapPageRoute("portal/consignment", "portal/consignment", "~/PortalAdministration/userInterfaces/moduleInventory/consignment/pageConsignmentDetail.aspx");

            RouteTable.Routes.MapPageRoute("portal/item_by_expire", "portal/item_by_expire", "~/PortalAdministration/userInterfaces/moduleInventory/ItemByExpireDate/pageItemByExpireDate.aspx");

            RouteTable.Routes.MapPageRoute("portal/stockIn_excelImport", "portal/stockIn_excelImport", "~/PortalAdministration/userInterfaces/moduleInventory/stockIn/pageStockInExcelImport.aspx");
            RouteTable.Routes.MapPageRoute("portal/stockMove", "portal/stockMove", "~/PortalAdministration/userInterfaces/moduleInventory/locationMove/pageLocationMoveDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/stockMoves", "portal/stockMoves", "~/PortalAdministration/userInterfaces/moduleInventory/locationMove/pageLocationMove.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_balance", "portal/stock_balance", "~/PortalAdministration/userInterfaces/moduleInventory/stockBalance/pageStockBalance.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_request_balance", "portal/stock_request_balance", "~/PortalAdministration/userInterfaces/moduleInventory/stockRequestBalance/pageStockRequestBalance.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_adjustments", "portal/stock_adjustments", "~/PortalAdministration/userInterfaces/moduleInventory/stockAdjustment/pageStockAdjustment.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_adjustment", "portal/stock_adjustment", "~/PortalAdministration/userInterfaces/moduleInventory/stockAdjustment/pageStockAdjustmentDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_exceptions", "portal/stock_exceptions", "~/PortalAdministration/userInterfaces/moduleInventory/stockException/pageStockException.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_exception", "portal/stock_exception", "~/PortalAdministration/userInterfaces/moduleInventory/stockException/pageStockExceptionDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_in_supplier", "portal/stock_in_supplier", "~/PortalAdministration/userInterfaces/moduleMaster/MstStockInsupplier/page_Mst_Supplier.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_in_supplier_detail", "portal/stock_in_supplier_detail", "~/PortalAdministration/userInterfaces/moduleMaster/MstStockInsupplier/page_Mst_SupplierDetail.aspx");
            //Billing Module
            RouteTable.Routes.MapPageRoute("portal/order_list", "portal/order_list", "~/PortalAdministration/userInterfaces/moduleBilling/EMROrder/page_EMROrder.aspx");
            RouteTable.Routes.MapPageRoute("portal/order_detail", "portal/order_detail", "~/PortalAdministration/userInterfaces/moduleBilling/EMROrder/page_EMROrderDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/pharmacy_invoice", "portal/pharmacy_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/Invoice/page_EMRInvoiceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/pharmacy_invoices", "portal/pharmacy_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/Invoice/page_EMRInvoice.aspx");
            RouteTable.Routes.MapPageRoute("portal/luckydraw", "portal/luckydraw", "~/PortalAdministration/userInterfaces/moduleBilling/LuckyDraw/PageLuckDraw.aspx");
            RouteTable.Routes.MapPageRoute("portal/luckydrawitem", "portal/luckydrawitem", "~/PortalAdministration/userInterfaces/moduleBilling/LuckyDraw/pageLuckyDrawItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/luckcollects", "portal/luckcollects", "~/PortalAdministration/userInterfaces/moduleBilling/LuckyDrawCollect/pageLuckDrawCollect.aspx");
            RouteTable.Routes.MapPageRoute("portal/luckcollect", "portal/luckcollect", "~/PortalAdministration/userInterfaces/moduleBilling/LuckyDrawCollect/pageLuckDrawCollectDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/glasses_invoice", "portal/glasses_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/LabVoucherInvoice/page_EMRInvoiceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/glasses_invoices", "portal/glasses_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/LabVoucherInvoice/page_EMRInvoice.aspx");

            RouteTable.Routes.MapPageRoute("portal/ult_invoice", "portal/ult_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/UltraSoundVoucherInvoice/page_EMRInvoiceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/ult_invoices", "portal/ult_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/UltraSoundVoucherInvoice/page_EMRInvoice.aspx");

            RouteTable.Routes.MapPageRoute("portal/xray_invoice", "portal/xray_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/XrayVoucherInvoice/page_EMRInvoiceDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/xray_invoices", "portal/xray_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/XrayVoucherInvoice/page_EMRInvoice.aspx");

            RouteTable.Routes.MapPageRoute("portal/credit_balances", "portal/credit_balances", "~/PortalAdministration/userInterfaces/moduleBilling/CreditRemain/page_EMRCreditRemain.aspx");
            RouteTable.Routes.MapPageRoute("portal/doctor_Incentive", "portal/doctor_Incentive", "~/PortalAdministration/userInterfaces/moduleBilling/DoctorIncentive/pageDoctorIncentive.aspx");
            RouteTable.Routes.MapPageRoute("portal/consignment_refund", "portal/consignment_refund", "~/PortalAdministration/userInterfaces/moduleFinance/FinConsignmentRefund/pageFinConsignmentRefundDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/consignment_refunds", "portal/consignment_refunds", "~/PortalAdministration/userInterfaces/moduleFinance/FinConsignmentRefund/pageFinConsignmentRefund.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_byitem", "portal/sale_report_byitem", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryByItem/pageReportSummryByItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_byitemquterly", "portal/sale_report_byitemquterly", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryByItemQuterly/pageReportSummryByItemQuterly.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_byinvoiceitem", "portal/sale_report_byinvoiceitem", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryByInvocieItem/ReportSummryByInvocieItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_bydate", "portal/sale_report_bydate", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryByDate/pageReportSummryBydate.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_bysaleperson", "portal/sale_report_bysaleperson", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryBySalePerson/ReportSummryBySalePerson.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_byTotalCount", "portal/sale_report_byTotalCount", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummryByTotalCount/pageReportSummryByTotalCount.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_byservice", "portal/sale_report_byservice", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummaryServiceType/pageReportSummaryServiceType.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_bydoctor", "portal/sale_report_bydoctor", "~/PortalAdministration/userInterfaces/moduleBilling/ReportSummaryDoctor/pageReportSummaryDoctor.aspx");
            RouteTable.Routes.MapPageRoute("portal/sale_report_summary", "portal/sale_report_summary", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageSaleSummarybySalePerson.aspx");

            RouteTable.Routes.MapPageRoute("portal/credit_note", "portal/credit_note", "~/PortalAdministration/userInterfaces/moduleBilling/CreditReceive/pageCreditReceiveDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/credit_notes", "portal/credit_notes", "~/PortalAdministration/userInterfaces/moduleBilling/CreditReceive/pageCreditReceive.aspx");
            RouteTable.Routes.MapPageRoute("portal/payable_balances", "portal/payable_balances", "~/PortalAdministration/userInterfaces/moduleBilling/CreditPaid/pageCreditPaidRemain.aspx");
            RouteTable.Routes.MapPageRoute("portal/payable_notes", "portal/payable_notes", "~/PortalAdministration/userInterfaces/moduleBilling/CreditPaid/pageCreditPaid.aspx");
            RouteTable.Routes.MapPageRoute("portal/payable_note", "portal/payable_note", "~/PortalAdministration/userInterfaces/moduleBilling/CreditPaid/pageCreditPaidDetail.aspx");

            //RouteTable.Routes.MapPageRoute("portal/payment_list", "portal/payment_list", "~/PortalAdministration/userInterfaces/moduleBilling/InvoicePayment/pageInvoicePayment.aspx");

            RouteTable.Routes.MapPageRoute("portal/clinic_invoice", "portal/clinic_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/EMRClinic/page_EMRClinic.aspx");
            RouteTable.Routes.MapPageRoute("portal/clinic_invoices", "portal/clinic_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/EMRClinic/page_EMRClinics.aspx");
            RouteTable.Routes.MapPageRoute("portal/operation_invoice", "portal/operation_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/EMROT/page_EMROTDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/operation_invoices", "portal/operation_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/EMROT/page_EMROT.aspx");
            RouteTable.Routes.MapPageRoute("portal/inpatient_invoice", "portal/inpatient_invoice", "~/PortalAdministration/userInterfaces/moduleBilling/EMRInPatient/page_EMRInPatient.aspx");
            RouteTable.Routes.MapPageRoute("portal/inpatient_invoices", "portal/inpatient_invoices", "~/PortalAdministration/userInterfaces/moduleBilling/EMRInPatient/page_EMRInPatients.aspx");
            RouteTable.Routes.MapPageRoute("portal/inpatient_report", "portal/inpatient_report", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageInpatientReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/operation_report", "portal/operation_report", "~/PortalAdministration/userInterfaces/moduleEMR/reports/pageOperationFormReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/saleItem_report", "portal/saleItem_report", "~/PortalAdministration/userInterfaces/Report/SaleItemReport/pageReportsaleItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/salePerson_report", "portal/salePerson_report", "~/PortalAdministration/userInterfaces/Report/SalePersonReport/pageReportsaleperson.aspx");
            RouteTable.Routes.MapPageRoute("portal/saleItem_reporthtml", "portal/saleItem_reporthtml", "~/PortalAdministration/userInterfaces/Report/SaleItemReport/pageRptSaleItem.aspx");
            RouteTable.Routes.MapPageRoute("portal/saledaily_reporthtml", "portal/saledaily_reporthtml", "~/PortalAdministration/userInterfaces/Report/DailyRPT/page_dailySaleReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/monthly_incomes", "portal/monthly_incomes", "~/PortalAdministration/userInterfaces/moduleFinance/FinMonthlyIncome/pageFinMonthlyIncomes.aspx");
            RouteTable.Routes.MapPageRoute("portal/monthly_income", "portal/monthly_income", "~/PortalAdministration/userInterfaces/moduleFinance/FinMonthlyIncome/pageFinMonthlyIncomeDetail.aspx");
            RouteTable.Routes.MapPageRoute("portal/lab_result", "portal/lab_result", "~/PortalAdministration/userInterfaces/MouldOutSide/pageLabResult.aspx");
            RouteTable.Routes.MapPageRoute("portal/lab_results", "portal/lab_results", "~/PortalAdministration/userInterfaces/MouldOutSide/pageLabResults.aspx");
            RouteTable.Routes.MapPageRoute("portal/saleservice_reporthtml", "portal/saleservice_reporthtml", "~/PortalAdministration/userInterfaces/Report/ServiceReport/page_serviceReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/reportStockbalance", "portal/reportStockbalance", "~/PortalAdministration/userInterfaces/Report/StockBalance/reportStockBalance.aspx");
            RouteTable.Routes.MapPageRoute("portal/doctor_reporthtml", "portal/doctor_reporthtml", "~/PortalAdministration/userInterfaces/Report/DoctorSummaryReport/page_doctorReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/saleinvoiceItem_reporthtml", "portal/saleinvoiceItem_reporthtml", "~/PortalAdministration/userInterfaces/Report/SaleItemInvoiceReport/page_itemInvoiceReport.aspx");
            RouteTable.Routes.MapPageRoute("portal/po_reporthtml", "portal/po_reporthtml", "~/PortalAdministration/userInterfaces/Report/PO_Report/page_PO_Report.aspx");
            RouteTable.Routes.MapPageRoute("portal/report_bystockbalance", "portal/report_bystockbalance", "~/PortalAdministration/userInterfaces/Report/InventoryStockBalanceReport/page_InventoryBalance.aspx");
            RouteTable.Routes.MapPageRoute("portal/stock_moveitem", "portal/stock_moveitem", "~/PortalAdministration/userInterfaces/moduleBilling/ReportStoreMoveItem/pageReportStockMoveItem.aspx");
        }

        protected void Session_Start(object sender, EventArgs e)
        {

        }

        protected void Application_BeginRequest(object sender, EventArgs e)
        {

        }

        protected void Application_AuthenticateRequest(object sender, EventArgs e)
        {
            HttpContext.Current.SetSessionStateBehavior(SessionStateBehavior.Required);
        }

        protected void Application_Error(object sender, EventArgs e)
        {

        }

        protected void Session_End(object sender, EventArgs e)
        {

        }

        protected void Application_End(object sender, EventArgs e)
        {

        }
    }
}