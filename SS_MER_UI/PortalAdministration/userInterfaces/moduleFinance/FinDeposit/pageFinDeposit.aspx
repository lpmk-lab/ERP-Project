<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageFinDeposit.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.FinDeposit.pageFinDeposit" %>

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

        .btnAvsearch {
            width: 80px;
            margin-left: 10px;
            margin-right: 10px;
        }
         .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #1b7ee0 !important;
            color: #fff;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="deposits">Deposits </a></li>
 
    <li class="BredCrud" style="display: none;" id="tb_depNo_bredcrud"><a href="#">> </a></li>
    <li><a id="tb_depNo" onclick="CopyToClipboard('tb_depNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create disableclss" type="button" onclick="SaveDeposit();return false;" id="save_btn"> <i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" id="Print_invoice" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPage();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Invoice</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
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
                        <!--Panel heading-->
                        <%--  <div class="panel-heading">
                           <%-- <h4 class="modal-title"><span data-translate="ExpenseDetail">Expense - Detail Information</span></h4>--%>
                <%--    </div>
                    --%>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                    <!--Panel body-->
                    <div class="panel-body" id="panel_list_background">
                        <form class="form-horizontal" id="Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                                <label for="dtp_expense_on" class="col-md-2 control-label">Deposit On</label>
                                <div class="col-md-3">
                                    <div class="date" id="dtp_deposit_on" style="width: 100%"></div>
                                </div>
                                <label for="lookup_status" class="col-md-1 control-label" data-translate="" style="text-align: right">Status</label>
                                <div class="col-md-3">
                                    <div id="lookup_status"></div>
                                    <input type="text" id="hf_status_id">
                                </div>


                            </div>
                            <div class="form-group">
                                <label for="tb_customer" class="col-md-2 control-label " id="lbl_customer">Patient Name<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-3">
                                    <div id="lookup_customer"></div>
                                    <input type="text" id="hf_customer_id" data-parsley-required-message='Please Fill Patient.' style="display: none;" required>
                                </div>
                                <div>
                                    <label for="tb_operator" class="col-md-1 control-label " id="lbl_operator" style="text-align: right">Approved By</label>
                                    <div class="col-md-3" id="the_operator_form">
                                        <div id="lookup_operator"></div>
                                        <input type="text" id="hf_operator_id">
                                    </div>
                                    <div id="div_operator_control_popup" style="display: none;">
                                     <%--   <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoOperatorDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_staffs(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>--%>
                                    </div>
                                </div>

                                <label for="tb_code" class="col-md-1 control-label" data-translate="ExpenseCode" style="text-align: right">Ref No  </label>
                                <div class="col-md-2">
                                    <input type="text" class="form-control" id="tb_code" placeholder="Ref No " maxlength="50" tabindex="-1" readonly>
                                </div>
                                <label for="tb_no" class="col-md-1 control-label" data-translate="ExpenseNo" style="display: none;">ExpenseNo</label>
                                <div class="col-md-2" style="display: none;">
                                    <input type="text" class="form-control" maxlength="30" id="tb_no" placeholder="Expense No" tabindex="-1" readonly>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_supplier" class="col-md-2 control-label" id="lbl_supplier" style="display: none">Supplier</label>
                                <div class="col-md-3" id="the_supplier_form" style="display: none">
                                    <div id="lookup_supplier"></div>
                                    <input type="text" id="hf_supplier_id">
                                </div>
                                <label for="tb_amount" class="col-md-2 control-label" data-translate="Amount" style="text-align: right">Deposit Amount<span style="color: red">&nbsp;*</span> </label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_amount" placeholder="Deposit Amount" style="text-align: right" data-parsley-required-message='Please Fill Deposit Amount.' onkeypress="return NumberExpressionWithoutSign(event.key)" maxlength="10"  required >
                                </div>
                                <label for="tb_amount" class="col-md-1 control-label" data-translate="Amount" style="text-align: right">Deposit Used </label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_use" placeholder="Use Amount" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" maxlength="10" tabindex="-1" readonly>
                                </div>
                                <label for="tb_amount" class="col-md-1 control-label" data-translate="Amount" style="text-align: right">Deposit Remain </label>
                                <div class="col-md-2">
                                    <input type="text" class="form-control" id="tb_remian" placeholder="Remian Amount" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" maxlength="10" tabindex="-1" readonly>
                                </div>
                                <%--<div id="div_supplier_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoSupplierDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_Supplier_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>--%>
                            </div>
                            <div class="form-group" style="display: none">
                                <label for="tb_seq" class="col-md-2 control-label" data-translate="Seq" style="text-align: right">Seq </label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_seq" placeholder="Expense Seq" style="text-align: right" maxlength="10" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                </div>
                                <label for="tb_key" class="col-md-2 control-label" data-translate="HashKey">HashKey</label>
                                <div class="col-md-3">
                                    <input type="text" class="form-control" id="tb_key" placeholder="Expense HashKey" maxlength="30">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_remark" class="col-md-2 control-label" data-translate="Remark">Remark</label>
                                <div class="col-md-10">
                                    <textarea class="form-control" rows="2" id="tb_remark" placeholder="Enter Remark"></textarea>
                                </div>
                            </div>
                            <div class="form-group" style="display:none">
                                <label for="tb_admin_note" class="col-md-2 control-label" data-translate="Note">Note</label>
                                <div class="col-md-10">
                                    <textarea class="form-control" rows="3" id="tb_admin_note" placeholder="Enter Note"></textarea>
                                </div>
                            </div>
                        
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
        <%--   Start:: Title Search Panel--%>

    <div id="popup_title_search" style="display: none">
        <div id="panel_list_background1"></div>
        <div class="panel">
            <div class="panel-body" id="title_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="TitleNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_title_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-left: 5px;" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_title_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_title_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button style="width: auto;" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_title_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_titleSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Title Search Panel--%>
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
                                    <div class="form-control" id="tb_customer_Phone"> </div>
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageFinDeposit.js?v="+DateTime.Now)%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled disableclss" type="button" onclick="DeleteRecordConfirmation();return false;" id="btn_delete">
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
            <div  class="row">
                                
                                <div class="col-md-12">
                                    <small><span id="lbl_created"></span></small>
                                    <br />
                                    <small><span id="lbl_modified"></span></small>
                                    <br />
                                </div>
                            </div>
    </div>
</asp:Content>
