<%@ Page Language="C#" AutoEventWireup="true" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" CodeBehind="pageMstItemDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstItem.BeforeModule.pageMstItemDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#UserLog {
            padding-left: 18.2%;
            padding-top: 20px;
        }

        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

    </style>
</asp:Content>


<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="items">Item List </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Item Form</a></li>

</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveItem();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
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
                            <div class="panel-body"  style="padding-bottom:0px;">
                                <div class="tabs-container" id="tab-main">
                                    <div class="panel-body">
                                        <form class="form-horizontal" id="Form_detail">
                                            <input type="hidden" id="tb_id" value="" />

                                            <div class="form-group">
                                                <label for="tb_name" class="col-md-2 control-label">Trade Name <span style="color: red">&nbsp;*</span></label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_name" placeholder="Item  Name" data-parsley-required-message='Please Fill Item Name.' required>
                                                </div>

                                                <label for="tb_itemno" class="col-md-2 control-label" data-translate="" style="text-align: right">Item No</label>
                                                <div class="col-md-1"></div>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_itemno" placeholder="Item No" readonly>
                                                </div>

                                            </div>


                                            <div class="form-group">

                                                <label for="hf_generic_name_id" class="col-md-2 control-label Tools_Label" id="lbl_generic_name">Generic Name</label>
                                                <div class="col-md-4" id="the_generic_name_form">
                                                    <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                    <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                </div>

                                                <label for="hf_itemgroup_id" class="col-md-2 control-label Tools_Label" id="lbl_itemgroup" style="text-align: right">Billing Category</label>
                                                <div class="col-md-1"></div>
                                                <div class="col-md-4" id="the_itemgroup_form">
                                                    <div class="itemgroup_lookup" id="lookup_itemgroup"></div>
                                                    <input type="text" class="form-control" id="hf_itemgroup_id" style="display: none;">
                                                </div>
                                                <div id="div_itemgroup_control_popup" style="display: none;">
                                                    <div class="btn-group ">
                                                        <button class="btn btn-primary" onclick="GoItemGroup();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                                        <button class="btn btn-success" onclick="Load_Township_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_searchname" class="col-md-2 control-label">Search Keyword</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_searchname" placeholder="Item  Search Name">
                                                </div>

                                                <label for="hf_status" class="col-md-2 control-label" data-translate="" style="text-align: right">Status</label>
                                                <div class="col-md-1"></div>
                                                <div class="col-md-4">
                                                    <input type="hidden" id="hf_status">
                                                    <div id="lookup_status"></div>
                                                </div>


                                            </div>


                                            <div class="form-group">

                                                <label for="tb_warning_qty" class="col-md-2 control-label" data-translate=" " style="text-align: left">Warning Qty</label>
                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_warning_qty" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                                <label for="tb_seq" class="col-md-2 control-label" style="text-align: right" data-translate="">Sqeuence</label>

                                                <div class="col-md-4">
                                                    <input type="text" class="form-control" id="tb_seq" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                                <div class="col-md-1"></div>
                                                <label for="tb_price" class="col-md-2 control-label" data-translate=" " style="text-align: right; display: none">Price Per Unit</label>
                                                <div class="col-md-3" style="display: none">
                                                    <input type="text" class="form-control" id="tb_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_note" class="col-md-2 control-label" data-translate="AlertNote">Alert Note</label>
                                                <div class="col-md-10">
                                                    <textarea class="form-control" placeholder="Enter alert note" id="tb_note"></textarea>
                                                </div>
                                            </div>

                                            <div class="form-group">
                                                <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark</label>
                                                <div class="col-md-10">
                                                    <textarea class="form-control" rows="2" id="tb_remark" placeholder="Remark"></textarea>
                                                </div>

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

        <div class="tab-content">
            <div id="tab_body" class="tab-pane fade active in">
                <div class="row" id="panel_list_backgroundD">
                    <div class="col-md-12">
                        <div class="panel" style="padding: 10px;">

                            <!--Panel heading-->
                            <div class="panel-heading">
                            </div>

                            <div class="panel-body">
                                <div class="row">

                                    <div class="col-md-6">

                                        <div id="UOM_Show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddUOM();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Item Unit (<span class="acceptCount">0</span>)
                                               
                                            </span>

                                            <div id="gv_itemUom"></div>

                                        </div>

                                    </div>


                                    <div class="col-md-6">

                                        <div id="doc_comment_show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddConVer();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Unit Convertion (<span class="convertionCount">0</span>)
                                               
                                            </span>

                                            <div id="gv_itemuom_conver"></div>

                                        </div>
                                    </div>

                                </div>
                                <br />

                                <div class="row">
                                    <div class="col-md-6">
                                        <div id="UOM_barcode_Show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddBarcode();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Item BarCode (<span class="barcodeCount">0</span>)
                                               
                                            </span>

                                            <div id="gv_itemuom_barcode"></div>

                                        </div>
                                    </div>

                                    <div class="col-md-6" style="display: none">

                                        <div id="item_price_show_form">

                                            <div class="btn btn-success" style="cursor: pointer;"
                                                onclick="AddItemPrice();return false;">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>

                                            <span data-translate="_issuenote" class="modal-title">Item Price (<span class="PriceCount">0</span>)
                                               
                                            </span>

                                            <div id="gv_item_price"></div>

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


    <%--   Start:: Item Group Search Panel--%>

    <div id="popup_item_group_search">
        <div id="panel_list_background2"></div>
        <div class="panel">

            <div class="panel-body" id="item_group_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_item_group" class="col-md-1 control-label" data-translate="ItemGroup">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_group_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_group_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_group_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_group_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_itemgroupSearch"></div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Group Search Panel--%>

    <%--   Start:: Item Generic Search Panel--%>

    <div id="popup_item_generic_search">
        <div id="panel_list_background3"></div>
        <div class="panel">

            <div class="panel-body" id="item_generic_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_item_group" class="col-md-1 control-label" data-translate="ItemGeneric">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_generic_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_generic_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_generic_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_generic_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_itemgenericSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
    <%--   End:: Item Generic Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageMstItemDetail.min.js")%>'></script>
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
                <button style="display: none;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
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
</asp:Content>
