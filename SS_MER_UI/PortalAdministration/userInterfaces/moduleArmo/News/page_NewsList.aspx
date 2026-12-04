<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmo/master/FullFrameMaster_Armo.master" AutoEventWireup="true" CodeBehind="page_NewsList.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmo.News.page_NewsList" %>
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
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewsPage();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">New record</span></button></li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>

    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="raphael:cloudy" data-inline="false"></span>&nbsp; News</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CMS</a></li>
        <li class="active">News List</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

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
                <div class="row">
                    <div class="col-md-10">
                        <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                            <div id="gridContainer"></div>
                            <div class="options">

                                <div class="option">
                                    <div id="autoExpand"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-2">

                        <form class="form-horizontal" id="Form_detail">

                             <div class="form-group" style="display:none">
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="date_search" class="magic-checkbox" type="checkbox">
                                        <label for="date_search">Search by date?</label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <div id="dp_calendar"></div>
                            </div>

                            <div class="form-group">
                                <div class="col-md-6">
                                    <button class="btn btn-block btn-info " type="button" onclick="btn_previous_day();return false;"><i class="ion-arrow-left-a"></i><span class="bold" data-translate="" style="padding: 10px;">Previous</span></button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-block btn-info     " type="button" onclick="btn_next_day();return false;"><span class="bold" data-translate="" style="padding: 10px;">Next</span> <i class="ion-arrow-right-a"></i></button>
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="period_search" class="magic-checkbox" type="checkbox">
                                        <label for="period_search">Search by date period?</label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="date col-md-12" id="dtp_to_date" style="width: 100%"></div>
                            </div>

                        </form>

                    </div>
                </div>

            </div>
                </div>

            </div>

        </div>


</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("page_NewsList.min.js")%>'></script>
</asp:Content>

