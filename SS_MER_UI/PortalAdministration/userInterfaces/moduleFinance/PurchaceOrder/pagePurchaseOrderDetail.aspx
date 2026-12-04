<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pagePurchaseOrderDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.PurchaceOrder.pagePurchaseOrderDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        body{
            font-family:'Pyidaungsu';
        }

        /*button#btn_item_save {
            width: 100px;
        }

        button#btn_item_new {
            width: 100px;
        }*/

        label#disper {
            /*width: 5%;
            padding-left: 6px;*/
            padding-top: 8px;
            text-align:center;
        }

        input[type="time"]::-webkit-clear-button {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#page-content2 {
            margin-left: -10px;
        }

        div#tab-content {
            margin-left: 10px;
            padding-right: 0px;
        }

        li.BredCrud {
            /*font-size: large;*/
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-button-has-text .dx-button-content,.dx-button .dx-button-content{
            padding:0px!important;
        }

        #lookup_currency {
            padding: 0px;
            width: 80px;
        }

        .dx-numberbox .dx-texteditor-input {
            text-align: right;
        }

        .button-list li {
            /*display:block;*/
            padding-left: 5px;
            padding-top: 25px;
        }
         button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }

        .dx-datagrid-text-content{
            color:#000;
        }

        .menucrumb>li {
            text-align:-webkit-right;
        }

        .dx-toolbar .dx-button .dx-icon{
            padding:8px!important;
        }

        .total-title{
            /*font-size:18px;*/
            font-weight:600;
            text-align:center;
            margin:15px 0px;
        }

        .form-horizontal .control-label{
            /*font-size:1.25vw;*/
            margin-bottom:0px!important;
        }

        .form-control{
            /*font-size:1.25vw;*/
        }

        .dx-lookup-field{
            /*font-size:1.25vw;*/
            padding:0px 8px!important;
        }

        .dx-autocomplete .dx-texteditor-input{
            /*font-size:1.25vw;*/
        }

        .dx-header-row > td > .dx-datagrid-text-content{
            /*font-size:1.25vw;*/
            text-align:left!important;
        }

        .dx-datagrid-headers .dx-datagrid-table .dx-row > td{
            text-align:left!important;
        }

        .dx-placeholder {
            /*font-size: 1.25vw;*/
            text-transform: capitalize!important;
            font-family:'Pyidaungsu';
        }

        .parsley-errors-list{
            display:none;
        }

        .form-group{
            margin-bottom:5px;
        }

        .dx-button-mode-text{
            padding:8px 0px!important;
        }

        .dx-numberbox .dx-texteditor-input{
            /*font-size:1.25vw!important;*/
            font-family:'Pyidaungsu';
            /*padding: 0px 12px 0px 8px!important;*/
        }

        .dx-datagrid .dx-row > td{
            /*font-size:1.2vw;*/
            font-family:'Pyidaungsu';
        }

        .btn-save-product, .btn-new-product, .btn-delete-product {
            outline: none;
            height: 40px;
            text-align: center;
            border-radius: 8px;
            letter-spacing: 1px;
            text-shadow: 0;
        }

        .btn-save-product {
            background: #79af3a;
            border: 2px solid #79af3a !important;
            color: #fff;
        }

        .btn-new-product {
            background: #3a89c9;
            border: 2px solid #3a89c9 !important;
            color: #fff;
        }

        .btn-delete-product{
            border: 2px solid #fd4545!important;
            color: #fff;
        }

        .btn-save-product:hover{
            background:#64952a!important;
        }

        .btn-new-product:hover{
            background:#0d8cf3!important;
        }

        .btn-delete-product:hover{
            background:#f50808!important;
        }

        .dx-numberbox .dx-texteditor-input {
            padding-right: 12px;
            /*font-size: 1.25vw !important;*/
            font-family:'Pyidaungsu';
        }

        .form-horizontal .control-label{
            text-align:right!important;
        }

        .dx-texteditor-input{
            /*font-size:1.25vw!important;*/
            font-family:'Pyidaungsu';
            /*padding: 0px 12px 0px 8px!important;*/
        }

        #panel_list_background_New_order_Item .parsley-errors-list,.calculationFields .parsley-errors-list{
            display:none!important;
        }

        .dx-datagrid {
            font: 17px;
        }

        .modal-title{
            /*font-size:1.25vw!important;*/
            color:#000!important;
        }

        .dx-popup-bottom .dx-button-content{
            margin:7px!important;
        }

        .dx-popup-content{
            padding:0px!important;
        }

        .dx-toolbar .dx-toolbar-items-container{
            height:50px!important;
        }

         .dx-popup-title.dx-toolbar.dx-toolbar .dx-button .dx-icon{
             padding:0px!important;
         }

         .btn-primary{
             background-color: #3255EF !important;
            color: #fff;
         }
    </style>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="purchase_orders">Purchase Orders  </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">PO No</a></li>
    <li class="BredCrud" style="display:none;" id="tb_ponumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_ponumber" onclick="CopyToClipboard('tb_ponumber');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="savePO_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
         <li>
            <button style="display: block;" id="Print_voucher" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPage();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Voucher</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newPO_Btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="closeUrl_Btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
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
                    <div class="panel-body" id="PO_Form_Panel">
                        <form class="form-horizontal" id="PO_Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                                <label for="dtp_po_on" class="col-md-5 control-label">PO Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_po_on" style="width: 100%"></div>
                                </div>                                
                            </div>
                            <div class="form-group">
                                <label for="dtp_due_date" class="col-md-5 control-label">Due Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_due_date" style="width: 100%"></div>
                                </div>                                
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_no" class="col-md-5 control-label" data-translate="">PO No</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_no" placeholder="PO No"  tabindex="-1" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_internal_no" class="col-md-5 control-label" data-translate="">Internal PO No</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_internal_no" placeholder="Internal PO No">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="hf_status" class="col-md-5 control-label" data-translate="">Status</label>
                                <div class="col-md-7">
                                    <input type="hidden" id="hf_status">
                                    <div id="lookup_status"></div>
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="hf_type" class="col-md-5 control-label" data-translate="">Type</label>
                                <div class="col-md-7">
                                    <input type="hidden" id="hf_type">
                                    <div id="lookup_type"></div>
                                </div>
                            </div>                           
                            <div class="form-group" id="fg_supplier">
                                <label for="tb_supplier" class="col-md-5 control-label" id="lbl_stock_in_supplier">Supplier<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7" id="the_supplier_form">
                                    <div id="lookup_supplier"></div>
                                    <input type="text" id="hf_supplier_id" data-parsley-required-message='Please Fill Supplier.' style="display: none;" >
                                </div>                                
                            </div>
                            <div class="form-group" id="fg_customer" style="display:none">
                                <label for="tb_customer" class="col-md-5 control-label " id="lbl_customer">Customer Name<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="lookup_customer"></div>
                                    <input type="text" id="hf_customer_id" data-parsley-required-message='Please Fill Supplier.' style="display: none;" >
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_other1_title" class="col-md-5 control-label" data-translate="">Other Title</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_other1_title" placeholder="Other Title">
                                </div>
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_operator" class="col-md-5 control-label " id="lbl_approvedby">Approved By<span style="color: red" id="approve_by_validation_symbol">&nbsp;*</span></label>
                                <div class="col-md-7" id="the_a_form">
                                    <div id="lookup_approvedby"></div>
                                    <input type="text" id="hf_approvedby_id" data-parsley-required-message="Please Fill Approved By." style="display: none;">
                                </div>
                            </div>
                            <hr />
                            <div class="calculationFields">
                            <div class="form-group">
                                <label for="hf_payment_status" class="col-md-5 control-label" data-translate="">Payment Status</label>
                                <div class="col-md-7">
                                    <input type="hidden" id="hf_payment_status">
                                    <div id="lookup_payment_status"></div>
                                </div>
                            </div>                         
                            <div class="form-group" style="display:none;">
                                <label for="dtp_credit_on" class="col-md-5 control-label" style="text-align: right; display: none;">Due Date</label>
                                <div class="col-md-7" style="display: none;">
                                    <div class="date" id="dtp_credit_on" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_total_item_cost" class="col-md-5 control-label" data-translate="">Item Cost</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_total_item_cost" style="text-align: right" placeholder="Total Item Cost"  tabindex="-1" readonly>
                                </div>
                            </div>                            
                            <div class="form-group">
                                <label for="tb_other1_amount" class="col-md-5 control-label" data-translate="qty">Extra Cost</label>
                                <div class="col-md-7">
                                    <div id="tb_other1_amount"></div>
                                    <input type="hidden" id="hf_other1_amount">
                                </div>                                
                            </div>
                                <div class="form-group">
                                <label for="tb_total_discount_percent" class="col-md-5 control-label" data-translate="qty">Total Discount</label>
                                <div class="col-md-3">
                                    <div id="tb_total_discount_percent"></div>
                                    <input type="hidden" id="hf_total_discount_percent">
                                </div>
                                <label class="col-md-1 control-label">%</label>
                                <div class="col-md-3">
                                    <div id="tb_total_discount"></div>
                                    <input type="hidden" id="hf_total_discount">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_commercial_tax_percent" class="col-md-5 control-label" data-translate="qty">Com Tax</label>
                                <div class="col-md-3">
                                    <div id="tb_commercial_tax_percent"></div>
                                    <input type="hidden" id="hf_commercial_tax_percent">
                                </div>
                                <label class="col-md-1 control-label" id="disper">%</label>
                                <div class="col-md-3">
                                    <div id="tb_commercial_tax"></div>
                                    <input type="hidden" id="hf_commercial_tax">
                                </div>
                            </div>
                     
                            
                                       <div class="form-group">
                                <label for="tb_total_cost" class="col-md-5 control-label" data-translate="">Total Cost</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_total_cost" style="text-align: right" placeholder="Total Cost"  tabindex="-1" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_voucher_amount" class="col-md-5 control-label" data-translate="">Paid</label>
                                <div class="col-md-7">
                                    <div id="tb_voucher_amount"></div>
                                    <input type="hidden" id="hf_voucher_amount">
                                </div>
                            </div>
                            <div class="form-group">                       
                                <label for="tb_credit_amount" class="col-md-5 control-label" data-translate="" style="text-align: right;">Credit Paid</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_credit_amount" style="text-align: right;" placeholder="Credit Amount"  tabindex="-1" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_balance" class="col-md-5 control-label" data-translate="">Remain</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_balance" style="text-align: right" placeholder="Balance"  tabindex="-1" readonly>
                                </div>
                                <div id="lookup_currency" class="col-md-1" style="display: none;"></div>
                                <input type="text" id="hf_currency_id" data-parsley-required-message='Choose Currency.' style="display: none;" />
                            </div>                            
                            <div class="form-group" style="display: none;">
                                <label for="tb_other2_amount" class="col-md-1 control-label" data-translate="qty">Other 2</label>
                                <div class="col-md-3">
                                    <div id="tb_other2_amount"></div>
                                    <input type="hidden" id="hf_other2_amount">
                                </div>
                                <label for="tb_other2_title" class="col-md-2 control-label" data-translate="" style="text-align: right">Title</label>
                                <div class="col-md-6">
                                    <input type="text" class="form-control" id="tb_other2_title" placeholder="Other 2 Title">
                                </div>
                            </div>                            
                            
                            <div class="form-group">
                                <label for="tb_remark" class="col-md-5 control-label" data-translate="Note">Remark</label>
                                <div class="col-md-7">
                                    <textarea class="form-control" rows="3" id="tb_remark" placeholder="Enter Remark"></textarea>
                                </div>
                            </div> 
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div class="col-md-8">
                <div class="panel">
                    <div class="panel-body">
                        <div class="row">
                            <div class="col-md-12">
                                <%--<div id="_form">--%>
                                    <div id="gv_item" ></div>
                                <%--</div>--%>
                            </div>
                        </div>
                        <div class="row gray-section">
                        <div class="col-md-12">
                            <div class="row" id="PO_Item_Panal" style="background:#f7f7f7;">
                                <div class="col-md-12">
                                    <div class="panel panel-gray-section">
                                        <div class="panel-body">
                                            <div class="row">
                                                <input type="hidden" id="tb_item_id" value="" />
                                                <input type="hidden" id="hf_itemgrouptype" value="" />
                                                <form class="form-horizontal" id="POItem_form">
                                                    <div class="calculationFields">                                                                                            <div class="form-group">
                                                        <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Item<span style="color: red">&nbsp;*</span></label>
                                                        <div class="col-md-10">
                                                            <div id="lookup_item_no"></div>
                                                            <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item ' style="display: none;">
                                                        </div>
                                                    </div>
                                                    <div class="form-group" style="display:none;">
                                                        <label for="hf_generic_name_id" class="col-md-3 control-label" data-translate="lbl_generic_name">Grouping</label>
                                                        <div class="col-md-9">
                                                            <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                            <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;" data-parsley-required-message='Please Fill Item Generic'>
                                                        </div>
                                                    </div>
                                                    <div class="form-group" id="warning" style="display: none;">
                                                        <div class="alert alert-warning" role="alert" id="note">
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_qty" class="col-md-2 control-label" data-translate="qty">Qty<span style="color: red">&nbsp;*</span></label>
                                                        <div class="col-md-3">
                                                            <div id="tb_qty"></div>
                                                            <input type="hidden" id="hf_qty_id">
                                                        </div>
                                                        <div class="col-md-4" style="display: none">
                                                            <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right: 5px; text-align: right;"  tabindex="-1" readonly>
                                                        </div>
<%--                                                        <label for="tb_unit" class="col-md-3 control-label" data-translate="Unit">Unit</label>--%>
                                                        <div class="col-md-3" id="the_itemgroup_form">
                                                            <div id="lookup_itemunit"></div>
                                                            <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                        </div>
                                                        <label for="tb_price" class="col-md-1 control-label" data-translate="price" style="text-align:right;">Price</label>
                                                        <div class="col-md-3">
                                                            <div id="tb_price"></div>
                                                            <input type="hidden" id="hf_price_id">
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_foc" class="col-md-2 control-label" data-translate="foc">FOC</label>
                                                        <div class="col-md-3">
                                                            <div id="tb_foc"></div>
                                                            <input type="hidden" id="hf_foc_id">
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_total_qty" class="col-md-2 control-label" data-translate="qty">Total Qty</label>
                                                        <div class="col-md-3">
                                                            <input type="text" class="form-control" id="tb_total_qty" style="text-align: right" onchange="CalculateCost()"   tabindex="-1" readonly>
                                                        </div>
                                                        <div class="col-md-1"></div>
                                                        <label for="tb_total_cost_item" class="col-md-3 control-label" data-translate="qty" style="text-align:right;">Total Cost</label>
                                                        <div class="col-md-3">
                                                            <input type="text" class="form-control" id="tb_total_cost_item" style="text-align: right"   tabindex="-1" readonly>
                                                        </div>
                                                    </div>
                                                    <div class="form-group" style="display:none;">
                                                        <div id="lookup_currency_item" class="col-md-4" style="display: none;"></div>
                                                        <input type="text" id="hf_currency_item_id" data-parsley-required-message='Choose Category.' style="display: none;" />
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_discount_percent" class="col-md-2 control-label" data-translate="">Discount</label>
                                                        <div class="col-md-3">
                                                            <div id="tb_discount_percent"></div>
                                                            <input type="hidden" id="hf_discount_percent">
                                                        </div>
                                                        <label for="tb_discount" class="col-md-1 control-label" data-translate="" style="text-align:left!important;">%</label>
                                                        <label for="hf_discount" class="col-md-3 control-label" data-translate="" style="text-align:left;">Total Discount</label>
                                                        <div class="col-md-3">
                                                            <div id="tb_discount"></div>
                                                            <input type="hidden" id="hf_discount">
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_final_price" class="col-md-2 control-label" data-translate="" style="padding-left:0px;">Final Unit Price
                                                        </label>
                                                        <div class="col-md-3">
                                                            <input type="text" class="form-control" id="tb_final_price" style="text-align: right"  tabindex="-1" readonly>
                                                        </div>
                                                        <div class="col-md-1"></div>
                                                        <label for="tb_balance_item" class="col-md-3 control-label" data-translate="" style="text-align:right;">Balance</label>
                                                        <div class="col-md-3">
                                                            <input type="text" class="form-control" id="tb_balance_item" style="text-align: right"   tabindex="-1" readonly>
                                                        </div>
                                                    </div>
                                                    
                                                    <div class="form-group" style="display: none">
                                                        <label for="tb_remark2" class="col-md-3 control-label" data-translate="remark">Remark</label>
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
                                                    </div>
                                                </form>
                                            </div>
                                            <div class="row">
                                                <ol id="mrItem_Btns" class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important;">
                                                    <li>
                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_item_save"><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                                    </li>
                                                    <li>
                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new" id="btn_item_new"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
                                                    </li>
                                                    <li>
                                                        <button class="btn btn-danger btn-block btn-labeled button-delete" type="button" id="btn_item_delete"><i class="btn-label ion-close"></i><span class="bold">Delete Item</span></button>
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

    <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search" style="display: none">
        <div id="item_list_panel"></div>
        <div class="panel">
            <div class="panel-body">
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
    <%--   Start:: Item Generic Search Panel--%>
    <div id="popup_item_generic_search">
        <div id="generic_panel_list"></div>
        <div class="panel">
            <div class="panel-body" id="item_generic_grid">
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " id="btn_delete_record" type="button">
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

<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%= ResolveUrl("pagePurchaseOrderDetail.js")%>'></script>
</asp:Content>
