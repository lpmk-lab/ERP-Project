<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Support.master" AutoEventWireup="true" CodeBehind="pageSupportDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.ticSupport.pageSupportDetail" %>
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

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSupport();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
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
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Assets</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Support Module </a></li>
        <li><a href="support">Supports</a></li>
        <li class="active">Support Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
       <div id="page-content">

        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="SupportDetail">Support - Detail Information</span></h4>

                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <div class="row">
                                <form class="form-horizontal" id="Form_detail">
                                    <input type="hidden" id="tb_id" value="" />

                                    <div class="form-group">
                                      
                                        <label for="dtp_supportDate" class="col-md-2 control-label">Support Date</label>
                                        <div class="col-md-2">
                                            <div class="date" id="dtp_supportDate" style="width: 100%"></div>
                                        </div>
                                        <label for="tb_support_status" class="col-md-2 control-label" data-translate="SupportStatus">Status</label>
                                        <div class="col-md-2">
                                            <input type="hidden" id="hf_support_status" />
                                            <div id="lookup_support_status"></div>
                                        </div>
                                          <label for="tb_support_no" class="col-md-1 control-label" data-translate="SupportNo">Support No</label>
                                        <div class="col-md-2">
                                            <input type="text" class="form-control" id="tb_support_no" placeholder="Support No" readonly>
                                        </div>
                                        </div>

                                    <div class="form-group">
                                        <div class="col-md-2 control-label">
                                            Project
                                            
                                        </div>
                                        <div class="col-md-2">
                                            <input type="hidden" id="hf_project" />
                                            <div id="lookup_project"></div>
                                        </div>
                                        <div class="col-md-1">
                                         <div class="btn-group btn-group-xs">
                                            <button class="btn btn-success" onclick="Load_Project_List(); return false;"><i class=" ion-refresh"></i></button>
                                            <button class="btn btn-success" onclick="GoProjectDetail();  return false;"><i class="ion-plus-round"></i></button>

                                        </div>
                                </div>
                                        <label for="tb_request_by" class="col-md-1 control-label" data-translate=""><mark>Request By</mark></label> 
                                        
                                        <div class="col-md-2"> 
                                            <input type="text" class="form-control" id="tb_request_by" placeholder="Requested By" data-parsley-required-message='Requested by' required>
                                        </div>
                                          <label for="tb_module" class="col-md-1 control-label" data-translate="Module"><mark>Module</mark></label>
                                        <div class="col-md-2">
                                            <input type="text" class="form-control" id="tb_module" placeholder="Module" data-parsley-required-message='Require Module' required>
                                        </div>
                                    </div>
                                 
                                    <div class="form-group">
                                              <div class="col-md-2 control-label">
                                           Support By
                                          
                                        </div>
                                        <div class="col-md-2">
                                            <input type="hidden" id="hf_support_by" />
                                            <div id="lookup_support_by"></div>
                                        </div>
                                        <div class="col-md-1">
                                         <div class="btn-group btn-group-xs">
                                            <button class="btn btn-success" onclick="Load_SupportBy_List(); return false;"><i class=" ion-refresh"></i></button>
                                            <button class="btn btn-success" onclick="GoSupportByDetail();  return false;"><i class="ion-plus-round"></i></button>

                                        </div>
                                </div>
                                      
                                        <label for="tb_support_type" class="col-md-1 control-label" data-translate="AssetCategory">Support Type</label>
                                        <div class="col-md-2">
                                            <input type="hidden" id="hf_support_type" />
                                            <div id="lookup_support_type"></div>
                                        </div>                                     
                                        <label for="tb_duration" class="col-md-1 control-label" data-translate="Duration"><mark>Duration</mark></label>
                                        <div class="col-md-2">
                                            <input type="text" class="form-control" id="tb_duration" placeholder="Duration" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" data-parsley-required-message='Require Duration' required>
                                        </div>
                                        <label for="tb_duration" class="control-label" data-translate="Duration">Minutes</label>
                                    </div>
                                    <hr />
                                    
                                    <div class="form-group">
                                        <label for="tb_description" class="col-md-2 control-label" data-translate="Description">Support Description</label>
                                        <div class="col-md-10">
                                            <textarea class="form-control" rows="5" placeholder="Description" id="tb_description"></textarea>
                                        </div>
                                    </div>
                                    <hr />
                                    <div class="form-group">
                                       <label for="tb_description" class="col-md-2 control-label" data-translate="Description">Type</label>
                                        <div class="col-md-5">
                                            <input value="remote" type="radio" name="rdo" id="remote" class="magic-radio" checked />
                                            <label for="remote">Remote</label>
                                            <input value="site" type="radio" name="rdo" id="site" class="magic-radio" />
                                            <label for="site">Site</label>
                                        </div>                                   
                                    </div>
                                    <div class="form-group">
                                        <div class="col-md-2 control-label">
                                           Approved By
                                            
                                        </div>
                                        <div class="col-md-2">
                                            <input type="hidden" id="hf_approved_by" />
                                            <div id="lookup_approved_by"></div>
                                        </div>     
                                        <div class="col-md-1">
                                         <div class="btn-group btn-group-xs">
                                            <button class="btn btn-success" onclick="Load_Approved_By(); return false;"><i class=" ion-refresh"></i></button>
                                            <button class="btn btn-success" onclick="GoApprovedByDetail();  return false;"><i class="ion-plus-round"></i></button>

                                        </div>
                                </div>
                                        <label for="dtp_approvedDate" class="col-md-1 control-label">Approved Date</label>
                                        <div class="col-md-2">
                                            <div class="date" id="dtp_approvedDate" style="width: 100%"></div>
                                        </div>
                                        
                                    </div>


                                    <div class="form-group">
                                         <label for="tb_remark" class="col-md-2 control-label">Remark</label>
                                        <div class="col-md-10">
                                            <textarea class="form-control" row="3" placeholder="Description" id="tb_remark"></textarea>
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

<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Support No /ReqBy" class="form-control" id="tb_single_search">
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

<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
     <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <script src='<%= ResolveUrl("pageSupportDetail.js")%>'></script>
</asp:Content>
