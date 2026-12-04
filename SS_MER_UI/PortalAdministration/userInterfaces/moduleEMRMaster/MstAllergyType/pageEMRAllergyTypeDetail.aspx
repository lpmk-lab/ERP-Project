<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageEMRAllergyTypeDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstAllergyType.pageEMRAllergyTypeDetail" %>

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

        .btnAvsearch {
            width: 80px;
            margin-left: 10px;
            margin-right: 10px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveAllergyType();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
        <%--   <h1 class="page-header text-overflow"> <span class="iconify" data-icon="ic:outline-branding-watermark" data-inline="false"></span>&nbsp;Brand</h1>--%>
        <ol class="breadcrumb" style="padding-top: 10px;">
            <li><a href="#"><i class="demo-pli-home"></i></a></li>
            <li><a href="#">Master</a></li>
            <li><a href="allergytype">Allergy Type List </a></li>
            <li class="active">Allergy Type Form</li>

        </ol>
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
        <div class="panel">
            <div class="panel-body" id="panel_list_background">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="AllergyTypeDetail">Allergy Type - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                <div class="form-group">
                                    <label for="tb_allergytype" class="col-md-2 control-label" data-translate="AllergyType">Allergy Type Title<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-5">
                                        <input type="text" class="form-control" id="tb_allergytype" placeholder="Allergy Type Title" data-parsley-required-message='Require Allergy Title .' required>
                                    </div>
                                </div>

                                <%--  <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" data-translate="BrandName">Speciality Group</label>
                                    <div class="col-md-5">
                                        <div id="lookup_title"></div>
                                        <input type="text" id="hf_title_id" style="display: none" data-parsley-required-message='Please Fill Title.' required>
                                    </div>
                                </div>--%>
                                <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" data-translate="Allergy Type">Allergy Type Group</label>
                                    <div class="col-md-5">
                                        <div id="lookup_title"></div>
                                        <input type="text" id="hf_title_id" style="display: none" data-parsley-required-message='Please Fill Allergy Type Group.' required>
                                    </div>

                                </div>
                                <div class="form-group">
                                    <label for="tb_des" class="col-md-2 control-label" data-translate="Description">Description</label>
                                    <div class="col-md-9">
                                        <textarea class="form-control" rows="2" id="tb_des" placeholder="Description"></textarea>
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
    <%--   Start:: Title Search Panel--%>

    <div id="popup_title_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="title_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="TitleNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_title_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-left: 5px;" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_title_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_title_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button style="width: auto;" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_title_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_titleSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Title Search Panel--%>

    <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search" style="display: none">
        <div id="panel_list_background4"></div>
        <div class="panel">

            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="ItemNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="">Category </label>
                                <div class="col-md-3">
                                    <input type="hidden" id="hf_itemgrouptype">
                                    <div id="lookup_itemgrouptype"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_ItemSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    <%--   End:: Item Search Panel--%>

    <div id="page-content1" class="col-md-4">
        <div class="tab-content">
            <div id="tab_body-new_order_item" class="tab-pane fade active in">
                <div class="row" id="panel_list_background_New_order_Item">
                    <div class="col-md-12">
                        <div class="panel" style="margin-left: 10px;">


                            <div class="panel-body">
                                <div class="row">
                                    <input type="hidden" id="tb_recom_id" value="" />
                                    <form class="form-horizontal" id="Form_detail2">
                                        <div class="form-group">
                                            <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Item<span style="color: red">&nbsp;*</span></label>
                                            <div class="col-md-10">
                                                <div id="lookup_item_no">
                                                </div>
                                                <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item ' style="display: none;" required>
                                            </div>
                                        </div>

                                        <div class="form-group" id="warning" style="display: none;">

                                            <div class="alert alert-warning" role="alert" id="note">
                                            </div>
                                        </div>

                                        <div class="form-group" style="display:none">
                                            <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Unit</label>
                                            <div class="col-md-10" id="the_itemgroup_form">
                                                <div id="lookup_itemunit"></div>
                                                <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                            </div>
                                        </div>

                                        <div class="form-group">
                                            <label for="lookup_level" class="col-md-2 control-label" data-translate="" >Level</label>
                                            <div class="col-md-10">
                                                <div id="lookup_level"></div>
                                                <input type="text" id="hf_level_id">
                                            </div>
                                        </div>

                                        <div class="form-group">

                                            <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                            <div class="col-md-10">
                                                <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
                                            </div>
                                        </div>
                                        <div class="form-group">
                                            <label for="tb_note" class="col-md-2 control-label"></label>
                                            <div class="col-md-10">
                                                <small><span id="lbl_addon"></span></small>
                                                <br />

                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <div class="col-md-4">
                                            </div>
                                            <div class="col-md-4">
                                                <button type="button" class="btn btn-success btn-block" onclick="Save_allergy_item(); return false;">Save</button>
                                            </div>
                                            <div class="col-md-4">
                                                <button type="button" class="btn btn-info btn-block" onclick="NewAllergyItem(); return false;">New</button>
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

    <div id="page-content2" class="col-md-8">
        <div class="tab-content">
            <div id="tab_body" class="tab-pane fade active in">
                <div class="row" id="panel_list_backgroundD">
                    <div class="col-md-12">
                        <div class="panel" style="margin-right: 10px;">


                            <div class="panel-body" id="item_grig">
                                <div class="row">

                                    <div class="col-md-12">
                                        <div id="Item_Show_form">
                                            <span data-translate="_issuenote" class="modal-title">Allergie Item (<span class="acceptCount">0</span>)                                                </span>

                                            <div id="gv_item" style="min-height: 300px;"></div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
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

    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageEMRAllergyTypeDetail.js")%>'></script>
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
