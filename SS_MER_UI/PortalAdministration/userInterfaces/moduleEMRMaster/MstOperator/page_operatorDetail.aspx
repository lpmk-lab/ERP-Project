<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_operatorDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstOperator.page_operatorDetail" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveOperator();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
    <%--   <div id="page-title">
            <ol class="breadcrumb" style="padding-top: 10px;">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CRM</a></li>
        <li><a href="staffs">Operator List</a></li>
                   <li class="active">Operator Form</li>--%>
    <%-- <li class="active">Vital Sign Detail Form</li>--%>

    <%--    </ol>--%>
    <%--  <h1 class="page-header text-overflow"><span class="iconify" data-icon="zmdi:assignment" data-inline="false"></span>&nbsp; Operator</h1>--%>
    <%--    </div>--%>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->

    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->

</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="staffs">Staffs </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Staff</a></li>

</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <!--Nav tabs-->

        <!--Tabs Content-->
        <div class="tab-content">
            <div id="tab_body_1" class="tab-pane fade active in">
                <div class="row" id="panel_list_background">
                    <div class="col-md-12">
                        <div class="panel">
                            <div class="panel-body" style="padding-bottom: 0px;">
                                <div class="tabs-container" id="tab-main">
                                    <div class="panel-body">
                                        <form class="form-horizontal" id="Form_detail">
                                            <input type="hidden" id="tb_id" value="" />

                                            <div class="form-group">
                                                <label for="tb_name" class="col-md-2 control-label">Staff Name<span style="color: red">&nbsp;*</span></label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_name" placeholder="Staff Name" required>
                                                </div>
                                                <label for="tb_opt_code" class="col-md-2 control-label" style="text-align: right">Staff Code</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_opt_code" placeholder="Staff Code" data-parsley-required-message='Require Staff Code'>
                                                </div>
                                            </div>
                                            <div class="form-group">
                                                <label for="tb_branch" class="col-md-2 control-label " id="lbl_branch">Branch<%--<span style="color: red">&nbsp;*</span>--%></label>
                                                <div class="col-md-4">
                                                    <div id="lookup_branch">
                                                    </div>
                                                    <input type="text" id="hf_branch_id" data-parsley-required-message='Please Fill Branch ' style="display: none;" <%--required--%>>
                                                </div>
                                                <label for="tb_user" class="col-md-2 control-label " id="lbl_user">User<%--<span style="color: red">&nbsp;*</span>--%></label>
                                                <div class="col-md-4">
                                                    <div id="lookup_user">
                                                    </div>
                                                    <input type="text" id="hf_user_id" data-parsley-required-message='Please Fill User ' style="display: none;">
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_type" class="col-md-2 control-label">Staff Type</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_type" placeholder="Staff Type">
                                                </div>

                                                <label for="tb_email" class="col-md-2 control-label" style="text-align: right">Email</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_email" placeholder="Email" data-parsley-type="email" data-parsley-trigger="focusout">
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_contact" class="col-md-2 control-label">Contact Information</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_contact" placeholder="Contact Info" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>

                                                <label for="tb_emergency" class="col-md-2 control-label" style="text-align: right">Emergency Contact</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_emergency" placeholder="Emergency Contact" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                            </div>
                                          
                                            <div class="form-group">


                                                <label for="tb_title" class="col-md-2 control-label" style="text-align: right">Title</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_title" placeholder="Title">
                                                      
                                                </div>
                                           
                                                <label for="tb_speciality" class="col-md-2 control-label">Speciality</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_speciality" placeholder="Speciality">
                                                </div>
                                            </div>

                                            <div class="form-group">


                                                <label for="tb_qualification" class="col-md-2 control-label" style="text-align: right">Qualification</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_qualification" placeholder="Qualification">
                                                </div>

                                                  <div >
                                                <label for="tb_status" class="col-md-2 control-label">Status</label>
                                                <div class="col-md-4">
                                                    <%--  <input type="text" class="form-control" id="tb_status" placeholder="Status">--%>
                                                    <div id="lookup_status"></div>
                                                    <input type="text" id="hf_status_id" style="display:none">
                                                </div>
                                            </div>
                                            </div>

                                            <div class="form-group">
                                                <div class="col-md-6" style="text-align: center;">
                                                    <input value="male" type="radio" name="rdo" id="male" class="magic-radio" checked="">
                                                    <label for="male">Male</label>
                                                    <input value="female" type="radio" name="rdo" id="female" class="magic-radio">
                                                    <label for="female">Female</label>
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_address" class="col-md-2 control-label">Address</label>
                                                <div class="col-md-10">
                                                    <textarea class="form-control" id="tb_address" rows="3" placeholder="Address"></textarea>
                                                </div>
                                            </div>

                                            <div class="form-group">
                                            </div>

                                            <%--  <fieldset>
                                    <legend>Image Upload:</legend>
                                    <div class="col-md-offset-2 col-md-10 ">
                                     
                                        <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                    </div>
                                    
                                </fieldset>--%>
                                        </form>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   Start:: Location Search Panel--%>
    <div id="popup_branch_search" style="display: none">
        <div id="panel_list_background6"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_branch_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_branch_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_branch_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_branch_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_BranchSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>




    <%--   Start:: Location Search Panel--%>
    <div id="popup_user_search" style="display: none">
        <div id="panel_list_background7"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_user_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_user_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <%--   <div class="col-md-1">
                                        <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_user_new(); return false;">New <i class="ion-plus"></i></button>
                                    </div>--%>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_user_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_UserSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>


    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <%--<script src='<%= ResolveUrl("page_operatorDetail.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("page_operatorDetail.js")%>'></script>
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
        <div class="row">
            <div class="col-md-12">
                <label for="tb_note"></label>
                <div class="col-md-12">
                    <small><span id="lbl_created"></span></small>
                    <br />
                    <small><span id="lbl_modified"></span></small>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
