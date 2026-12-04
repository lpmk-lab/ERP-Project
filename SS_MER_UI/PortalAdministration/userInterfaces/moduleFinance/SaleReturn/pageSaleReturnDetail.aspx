<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageSaleReturnDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.SaleReturn.pageSaleReturnDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
         .btn-info:focus{
              background-color:#0d8cf3 !important
         }
        .btnAvsearch {
            width: 75px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        } 
        
        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-texteditor-input{
            padding:0px 8px!important;
        }
            button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }
        #tb_discount .parsley-errors-list {
            display:none;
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
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
<ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveSR_Btn" onclick="SaveSaleReturn('GetData');return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newSR_Btn" onclick="LoadNew(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="closeURL();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="row">
            <div class="col-md-4">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                    <!--Panel body-->
                    <div class="panel-body" id="panel_list_background">
                        <form class="form-horizontal" id="Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            <input type="hidden" id="tb_ref_id" value="" />
                            <div class="form-group" style="display:none;">
                                <label for="tb_no" class="col-md-2 control-label" data-translate="ReturnNo">Return No</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_no" placeholder="Return No" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="dtp_return_date" class="col-md-4 control-label">Return Date</label>
                                <div class="col-md-8">
                                    <div class="date" id="dtp_return_date" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="hf_status" class="col-md-4 control-label" data-translate="" style="text-align: right">Status</label>
                                <div class="col-md-8">
                                    <input type="hidden" id="hf_status">
                                    <div id="lookup_status"></div>
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_location" class="col-md-4 control-label " id="lbl_location">Location<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-8">
                                    <div id="lookup_location">
                                    </div>
                                    <input type="text" id="hf_location_id" style="display: none;">
                                </div>
                                <span class="col-md-2"></span>
                            </div>
                            <div class="form-group">
                                <label for="tb_invoice_no" class="col-md-4 control-label" data-translate="InvoiceNo" style="text-align: right">Invoice No<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_invoice_no" placeholder="Invoice No" data-parsley-required-message='Please Fill Invoice No.' required>
                                </div>
                                    <div class="col-md-4">
                                    <button id="get_detail_data" style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GetInvoiceItems();return false;"><i class="btn-label ion-refresh" style="font-size: medium"></i><span class="bold" style="font-size: small">Get Data</span></button>
                                </div>
                            </div>

                            <div class="form-group" style="display:none;">
                                <label for="tb_supplier" class="col-md-5 control-label " id="lbl_supplier" style="display:none;">Manufacturer</label>
                                <div class="col-md-7" id="the_supplier_form" style="display:none;">
                                    <div id="lookup_supplier"></div>
                                    <input type="text" id="hf_supplier_id" data-parsley-required-message='Please Fill Manufacturer.'>
                                </div>
                                <div id="div_receiptby_control_popup" style="display: none;">
                                    <div class="btn-group ">
                                      <%--  <button class="btn btn-primary" ><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success"--%> <%--onclick="Load_ReceiptBy_List(); return false;"--%><%--<i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group">
                                <div id="div_supplier_control_popup" style="display: none;">
                                    <div class="btn-group ">
                                       <%-- <button class="btn btn-primary" --%><%--onclick="GoSupplier();   return false;"--%><%--<i class="ion-plus-round"></i>&nbsp;New
                                        </button>
                                        <button class="btn btn-success"--%> <%--onclick="Load_Supplier_List(); return false;"--%><%--<i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                                    </div>
                                </div>
                                <label for="tb_receiptby" class="col-md-4 control-label " id="lbl_receiptby" style="text-align: right">Receive By</label>
                                <div class="col-md-8" id="the_receiptby_form">
                                    <div id="lookup_receiptby"></div>
                                    <input type="hidden" id="hf_receiptby_id">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_reason" class="col-md-4 control-label" data-translate="Reason">Reason</label>
                                <div class="col-md-8">
                                    <input type="text" class="form-control" id="tb_reason" placeholder="Please Fill Reason">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_remark" class="col-md-4 control-label" data-translate="Note">Remark</label>
                                <div class="col-md-8">
                                    <textarea class="form-control" rows="2" id="tb_remark" placeholder="Enter Remark"></textarea>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_return_amount" class="col-md-4 control-label" data-translate="Return Amount">Return Amt</label>
                                <div class="col-md-8">
                                    <input type="text" class="form-control" id="tb_return_amount" style="text-align:right;" readonly >
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_discount" class="col-md-4 control-label" data-translate="Discount">Discount(%)</label>
                                <div class="col-md-8">
                                    <div id="tb_discount"></div>
                                    <input type="hidden" id="hf_discount">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_refund_amount" class="col-md-4 control-label" data-translate="Reason">Refund Amt</label>
                                <div class="col-md-8">
                                    <input type="text" class="form-control" id="tb_refund_amount" style="text-align:right;" readonly>
                                </div>
                            </div>
                            
                        </form>
                    </div>
                </div>
            </div>            
        </div>
            <div  class="col-md-8" id="page-content4">
            <div class="tab-content">
                <div id="tab_body" class="tab-pane fade active in">
                    <div class="row" id="panel_list_backgroundD">
                        <div class="col-md-12" style="margin-bottom:20px;">
                            <div class="panel">
                                <div class="panel-body" id="item_grig">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div id="Item_Show_form">
<%--                                                <span data-translate="_issuenote" class="modal-title">Receive Item (<span class="acceptCount">0</span>) </span>--%>
                                                <div id="gv_item"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row gray-section">
                                        <div class="col-md-12 inner-gray-section">
                                            <div class="pannel">
                                                <div id="page-content2">
                                                    <div class="tab-content">
                                                        <div id="tab_body-new_order_item" class="tab-pane fade active in">
                                                            <div class="row" id="panel_list_background_New_order_Item">
                                                                <div class="col-md-12">
                                                                    <div class="panel panel-gray-section">
                                                                        <div class="panel-body">
                                                                            <div class="row">
                                                                                <input type="hidden" id="tb_item_id" value="" />
                                                                                <form class="form-horizontal" id="form_itemdetail">
                                                                                    <div class="form-group">
                                                                                        <label for="tb_no" class="col-md-3 control-label" data-translate="Item">Item<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-9">
                                                                                            <div id="lookup_item_no">
                                                                                            </div>
                                                                                            <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item Name ' style="display: none;" required>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group" style="display:none;">
                                                                                        <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name">Grouping</label>
                                                                                        <div class="col-md-10">
                                                                                            <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                                            <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_no" class="col-md-3 control-label" data-translate="Unit">Unit<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-3" id="the_itemgroup_form">
                                                                                            <div id="lookup_itemunit"></div>
                                                                                            <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                                                        </div>
                                                                                         <ol class=" col-md-6 button-list" id="check_expire" style="display: none">
                                                                                            <li>
                                                                                                <button type="button" class="btn btn-dark btn-block btn-labeled" onclick="CheckExpireForm(); return false;" id="btn_item_expire"><i class="btn-label ion-checkmark"></i><span class="bold">Check Expire Data</span></button>
                                                                                            </li>

                                                                                        </ol>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_location" class="col-md-3 control-label " id="lbl_fromlocation">From Location<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-3">
                                                                                            <div id="lookup_from_location">
                                                                                            </div>
                                                                                            <input type="text" id="hf_from_location_id" data-parsley-required-message='Please Fill From Location ' style="display: none;" required>
                                                                                        </div>
                                                                                        <label for="tb_location" class="col-md-3 control-label " id="lbl_tolocation">To Location<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-3">
                                                                                            <div id="lookup_to_location">
                                                                                            </div>
                                                                                            <input type="text" id="hf_to_location_id" data-parsley-required-message='Please Fill To Location ' style="display: none;" required>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="hf_itemstatus" class="col-md-3 control-label" data-translate="" style="text-align: right">Status</label>
                                                                                        <div class="col-md-3">
                                                                                            <input type="hidden" id="hf_itemstatus">
                                                                                            <div id="lookup_itemstatus"></div>
                                                                                        </div>
                                                                                        <label for="tb_price" class="col-md-3 control-label" data-translate="Price">Price</label>
                                                                                        <%--<div class="col-md-3">
                                                                                            <input type="text" class="form-control" id="tb_price" style="text-align: right" value="0">
                                                                                        </div>--%>
                                                                                        <div class="col-md-3">
                                                                                            <div id="tb_price"></div>
                                                                                            <input type="hidden" id="hf_price">
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_qty" class="col-md-3 control-label" data-translate="TakenQty">Taken Qty</label>
                                                                                        <div class="col-md-3">
                                                                                            <input type="text" class="form-control" id="tb_qty" placeholder="Taken Qty" style="text-align: right"  tabindex="-1"  readonly>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_return_qty" class="col-md-3 control-label" data-translate="qty">Return Qty<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-3">
                                                                                            <div id="tb_return_qty"></div>
                                                                                            <input type="hidden" id="hf_returnqty">
                                                                                        </div>
                                                                                        <label for="tb_def_qty" class="col-md-3 control-label" data-translate="qty" style="text-align:center!important;">x</label>
                                                                                        <div class="col-md-3">
                                                                                            <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding-right: 5px; text-align: right;" tabindex="-1" readonly>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_total_qty" class="col-md-3 control-label" data-translate="qty">Total</label>
                                                                                        <div class="col-md-3">
                                                                                            <input type="text" class="form-control" id="tb_total_qty" style="text-align: right"  tabindex="-1"  readonly>
                                                                                        </div>
                                                                                        <label for="tb_total_cost" class="col-md-3 control-label" data-translate="qty">Total Cost</label>
                                                                                        <div class="col-md-3">
                                                                                            <input type="text" class="form-control" id="tb_total_cost" style="text-align: right"  tabindex="-1"  readonly>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group" style="display:none;">
                                                                                        <label for="tb_item_remark" class="col-md-2 control-label" data-translate="remark">Remark</label>
                                                                                        <div class="col-md-10">
                                                                                            <textarea class="form-control" rows="7" id="tb_item_remark" placeholder="Remark"></textarea>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group" style="display:none;">
                                                                                        <label for="tb_note" class="col-md-2 control-label"></label>
                                                                                        <div class="col-md-10">
                                                                                            <small><span id="lbl_addon"></span></small>
                                                                                            <br />
                                                                                        </div>
                                                                                    </div>
                                                                                </form>
                                                                            </div>
                                                                            <div class="row">
                                                                                <ol class="menucrumb col-md-12 button-list" style="text-align: right; padding: 0 !important;">
                                                                                    <li>
                                                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" onclick="SaveSaleReturnItem(); return false;" id="save_item_btn"><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                                                                    </li>
                                                                                    <li>
                                                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new" onclick="NewSaleReturnItem(); return false;" id="new_item_btn"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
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
    <%--   Start::From Location Search Panel--%>
    <div id="popup_from_location_search" style="display: none">
        <div id="panel_list_background5"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_fromLocation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_from_location_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_from_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_fromLlocation_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_FromLocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::From Location Search Panel--%>
    <%--   Start::To Location Search Panel--%>
    <div id="popup_to_location_search" style="display: none">
        <div id="panel_list_background6"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_toLocation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_to_location_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_to_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_to_location_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_ToLocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::To Location Search Panel--%>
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
                <button style="display: block;" id="delete_record" class="btn  btn-primary btn-block btn-rounded btn-labeled " onclick="deleteSRRecordComfirmation()" type="button">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span>
                </button>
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
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="btn_view_log">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span>
                </button>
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
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="salereturns">Sale Returns</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale Return</a></li>
    <li class="BredCrud" style="display:none;" id="tb_srnumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_srnumber" onclick="CopyToClipboard('tb_srnumber');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%= ResolveUrl("pageSaleReturnDetail.js?v="+DateTime.Now)%>'></script>
</asp:Content>
