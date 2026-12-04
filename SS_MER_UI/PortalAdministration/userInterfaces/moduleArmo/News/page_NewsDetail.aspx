<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmo/master/FullFrameMaster_Armo.master" AutoEventWireup="true" CodeBehind="page_NewsDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmo.News.page_NewsDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveNews();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="raphael:cloudy" data-inline="false"></span>
        &nbsp;News Detail
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">CMS</a></li>
        <li><a href="news_list">News List </a></li>
        <li class="active">News Detail </li>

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
                            <h4 class="modal-title"><span>News - Detail Information</span></h4>
                        </div>

                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_title" class="col-md-2 control-label" > Title</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_title" placeholder="Title">
                                    </div>
                                </div>
                                  <div class="form-group">
                                    <label for="tb_title_uni" class="col-md-2 control-label" >Title Uni</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_title_uni" placeholder="Title Uni">
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_source" class="col-md-2 control-label">Source</label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_source" placeholder="Source"/>
                                        
                                    </div>
                                    <label for="dtp_date" class="col-md-2 control-label" style="text-align:right">Post Date</label>
                                    <div class="col-md-2">
                                        <div class="date" id="dtp_date" style="width: 100%"></div>
                                    </div>
                                   <div class="checkbox col-md-2" style="text-align:right">
                                        <!-- Inline Checkboxes -->
                                    <input id="chk_noti" class="magic-checkbox" type="checkbox">
                                    <label for="chk_noti">Notification</label>

                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_desc" class="col-md-2 control-label" data-translate="">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="7" placeholder="Enter Description" id="tb_desc"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_desc_uni" class="col-md-2 control-label" data-translate="">Description Uni</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="7" placeholder="Enter Description" id="tb_desc_uni"></textarea>
                                    </div>
                                </div>
                             
                                <div class="form-group">
                                       <div class="col-md-2 control-label Tools_Label " id="lbl_category">
                                        <mark>Category</mark><span style="color: red">&nbsp;*</span>
                                    </div>
                                    <div class="col-md-2" id="the_category_form">
                                        <div id="lookup_category"></div>
                                        <input type="text" id="hf_category_id" value="" />
                                    </div>
                                    <div  id="div_category_control_popup" style="display: none;">
                                        <div class="btn-group">
                                            <button class="btn btn-success" onclick="GoCategoryDetail(); return false;"><i class=" ion-plus-round"></i>&nbsp; New</button>
                                            <button class="btn btn-success" onclick="load_category_list();  return false;"><i class="ion-refresh"></i>&nbsp; Refresh</button>

                                        </div>
                                    </div>
                                 
                                </div>

                               
                             
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark</label>
                                    <div class="col-md-10">
                                        <textarea rows="3" class="form-control"  placeholder="Enter Remark" id="tb_remark"></textarea>
                                    </div>
                                </div>

                                   <div class="form-group">

                                    <label for="tb_coverphoto" class="col-md-2 control-label" data-translate="CoverPhoto URL">CoverPhoto URL</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_coverphoto" placeholder="CoverPhoto URL">
                                    </div>
                                </div>

                                <fieldset>
                                    <legend>Image Upload:</legend>
                                    <div class="col-md-offset-2 col-md-10 ">
                                     
                                        <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                    </div>
                                    
                                </fieldset>
                                        <div class="form-group" style="padding-top:20px;">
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
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
     <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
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
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("~/PortalAdministration/plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/js/parsley.js") %>'></script>

    <script src='<%= ResolveUrl("page_NewsDetail.min.js")%>'></script>
</asp:Content>
