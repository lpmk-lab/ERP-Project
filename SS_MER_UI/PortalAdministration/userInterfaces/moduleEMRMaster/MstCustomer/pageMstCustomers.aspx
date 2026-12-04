<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstCustomers.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstCustomer.pageMstCustomers" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
 <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
        
        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }
        /*.dx-popup-wrapper > .dx-overlay-content {
            top: 35px !important;
        }*/
         .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Customers</a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb" style=" margin-top: 6px!important;">
         <li style="display:none;">
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="ImportExcel();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">Import Excel</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newCustomerBtn">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span></button>
            </li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" id="refreshCustomerListBtn">
            <i class="btn-label ion-refresh"></i>
            <span class="bold" data-translate="_reflesh">Refresh</span>
            </button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
   
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="page-content"> 
        <div class="panel">
            <div class="panel-body">
                <div class="col-md-3" style="float:right">
                    <form class="form-horizontal" id="Form_detail">
                        <div class="form-group">
                            <div class="col-md-1"></div>
                            <div class="col-md-11">
                                <div class="checkbox" style="display:none;">
                                    <input id="period_search" class="magic-checkbox" type="checkbox">
                                    <label for="period_search">Only birthday Customer</label>
                                </div>
                            </div>
                        </div>
                    </form>
                    </div>
                    <div class="col-md-12">
                        <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                            <div id="gridContainer"></div>
                            <div class="options">
                                <div class="option">
                                    <div id="autoExpand"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script> 
<script src='<%= ResolveUrl("pageMstCustomers.js?v="+DateTime.Now)%>'></script>
</asp:Content>