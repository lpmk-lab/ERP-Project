<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Master.Master" AutoEventWireup="true" CodeBehind="pageCICompanyDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleMaster.CICompany.pageCICompanyDetail" %>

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
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveCompany();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: none;" id="com_name" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close"></span>Close</button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ti-home"></i>&nbsp; Company</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Master</a></li>
        <li><a href="company">Companys</a></li>
        <li class="active">Company Detail Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="">Company - Detail Information</span></h4>
                        </div>

                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_carNo" class="col-md-2 control-label" data-translate="">Company No<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_company_no" placeholder="Company No" readonly>
                                    </div>
                                    <label for="tb_car_code" class="col-md-2 control-label" data-translate="">Status</label>
                                    <div class="col-md-4">
                                        <div id="lookup_status"></div>
                                        <input type="text" id="hf_status_id">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_driverName" class="col-md-2 control-label" data-translate="">Company Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_com_name" placeholder="Company Name" data-parsley-required-message='Require Company Name.' required>
                                    </div>

                                </div>

                                <div class="form-group">
                                    <label for="tb_saleManName" class="col-md-2 control-label" data-translate="">Company Email<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="email" class="form-control" id="tb_email" placeholder="Company Email" data-parsley-required-message='Require Company Email.' required>
                                    </div>
                                    <label for="tb_saleMancode" class="col-md-2 control-label" data-translate="">Notify Email</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_notify_email" placeholder="Notify Email">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_helperName" class="col-md-2 control-label" data-translate="">Phone No<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_phno" placeholder="Phone No" data-parsley-required-message='Require Phone No.' required>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_vehicleName" class="col-md-2 control-label" data-translate="">Address</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_address" placeholder="Address"></textarea>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_vehicleName" class="col-md-2 control-label" data-translate="">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageCICompanyDetail.min.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">

        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research" onclick="do_single_search();return false;">Search</button>
                    </span>
                </div>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn  btn-success btn-block   btn-rounded btn-labeled " type="button" onclick="GotoExcelUpload();return false;">
                    <i class="btn-label ti-import"></i><span class="bold" data-translate="_excel">Staff Excel import</span></button> 
            </div>

        </div>
               <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px"  class="btn  btn-warning btn-block   btn-rounded btn-labeled " type="button" onclick="GotoProductExcelUpload();return false;">
                    <i class="btn-label ti-import"></i><span class="bold" data-translate="_excel">Product Excel import</span></button> 
            </div>

        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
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
