<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageFinConsignmentRefundDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.FinConsignmentRefund.pageFinConsignmentRefund" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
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
        .parsley-errors-list {
            display: none;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="consignment_refunds">Consignment Refunds </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Consignment Refund Detail </a></li>
    <li class="BredCrud" style="display: none;" id="tb_con_refund_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_con_refund_number" onclick="CopyToClipboard('tb_con_refund_number');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create disableclss" type="button" id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="new_btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="closeUrl_Btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_consignment_refund_id" value="" />
                                <div class="form-group" style="display: none;">
                                    <label for="tb_no" class="col-md-2 control-label" data-translate="">Consignment Refund No</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_no" placeholder="Consignment Refund No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dtp_voucher_day" class="col-md-2 control-label">Voucher Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_voucher_day" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dtp_start_day" class="col-md-2 control-label">Start Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_start_day" style="width: 100%"></div>
                                    </div>
                                    <label for="dtp_end_day" class="col-md-2 control-label">End Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_end_day" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_supplier" class="col-md-2 control-label " id="lbl_supplier">Supplier Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <div id="lookup_supplier"></div>
                                        <input type="text" id="hf_supplier_id" data-parsley-required-message='Please Fill Supplier.' style="display: none;" required>
                                    </div>
                                    <label for="hf_status" class="col-md-2 control-label" data-translate="">Status</label>
                                    <div class="col-md-4">
                                        <input type="hidden" id="hf_status">
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_amount" class="col-md-2 control-label" data-translate="qty">Amount</label>
                                    <div class="col-md-4">
                                        <div id="tb_amount"></div>
                                        <input type="hidden" id="hf_amount">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="Note">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="4" id="tb_remark" placeholder="Enter Remark"></textarea>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <%--   Start:: Supplier Search Panel--%>
    <div id="popup_supplier_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_supplierSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Supplier Search Panel--%>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">
        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research">Search</button>
                    </span>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn btn-primary btn-block btn-rounded btn-labeled" id="btn_delete_record" type="button">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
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
                <button style="display: block; margin-top: 10px" class="btn btn-primary btn-block btn-rounded btn-labeled" type="button" id="btn_view_log">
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
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--<script src='<%=ResolveUrl("pageFinConsignmentRefundDetail.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageFinConsignmentRefundDetail.js?v="+DateTime.Now)%>'></script>
</asp:Content>
