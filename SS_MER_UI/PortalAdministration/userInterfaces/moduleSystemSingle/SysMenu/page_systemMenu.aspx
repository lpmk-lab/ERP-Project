<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="page_systemMenu.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.SysMenu.page_systemMenu" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        mark#color {
            color: #03a9f4;
        }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveMenu();return false;">
                <i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span>
            </button>
        </li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span>
            </button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;">
                <i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span>
            </button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;">
                <i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span>
            </button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <div id="page-title">
        <h1 class="page-header text-overflow">SysMenu</h1>
    </div>
    <!--End page title-->
    <!--Breadcrumb-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">System</a></li>
        <li class="active">Menus</li>
      
    </ol>
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
<div id="page-content">
        <div class="row">
            <div class="col-md-12">
                <div class="panel">
                    <div class="panel-body">
                        <div class="panel">
                            <div class="tabs-container" id="tab-main">
                                <!--Panel heading-->
                                <div class="panel-heading" style="display: none">
                                    <h4 class="modal-title"><span data-translate="UserDetail">User - Detail Information </span></h4>
                                </div>
                                <div class="panel-body">
                                    <form class="form-horizontal" id="Form_detail">
                                        <input type="hidden" id="tb_id" value="" />

                                        <div class="form-group">
                                            <label for="tb_name" class="col-md-2 control-label"><mark>Menu Name</mark><span style="color: red">&nbsp;*</span> </label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_name" data-parsley-required-message='Please Fill Menu Name' required>
                                            </div>
                                            <div id="sub_menu">
                                                <label for="tb_name" class="col-md-2 control-label"><mark>Sub Menu Name</mark></label>
                                                <div class="col-md-3">
                                                    <input type="text" class="form-control" id="tb_subname">
                                                </div>
                                            </div>
                                        </div>
                                             <div class="form-group">
                                            <label for="tb_name" class="col-md-2 control-label"><mark>Menu Name(MM)</mark><span style="color: red">&nbsp;*</span> </label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_namemm" data-parsley-required-message='Please Fill Menu(MM) Name' required>
                                            </div>
                                            <div id="sub_menumm">
                                                <label for="tb_name" class="col-md-2 control-label"><mark>Sub Menu Name(MM)</mark></label>
                                                <div class="col-md-3">
                                                    <input type="text" class="form-control" id="tb_subnamemm">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="form-group"></div>
                                        <div class="form-group">
                                            <label for="tb_code" class="col-md-2 control-label"><mark>Menu Code</mark><span style="color: red">&nbsp;*</span> </label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_code" data-parsley-required-message='Please Fill Menu Code' required>
                                            </div>
                                            <label for="tb_seq" class="col-md-2 control-label"><mark>Seq</mark><span style="color: red">&nbsp;*</span> </label>
                                            <div class="col-md-3">
                                                <input type="number" class="form-control" id="tb_seq" data-parsley-required-message='Please Fill Sequence' required>
                                            </div>
                                        </div>
                                        <div class="form-group"></div>
                                        <div class="form-group" id="menu_logo" style="display: none">
                                            <label for="tb_header_code" class="col-md-2 control-label"><mark>Header Code</mark></label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_header_code">
                                            </div>
                                            <label for="tb_logo" class="col-md-2 control-label"><mark>Logo</mark></label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_logo">
                                            </div>
                                        </div>
                                        <div class="form-group"></div>
                                        <div class="form-group" id="menu_group" style="display: none">
                                            <label for="lookup_menu_name" class="col-md-2 control-label"><mark>Menu Group</mark></label>
                                            <div class="col-md-3" id="the_menu_form">
                                                <div id="lookup_menu_name"></div>
                                                <input type="text" class="form-control" id="hf_menu_id">
                                            </div>
                                            <label for="tb_link_page" class="col-md-2 control-label">Link Page</label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_link_page">
                                            </div>
                                        </div>
                                        <div class="form-group">
                                        </div>
                                        <div class="form-group">
                                            <label for="tb_description" class="col-md-2 control-label" data-translate="">Description</label>
                                            <div class="col-md-8">
                                                <textarea class="form-control" rows="4" placeholder="Enter your note" id="tb_description"></textarea>
                                            </div>
                                        </div>
                                        <div class="form-group">
                                            <label for="tb_daily" class="col-md-2 control-label"></label>
                                            <div class="checkbox col-md-2">
                                                <!-- Inline Checkboxes -->
                                                <input id="chk_isHeader" class="magic-checkbox" type="checkbox">
                                                <label for="chk_isHeader">&nbsp;IsHeader?</label>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("page_systemMenu.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">
        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="User Name / Code" class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" onclick="do_single_search();return false;">Search</button>
                    </span>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <small><span id="lbl_created" style="display: block; margin-top: 10px"></span></small>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <small><span id="lbl_modified" style="display: block; margin-top: 10px"></span></small>
            </div>
        </div>
    </div>
</asp:Content>

