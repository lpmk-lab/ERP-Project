<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_EMRClinic.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.EMRClinic.page_EMRClinic" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/lobibox-master/dist/css/lobibox.min.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-datagrid-header-panel .dx-toolbar {
            height: 34px;
            margin-bottom: 10px;
        }

        .btn-info:focus {
            background-color: #0d8cf3 !important
        }

        .dx-toolbar-button:nth-of-type(1) span {
            color: red;
        }

        .dx-toolbar-button:nth-of-type(2) span {
            color: green;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        .row.gray-section {
            padding: 16px;
        }

        body {
            font-family: 'Pyidaungsu';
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
            text-align: center;
        }

        input[type="time"]::-webkit-clear-button {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
        }

        ol.menucrumb.button-list.col-md-12 {
            margin-top: -8px;
            /*margin-bottom: -8px;*/
            margin-bottom: 11px;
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

        .dx-button-has-text .dx-button-content, .dx-button .dx-button-content {
            padding: 0px !important;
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

        .dx-datagrid-text-content {
            color: #000;
        }

        .menucrumb > li {
            text-align: -webkit-right;
        }

        .dx-toolbar .dx-button .dx-icon {
            padding: 8px !important;
        }

        .row.Item_row {
            margin-top: 10px;
        }

        .total-title {
            /*font-size:18px;*/
            font-weight: 600;
            text-align: center;
            margin: 15px 0px;
        }

        .form-horizontal .control-label {
            /*font-size:1.25vw;*/
            margin-bottom: 0px !important;
        }

        .form-control {
            /*font-size:1.25vw;*/
        }

        .dx-lookup-field {
            /*font-size:1.25vw;*/
            padding: 0px 8px !important;
        }

        .dx-autocomplete .dx-texteditor-input {
            /*font-size:1.25vw;*/
        }

        .dx-header-row > td > .dx-datagrid-text-content {
            /*font-size:1.25vw;*/
            text-align: left !important;
        }

        .dx-datagrid-headers .dx-datagrid-table .dx-row > td {
            text-align: left !important;
        }

        .dx-placeholder {
            /*font-size: 1.25vw;*/
            text-transform: capitalize !important;
            font-family: 'Pyidaungsu';
        }

        .parsley-errors-list {
            display: none;
        }

        .form-group {
            margin-bottom: 5px;
        }

        .dx-button-mode-text {
            padding: 8px 0px !important;
        }

        .dx-numberbox .dx-texteditor-input {
            /*font-size:1.25vw!important;*/
            font-family: 'Pyidaungsu';
            /*padding: 0px 12px 0px 8px!important;*/
        }

        .dx-datagrid .dx-row > td {
            /*font-size:1.2vw;*/
            font-family: 'Pyidaungsu';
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

        .btn-delete-product {
            border: 2px solid #fd4545 !important;
            color: #fff;
        }

        .btn-save-product:hover {
            background: #64952a !important;
        }

        .btn-new-product:hover {
            background: #0d8cf3 !important;
        }

        .btn-delete-product:hover {
            background: #f50808 !important;
        }

        .dx-numberbox .dx-texteditor-input {
            padding-right: 12px;
            /*font-size: 1.25vw !important;*/
            font-family: 'Pyidaungsu';
        }

        .form-horizontal .control-label {
            text-align: right !important;
        }

        .dx-texteditor-input {
            /*font-size:1.25vw!important;*/
            font-family: 'Pyidaungsu';
            /*padding: 0px 12px 0px 8px!important;*/
        }

        button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }

        #panel_list_background_New_order_Item .parsley-errors-list, .calculationFields .parsley-errors-list {
            display: none !important;
        }

        .dx-datagrid {
            font: 17px;
        }

        .modal-title {
            /*font-size:1.25vw!important;*/
            color: #000 !important;
        }

        .dx-popup-bottom .dx-button-content {
            margin: 7px !important;
        }

        .dx-popup-content {
            padding: 0px !important;
        }

        .dx-toolbar .dx-toolbar-items-container {
            height: 50px !important;
        }

        .dx-popup-title.dx-toolbar.dx-toolbar .dx-button .dx-icon {
            padding: 0px !important;
        }

        .panel.left-btn-div {
            margin-top: 10px;
        }

        .panel.xilar {
            margin-top: -40px;
            margin-left: -1px;
            margin-right: -1px;
        }

        .gray-section {
            padding: 19px;
            padding-top: 10px;
            padding-bottom: 10px;
        }

        .col-md-4.pd0 {
            padding: 0px;
        }

        .col-md-8.pd0 {
            padding: 0px;
        }

        .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #3255EF !important;
            color: #fff;
        }

        .dx-datagrid-scroll-container .dx-checkbox-container {
            position: relative;
            left: 174%;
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
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="clinic_invoices">Clinic Invoices </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Clinic Invoice</a></li>
    <li class="BredCrud" style="display: none;" id="tb_clcNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_clcNo" onclick="CopyToClipboard('tb_clcNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" id="save_clinic" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="KeyBoardSaveEvent();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" id="Print_invoice" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPage();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Invoice</span></button></li>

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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="row">
            <div class="col-md-4 pd0">
                <div class="panel">
                    <div class="panel-body" id="Clinic_Form_Panel">
                        <form class="form-horizontal" id="Clinic_Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                                    <div class="col-md-10" style="margin-top: 10px;">
                                        <input id="cb_useclinicfee" class="magic-checkbox" type="checkbox" onchange="SaveClinicFee()">
                                        <label for="cb_useclinicfee">ဆေးခန်းခထည့်မည် </label>
                                    </div>
                                </div>
                            <div class="form-group">
                                <label for="dtp_clinic_on" class="col-md-5 control-label">Voucher Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_clinic_on" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group" id="fg_customer">
                                <label for="tb_customer" class="col-md-5 control-label " id="lbl_customer">Patient Name<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="lookup_customer"></div>
                                    <input type="text" id="hf_customer_id" data-parsley-required-message='Please Fill Patient.' style="display: none;" required>
                                </div>
                            </div>   
                            <div class="form-group"">
                                <label for="tb_customer" class="col-md-5 control-label " id="lbl_customerno">Patient Code</label>
                                <div class="col-md-7">
                                   
                                    <input type="text" id="hf_customer_no"class="form-control" readonly >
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
                                    <label for="tb_visit" class="col-md-5 control-label" id="lbl_visit" style="text-align: right">Visit No</label>
                                    <div class="col-md-7" id="the_visit_form">
                                        <div class="visit_lookup" id="lookup_visit"></div>
                                        <input type="text" id="hf_visit_id">
                                    </div>
                                </div>
                            <div class="form-group">
                                <label for="hf_status" class="col-md-5 control-label" data-translate="">Status</label>
                                <div class="col-md-7">
                                    <input type="hidden" id="hf_status">
                                    <div id="lookup_status"></div>
                                </div>
                            </div>

                            <hr />
                            <div class="calculationFields">
                                <div class="form-group">
                                    <label for="tb_total" class="col-md-5 control-label" data-translate="Total Cost">Total Cost</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_total" placeholder="Total Cost" style="text-align: right" tabindex="-1" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_disc" class="col-md-5 control-label" data-translate="OrderNo">Discount</label>
                                    <div class="col-md-3">
                                        <input class="form-control" id="tb_discount_percent_summary" style="text-align: right"
                                            onkeypress="return NumberExpressionWithoutSign(event.key)" max="100" maxlength="5" />
                                    </div>
                                    <label class="col-md-1 control-label">%</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_disc_summary" style="text-align: right" tabindex="-1" readonly />
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_tax" class="col-md-5 control-label">Tax</label>
                                    <div class="col-md-7">
                                    </div>
                                    <div class="col-md-3">
                                        <input class="form-control" id="tb_tax_percent" style="text-align: right"
                                            onkeypress="return NumberExpressionWithoutSign(event.key)" max="100" maxlength="5" />
                                    </div>
                                    <label class="col-md-1 control-label">%</label>
                                    <div class="col-md-3">
                                        <%-- <div id="tb_disc" style="text-align: right"></div>
                                        <input type="hidden" id="hf_disc">--%>
                                        <input type="text" class="form-control" id="tb_tax" placeholder="Tax" style="text-align: right" <%--onkeyup="updateBalance('amount'); return false;"--%>>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_prepaid" class="col-md-5 control-label" data-translate="Prepaid">Pay Amount</label>
                                    <div class="col-md-7">
                                        <div id="tb_payment" style="text-align: right"></div>
                                        <input type="hidden" id="hf_payment">
                                    </div>
                                </div>
                                             <div class="form-group">
                                    <label for="tb_deposit" class="col-md-5 control-label" data-translate="Deposit">Deposit</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_deposit" placeholder="Deposit" style="text-align: right" TabIndex="-1" readonly>
                                    </div>
                                         <div class="col-md-3" style="margin-top: 10px;">
                                        <input id="cb_usedeposit" class="magic-checkbox" type="checkbox" onchange="CalculateBalance()">
                                        <label for="cb_usedeposit">Use </label>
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
                                    <label for="tb_inv_remark" class="col-md-5 control-label" data-translate="OrderNo">Remark</label>
                                    <div class="col-md-7">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
                                    </div>
                                </div>
                                <div class="form-group" style="display: none;">
                                    <label for="tb_item_expire" class="col-md-2 control-label" data-translate="OrderNo">Item Expire</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_item_expire" placeholder="Item Expire"></textarea>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <%--   Start:: Visit Search Panel--%>

    <div id="popup_visit_search">
        <%--<div id="panel_list_background"></div>--%>
        <div class="panel">

            <div class="panel-body" id="visit_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="VisitNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_visit_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_visit_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_visit_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_visit_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_visitSearch"></div>

                        </div>
                    </div>


                </div>

            </div>
        </div>
    </div>
            <div class="col-md-8 pd0">
                <div class="col-md-12">
                    <div class="panel ">
                        <div class="panel-body">
                            <div class="row">
                                <div class="col-md-12">
                                    <div id="Item_Show_form">
                                        <span data-translate="_issuenote" class="modal-title">Service List (<span class="acceptCount">0</span>)</span><%--padding-right: 83px;--%>
                                        <button class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" style="margin-left:1%;margin-bottom:1%;border-radius: 4px;" type="button" id="add_service" onclick="ViewItemDetailForm();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">Add Service</span></button>
                                        <div style="min-height:230px;" id="gv_service" ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-12">
                    <div class="panel xilar" id="serviceDetailform">
                        <div class="gray-section">

                            <div class="row" id="service_Panal" style="background: #f7f7f7;">

                                <div class="panel panel-gray-section">

                                    <div class="panel-body">

                                        <input type="hidden" id="tb_serive_id" value="" />
                                        <form class="form-horizontal" id="Form_detail2">
                                            <div class="form-group">
                                                <label for="tb_item" class="col-md-2 control-label " data-translate="Item" style="padding: 0px;">Service Type<%--<span style="color: red">&nbsp;*</span>--%></label>
                                                <div class="col-md-4 ">
                                                    <div class=" lookup_service" id="lookup_service"></div>
                                                    <input type="text" id="hf_service_id" style="display: none" required>
                                                </div>
                                                <label for="tb_item" class="col-md-2 control-label " data-translate="Item" style="padding: 0px;">Service Person <%--<span style="color: red">&nbsp;*</span>--%></label>
                                                <div class="col-md-4 ">
                                                    <div class=" lookup_service_person" id="lookup_service_person"></div>
                                                    <input type="text" id="hf_service_person_id" style="display: none" required>
                                                </div>
                                            </div>
                                            <div class="form-group">
                                                <label for="tb_unit" class="col-md-2 control-label " data-translate="Unit" style="padding: 0px;">Service Price</label>
                                                <div class="col-md-2 ">
                                                    <input type="text" class="form-control" id="tb_service_type_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                                 <div class="col-md-2" style="margin-top: 10px;">
                                                                    <input id="cb_is_service_type_foc" class="magic-checkbox" type="checkbox">
                                                                    <label for="cb_is_service_type_foc">Is FOC </label>
                                                                    </div>
                                                <label for="tb_service_price" class="col-md-2 control-label " data-translate="Unit" style="padding: 0px;">Service Person Price</label>
                                                <div class="col-md-2 ">
                                                    <input type="text" class="form-control" id="tb_service_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                                <div class="col-md-2" style="margin-top: 10px;">
                                                                    <input id="cb_is_service_price_foc" class="magic-checkbox" type="checkbox">
                                                                    <label for="cb_is_service_price_foc">Is FOC </label>
                                                                    </div>
                                                <%-- <label for="tb_unit" class="col-md-1 control-label " data-translate="Unit" style="padding: 0px;">Time</label>--%>
                                                <div class="col-md-2 FixCol" style="display: none;">
                                                    <input type="text" class="form-control" id="tb_service_time" style="text-align: right" placeholder="Time" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                </div>
                                            

                                            </div>

                                               <div class="form-group">
                                                       
                                                <label for="tb_unit" class="col-md-2 control-label " data-translate="Unit" style="padding: 0px;"> Total Cost</label>
                                                <div class="col-md-2 ">
                                                    <input type="text" class="form-control" id="tb_service_cost" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" readonly>
                                                </div>
                                                     </div>
                                                    
                                                        
                                               <div class="form-group">
                                                    <label for="tb_discount_amount" class="col-md-2 control-label " data-translate="Unit" style="padding: 0px;">Discount Amount</label>
                                                <div class="col-md-2">
                                                    <input type="text" class="form-control" id="tb_discount_amount" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" >
                                                </div>
                                                    <label for="tb_discount_percent" class="col-md-1 control-label" data-translate="">Disc(%)</label>
                                                        <div class="col-md-1">
                                                            <input type="text" class="form-control" id="tb_discount_percent"  style="text-align: right"  onkeypress="return NumberExpressionWithoutSign(event.key)" maxlength="5">
                                                        </div>
                                                     <label for="tb_service_balance" class="col-md-2 control-label " data-translate="Unit" style="padding: 0px;">Balance</label>
                                                <div class="col-md-2">
                                                    <input type="text" class="form-control" id="tb_service_balance" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" readonly>
                                                </div>
                                                    </div>
                                                    
                                                    
                                                

                                            <div class="row">
                                                <ol <%--id="mrItem_Btns"--%> class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important; margin-top:19px;">
                                                    <li>
                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_service_save" onclick="saveService();return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save Service</span></button>
                                                    </li>
                                                    <li>
                                                        <button type="button" id="btn_item_close"
                                                            onclick="CloseItemDetailForm();return false;" class="btn btn-dark btn-labeled"
                                                            data-toggle="tooltip" title="Crtl+Q">
                                                            <i class="btn-label ion-close"></i><span class="bold">Close</span></button>
                                                    </li>
                                                  <%--  <li>
                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new" id="btn_service_new" onclick="NewClinicService(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold">New Service</span></button>
                                                    </li>--%>
                                                    <%--                                                    <li>
                                                        <button class="btn btn-danger btn-block btn-labeled button-delete" type="button" id="btn_item_delete"><i class="btn-label ion-close"></i><span class="bold">Delete</span></button>
                                                    </li>--%>
                                                </ol>
                                            </div>
                                        </form>
                                    </div>

                                    <%--  
                            </div>
                      </div>--%>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
               
                <div class="col-md-12">
                    <div class="panel">
                        <div class="panel-body">

                            <div >
                                <%--   <div id="_form">--%>
                                <%--   <div class="btn btn-success" style="cursor: pointer;"
                                                    onclick="NewOrderItem();return false;">
                                                    <i class="btn-label ion-plus-round"></i>
                                                </div>--%>
                                <%--                                                <span data-translate="_issuenote" class="modal-title">Invoice Item (<span class="acceptCount">0</span>)                                                </span>--%>
                                <div id="gv_clinicItem"  ></div>
                                <%--</div>--%>
                            </div>
                        </div>


                    </div>

                </div>
                    <div class="col-md-12">
                <div class="tab-content">
                    <div id="tab_body-new_order_item" class="tab-pane fade active in">
                        <div class="row" id="panel_list_background_New_order_Item">
                            <div class="col-md-12">
                                <div class="panel">
                                    <div class="panel-body">


                                        <div class="col-md-12 inner-gray-section">
                                            <div class="panel panel-gray-section">
                                                <div class="panel-body">
                                                    <div class="row">
                                                        <input type="hidden" id="tb_item_id" value="" />
                                                        <form class="form-horizontal" id="Form_detail3">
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
                                                                <label for="tb_no" class="col-md-1 control-label" data-translate="OrderNo">Item<span style="color: red">&nbsp;*</span></label>
                                                                <div class="col-md-11">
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
                                                                <label for="tb_no" class="col-md-1 control-label" data-translate="OrderNo">Unit</label>
                                                                <div class="col-md-2">
                                                                    <div id="lookup_itemunit"></div>
                                                                    <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                                                </div>
                                                                     <label for="tb_qty" class="col-md-1 control-label" data-translate="OrderNo">Qty</label>
                                                                <div class="col-md-2">
                                                                    <div id="tb_qty"></div>
                                                                    <input type="hidden" id="hf_qty_id">
                                                                </div>
                                                                
                                                                <label for="tb_def_qty" class="col-md-1 control-label" data-translate="qty">x</label>
                                                                <div class="col-md-1">
                                                                    <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right: 5px; text-align: right;" readonly>
                                                                </div>
                                                                <label for="tb_total_qty" class="col-md-1 control-label" data-translate="qty">=</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_total_qty" style="text-align: right" onchange="CalculateCost()" readonly>
                                                                </div>
                                                                <label for="tb_balance" class="col-md-1 control-label" id="lbl_balance" style="color: red!important; text-align: center!important;">...</label>
                                                               <%-- <ol class=" col-md-6 button-list" id="check_expire" style="display: none; margin-left: -20px;">
                                                                    <li>
                                                                        <button type="button" class="btn btn-dark btn-block btn-labeled" onclick="CheckExpireForm(); return false;" id="btn_item_expire"><i class="btn-label ion-checkmark"></i><span class="bold">Check Expire Data</span></button>
                                                                    </li>
                                                                </ol>--%>
                                                            </div>

                                                          
                                                          
                                                            <div class="form-group">
                                                                <label for="tb_price" class="col-md-1 control-label" data-translate="OrderNo">Price</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_price" placeholder="Price" style="text-align: right" onkeyup="priceChange(this.value)" onkeypress="return NumberExpressionWithoutSign(event.key)" readonly>
                                                                </div>
                                                                <label for="tb_cost" class="col-md-1 control-label" data-translate="Cost">Cost</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_cost" placeholder="Cost" style="text-align: right" tabindex="-1" readonly>
                                                                </div>
                                                                 <label for="hf_price_id" class="col-md-1 control-label" data-translate="OrderNo">Disc(%)</label>
                                                                <div class="col-md-2" id="dis">
                                                                    <div id="tb_Discount" maxlength="3"></div>
                                                                </div>
                                                                <div class="col-md-2" style="margin-top: 10px;">
                                                                    <input id="cb_is_foc" class="magic-checkbox" type="checkbox">
                                                                    <label for="cb_is_foc">Is FOC </label>
                                                                    </div>
                                                               
                                                            </div>



                                                                  <div class="form-group">
                                                                      
                                                                       <label for="tb_amount" class="col-md-1 control-label" data-translate="OrderNo">Amount</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_amount" placeholder="Amount" style="text-align: right" tabindex="-1" readonly>
                                                                </div>
                                                                <%--<label for="tb_price" class="col-md-1 control-label" data-translate="OrderNo">FOC</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_foc_qty" placeholder="Qty" style="text-align: right"  onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                                </div>
                                                                <label for="tb_cost" class="col-md-1 control-label" data-translate="Cost">Unit</label>
                                                                <div class="col-md-2">
                                                                    <input type="text" class="form-control" id="tb_foc_unit" placeholder="Unit"  >--%>
                                                                     
                                                                </div>
                                                                       <%--<label for="tb_remark" class="col-md-1 control-label" data-translate="OrderNo">Remark</label>--%>
                                                              <%--  <div class="col-md-5">
                                                                    <textarea class="form-control" rows="2" id="tb_remark" placeholder="Remark"></textarea>
                                                                </div>--%>
                                                            </div>
                                                            
                                                            <div class="form-group">
                                                                <div class="col-md-12">
                                    <div id="demo-container">
                                        <div id="gridContainer_expireSearch"></div>
                                    </div>
                                </div>
                                                                <%--  <label for="hf_price_id" class="col-md-1 control-label" id="disper">%</label>--%>
                                                                <%--   <label for="hf_price_id" class="col-md-1 control-label" data-translate="OrderNo">%</label>--%>
                                                              <input type="text" id="hf_price_id" style="display: none">
                                                                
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
                                                    <div class="row Item-btn-row">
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
       
      <%--  <div class="row Item_row">
             <div class="col-md-4 pd0">
                 </div>
       
        </div>--%>
  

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
                        <div class=" demo-container">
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
                        <div class=" demo-container">
                            <div id="gridContainer_customerSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Customer Search Panel--%>
    <%--   Start:: service Search Panel--%>

    <div id="popup_service_search" style="display: none">
        <div id="panel_list_background5"></div>
        <div class="panel">

            <div class="panel-body" id="service_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="service">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_service_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_service_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_service_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_serviceSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: service Search Panel--%>
    <%--   Start:: service_person Search Panel--%>

    <div id="popup_service_person_search" style="display: none">
        <div id="panel_list_background10"></div>
        <div class="panel">

            <div class="panel-body" id="service_person_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="service_person">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_service_person_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_person_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <%--  <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_service_person_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>--%>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_service_person_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_service_personSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: service_person Search Panel--%>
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
                        <div class=" demo-container">
                            <div id="gridContainer_LocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>
    <%--   Start:: Item Generic Search Panel--%>
    <div id="popup_item_generic_search" style="display: none">
        <div id="generic_panel_list"></div>
        <div class="panel">
            <div class="panel-body" id="item_generic_grid">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_itemgenericSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Generic Search Panel--%>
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
                                <%--<div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_customer_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>--%>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_customer_from_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <%--    <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_customerSearch"></div>
                        </div>
                    </div>
                </div>--%>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " id="delete_clinic" type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span>
                </button>
            </div>
        </div>
        <br />
                <div class="row">
            <div class="col-md-12">
                <button style="display: block;" id="backtoInitaial_invoice" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="ChangetoInitalStageConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Reset this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="btn_view_log" onclick="GoToLog();return false;">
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
         <script src='<%=ResolveUrl("../../../plugins/lobibox-master/dist/js/lobibox.js") %>'></script>
    <script src='<%= ResolveUrl("page_EMRClinic.js?v="+DateTime.Now)%>'></script>
    <%--<script src='<%= ResolveUrl("page_EMRClinic.js")%>'></script>--%>
</asp:Content>


