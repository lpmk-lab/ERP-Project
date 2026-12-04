using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using SS_MER_MobileApp.LINQ;

namespace SS_MER_MobileApp.Models
{
    public class Model
    {
        public class ResponseToMobile
        {
            public string ResponseData { get; set; }
            public string ResponseInfo { get; set; }
        }
        public class ResponseInfo
        {
            public string Code { get; set; }
            public string Message { get; set; }
        }
        public class Return_login
        {
            public string UserID { get; set; }
            public string UserCode { get; set; }
            public string UserName { get; set; }
            public string LastLogin { get; set; }
            public string Password { get; set; }
            public string Note { get; set; }
            public string CreatedBy { get; set; }
            public string ModifiedBy { get; set; }
            public string DepartmentCode { get; set; }
            public string ModifiedByName { get; set; }
            public string DepartmentID { get; set; }
            public string DepartmentName { get; set; }
            public string RoleID { get; set; }
            public string RoleName { get; set; }
            public string Email { get; set; }
            public string PositionName { get; set; }
            public string PositionID { get; set; }
            public string StationID { get; set; }
            public List<UserRoleProgram> ProgramList { get; set; }
        }    
               
        public class UserRoleProgram
        {
            public string SysProgramId { get; set; }
            public string ProgramCode { get; set; }
            public string ProgramName { get; set; }
            public string SystemgroupID { get; set; }
        }

        public class Access
        {
            public bool AllowView { get; set; }
            public bool AllowDelete { get; set; }
            public bool AllowCreate { get; set; }
            public bool AllowDecision { get; set; }
            public bool AllowAllDepartment { get; set; }
            public bool AllowUpdate { get; set; }

        }           
        public class ItemSummary
        {
            public string ItemID { get; set; }
            public string ItemName { get; set; }
            public string GenericName { get; set; }
            public string RefNo { get; set; }                      
            public string BarCode { get; set; }            
            public string TotalQty { get; set; }
            public string Manufacture { get; set; }
            public string Country { get; set; }
            public List<Item_Detail> ItemDetail { get; set; }
        }         
        public class INV_ItemDetailList
        {
            public string ItemName { get; set; }
            public string GenericName { get; set; }
            public string RefNo { get; set; }
            public string Manufacture { get; set; }
            public string Country { get; set; }
            public List<Item_Detail> Item_Detail { get; set; }
        }
        public class Item_Detail
        {
            public string Location { get; set; }
            public string Balance { get; set; }

        }
        public class RequestItem
        {
            public string MRID { get; set; }
            public string MRNo { get; set; }
            public string MRDate { get; set; }
            public string MRType { get; set; }
            public string RequestByID { get; set; }
            public string RequestToID { get; set; }
            public string StationID { get; set; }
            public string MRStatus { get; set; }
            public string ApprovedBy { get; set; }
            public string SuperApprovedBy { get; set; }
            public string ApprovedRemark { get; set; }
            public string StatusRemark { get; set; }
            public string CreatedBy { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedBy { get; set; }
            public string ModifiedOn { get; set; }
        }
        public class RequestItemDetail
        {
            public string MRItemID { get; set; }
            public string MRID { get; set; }
            public string ItemID { get; set; }
            public string GenericID { get; set; }
           public string RequestQty { get; set; }
            public string IssueQty { get; set; }
            public string RemainQty { get; set; }
            public string TotalRemainQty { get; set; }
            public string Remark { get; set; }
            public string UnitID { get; set; }
            public string LocationID { get; set; }
            public string CreatedBy { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedBy { get; set; }
            public string ModifiedOn { get; set; }
        }

        public class GenericInfo
        {
            public string GenericID { get; set; }
            public string GenericName { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedOn { get; set; }
        }

        public class ItemUnitInfo
        {
            public string ItemUOMID { get; set; }
            public string ItemID { get; set; }
            public string UomLabel { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedOn { get; set; }
        }

        public class ItemsInfo
        {
            public string ItemID { get; set; }
            public string ItemName { get; set; }
            public string ItemNo { get; set; }
            public string GenericID { get; set; }
            public string GenericName { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedOn { get; set; }
        }

        public class ReturnRequestItem
        {
            public string MRID { get; set; }
            public string MRNo { get; set; }
            public string MRDate { get; set; }
            public string MRType { get; set; }
            public string RequestByID { get; set; }
            public string RequestToID { get; set; }
            public string StationID { get; set; }
            public string MRStatus { get; set; }
            public string ApprovedBy { get; set; }
            public string SuperApprovedBy { get; set; }
            public string ApprovedRemark { get; set; }
            public string StatusRemark { get; set; }
            public string CreatedBy { get; set; }
            public string CreatedOn { get; set; }
            public string ModifiedBy { get; set; }
            public string ModifiedOn { get; set; }
            public List<INV_MRItemView> ItemDetail { get; set; }
        }

    }
}