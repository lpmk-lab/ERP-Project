<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_System.master" AutoEventWireup="true" CodeBehind="pageSystemRunningCodeDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.systemRunningNo.pageSystemRunningCode" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveRunningCode();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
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

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;System Running Codes</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">SYSTEM Module </a></li>
        <li><a href="sysrunningNos">Running No </a></li>
        <li><a href="active">Generate System Code</a></li>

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
                            <h4 class="modal-title"><span data-translate="SystemNo">System Code - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <div class="row">
                                <form class="form-horizontal" id="Form_detail">
                                    <input type="hidden" id="tb_id" value="" />
                                    <div class="form-group">
                                        <label for="tb_runningNo_code" class="col-md-2 control-label" data-translate="Running No Code"><mark>Running No Code</mark></label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_runningNo_code" placeholder="Running No Code" data-parsley-required-message='Please Fill Name' required>
                                        </div>
                                        
                                    </div>
                                    <div class="form-group">
                                        <label for="tb_running_sequence" class="col-md-2 control-label" data-translate="Running Sequence"><mark>Running Sequence</mark></label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_running_sequence" placeholder="Running Sequence" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" data-parsley-required-message='Please Fill Name' required>
                                        </div>
                                        <label for="tb_running_sequence_length" class="col-md-3 control-label" data-translate="Running Sequence Length"><mark>Running Sequence Length</mark></label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_running_sequence_length" placeholder="Running Sequence Length" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" data-parsley-required-message='Please Fill Name' required>
                                        </div>
                                    </div>

                                    <div class="form-group">
                                       <label for="tb_running_prefix" class="col-md-2 control-label" data-translate="Running Prefix"><mark>Running Prefix</mark></label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_running_prefix" placeholder="Running Prefix" data-parsley-required-message='Please Fill Name' required>
                                        </div>
                                        
                                        <label for="tb_running_word" class="col-md-3 control-label" data-translate="Running Prefix"><mark>Running Sequence Word</mark></label>
                                        <div class="col-md-3">
                                            <input type="text" class="form-control" id="tb_running_seqword" placeholder="Running Sequence Word" data-parsley-required-message='Please Fill Name' required>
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
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Running Code / Prefix" class="form-control" id="tb_single_search">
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
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <script src='<%= ResolveUrl("pageSystemRunningCodeDetail.js")%>'></script>
</asp:Content>
