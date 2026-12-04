<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageFinIncomeDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.FinIncome.pageFinControllerDetail" %>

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

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create disableclss" type="button" onclick="SaveIncome();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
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
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance</a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="daily_incomes">Daily Incomes </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li class="active"><a href="#">Daily Income</a></li>
    <li class="BredCrud" style="display:none;" id="tb_inNo_bredcrud"><a href="#">> </a></li>
    <li><a id="tb_inNo" onclick="CopyToClipboard('tb_inNo');return false;"></a></li>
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
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="IncomeDetail">Income - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                    <label for="tb_title" class="col-md-2 control-label " id="lbl_title">Title<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-3" id="the_title_form">
                                        <div id="lookup_title"></div>
                                        <input type="text" id="hf_title_id" data-parsley-required-message='Please Fill  Income SessionTitle.' required>
                                    </div>
                                    <div id="div_title_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoExpenseSessionDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_Title_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                    <label for="lookup_status" class="col-md-1 control-label" data-translate="" style="text-align: right">Status</label>
                                    <div class="col-md-3">
                                        <div id="lookup_status"></div>
                                        <input type="text" id="hf_status_id">
                                    </div>
                                    <label for="tb_no" class="col-md-1 control-label" data-translate="ExpenseNo" style="text-align: right;display:none;">IncomeNo</label>
                                    <div class="col-md-2" style="display:none;">
                                        <input type="text" class="form-control" id="tb_no" placeholder="Income No" maxlength="30"  readonly  >
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dtp_income_on" class="col-md-2 control-label">Income On</label>
                                    <div class="col-md-3">
                                        <div class="date" id="dtp_income_on" style="width: 100%"></div>
                                    </div>
                                      <label for="tb_amount" class="col-md-1 control-label" data-translate="Amount"  style="text-align: right">Amount </label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_amount" placeholder="Income Amount" maxlength="30" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                    </div>
                                    <label for="tb_code" class="col-md-1 control-label" data-translate="IncomeCode" style="text-align: right">Code </label>
                                    <div class="col-md-2">
                                        <input type="text" class="form-control" id="tb_code" placeholder="Income Code" maxlength="30">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_supplier" class="col-md-2 control-label Tools_Label" id="lbl_supplier" style="display:none;">Supplier</label>
                                    <div class="col-md-3" id="the_supplier_form" style="display:none;">
                                        <div id="lookup_supplier"></div>
                                        <input type="text" id="hf_supplier_id" >
                                    </div>
                                    <div id="div_supplier_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoSupplierDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_Supplier_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                    <div style="display:none">
                                    <label for="tb_operator" class="col-md-1 control-label Tools_Label" id="lbl_operator" style="text-align: right">Operator</label>
                                    <div class="col-md-3" id="the_operator_form">
                                        <div id="lookup_operator"></div>
                                        <input type="text" id="hf_operator_id" >
                                    </div>
                                        </div>
                                    <div id="div_operator_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoOperatorDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_staffs(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_customer" class="col-md-2 control-label" id="lbl_customer">Customer</label>
                                    <div class="col-md-3" id="the_customer_form">
                                        <div id="lookup_customer"></div>
                                        <input type="text" id="hf_customer_id" >
                                    </div>
                                </div>
                                <div class="form-group" style="display:none">
                                    <label for="tb_seq" class="col-md-2 control-label" data-translate="Seq" style="text-align: right">Seq </label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_seq" placeholder="Income Seq" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)" maxlength="10">
                                    </div>                                  
                                    <label for="tb_key" class="col-md-2 control-label" data-translate="HashKey">HashKey</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_key" placeholder="Income HashKey" maxlength="30">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_desc" class="col-md-2 control-label" data-translate="Description">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_desc" placeholder="Enter Description"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_admin_note" class="col-md-2 control-label" data-translate="Note">Note</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_admin_note" placeholder="Enter Note"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_note" class="col-md-2 control-label"></label>
                                    <div class="col-md-9">
                                        <small><span id="lbl_created"></span></small>
                                        <br />
                                        <small><span id="lbl_modified"></span></small>
                                        <br />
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

    <div id="popup_title_search" style="display:none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body" id="title_grid" style="display:none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="TitleNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_title_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-left:5px;"  type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_title_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                  <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_title_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                  <div class="col-md-1">
                                    <button style="width:auto;"  type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_title_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageFinIncomeDetail.js?v="+DateTime.Now)%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled disableclss" type="button" onclick="DeleteRecordConfirmation();return false;">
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
</asp:Content>
