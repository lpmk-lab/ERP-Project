  <%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageCreditReceiveDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.CreditReceive.pageCreditReceiveDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
        .dx-toolbar-button:nth-of-type(1) span {  
    color: red;  
 
}  

.dx-toolbar-button:nth-of-type(2) span {  
    color: green;  
}     .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
        body {
            font-family: 'Pyidaungsu';
        }

        label#disper {
            padding-top: 8px;
            text-align: center;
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

        .dx-numberbox .dx-texteditor-input {
            text-align: right;
        }

        .dx-datagrid-text-content {
            color: #000;
        }

         button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }
        .menucrumb > li {
            text-align: -webkit-right;
        }

        .dx-toolbar .dx-button .dx-icon {
            padding: 8px !important;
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
    </style>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="credit_notes">Credit Notes </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Credit Note</a></li>
    <li class="BredCrud" style="display: none;" id="tb_receivenumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_receivenumber" onclick="CopyToClipboard('tb_receivenumber');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveReceive_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newReceive_Btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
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
                    <div class="panel-body" id="Receive_Form_Panel">
                        <form class="form-horizontal" id="Receive_Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                                <label for="dtp_receive_on" class="col-md-5 control-label">Receive Date</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_receive_on" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group" style="display: none;">
                                <label for="tb_no" class="col-md-5 control-label" data-translate="">Receive No</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_no" placeholder="Receive No" readonly>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_customer" class="col-md-5 control-label " id="lbl_customer">Customer Name<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="lookup_customer"></div>
                                    <input type="text" id="hf_customer_id" data-parsley-required-message='Please Fill Customer.' style="display: none;" required>
                              <label for="tb_total_qty" class="col-md-12 control-label" id="lbl_creditbalance" style="color: red!important; text-align: right!important;">...</label>
                                    </div>
                            </div>
                            <div class="form-group">
                                <label for="hf_status" class="col-md-5 control-label" data-translate="">Status</label>
                                <div class="col-md-7">
                                    <input type="hidden" id="hf_status">
                                    <div id="lookup_status"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_total_amount" class="col-md-5 control-label" data-translate="">Total Amount</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_total_amount" style="text-align: right" placeholder="Total Amount" readonly>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_other1_title" class="col-md-5 control-label" data-translate="">Other Title</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_other1_title" placeholder="Other Title">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_other1_amount" class="col-md-5 control-label" data-translate="qty">Other Amount</label>
                                <div class="col-md-7">
                                    <div id="tb_other1_amount"></div>
                                    <input type="hidden" id="hf_other1_amount">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_receive_amount" class="col-md-5 control-label" data-translate="">Receive Amount</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_receive_amount" style="text-align: right" placeholder="Receive Amount" readonly>
                                    <input type="hidden" class="form-control" id="tb_remain_amount">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_remark" class="col-md-5 control-label" data-translate="Note">Remark</label>
                                <div class="col-md-7">
                                    <textarea class="form-control" rows="4" id="tb_remark" placeholder="Enter Remark"></textarea>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div class="col-md-8">
                <div class="panel">
                    <div class="panel-body">
                        <div class="row"> <label for="tb_item_receive_amt" class="col-md-3 control-label" data-translate="qty" style="text-align: left;">Receive Amount</label>
                                    <div class="col-md-4">
                                          
                               <input type="number" class="form-control" id="tb_receiveTotal_amount" style="text-align: right" placeholder="Receive Total Amount" >
                            </div>
                              <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveTotalReceive_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
                            </div>
                        <div class="row">
                            <div class="col-md-12">
                                <span data-translate="_issuenote" class="modal-title" style="margin-bottom: 10px;">Voucher  List (<span class="acceptCount">0</span>) </span>
                                <div id="gv_voucherItem" style="min-height: 300px;"></div>
                            </div>
                        </div>
                        <div class="row gray-section">
                            <div class="col-md-12">
                                <div class="row" id="PO_Item_Panal" style="background: #f7f7f7;">
                                    <div class="col-md-12">
                                        <div class="panel panel-gray-section">
                                            <div class="panel-body">
                                                <div class="row">
                                                    <input type="hidden" id="tb_item_id" value="" />
                                                    <input type="hidden" id="hf_itemgrouptype" value="" />
                                                    <form class="form-horizontal" id="ReceiveItem_form">
                                                        <div class="calculationFields">
                                                            <div class="form-group">
                                                                <label for="tb_no" class="col-md-1 control-label" data-translate="OrderNo">Voucher<span style="color: red">&nbsp;*</span></label>
                                                                <div class="col-md-3">
                                                                    <div id="lookup_voucher_no"></div>
                                                                    <input type="text" id="hf_voucher_id" data-parsley-required-message='Please Fill Voucher ' style="display: none;">
                                                                </div>

                                                                <label for="tb_item_receive_amt" class="col-md-2 control-label" data-translate="qty" style="text-align: right;">Receive Amount</label>
                                                                <div class="col-md-2">
                                                                    <div id="tb_item_receive_amt"></div>
                                                                    <input type="hidden" id="hf_receive_amt_id">
                                                                </div>
                                                                 <label for="tb_item_receive_amt" class="col-md-2 control-label" data-translate="qty" style="text-align: right;">Dis Amount</label>
                                                                <div class="col-md-2">
                                                                    <div id="tb_item_dis_amt"></div>
                                                                    <input type="hidden" id="hf_dis_amt_id">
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
                                                    <ol id="receiveItem_Btns" class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important;">
                                                        <li>
                                                            <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_item_save"><i class="btn-label ion-checkmark"></i><span class="bold">Save Voucher</span></button>
                                                        </li>
                                                        <li>
                                                            <button type="button" class="btn btn-info btn-block btn-labeled button-new" id="btn_item_new"><i class="btn-label ion-plus-round"></i><span class="bold">New Voucher</span></button>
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
    <%--   Start:: Voucher Search Panel--%>
    <div id="popup_voucher_search" style="display: none">
        <div id="voucher_list_panel"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_VoucherSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Voucher Search Panel--%>
    <%--   Start:: Customer Search Panel--%>
    <div id="popup_customer_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body">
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
         <br />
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
    <%--<script src='<%= ResolveUrl("pageCreditReceiveDetail.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("pageCreditReceiveDetail.js")%>'></script>
</asp:Content>
