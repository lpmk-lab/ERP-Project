<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmo/master/FullFrameMaster_Armo.master" AutoEventWireup="true" CodeBehind="page_surveyDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmo.survey.page_surveyDetail" %>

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

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSurvey();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="raphael:notebook" data-inline="false"></span>
        &nbsp;Survey Detail
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CMS</a></li>
        <li><a href="survey_list">Survey List </a></li>
        <li class="active">Survey Detail </li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class=" row">
            <div class="col-md-5">
                <div class="panel">
                    <div class="panel-body">
                        <div class="panel">
                            <div class="tabs-container" id="tab-main">
                                <!--Panel heading-->
                                <div class="panel-heading">
                                    <h4 class="modal-title"><span>Survey - Detail Information</span></h4>
                                </div>

                                <!--Panel body-->
                                <div class="panel-body">

                                    <form class="form-horizontal" id="Form_detail">
                                        <input type="hidden" id="tb_id" value="" />

                                        <div class="form-group">
                                            <label for="tb_question" class="col-md-2 control-label">Question</label>
                                            <div class="col-md-10">
                                                <%--<input type="text" class="form-control" id="tb_question" placeholder="Fill Question">--%>
                                                <textarea class="form-control" id="tb_question" rows="4" placeholder="Question"></textarea>
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="tb_option" class="col-md-2 control-label">Option</label>
                                            <div class="col-md-10">
                                                <input type="text" class="form-control" id="tb_option" placeholder="Option">
                                            </div>
                                        </div>


                                        <div class="form-group">
                                            <label for="tb_optionA" class="col-md-2 control-label">Option A</label>
                                            <div class="col-md-10">
                                                <input type="text" class="form-control" id="tb_optionA" placeholder="Option A">
                                            </div>
                                        </div>



                                        <div class="form-group">
                                            <label for="tb_optionB" class="col-md-2 control-label">Option B</label>
                                            <div class="col-md-10">
                                                <input type="text" class="form-control" id="tb_optionB" placeholder="Option B">
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="tb_optionC" class="col-md-2 control-label">Option C</label>
                                            <div class="col-md-10">
                                                <input type="text" class="form-control" id="tb_optionC" placeholder="Option C">
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="tb_optionD" class="col-md-2 control-label">Option D</label>
                                            <div class="col-md-10">
                                                <input type="text" class="form-control" id="tb_optionD" placeholder="Option D">
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="" class="col-md-2 control-label">Remark</label>
                                            <div class="col-md-10">
                                                <textarea class="form-control" id="tb_remark" rows="5" placeholder="Remark"></textarea>
                                                <br />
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
                <div class="col-md-7">
                    <div class="panel">
                       <div class="panel-body">
                       
                                <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                    <div id="gridContainer"></div>
                                    <div class="options">

                                        <div class="option">
                                            <div id="autoExpand"></div>
                                        </div>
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
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("~/PortalAdministration/plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/js/parsley.js") %>'></script>

    <script src='<%= ResolveUrl("page_surveyDetail.min.js")%>'></script>
</asp:Content>
