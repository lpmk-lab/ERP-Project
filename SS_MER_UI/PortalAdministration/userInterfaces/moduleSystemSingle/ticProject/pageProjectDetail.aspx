<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Support.master" AutoEventWireup="true" CodeBehind="pageProjectDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystemSingle.ticProject.pageProjectDetail" %>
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

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
     <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveProject();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>s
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
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Projects</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Support Module </a></li>
        <li><a href="projects">Projects </a></li>
        <li class="active">Project Form</li>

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
                            <h4 class="modal-title"><span data-translate="ProjectDetail">Project - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_pro_title" class="col-md-2 control-label" data-translate="ProjectTitle"><mark>Project Title</mark></label>
                                    <div class="col-md-6">
                                        <input type="text" class="form-control" id="tb_pro_title" placeholder="Project Title" data-parsley-required-message='Require Project Title.' required>
                                    </div>
                                    <label for="tb_pro_code" class="col-md-2 control-label" data-translate="ProjectCode"><mark>Project Code</mark></label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_pro_code" placeholder="Project Code" data-parsley-required-message='Require Project Code.' required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <div class="col-md-2 control-label ">
                                        Company  
                                        
                                    </div>
                                    <div class="col-md-2">
                                        <input type="hidden" id="hf_company_name" />
                                        <div id="lookup_company_name"></div>
                                    </div>

                                     <div class="col-md-1">
                                         <div class="btn-group btn-group-xs">
                                            <button class="btn btn-success" onclick="Load_Company_Name_List(); return false;"><i class=" ion-refresh"></i></button>
                                            <button class="btn btn-success" onclick="GoCompanyDetail();  return false;"><i class="ion-plus-round"></i></button>

                                        </div>
                                </div>

                                    <label for="tb_pro_type" class="col-md-1 control-label" data-translate="ProjectType"><mark>Project Type</mark></label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_pro_type" placeholder="Project Type" data-parsley-required-message='Require Project Type.' required>
                                    </div>

                                     <label for="hf_status_id" class="col-md-2 control-label">Status</label>
                                    <div class="col-md-2">
                                        <input type="hidden" id="hf_status_id" value="" />
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dt_start_on" class="col-md-2 control-label">Start Date</label>
                                    <div class="col-md-2">
                                        <div class="date" id="dt_start_on" style="width: 100%"></div>
                                    </div>
                                    <label for="dt_end_on" class="col-md-2 control-label">End Date</label>
                                    <div class="col-md-2">
                                        <div class="date" id="dt_end_on" style="width: 100%"></div>
                                    </div>
                                    
                                </div>
                                <div class="form-group">
                                    <label for="tb_desc" class="col-md-2 control-label" data-translate="">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="7" placeholder="Enter description" id="tb_des"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" placeholder="Enter your remark" id="tb_remark"></textarea>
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

<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Project Title /Nanme" class="form-control" id="tb_single_search">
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
     <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>
     <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageProjectDetail.js")%>'></script>
</asp:Content>
