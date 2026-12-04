<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_MER_Country.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstCountry.page_MER_Country" %>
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

        .dx-button[aria-label='Cancel'] {
            background-color: #0ab1fc;
            color: aliceblue;
        }

        .dx-button[aria-label='Save'] {
            background-color: #609127;
            color: aliceblue;
        }

        .dx-toolbar .dx-toolbar-after {
            padding-left: 15px;
            padding-top: -20px;
            margin-top: -31px;
        }

        .dx-datagrid.dx-datagrid-borders > .dx-datagrid-header-panel {
            border-bottom: 0;
            height: 8px;
        }
        .dx-toolbar-button:nth-of-type(1) span {  
    color: red;  
 
}  

.dx-toolbar-button:nth-of-type(2) span {  
    color: green;  
}     .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#"> Countries </a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
 
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel" style="padding-top: 15px;">
            <%--    <div class="panel-body">--%>
            <div class="panel">
                <div class="tabs-container" id="tab-main">
                    <!--Panel heading-->
                    <div class="panel-heading" style="display: none;">
                        <div class="panel-control">
                            <ul class="nav nav-tabs">
                                <li class="tab-menu" id="tab_list_menu"><a href="#tab-list" data-toggle="tab"><span data-translate="_Listing">Listing</span><span class="pull-right badge badge-primary list_count">0</span></a></li>
                                <li class="tab-menu" id="tab_search_menu"><a href="#tab-search" data-toggle="tab"><span class="_search" data-translate="_search">Search</span></a></li>
                            </ul>
                        </div>
                    </div>
                    <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                    <!--Panel body-->
                    <div class="panel-body">
                        <div class="tab-content col-md-12">
                            <div class="tab-pane fade in " id="tab-list" style="min-height: 700px;">
                                <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                    <div class="btn btn-success" style="cursor: pointer;" onclick="AddCountry();return false;">
                                        <i class="btn-label ion-plus-round"></i>
                                    </div>
                                    <span data-translate="_issuenote" class="modal-title">Country  
                                    </span>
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
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script> 
<%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
<script src='<%= ResolveUrl("page_MER_Country.js?v="+DateTime.Now)%>'></script>
</asp:Content>
