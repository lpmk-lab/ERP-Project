<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockBalance.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.stockBalance.pageStockBalance" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
        div#supplier_Field {
    margin-top: 10px;
}
        label#lbl_locationgroup {
            margin-top: 7px;
        }

        input[type="time"]::-webkit-clear-button {
            display: none;
        }   
        
        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-searchbox .dx-placeholder:before, .dx-searchbox .dx-texteditor-input{
            padding:0px 8px 0px 34px!important;
        }

        .dx-overlay-content.dx-popup-normal{
            max-height:300px!important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Stock Balance </a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb" style="padding:0px!important">
                 <li style="display:none">
            <button style="/*display: block;*/display:none" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewPDFReport();return false;">
            <i class="btn-label ion-printer"></i>
            <span class="bold">PDF Report</span>
            </button>
            </li>
        <li>
            <button style="display: none;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span>
            </button>
        </li>
        <li style="margin-top:5px;">
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;">
            <i class="btn-label ion-refresh"></i>
            <span class="bold" data-translate="_reflesh">Refresh</span>
            </button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
  
</asp:Content>

<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content" onkeypress="return event.keyCode != 13">
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-6"> 
                        <div class="row" style="margin-top: 10px;">
             <div class="col-md-6">
                 <div class="date" id="dtp_from_date" style="width: 100%"></div>
             </div>
             <div class="col-md-6">
                 <div class="date" id="dtp_to_date" style="width: 100%"></div>
             </div>
         </div>
         <div class="row"  >
             <div class="row" style="margin: 1px;">
                 <div class="col-md-4">
                     <div class="checkbox">
                         <input id="no_stock" class="magic-checkbox" type="checkbox">
                         <label for="no_stock">Show No Stock</label>
                     </div>
                 </div>
                 <div class="col-md-4">
                     <div class="checkbox">
                         <input id="all_item" class="magic-checkbox" type="checkbox">
                         <label for="all_item">All Item</label>
                     </div>
                 </div>
                 
                 <div class="col-md-4">
                     <div class="checkbox">
                         <input id="less_warning_item" class="magic-checkbox" type="checkbox">
                         <label for="less_warning_item">Less Warning Qty</label>
                     </div>
                 </div>
             </div>
              <div class="row" style="margin: 1px;">
                 
                 <div class="col-md-6" style="display:none;">
                     <div class="checkbox">
                         <input id="CS_item" class="magic-checkbox" type="checkbox">
                         <label for="CS_item">Consignment Item Only</label>
                     </div>
                 </div>
             </div>
             <div class="row" style="margin: 1px;">
                 <label for="tb_location" class="col-md-3 control-label " id="lbl_location" style="text-align: left; margin-top: 10px;">Location</label>
                 <div class="col-md-5" id="the_location_form">
                     <div id="lookup_location"></div>
                     <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location.'>
                 </div>
                 <div id="div_location_control_popup" style="display: none;">
                     <div class="btn-group ">
                         <button class="btn btn-primary" <%--onclick="GolocationDetail();  return false;"--%>><i class="ion-plus-round"></i>&nbsp;New</button>
                         <button class="btn btn-success" <%--onclick="Load_location_List(); return false;"--%>><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                     </div>
                 </div>
             </div>
             <div class="row" style=" display:none">
                 <label for="tb_location" class="col-md-3 control-label " id="lbl_locationgroup" style="text-align: left">Location Group</label>
                 <div class="col-md-5" id="the_location_groupform">
                     <div id="lookup_locationgroup"></div>
                     <input type="hidden" id="hf_locationgroup" data-parsley-required-message='Select Location Group'>
                 </div>
             </div>
                <div class="form-group" id="supplier_Field" style="display:none">
                     <label for="tb_supplier" class="col-md-3 control-label" id="lbl_stock_in_supplier" style="text-align: right">Supplier</label>
                     <div class="col-md-5" id="the_stock_in supplier_form">
                         <div id="lookup_stock_in_supplier"></div>
                         <input type="text" id="hf_stock_in_supplier_id" data-parsley-required-message='Please Fill Supplier.' required>
                     </div>
                     
                 </div>
            
         </div>
                             </div>
                    <div class="col-md-12">
                        <div class="dx-viewport demo-container" id="panel_stock_summary_list_background">
                            <div id="gridStockSummaryContainer" ></div>
                        </div>
                        </div>
               
               
                    <div class="col-md-12" style="margin-top:10px">
                        <div class="dx-viewport demo-container" id="panel_list_background">
                            <div id="gridContainer" ></div>
                        </div>
               <%--         <br />
                          <span data-translate="_issuenote" class="modal-title" id="expire_title" style="display:none;">Item Expire List</span>                        
                        <br />
                          <div class="dx-viewport demo-container" id="panel_list_background1" >
                            <div id="gridContainerExpire" style="min-height:150px; max-height: 150px;display:none;"></div>
                        </div>--%>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
       <script src='<%=ResolveUrl("pageStockBalance.js")%>'></script>
    <%--<script src='<%= ResolveUrl("pageStockBalance.js?v="+DateTime.Now)%>'></script>--%>
</asp:Content>

