<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_EMROrderDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.EMROrder.page_EMROrderDetail" %>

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

        div#page-content2 {
            padding-left: 1.8%;
            padding-right: 0px;
            padding-top: 1%;
        }

        /*div#dis {
            width: 28%;
        }*/

        label#disper {
            text-align:center!important;
        }

        #tb_qty input.dx-texteditor-input {
            text-align: right;
        }

        #tb_Discount input.dx-texteditor-input {
            text-align: right;
        }

        #tb_qty .parsley-errors-list {
            display: none;
        }

        #tb_Discount .parsley-errors-list {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
        }

        ol#Bu_Lnk {
            margin-top: 10px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 85px;
            border-radius: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 100px;
        }

        span.bold.Mc {
            padding-left: -19px;
            margin-left: -8px;
        }

        /*svg.iconify {
            width: 50px;
            height: 22px;
        }*/

        .btn_go {
            background: #0aa344;
            border-radius: 14px;
        }

        .alert-warning {
            color: #856404;
            background-color: #fff3cd;
            border-color: #ffeeba;
        }

        .alert {
            position: relative;
            padding: .75rem 1.25rem;
            margin-bottom: 1rem;
            border: 1px solid transparent;
            border-radius: .25rem;
        }

        button.btn.btn-success.usercontrol_create.new_button.btn_go {
            font-size: 14px;
        }

        .col-md-6 {
            width: 49%;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 112px;
            font-size: 14px;
        }

        .dx-clear-button-area {
            display: none;
        }

        .btn.btn-success.reFreshBtn {
            margin-bottom: 10px;
        }

        .btn-item {
            width: 92px;
        }

        .dx-texteditor-input-container .parsley-errors-list {
            padding: 0px;
        }

    </style>
</asp:Content>


<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="order_list">Order List </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Order Detail Form  </a></li>
    <li class="BredCrud" style="display:none;" id="tb_orderNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_orderNo"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" id="save_order" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveOrder();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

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
    <ol class="menucrumb" id="Bu_Lnk">
        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage();return false;">
            <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
            <br />
            <span class="bold" data-translate="_save">Invoice</span></button>
        </li>
    </ol>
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
                                <label for="dtp_start_on" class="col-md-5 control-label">Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_start_on" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_no" class="col-md-5 control-label" data-translate="OrderNo" style="text-align: right">Order No</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_no" placeholder="Order No" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="dtp_deliver_on" class="col-md-5 control-label">Delivery Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_deliver_on" style="width: 100%"></div>
                                </div>
                                    <%--<input type="text" class="form-control" id="tb_staff" placeholder="Staff">--%>
                            </div>
                            <div class="form-group">
                                <label for="tb_staff" class="col-md-5 control-label" data-translate="Staff" style="text-align: right">Staff</label>
                                 <div class="col-md-7" id="the_operator_form" >
                                    <div id="lookup_operator"></div>
                                    <input type="text" id="hf_operator_id">
                                </div>
                                <div id="div_operator_control_popup" style="display: none;">
                                    <div class="btn-group " style="display: none;">
                                        <button class="btn btn-primary" onclick="GoOperatorDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success" onclick="Load_staffs(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_from_location" class="col-md-5 control-label" id="lbl_from_location">Location<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="lookup_from_location">
                                    </div>
                                    <input type="text" id="hf_from_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_to_location" style="text-align: right" class="col-md-5 control-label " id="lbl_to_location">To<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="lookup_to_location">
                                    </div>
                                    <input type="text" id="hf_to_location_id" style="display: none;">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_customer" class="col-md-5 control-label " id="lbl_customer">Customer Name</label>
                                <div class="col-md-7">
                                    <div id="lookup_customer"></div>
                                    <input type="text" id="hf_customer_id">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="lookup_status" class="col-md-5 control-label" data-translate="" style="text-align: right">Status</label>
                                <div class="col-md-7">
                                    <div id="lookup_status"></div>
                                    <input type="text" id="hf_status_id">
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                </div>
            </div>
            <div class="col-md-8">
                 <div class="tab-content">
                <div id="tab_body" class="tab-pane fade active in">
                    <div class="row" id="panel_list_backgroundD">
                        <div class="col-md-12">
                            <div class="panel">
                                <div class="panel-body" id="item_grig">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div id="Item_Show_form">
                                                <div class="btn btn-success reFreshBtn" style="cursor: pointer;display:none"
                                                    onclick="NewOrderItem();return false;">
                                                    <i class="btn-label ion-plus-round"></i>
                                                </div>
<%--                                                <span data-translate="_issuenote" class="modal-title">Order Item (<span class="acceptCount">0</span>)                                                </span>--%>
                                                <div id="gv_item"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row gray-section">
                                        <div class="col-md-12 inner-gray-section">
                                            <div class="panel panel-gray-section">
                                                <div class="panel-body">
                                                    <div class="row">
                                                    <input type="hidden" id="tb_item_id" value="" />
                                                    <form class="form-horizontal" id="Form_detail2">
                                                        <div class="form-group" style="display:none">
                                                            <label for="hf_itemgroup_id" class="col-md-2 control-label" id="lbl_itemgroup">Category</label>
                                                            <div class="col-md-10" id="the_itemgroup_form">
                                                                <div class="station_lookup" id="lookup_itemGroup_name"></div>
                                                                <input type="hidden" id="hf_itemgroup_id">
                                                            </div>
                                                        </div>
                                                        <div class="form-group" style="display:none">
                                                            <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name">Item Type</label>
                                                            <div class="col-md-10">
                                                                <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                            </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Product<span style="color: red">&nbsp;*</span></label>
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
                                                        <div class="form-group">
                                                            <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Unit</label>
                                                            <div class="col-md-10">
                                                                <div id="lookup_itemunit"></div>
                                                                <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                            </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="tb_price" class="col-md-2 control-label" data-translate="OrderNo">Price</label>
                                                            <div class="col-md-4">
                                                                <input type="text" class="form-control" id="tb_price" placeholder="Price" style="text-align: right" readonly>
                                                            </div>
                                                            <div class="col-md-2"></div>
                                                            <label for="dtp_add_on" class="col-md-2 control-label" style="display: none;">AddType</label>
                                                            <div class="col-md-4" style="display: none;">
                                                                <div id="lookup_addtype"></div>
                                                                <input type="text" id="hf_addtype_id" style="display: none;" />
                                                            </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="tb_qty" class="col-md-2 control-label" data-translate="OrderNo">Qty<span style="color: red">&nbsp;*</span></label>
                                                            <div class="col-md-4">
                                                                <div id="tb_qty"></div>
                                                                <input type="hidden" id="hf_qty_id">
                                                            </div>
                                                            <label for="tb_balance" class="col-md-1 control-label" id="lbl_balance" style="color: red!important;text-align:center!important;">...</label>
                                                            <label for="tb_cost" class="col-md-1 control-label" data-translate="Cost">Cost</label>
                                                            <div class="col-md-4">
                                                                <input type="text" class="form-control" id="tb_cost" placeholder="Cost" style="text-align: right" readonly>
                                                            </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="hf_price_id" class="col-md-2 control-label" data-translate="OrderNo">Discount</label>
                                                            <div class="col-md-4" id="dis">
                                                                <div id="tb_Discount"></div>
                                                            </div>
                                                            <label for="hf_price_id" class="col-md-1 control-label" id="disper">%</label>
                                                            <%--   <label for="hf_price_id" class="col-md-1 control-label" data-translate="OrderNo">%</label>--%>
                                                            <input type="text" id="hf_price_id" style="display: none">
                                                            <label for="tb_amount" class="col-md-1 control-label" data-translate="OrderNo">Amount</label>
                                                            <div class="col-md-4">
                                                                <input type="text" class="form-control" id="tb_amount" placeholder="Amount" style="text-align: right" readonly>
                                                            </div>
                                                        </div>
                                                        <%--               <div class="form-group">
                                                        <label for="tb_operator" class="col-md-2 control-label " id="lbl_requestby">AddBy</label>
                                                <div class="col-md-10" id="the_requestby_form">
                                                    <div id="lookup_requestby"></div>
                                                    <input type="text" id="hf_requestby_id" style="display: none;" >
                                                </div>
                                                <div id="div_requestby_control_popup" style="display: none;">
                                                    <div class="btn-group ">
                                                        <button class="btn btn-primary" onclick="GoUser(1);   return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                                        <button class="btn btn-success" onclick="Load_RequestBy_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                                    </div>
                                                </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="dtp_add_on" class="col-md-2 control-label">AddOn</label>
                                            <div class="col-md-10">
                                                <div class="date" id="dtp_add_on" style="width: 100%"></div>
                                            </div>
                                                            </div>--%>
                                                        <div class="form-group">
                                                            <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                                            <div class="col-md-10">
                                                                <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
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
                                                                <button type="button" class="btn btn-success btn-block btn-labeled btn-item button-save" onclick="Save_order_item(); return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save</span></button>
                                                            </li>
                                                            <li>
                                                                <button type="button" class="btn btn-info btn-block btn-labeled btn-item button-new" onclick="NewOrderItem(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold">New</span></button>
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
    <%--   Start:: Customer Search Panel--%>
    <div id="popup_customer_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="PatientNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_customer_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_customer_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_customer_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_customer_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_customerSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Customer Search Panel--%>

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

    <div class="pannel" style="height: 600px;display:none;">
        <div id="page-content2" class="col-md-4">
            <div class="tab-content">
                <div id="tab_body-new_order_item" class="tab-pane fade active in">
                    <div class="row" id="panel_list_background_New_order_Item">
                        <div class="col-md-12">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        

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

        <%--   Start:: Item Category Search Panel--%>
        <div id="popup_itemGroup_search" style="display: none;">
            <div class="panel">
                <div class="panel-body">
                    <div class="row" style="display: none;">
                        <div class="col-md-12">
                            <form class="form-horizontal" onsubmit="return false;">
                                <div class="form-group">
                                    <label for="tb_station_search" class="col-md-1 control-label">Search</label>
                                    <div class="col-md-3">
                                        <div class="form-control" id="tb_item_group_search"></div>
                                    </div>
                                    <div class="col-md-2">
                                        <button type="button" class="btn btn-success btn-block" id="loadStationList_btn">Search <i class="ion-search"></i></button>
                                    </div>
                                    <div class="col-md-2">
                                        <button type="button" class="btn btn-info btn-block" id="requestNewStation_btn">New <i class="ion-plus"></i></button>
                                    </div>
                                    <div class="col-md-2">
                                        <button type="button" class="btn btn-danger btn-block" id="clearSelectedStationName_btn">Clear Value <i class="ion-close"></i></button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-12">
                            <div class=" demo-container" style="min-height: 300px;">
                                <div id="gridContainer_itemGroupSearch"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <%--   End:: Item Category Search Panel--%>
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
    <script src='<%= ResolveUrl("page_EMROrderDetail.js")%>'></script>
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
                <button style="display: block;" id="delete_order" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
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
