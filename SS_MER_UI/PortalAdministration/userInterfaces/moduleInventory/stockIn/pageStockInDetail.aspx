<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockInDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.stockIn.pageStockInDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .modal-title {
            color: #000 !important;
        }

        .form-group {
            margin-bottom: 7px;
        }

        #page-content {
            padding: 10px 20px 0;
        }

        #page-content {
            padding: 10px 20px 0;
            /*font-size: 18px;*/
        }

        .panel.itemin {
            margin-top: 21px;
            background-color: #f7f7f7;
            margin-bottom: 8px;
        }

        .dx-widget {
            color: #333;
            font-weight: 400;
            /*font-size: 16px;*/
            line-height: 1.35715;
        }
          button#btn_item_new {
    width: 100%;
}
        .btnAvsearch {
            width: 81px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }        

        #lookup_currency {
            padding: 0px;
            margin-left: -5px;
        }

        li.BredCrud {
            margin-right: -15px;
            margin-left: -10px;
        }

        label.col-md-1.control-label {
            padding-left: 25px;
        }

        .dx-texteditor.dx-editor-outlined {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
        }

        .form-control {
            height: 33px;
            border-radius: 3px;
            box-shadow: none;
            border: 1px solid rgba(0,0,0,.13);
            transition-duration: .5s;
        }

        #tb_qty input[type=text] {
            text-align: right;
        }

        .dx-texteditor-input {
            padding-top: 0px !important;
            padding-bottom: 0px !important;
        }
        #tb_qty .parsley-errors-list {
    display: none !important;
}
        .button-list li {
            display: inline-block;
            padding-left: 0px;
            padding-top: 0px !important;
        }

        ol.col-md-6.button-list {
            height: 0px;
        }

        button#btn_item_expire {
            height: 36px;
            /* margin-top: -1px; */
        }
        .expire{
            margin-left: 15px;
        }
    </style>
</asp:Content>


<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="stockIns">Stock In List</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Stock In No </a></li>
    <li class="BredCrud" style="display: none;" id="tb_sinumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_sinumber" onclick="CopyToClipboard('tb_sinumber');return false;"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveStockIn(false);return false;" id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="row">
            <div class="col-md-4">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                </div>
                                <div class="form-group">
                                    <label for="dtp_stockIn_on" class="col-md-4 control-label" style="text-align: right">In Date</label>
                                    <div class="col-md-8">
                                        <div class="date" id="dtp_stockIn_on" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group" style="display: none">
                                    <label for="tb_no" class="col-md-4 control-label" data-translate="StockInNo" style="text-align: right">In No</label>
                                    <div class="col-md-8">
                                        <input type="text" class="form-control" id="tb_no" placeholder="StockIn No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="hf_status" class="col-md-4 control-label" data-translate="" style="text-align: right">Status</label>
                                    <div class="col-md-8">
                                        <input type="hidden" id="hf_status">
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_location" class="col-md-4 control-label " style="text-align: right">Location<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-8">
                                        <div id="lookup_location">
                                        </div>
                                        <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_invoice_no" class="col-md-4 control-label" data-translate="InvoiceNo" style="text-align: right">Invoice No</label>
                                    <div class="col-md-8">
                                        <input type="text" class="form-control" id="tb_invoice_no" placeholder="Invoice No">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_ref_no" class="col-md-4 control-label" data-translate="RefNo" style="text-align: right">Ref No</label>
                                    <div class="col-md-8">
                                        <input type="text" class="form-control" id="tb_ref_no" placeholder="Ref No">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_supplier" class="col-md-4 control-label" id="lbl_stock_in_supplier" style="text-align: right">Supplier</label>
                                    <div class="col-md-8" id="the_stock_in supplier_form">
                                        <div id="lookup_stock_in_supplier"></div>
                                        <input type="text" id="hf_stock_in_supplier_id" data-parsley-required-message='Please Fill Supplier.'>
                                    </div>
                                    <div id="div_stock_in_supplier_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <%--   <button class="btn btn-primary"><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success"><i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-4 control-label" data-translate="Note" style="text-align: right">Remark</label>
                                    <div class="col-md-8">
                                        <textarea class="form-control" rows="4" id="tb_remark" placeholder="Enter Remark"></textarea>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-8" style="margin-bottom: 20px;">
                 <div class="panel" id="tab_panel" style="min-height: 500px;">
                    <div class="panel-heading" style="border-bottom: 2px solid silver">
                        <div class="panel-control">
                            <ul class="nav nav-tabs">
                                <li class="active"><a data-toggle="tab" href="#tab_product" aria-expanded="true"><i class="ion-pricetags" style="font-size: 18px;"></i>&nbsp;<span id="lbl_promotion">&nbsp;Stock In <span id="gv_item_title"></span></span></a></li>
                                <li class=""><a data-toggle="tab" href="#tab_expire" aria-expanded="false"><i class="ion-bag" style="font-size: 18px;"></i>&nbsp;<span>&nbsp;Expire Data<span id="header_DO"></span></span></a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="tab-content">
                        <div id="tab_product" class="tab-pane fade active in">
                            <div class="row" id="panel_list_backgroundD">
                                <div class="col-md-12">
                                    <div class="panel">
                                        <div class="panel-body">
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div id="Item_Show_form">
                                                        <span data-translate="_issuenote" class="modal-title"></span>
                                                        <div id="gv_item"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row gray-section" id="panel_list_background_New_stockIn_Item">
                                                <div class="col-md-12 inner-gray-section">
                                                    <div class="panel panel-gray-section">
                                                        <div class="panel-body">
                                                            <div class="row">
                                                                <input type="hidden" id="tb_item_id" value="" />
                                                                <form class="form-horizontal" id="Form_detail2">
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="hf_itemgroup_id" class="col-md-3 control-label" id="lbl_itemgroup" style="padding-left: 0px;">Category</label>
                                                                        <div class="col-md-9" id="the_itemgroup_form">
                                                                            <div class="station_lookup" id="lookup_itemGroup_name"></div>
                                                                            <input type="hidden" id="hf_itemgroup_id">
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group">
                                                                        <label for="tb_item" class="col-md-2 control-label" data-translate="Item" style="padding: 0px; text-align: right">Item<span style="color: red">&nbsp;*</span></label>
                                                                        <div class="col-md-10">
                                                                            <div id="lookup_item_no">
                                                                            </div>
                                                                            <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item Name ' style="display: none;" required>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name" style="padding: 0px; text-align: right">Grouping</label>
                                                                        <div class="col-md-10">
                                                                            <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                            <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" id="warning" style="display: none;">
                                                                        <div class="alert alert-warning" role="alert" id="note">
                                                                        </div>
                                                                    </div>

                                                                    <div class="form-group">

                                                                        <label for="tb_unit" class="col-md-2 control-label" data-translate="Unit" style="padding: 0px; text-align: right">Unit</label>
                                                                        <div class="col-md-4" id="">
                                                                            <div id="lookup_itemunit"></div>
                                                                            <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                                        </div>

                                                                        <ol class=" col-md-6 button-list" id="check_expire" style="display: none">
                                                                            <li>
                                                                                <button type="button" class="btn btn-dark btn-block btn-labeled" onclick="CheckExpireForm(); return false;" id="btn_item_expire"><i class="btn-label ion-checkmark"></i><span class="bold">Check Expire Data</span></button>
                                                                            </li>

                                                                        </ol>

                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="tb_supplier" class="col-md-3 control-label" id="lbl_supplier" style="padding: 0px;">Manufacturer</label>
                                                                        <div class="col-md-9" id="the_supplier_form">
                                                                            <div id="lookup_manufacture"></div>
                                                                            <input type="text" id="hf_manufacture_id" data-parsley-required-message='Please Fill Manufacturer.'>
                                                                        </div>
                                                                        <div id="div_supplier_control_popup" style="display: none;">
                                                                            <%-- <div class="btn-group ">
                                                                            <button class="btn btn-primary"><i class="ion-plus-round"></i>&nbsp;New</button>
                                                                            <button class="btn btn-success"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                                                        </div>--%>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" style="display: none;">
                                                                        <label for="tb_country" class="col-md-2 control-label " id="lbl_country" style="padding: 0px; text-align: right">Country</label>
                                                                        <div class="col-md-4" id="the_country_form">
                                                                            <div id="lookup_country"></div>
                                                                            <input type="text" id="hf_country_id" data-parsley-required-message='Please Fill Country.'>
                                                                        </div>
                                                                        <div id="div_country_control_popup" style="display: none;">
                                                                            <div class="btn-group ">
                                                                                <%--   <button class="btn btn-primary"><i class="ion-plus-round"></i>&nbsp;New</button>
                                                                            <button class="btn btn-success"><i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group">
                                                                        <label for="tb_qty" class="col-md-2 control-label" data-translate="qty" style="padding: 0px; text-align: right">Qty</label>
                                                                        <div class="col-md-4">
                                                                            <div id="tb_qty"></div>
                                                                            <input type="hidden" id="hf_qty_id">
                                                                        </div>
                                                                        <label for="tb_def_qty" class="col-md-2 control-label" data-translate="qty" style="text-align: center!important" tabindex="-1">x</label>
                                                                        <div class="col-md-4">
                                                                            <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right: 5px; text-align: right;" tabindex="-1" readonly>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group">
                                                                        <label for="tb_total_qty" class="col-md-2 control-label" data-translate="qty" style="padding: 0px; text-align: right">Total Qty</label>
                                                                        <div class="col-md-4">
                                                                            <input type="text" class="form-control" id="tb_total_qty" style="text-align: right" tabindex="-1" readonly>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="tb_price" class="col-md-3 control-label" data-translate="qty" style="padding: 0px; text-align: right">Price</label>
                                                                        <div class="col-md-4">
                                                                            <div id="tb_price"></div>
                                                                            <input type="hidden" id="hf_price_id">
                                                                        </div>
                                                                        <div id="lookup_currency" class="col-md-4"></div>
                                                                        <input type="text" id="hf_currency_id" data-parsley-required-message='Choose Category.' required />
                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="tb_total_cost" class="col-md-3 control-label" data-translate="qty" style="padding: 0px; text-align: right">Total Cost</label>
                                                                        <div class="col-md-9">
                                                                            <input type="text" class="form-control" id="tb_total_cost" style="text-align: right" readonly>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="tb_remark2" class="col-md-3 control-label" data-translate="remark" style="padding: 0px; text-align: right">Remark</label>
                                                                        <div class="col-md-9">
                                                                            <textarea class="form-control" rows="3" id="tb_remark2" placeholder="Remark"></textarea>
                                                                        </div>
                                                                    </div>
                                                                    <div class="form-group" style="display: none">
                                                                        <label for="tb_note" class="col-md-3 control-label"></label>
                                                                        <div class="col-md-9">
                                                                            <small><span id="lbl_addon"></span></small>
                                                                            <br />
                                                                        </div>
                                                                    </div>
                                                                </form>
                                                            </div>
                                                            <div class="row">
                                                                <ol class="menucrumb col-md-12 button-list" style="text-align: right; padding: 0 !important;">
                                                                    <li>
                                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" onclick="Save_stockIn_item(); return false;" id="btn_item_save"><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                                                    </li>
                                                                    <li>
                                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new" onclick="NewStockInItem(); return false;" id="btn_item_new"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
                                                                    </li>
                                                                </ol>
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
                        <div id="tab_expire" class="tab-pane fade in">
                            <div class="panel  panel-dark panel_session">
                                <div class="panel-body">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div class="expire-section">
                                                <div id="gridContainer_expire_data"></div>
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
    </div>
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
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-3" style="display: none">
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

    <%--   Start:: Location Search Panel--%>
    <div id="popup_location_search" style="display: none">
        <div id="panel_list_background5"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_location_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_location_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_location_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_LocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>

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

    <%--   Start:: Expire Form--%>
    <div id="popup_expire_form" style="display: none">
        <div id="panel_list_background_expire_from"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_balance" class="col-md-5 control-label" id="lbl_error" style="color: red!important; text-align: left!important; margin-top: -3%;"></label>
                                <div class="col-md-12">
                                    <div class="btn btn-success col-md-1" style="cursor: pointer; margin-right: 1px;"
                                        onclick="Add();return false;">
                                        <i class="btn-label ion-plus-round"></i>
                                    </div>
                                    <span class="col-md-4" style="font-size: 16px; font-weight: bold;">Entry Expire Date</span>
                                    <div style=" background-color: turquoise;">
                                    <input type="text" class="form-control col-md-1 " id="in_qty" style="border: none; width: 7%; padding: 0px; text-align: right; margin: 0px;" readonly/>
                                    <input type="text" class="form-control col-md-1" id="total_qty" style="border: none; width: 7%; padding: 0px; text-align: left; margin: 0px;" readonly/>
                                    </div>
                                    <div class="col-md-1"></div>
                                    <div class="col-md-2">
                                        <button type="button"  id="saveExpireBtn" class="btn btn-success btn-block btnAvsearch expire" onclick="SaveExpireData(); return false;">Save <i class="ion-checkmark"></i></button>
                                    </div>

                                    <div class="col-md-2">
                                        <button type="button" class="btn btn-danger btn-block btnAvsearch expire" onclick="search_expire_from_clear_value(); return false;">Cancel  <i class="ion-close"></i></button>
                                    </div>
                                </div>
                                <br />
                                <div class="col-md-12">
                                    <div class=" demo-container" style="min-height: 400px; margin-top: 1%;">
                                        <div id="gridContainer_expireSearch"></div>
                                    </div>
                                </div>

                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Expire --%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageStockInDetail.js?v="+DateTime.Now)%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;" id="delete_btn">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Cancel Vouchers</span></button>
            </div>
        </div>
            <br>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" id="backtoInitaial_invoice" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="ChangetoInitalStageConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Reset this record</span></button>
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
