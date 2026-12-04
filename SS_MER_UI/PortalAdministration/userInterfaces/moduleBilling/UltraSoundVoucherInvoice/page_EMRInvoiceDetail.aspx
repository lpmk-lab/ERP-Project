<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_EMRInvoiceDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.UltraSoundVoucherInvoice.page_EMRInvoiceDetail" %>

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
.dx-toolbar-button:nth-of-type(1) span {  
    color: red;  
 
}  

.dx-toolbar-button:nth-of-type(2) span {  
    color: green;  
}     .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#page-content2 {
            padding-left: 1.8%;
            padding-right: 0px;
            padding-top: 1%;
        }


        #tb_prepaid input.dx-texteditor-input {
            text-align: right;
        }

        label#disper {
            text-align: center !important;
        }

        #tb_qty input.dx-texteditor-input {
            text-align: right;
        }

        #tb_Discount input.dx-texteditor-input {
            text-align: right;
        }

        #tb_disc input.dx-texteditor-input {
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
            /*margin-left: 10px;
            margin-right: 10px;*/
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
            button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 98px;
            border-radius: 14px;
            font-size: 14px;
        }

        div#add_payemnt {
            margin-bottom: 5px;
        }

        #lookup_currency {
            padding: 0px;
            margin-left: -5px;
        }

        .dx-clear-button-area {
            display: none;
        }

        .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #0aa344;
            color: #fff;
        }

        .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #3255EF !important;
            color: #fff;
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

        .expire {
            margin-left: 30px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="ult_invoices">UltraSound Invoices </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">UltraSound Invoice</a></li>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" id="save_invoice" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveInvoice('Save');return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" id="Print_invoice" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPage();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Invoice</span></button></li>

        <li>
                   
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
    <ol class="menucrumb" id="Bu_Lnk">
        <%--        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage();return false;">
            <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
            <br />
            <span class="bold" data-translate="_save">Print Invoice</span></button>
        </li>--%>
    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->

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
                                    <label for="dtp_invoice_on" class="col-md-5 control-label">Invoice Date</label>
                                    <div class="col-md-7">
                                        <div class="date" id="dtp_invoice_on" style="width: 100%"></div>
                                    </div>
                                </div>
                                  <div class="form-group">
                                    <label for="dtp_due_date" class="col-md-5 control-label">Due Date</label>
                                    <div class="col-md-7">
                                        <div class="date" id="dtp_due_date" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group" style="display: none;">
                                    <label for="tb_order" class="col-md-5 control-label " id="lbl_order">Order No</label>
                                    <div class="col-md-7">
                                        <div id="lookup_order"></div>
                                        <input type="text" id="hf_order_id" data-parsley-required-message='Please Fill Order No.'>
                                    </div>
                                </div>
                                <div class="form-group" style="display: none;">
                                    <label for="tb_no" class="col-md-5 control-label" data-translate="InvoiceNo" style="text-align: right">Invoice No</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_no" placeholder="Invoice No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_location" class="col-md-5 control-label " id="lbl_location">Location<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-7">
                                        <div id="lookup_location">
                                        </div>
                                        <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_customer" class="col-md-5 control-label " style="text-align: right" id="lbl_customer">Patient Name</label>
                                    <div class="col-md-7">
                                        <div id="lookup_customer"></div>
                                        <input type="text" id="hf_customer_id">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="lookup_status" class="col-md-5 control-label" data-translate="" style="text-align: right;">Status</label>
                                    <div class="col-md-7">
                                        <div id="lookup_status"></div>
                                        <input type="text" id="hf_status_id">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_total" class="col-md-5 control-label" data-translate="OrderNo">Total Cost</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_total" placeholder="Total Cost" style="text-align: right"  tabindex="-1" readonly>
                                    </div>
                                </div>
                                <div class="form-group" style="display:none;">
                                    <label for="tb_prepaid" class="col-md-5 control-label" data-translate="Prepaid">Prepaid</label>
                                    <div class="col-md-7">
                                        <div id="tb_prepaid" style="text-align: right"></div>
                                        <input type="hidden" id="hf_prepaid">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_disc" class="col-md-5 control-label" data-translate="OrderNo">Discount</label>
                                    <div class="col-md-7">
                                        <div id="tb_disc" style="text-align: right"></div>
                                        <input type="hidden" id="hf_disc">
                                    </div>
                                </div>
                                 <div class="form-group">
                                    <label for="tb_total" class="col-md-5 control-label" data-translate="InvoicePayment" style="text-align: right">Cash Receive</label>
                                    <div class="col-md-6">
                                       <%-- <div id="tb_payment" style="text-align: right"></div>
                                        <input type="hidden" id="hf_payment">--%>
                                          <input type="text" class="form-control" id="tb_payment" placeholder="Payment" style="text-align: right" tabindex="-1" readonly>
                                    </div>
                                    <div class="col-md-1 control-label" style="padding-top: 0px!important;">
                                        <span class="btn btn-success" style="cursor: pointer; margin-left: -15px;" onclick="AddPayment();return false;">
                                            <i class="btn-label ion-plus-round"></i>
                                        </span>
                                    </div>
                                </div>
                                   <div class="form-group">
                                    <label for="tb_credit_receive" class="col-md-5 control-label" data-translate="credit Receive">Credit Receive</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_credit_receive" placeholder="Credit Receive" style="text-align: right" tabindex="-1" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_total" class="col-md-5 control-label" data-translate="Balance">Remain</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_bal" placeholder="Remain" style="text-align: right" tabindex="-1" readonly>
                                    </div>
                                </div>
                               
                               
                                  <div class="form-group">
                                    <label for="tb_inv_remark" class="col-md-5 control-label" data-translate="OrderNo">Sale Person</label>
                                          <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_sale_person" tabindex="-1" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_patient_age" class="col-md-5 control-label" data-translate="Patient age">Patient Age</label>
                                          <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_patient_age" tabindex="-1" >
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_inv_remark" class="col-md-5 control-label" data-translate="OrderNo">Remark</label>
                                    <div class="col-md-7">
                                        <textarea class="form-control" rows="3" id="tb_inv_remark" placeholder="Remark"></textarea>
                                    </div>
                                    <div id="lookup_currency" class="col-md-1" style="display: none"></div>
                                    <input type="text" id="hf_currency_id" data-parsley-required-message='Choose Category.' required />
                                </div>
                                <div class="form-group" style="display: none;">
                                    <span class="col-md-5"></span>
                                    <div class="col-md-7">
                                        <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveInvoice('GetData');return false;"><i class="btn-label ion-refresh" style="font-size: medium"></i><span class="bold" style="font-size: medium">Get Order Item</span></button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-8">
                <div class="tab-content">
                    <div id="tab_body-new_order_item" class="tab-pane fade active in">
                        <div class="row" id="panel_list_background_New_order_Item">
                            <div class="col-md-12">
                                <div class="panel">
                                    <div class="panel-body" id="item_grig">
                                        <div class="row">
                                            <div class="col-md-12">
                                                <div id="_form">
                                                    <%--   <div class="btn btn-success" style="cursor: pointer;"
                                                    onclick="NewOrderItem();return false;">
                                                    <i class="btn-label ion-plus-round"></i>
                                                </div>--%>
                                                    <%--                                                <span data-translate="_issuenote" class="modal-title">Invoice Item (<span class="acceptCount">0</span>)                                                </span>--%>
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
                                                                <div class="form-group" style="display: none">
                                                                    <label for="hf_itemgroup_id" class="col-md-2 control-label" id="lbl_itemgroup">Category</label>
                                                                    <div class="col-md-10" id="the_itemgroup_form">
                                                                        <div class="station_lookup" id="lookup_itemGroup_name"></div>
                                                                        <input type="hidden" id="hf_itemgroup_id">
                                                                    </div>
                                                                </div>
                                                                <div class="form-group" style="display: none">
                                                                    <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name">Item Type</label>
                                                                    <div class="col-md-10">
                                                                        <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                        <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                                    </div>
                                                                </div>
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
                                                                <div class="form-group">
                                                                    <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Unit</label>
                                                                    <div class="col-md-4">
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
                                                                    <label for="tb_qty" class="col-md-2 control-label" data-translate="OrderNo">Qty</label>
                                                                    <div class="col-md-2">
                                                                        <div id="tb_qty"></div>
                                                                        <input type="hidden" id="hf_qty_id">
                                                                    </div>
                                                                    <label for="tb_def_qty" class="col-md-1 control-label" data-translate="qty" style="width:3%; margin-left:-17px;" >x</label>
                                                                    <div class="col-md-1">
                                                                        <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right: 5px; text-align: right; margin-left: -11%;" readonly>
                                                                    </div>
                                                                     <label for="tb_balance" class="col-md-1 control-label" id="lbl_balance" style="color: red!important; text-align: center!important;">...</label>
                                                                    <label for="tb_price" class="control-label" data-translate="OrderNo" style="margin-right: -4px; width: 15.666667%; float: left; padding-right: 12px;">Price</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_price" placeholder="Price" style="text-align: right" onkeyup="priceChange(this.value)" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                                    </div>

                                                                </div>
                                                                <div class="form-group" style="display: none;">
                                                                    <label for="tb_total_qty" class="col-md-3 control-label" data-translate="qty">Total Qty</label>
                                                                    <div class="col-md-4">
                                                                        <input type="text" class="form-control" id="tb_total_qty" style="text-align: right" onchange="CalculateCost()" readonly>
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
                                                                        <input type="text" class="form-control" id="tb_amount" placeholder="Amount" style="text-align: right" tabindex="-1" readonly>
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
                                                                <div class="form-group" style="display: none;">
                                                                    <label for="dtp_add_on" class="col-md-2 control-label">AddType</label>
                                                                    <div class="col-md-6">
                                                                        <div id="lookup_addtype"></div>
                                                                        <input type="text" id="hf_addtype_id" style="display: none;" />
                                                                    </div>
                                                                </div>
                                                                <div class="form-group">
                                                                     <div class="col-md-2"></div>
                                                                       <div class="col-md-4" style="margin-top: 10px;">
                                                        <input id="cb_is_doctorIncentive" class="magic-checkbox" type="checkbox">
                                                        <label for="cb_is_doctorIncentive">Is Not Doctor Incentive</label>
                                                    </div>
                                                                </div> <div class="form-group">
                                                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                                                    <div class="col-md-10">
                                                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
                                                                    </div>
                                                                </div>
                                                                  <div class="form-group" style="display: none;">
                                                                    <label for="tb_item_expire" class="col-md-2 control-label" data-translate="OrderNo">Item Expire</label>
                                                                    <div class="col-md-10">
                                                                        <textarea class="form-control" rows="2" id="tb_item_expire" placeholder="Item Expire"></textarea>
                                                                    </div>
                                                                </div>
                                                                <div class="form-group">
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
                                                                    <button type="button" class="btn btn-success btn-block btn-labeled btn-save-item button-save" id="save_item" onclick="Save_order_item(); return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                                                </li>
                                                                <li>
                                                                    <button type="button" id="new_item" class="btn btn-info btn-block btn-labeled button-new" onclick="NewInvoiceItem(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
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
                <div class="row"  >
            <div class="col-md-4">
    <div class="panel panel-bordered panel-primary" style="margin-top: 10px;">
                    <div class="panel-heading">
                        <h3 class="panel-title"><i class="iconify" data-icon="fa6-solid:user-doctor"></i>&nbsp;Doctor Incentive</h3>
                    </div>
                    <div class="panel-body">
                        <div class="row">
                              <form class="form-horizontal">
                                              <div class="form-group">
                                    <label for="tb_total" class="col-md-5 control-label" data-translate="Balance">Total Cost (Incentive Only)</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_doc_bal" placeholder="Remain" style="text-align: right" tabindex="-1" readonly>
                                    </div>
                                </div>
                                          <div class="form-group">
                                    <label for="tb_doctor" class="col-md-5 control-label " style="text-align: right" id="lbl_doctor">Doctor</label>
                                    <div class="col-md-7">
                                        <div id="lookup_doctor"></div>
                                        <input type="text" id="hf_doctor_id">
                                    </div>
                                </div>
                         
                                <div class="form-group">
                                    <label for="tb_doctor_percent" class="col-md-5 control-label" data-translate="">Doctor %</label>
                                    <div class="col-md-3">
                                        <div id="tb_doctor_percent"></div>
                                        <input type="hidden" id="hf_doctor_percent">
                                    </div>

                                    <label for="tb_doctor" class="col-md-1 control-label" data-translate="" style="padding-left: 0px;">%</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_doctor" placeholder="Amount" style="text-align: right" tabindex="-1" readonly>
                                    </div>

                                </div>
                                  </form>
                        </div>
                    </div>
                </div>        </div>
            <div class="col-md-4"style="margin-top: 10px;display:none" >
    <div class="panel panel-bordered panel-primary" style="margin-top: 10px;display:none" >
                    <div class="panel-heading">
                        <h3 class="panel-title"><i class="iconify" data-icon="fa6-solid:user-doctor"></i>&nbsp;Technician </h3>
                    </div>
                    <div class="panel-body">
                        <div class="row">
                            <form class="form-horizontal">
                                          
                                          <div class="form-group">
                                    <label for="tb_doctor" class="col-md-5 control-label " style="text-align: right" id="tech_doctor">Technician</label>
                                    <div class="col-md-7">
                                        <div id="lookup_tech"></div>
                                        <input type="text" id="hf_tech_id">
                                    </div>
                                </div>
                         
                                <div class="form-group">
                                    <label for="tb_doctor_percent" class="col-md-5 control-label" data-translate="">Technician %</label>
                                    <div class="col-md-3">
                                        <div id="tb_tech_percent"></div>
                                        <input type="hidden" id="hf_tech_percent">
                                    </div>

                                    <label for="tb_doctor" class="col-md-1 control-label" data-translate="" style="padding-left: 0px;">%</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_tech" placeholder="Amount" style="text-align: right" tabindex="-1" readonly>
                                    </div>

                                </div>
                                  </form>
                        </div>
                    </div>
                </div>        </div>
            <div class="col-md-4">
    <div class="panel panel-bordered panel-primary" style="margin-top: 10px;">
                    <div class="panel-heading">
                        <h3 class="panel-title"><i class="iconify" data-icon="fa6-solid:user-doctor"></i>&nbsp;Radio Logic </h3>
                    </div>
                    <div class="panel-body">
                        <div class="row">
                                 <form class="form-horizontal">
                                          
                                          <div class="form-group">
                                    <label for="tb_doctor" class="col-md-5 control-label " style="text-align: right" id="radio_doctor">Radio Logic</label>
                                    <div class="col-md-7">
                                        <div id="lookup_radio"></div>
                                        <input type="text" id="hf_radio_id">
                                    </div>
                                </div>
                         
                                <div class="form-group">
                                    <label for="tb_doctor_percent" class="col-md-5 control-label" data-translate="">Radio Logic %</label>
                                    <div class="col-md-3">
                                        <div id="tb_radio_percent"></div>
                                        <input type="hidden" id="hf_radio_percent">
                                    </div>

                                    <label for="tb_doctor" class="col-md-1 control-label" data-translate="" style="padding-left: 0px;">%</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_radio" placeholder="Amount" style="text-align: right" tabindex="-1" readonly>
                                    </div>

                                </div>
                                  </form>
                        </div>
                    </div>
                </div>        </div>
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

    <%--   Start::Order Search Panel--%>
    <div id="popup_order_search" style="display: none">
        <div id="panel_list_background3"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="PatientNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_order_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_order_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_order_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_order_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_orderSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Order Search Panel--%>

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
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_clear_value(); return false;">Clear <i class="ion-close"></i></button>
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
    <div class="pannel">
        <div id="page-content2" class="col-md-4">
        </div>
        <div id="page-content4" class="col-md-8">
            <div class="tab-content">
                <div id="tab_body" class="tab-pane fade active in">
                    <div class="row" id="panel_list_backgroundD">
                        <div class="col-md-12">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="page-content5" class="col-md-12"">
        <div class="tab-content">
            <div class="tab-pane fade active in">
                <div class="row">
                    <div class="col-md-12">
                        <div class="panel" style="margin: 10px;">
                            <div class="panel-body" id="payment">
                                <div class="panel-body">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div id="tab-list" style="min-height: 200px;">
                                                <div class="dx-viewport demo-container" id="panel_list_background5" style="min-height: 300px;">
                                                    <div class="btn btn-success" style="cursor: pointer;" id="add_payemnt" onclick="AddPayment();return false;">
                                                        <i class="btn-label ion-plus-round"></i>
                                                    </div>
                                                    <span data-translate="_issuenote" class="modal-title">Invoice Payment
                                                    </span>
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
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <%--   Start:: Location Search Panel--%>
    <div id="popup_location_search" style="display: none">
        <div id="panel_list_background6"></div>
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
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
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
    <%--   Start:: Doctor Search Panel--%>
    <div id="popup_doctor_search" style="display: none">
        <div id="panel_list_background10"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_doctor_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_persons(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_doctor_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_doctor_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_DoctorSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%> 
    <%--   Start:: Doctor Search Panel--%>
    <div id="popup_tech_search" style="display: none">
        <div id="panel_list_background11"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_tech_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_persons_tech(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_tech_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_tech_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_techSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%> <%--  
        Start:: Doctor Search Panel--%>
    <div id="popup_radio_search" style="display: none">
        <div id="panel_list_background12"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_radio_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_persons_radio(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_radio_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_radio_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_radioSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>
    <%--   Start:: Item Generic Search Panel--%>
    <div id="popup_item_generic_search">
        <div id="panel_list_background9"></div>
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
          <%--   Start:: Customer Form Search Panel--%>
    <div id="popup_customer_form" style="display: none">
        <div id="panel_list_background_customer_from"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-4 control-label" data-translate="PatientNo">Patient Name</label>
                                <div class="col-md-8">
                                    <div class="form-control" id="tb_customer_Name"></div>
                                </div>
                             </div>  
                            <div class="form-group">
                                <label for="tb_no" class="col-md-4 control-label" data-translate="PatientNo">Phone Number</label>
                                <div class="col-md-8">
                                    <div class="form-control" id="tb_customer_Phone"></div>
                                </div>
                             </div>
                             
                               <div class="form-group">
                               <div class="col-md-4">
                                   </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="SaveNewCustomer(); return false;">Save <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_customer_from_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Customer Search Panel--%>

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
                                    <span class="col-md-4" style="font-size: 16px; font-weight: bold; margin-left: -10px;">Choose Expire Date</span>
                                    <div style="background-color: turquoise;">
                                        <input type="text" class="form-control col-md-1 " id="out_qty" style="border: none; width: 7%; padding: 0px; text-align: right; margin: 0px;" readonly />
                                        <input type="text" class="form-control col-md-1" id="total_qty" style="border: none; width: 7%; padding: 0px; text-align: left; margin: 0px;" readonly />
                                    </div>
                                    <div class="col-md-2"></div>
                                    <div class="col-md-2">
                                        <button type="button" id="saveExpireBtn" class="btn btn-success btn-block btnAvsearch expire" onclick="SaveExpireData(); return false;">Save <i class="ion-checkmark"></i></button>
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
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
   <%-- <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <%--<script src='<%= ResolveUrl("page_EMRInvoiceDetail.js?v="+DateTime.Now)%>'></script>--%>
     <script src='<%= ResolveUrl("page_EMRInvoiceDetail.js")%>'></script>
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
                <button style="display: block;width:100%;margin-bottom:10px;" id="Print_invoice_Result" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPageResult();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Invoice Result</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" id="delete_invoice" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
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