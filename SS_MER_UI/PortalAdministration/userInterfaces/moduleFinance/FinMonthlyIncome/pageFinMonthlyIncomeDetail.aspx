<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageFinMonthlyIncomeDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.FinMonthlyIncome.pageFinMonthlyIncomeDetail" %>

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
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="monthly_incomes">Monthly Incomes</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Monthly Income Detail</a></li>
    <li class="BredCrud" style="display: none;" id="tb_weekName_bredcrud"><a href="#">> </a></li>
    <li><a id="tb_weekName"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create disableclss" type="button" onclick="SaveMonthlyIncome();return false;" id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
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
                                <input type="hidden" id="tb_rule_id" value="" />

                                <div class="form-group">
                                    <label for="dtp_start_day" class="col-md-2 control-label">Start Date</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_start_day" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dtp_end_day" class="col-md-2 control-label">End Date</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_end_day" style="width: 100%"></div>
                                    </div>
                                    <div class="col-md-4">
                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_get_actualBalance" onclick="GetActualBalance();return false;"
                                            style="background-color: #0aa344; font-size: 15px !important; font-family: 'Pyidaungsu' !important; width: 185px; border: none !important;">
                                            <i class="btn-label ion-checkmark"></i><span class="bold">Get Actual Balance</span></button>
                                    </div>
                                </div>
                                <br />
                                <hr />


                                <input type="hidden" id="tb_id" value="" />

                                <div class="col-md-6">
                                    <h4><span id="" style="margin-left:45%; font-size: 20px">Actual Value</span></h4>
                                    <br />
                                </div>
                                <div class="col-md-6">
                                    <h4><span id="" style="margin-left:25%; font-size: 20px">Adjust Value</span></h4>
                                    <br />
                                </div>

                                <div class="form-group">
                                    <label for="tb_actualSaleIncome" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Sale Income</span><span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_actualSaleIncome" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)" readonly>
                                    </div>
                                      <label for="tb_adjustSaleIncome" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Sale Income</span><span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_adjustSaleIncome" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_actualCreditReceive" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Credit Receive</span><span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_actualCreditReceive" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)" readonly>
                                    </div>
                                        <label for="tb_adustCreditReceive" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Credit Receive</span><span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_adustCreditReceive" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_actualOtherIncome" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Other Income</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_actualOtherIncome" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)" readonly>
                                    </div>
                                           <label for="tb_adjustOtherIncome" class="col-md-2 control-label" style="text-align: right"><span id="">&nbsp;Other Income</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_adjustOtherIncome" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_actualTotal" class="col-md-2 control-label" data-translate="Total" style="text-align: right"><span id="">&nbsp;Total</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_actualTotal" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)" readonly>
                                    </div>
                                        <label for="tb_adjustTotal" class="col-md-2 control-label" data-translate="Total" style="text-align: right"><span id="">&nbsp;Total</span></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_adjustTotal" style="text-align: right;" placeholder="0" onkeypress="return NumberExpressionWithSign(event.key)">
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageFinMonthlyIncomeDetail.js?v="+DateTime.Now)%>'></script>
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
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <small><span id="lbl_created" style="display: block; margin-top: 10px"></span></small>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <small><span id="lbl_modified" style="display: block; margin-top: 10px"></span></small>
            </div>
        </div>
    </div>
</asp:Content>

