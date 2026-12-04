<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockAdjustmentDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.stockAdjustment.pageStockAdjustmentDetail" %>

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

        input[type="time"]::-webkit-clear-button {
            display: none;
        }


        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        #lookup_currency {
            padding: 0px;
            margin-left: -5px;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        #gv_item .dx-datagrid-borders .dx-datagrid-rowsview, #gv_item .dx-datagrid-headers + .dx-datagrid-rowsview {
            max-height: 100% !important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="stock_adjustments">Stock Adjustments</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Stock Adjustment</a></li>
    <li class="BredCrud" style="display:none;" id="tb_sanumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_sanumber" onclick="CopyToClipboard('tb_sanumber');return false;"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveStockAdjustment();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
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
            <div class="col-md-12">
                <div class="panel">
                    <div class="panel-body" id="panel_list_background">
                            <input type="hidden" id="tb_id" value="" />
                            <form class="form-horizontal" id="Form_detail">
                                <div class="form-group">
                                    <label for="dtp_stockAdjust_on" class="col-md-2 control-label">Adjust Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_stockAdjust_on" style="width: 100%"></div>
                                    </div> 
                                    <label for="tb_location" class="col-md-2 control-label" id="lbl_location" style="text-align: right">Location<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <div id="lookup_location">
                                        </div>
                                        <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                    </div>
                                </div>
                                <div class="form-group" style="display:none;">
                                    <label for="tb_no" class="col-md-2 control-label" data-translate="StockAdjustNo" style="text-align: right">Adjust No</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_no" placeholder="Stock Adjust No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="Note">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_remark" placeholder="Enter Remark"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <div class="col-md-2"></div>
                                    <div class="checkbox col-md-10" style="text-align: left">
                                        <input id="chk_adjust_only" class="magic-checkbox" type="checkbox" onchange="ShowAdjustStockOnly()">
                                        <label for="chk_adjust_only">Adjusted Stock Only</label>
                                    </div>
                                </div>
                            </form>
                    </div>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12" style="margin-bottom:20px;">
                <div class="panel" style="padding:20px;">
                    <div class="dx-viewport demo-container">
                        <div id="gv_item"></div>
                        <div class="option">
                            <div id="autoExpand"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
        <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageStockAdjustmentDetail.js?v="+DateTime.Now)%>'></script>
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
