<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSysUserDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.systemUserHR.pageSysUserDetail" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveUser();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>

        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>


<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Users</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">SYSTEM Module </a></li>
        <li><a href="sysusers">User </a></li>
        <li class="active">User Detail Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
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
                                <div class="panel-heading">
                                    <h4 class="modal-title"><span data-translate="UserDetail">User - Detail Information </span></h4>

                                </div>

                                <div class="panel-body">

                                    <form class="form-horizontal" id="Form_detail">
                                        <input type="hidden" id="tb_id" value="" />
                                        <input type="hidden" id="tb_id_addition" value="" />
                                        <div class="form-group">
                                            <label for="tb_name" class="col-md-2 control-label"><mark>User Name</mark> </label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_name" data-parsley-required-message='Please Fill User Name' required>
                                            </div>                                      
                                        </div>

                                        <div class="form-group">
                                               <label for="tb_code" class="col-md-2 control-label"><mark>User Code</mark> </label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_code" data-parsley-required-message='Please Fill User Code' required>
                                            </div>
                                                <div class="col-md-1"></div>
                                              <label for="hf_userrole_id" class="col-md-2 control-label"><mark>User Role</mark></label>
                                            <div class="col-md-3" id="the_userrole_form">
                                                <div id="lookup_user_role"></div>
                                                <input type="text" class="form-control" id="hf_userrole_id" data-parsley-required-message='Please Fill User Role' required>
                                            </div>
                                            <div class="col-md-1">
                                                <div class="btn-group btn-group-xs">
                                                   <%-- <button class="btn btn-success" onclick="LoadRefresh(); return false;"><i class=" ion-refresh"></i></button>
                                                    <button class="btn btn-success" onclick="GoUserRoleDetail();  return false;"><i class="ion-plus-round"></i></button>--%>

                                                </div>
                                            </div>
                                        </div>
                                        <div class="form-group">                                            
                                            <label for="lookup_dept_name" class="col-md-2 control-label"><mark>Department</mark></label>

                                            <div class="col-md-3" id="the_dept_form">

                                                <div id="lookup_dept_name"></div>
                                                <input type="text" class="form-control" id="hf_dept_id" data-parsley-required-message='Please Fill Department Name' required>
                                            </div>
                                            <div class="col-md-1">
                                                <div class="btn-group btn-group-xs">
                                                   <%-- <button class="btn btn-success" onclick="LoadRefreshDe(); return false;"><i class=" ion-refresh"></i></button>--%>
                                                    <%-- <button class="btn btn-success" onclick="GoDepartmentDetail();  return false;"><i class="ion-plus-round"></i></button>--%>
                                                </div>
                                            </div>

                                             <label for="lookup_station_name" class="col-md-2 control-label"><mark>Station</mark></label>

                                            <div class="col-md-3" id="the_station_form">
                                                <div id="lookup_station_name"></div>
                                                <input type="text" class="form-control" id="hf_station_id" data-parsley-required-message='Please Fill Station Name' >
                                            </div>
                                            <div class="col-md-1">
                                                <div class="btn-group btn-group-xs">
                                                   <%-- <button class="btn btn-success" onclick="LoadRefreshDe(); return false;"><i class=" ion-refresh"></i></button>--%>
                                                    <%-- <button class="btn btn-success" onclick="GoDepartmentDetail();  return false;"><i class="ion-plus-round"></i></button>--%>
                                                </div>
                                            </div>


                                        </div>
                                        <div class="form-group">
                                            <label for="tb_name" class="col-md-2 control-label"><mark>Password</mark></label>
                                            <div class="col-md-3">
                                                <input type="password" class="form-control" id="tb_password" data-parsley-required-message='Please Fill Password' required>
                                            </div>
                                            <div class="col-md-1"></div>
                                            <label for="tb_code" class="col-md-2 control-label"><mark>Email</mark></label>
                                            <div class="col-md-3">
                                                <input type="email" class="form-control" id="tb_email" data-parsley-required-message='Please Fill Email' required>
                                            </div>
                                        </div>




                                        <div class="form-group">
                                            <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark </label>
                                            <div class="col-md-10">
                                                <textarea class="form-control" rows="4" placeholder="Enter your note" id="tb_remark"></textarea>
                                            </div>
                                        </div>
                                        <div class="panel-heading" style="display: none">
                                            <h4 class="modal-title"><span data-translate="Additional">Additional Information </span></h4>

                                        </div>
                                        <div class="form-group" style="display: none">
                                            <div class="col-md-2 control-label ">
                                                Warehouse
                                            
                                            </div>
                                            <div class="col-md-3" id="warehouse_form">

                                                <div id="lookup_warehouse"></div>
                                                <input type="text" id="hf_warehouse" value="" data-parsley-required-message='Please Choose Warehouse' />
                                            </div>

                                            <div class="col-md-1">
                                                <div class="btn-group btn-group-xs">
                                                    <button class="btn btn-success" onclick="Load_Warehouse_List(); return false;"><i class=" ion-refresh"></i></button>
                                                    <button class="btn btn-success" onclick="GoWarehouseDetail();  return false;"><i class="ion-plus-round"></i></button>

                                                </div>
                                            </div>
                                            <label for="tb_code" class="col-md-2 control-label">Mobile User Type</label>
                                            <div class="col-md-3">
                                                <input type="text" class="form-control" id="tb_mobile" placeholder="Mobile User Type">
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="tb_note" class="col-md-2 control-label"></label>
                                            <div class="col-md-9">
                                                <small><span id="lbl_created"></span></small>
                                                <br />
                                                <small><span id="lbl_modified"></span></small>
                                                <br />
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
    </div>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--  <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>--%>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageSysUserDetail.js")%>'></script>
</asp:Content>
