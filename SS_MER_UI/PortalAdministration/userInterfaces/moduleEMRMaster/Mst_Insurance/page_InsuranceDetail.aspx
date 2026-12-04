<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_InsuranceDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_Insurance.page_InsuranceDetail" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveInsurance();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
            <ol class="breadcrumb" style="padding-top: 10px;">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Master</a></li>
        <li><a href="insurance">Insurance List</a></li>
                   <li class="active">Insurance Form</li>
       <%-- <li class="active">Vital Sign Detail Form</li>--%>

    </ol>
      <%--  <h1 class="page-header text-overflow"><span class="iconify" data-icon="zmdi:assignment" data-inline="false"></span>&nbsp; Operator</h1>--%>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->

</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">


        <div class="tab-base">

            <!--Nav tabs-->
            <ul class="nav nav-tabs">
                <li class="active"><a data-toggle="tab" href="#tab_visit_detail" aria-expanded="true"><i class="demo-psi-find-user"></i>&nbsp;Insurance Details</a></li>
            </ul>

            <div class="tab-content">
                <div id="tab_visit_detail" class="tab-pane fade active in">

                    <!--Panel body-->
                    <div class="panel-body" id="panel_list_background">
                        <form class="form-horizontal" id="Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                         
                            <div class="form-group">
                                 <label for="tb_name" class="col-md-2 control-label">Insurance Name<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_name" placeholder="Insurance Name" data-parsley-required-message='Require Insurance Name' required>
                                </div>      
                                <label for="tb_opt_code" class="col-md-2 control-label"  style="text-align:right">Insurance Code<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_code" placeholder="Insurance Code" data-parsley-required-message='Require Insurance Code' required>
                                </div>                                                                                        
                            </div>

                            <div class="form-group">
                                <label for="tb_type" class="col-md-2 control-label">Contact Person</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_person" placeholder="Contact Person">
                                </div>

                                  <label for="tb_emergency" class="col-md-2 control-label" style="text-align:right">Contact Email</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_email" placeholder="Contact Email">
                                </div>

                              
                            </div>

                            <div class="form-group">
                                <label for="tb_contact" class="col-md-2 control-label">Contact Information</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_info" placeholder="Contact Info">
                                </div>

                                   <label for="hf_status" class="col-md-2 control-label" data-translate="" style="text-align:right">Status</label>
									<div class="col-md-3">
										<input type="hidden" id="hf_status">
									<div id="lookup_status"></div>                                       
								</div>  
                              
                            </div>

                             <div class="form-group">
                                  <label for="tb_dismedicine" class="col-md-2 control-label">Discount Medicine</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_dismedicine" placeholder="Discount Medicine">
                                </div>
                             
                            </div>

                            <div class="form-group">
                                <label for="tb_remark" class="col-md-2 control-label">Remark</label>
                                <div class="col-md-8">
                                    <textarea class="form-control" id="tb_remark" rows="3" placeholder="Remark"></textarea>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_note" class="col-md-2 control-label"></label>
                                <div class="col-md-10">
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
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
   
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_InsuranceDetail.js")%>'></script>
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
