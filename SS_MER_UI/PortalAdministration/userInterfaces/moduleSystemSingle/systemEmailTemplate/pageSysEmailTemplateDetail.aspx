<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.Master" AutoEventWireup="true" CodeBehind="pageSysEmailTemplateDetail.aspx.cs"
    Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.SysEmailTemplate.pageSysEmailTemplateDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        .customClass {
            height: 300px !important;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        @media (max-width: 767.98px) {
            .panel-body {
                margin-top: 70px;
            }
        }

        /*for ipad*/
        @media only screen and (min-device-width: 481px) and (max-device-width: 1024px) and (orientation:portrait) {
            .menucrumb {
                padding-top: 70px;
                text-align: left;
            }

            .panel-body {
                margin-top: 37px;
            }
        }

        @media only screen and (min-device-width: 481px) and (max-device-width: 1024px) and (orientation:landscape) {
            .menucrumb {
                padding-top: 70px;
                text-align: left;
            }

            .panel-body {
                margin-top: 37px;
            }
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveEmailTemp();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button></li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled" type="button" onclick="RefreshItem();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>

    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow">Email Templates</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="email_templates">Email Template</a></li>
        <li class="active">Email Template Detail Form</li>


    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">

                <div class="modal-body">
                     <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="EmailTemplate">Email Template - Detail Information</span></h4>

                        </div>


                    <div class="col-md-12">
                        <form id="form" class="form-horizontal">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                                <label for="tb_no" class="  col-md-2  control-label"><mark>Email No</mark></label>
                                <div class=" col-md-2">
                                    <input type="text" class="form-control" id="tb_no" placeholder="Enter Email No" data-parsley-required-message='Please Enter Email No' required>
                                </div>
                                </div>
                            <div class="form-group">
                                <label for="tb_title" class="  col-md-2  control-label"><mark>Title</mark></label>
                                <div class=" col-md-6">
                                    <input type="text" class="form-control" id="tb_title" placeholder="Title" data-parsley-required-message='Please Enter Title' required>
                                </div>
                              
                                <label for="tb_status" class="col-md-2 control-label">Status</label>
                                <div class="col-md-2">
                                    <input type="hidden" id="hf_status" value="New" />
                                    <div id="lookup_status"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_body" class="col-md-2 control-label">Email Body</label>
                                <div class="col-md-10">
                                    <textarea class="form-control" rows="7" id="tb_body" placeholder="Email Body"></textarea>
                                   
                                </div>

                            </div>




                            <div class="form-group">
                                <label for="tb_remark" class="col-md-2 control-label">Remark</label>
                                <div class="col-md-10">
                                    <textarea class="form-control" rows="7" placeholder="Remark" id="tb_remark"></textarea>
                                </div>

                            </div>

                            <div class="form-group">
                                <label for="tb_note" class="col-md-2 control-label"></label>
                                <div class="col-md-4">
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
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Email No / Title" class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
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
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
     <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageSysEmailTemplateDetail.js")%>'></script>
</asp:Content>
