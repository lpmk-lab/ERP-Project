<%@ Page Language="C#" AutoEventWireup="true" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" CodeBehind="pageMstItem.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstItem.BeforeModule.pageMstItem" %>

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

        .panel {
            border-radius: 3px;
            border: 0;
            box-shadow: none !important;
            margin-bottom: 20px;
            margin-left: 20px;
            margin-right: 20px;
        }

        .dx-datagrid-group-panel .dx-group-panel-item {
            margin-right: 10px;
            color: #959595;
            font-weight: 400;
            border: 1px solid #ddd;
            padding: 7px;
            width: 230px;
        }

        .dx-column-indicators {
            margin-left: 40px;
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
    <li><a href="#">Item List </a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="ImportExcel();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">Import Excel</span></button></li>
        <li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewItem();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">New record</span></button></li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>

    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div class="panel" id=' whole_panel' style="padding-top: 15px;">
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
                <div class="panel-body">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                <div id="gridContainer" style="max-height: 700px;"></div>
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
    <script src='<%= ResolveUrl("pageMstItem.min.js")%>'></script>
</asp:Content>
