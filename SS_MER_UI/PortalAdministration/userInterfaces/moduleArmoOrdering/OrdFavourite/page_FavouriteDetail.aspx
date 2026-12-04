<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmoOrdering/master/FullFrameMaster_ArmoOrdering.master" AutoEventWireup="true" CodeBehind="page_FavouriteDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmoOrdering.OrdFavourite.page_FavouriteDetail" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveFavourite();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="bx:bxs-bookmark-star" data-inline="false"></span>&nbsp; Favourite</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Ordering</a></li>
        <li><a href="favourite_list">Favourites</a></li>
        <li class="active">Favourite Detail</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



    <div id="page-content">
        <div class="row">
            <div class="col-md-12">
                <div class="panel">
                    <div class="panel-body">
                        <div class="panel">
                            <div class="tabs-container" id="tab-main">
                                <!--Panel heading-->
                                <div class="panel-heading">
                                    <h4 class="modal-title"><span data-translate="ItemDetail">Favourite Detail - Information</span></h4>
                                </div>

                                <div class="panel-body">
                                    <form class="form-horizontal" id="Form_detail">
                                        <input type="hidden" id="tb_id" value="" />
                                        <div class="form-group">
                                            <label for="dtp_date" class="col-md-2 control-label" >Date</label>
                                            <div class="col-md-4">
                                                <div class="date" id="dtp_date" style="width: 100%">Date</div>
                                            </div>

                                            <label for="hf_item_name" class="col-md-2 control-label Tools_Label" id="lbl_item" style="text-align: right;"><mark>Item Name</mark><span style="color: red">&nbsp;*</span></label>
                                            <div class="col-md-4" id="the_itemName_from">
                                                <div id="lookup_item_name"></div>
                                                <input type="text" id="hf_item_name" data-parsley-required-message='Choose Item.' required />
                                                <div class="col-md-1">
                                                    <div id="div_group_control_popup" style="display: none;">
                                                        <div class="btn-group">
                                                            <button class="btn btn-primary" onclick="GoItemDetail(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                            <button class="btn btn-success" onclick="Load_Item_Name_List();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                       
                                            
                                        </div>



                                        <div class="form-group">
                                            <label for="tb_mobile" class="col-md-2 control-label">Mobile ID</label>
                                            <div class="col-md-4">
                                                <input type="text" class="form-control" id="tb_mobile" placeholder="Mobile ID" data-parsley-required-message='Require MobileID.' required>
                                            </div>
                                            <label for="tb_type" class="col-md-2 control-label" style="text-align: right;">Type</label>
                                            <div class="col-md-4">
                                                <input type="text" class="form-control" id="tb_type" placeholder="Type">
                                            </div>

                                        </div>


                                        <div class="form-group">
                                            <label for="tb_title" class="col-md-2 control-label">Title</label>
                                            <div class="col-md-4">
                                                <input type="text" class="form-control" id="tb_title" placeholder="Title">
                                            </div>
                                            <label for="tb_url" class="col-md-2 control-label" style="text-align: right;">URL</label>
                                            <div class="col-md-4">
                                                <input type="text" class="form-control" id="tb_url" placeholder="URL">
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
            </div>


        </div>

    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_FavouriteDetail.js")%>'></script>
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
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="">Data History</span></button>
            </div>
        </div>
    </div>
</asp:Content>
