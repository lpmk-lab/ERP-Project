<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageReportSummryByTotalCount.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.ReportSummryByTotalCount.pageReportSummryByTotalCount" %>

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

        .dx-datagrid-headers {
            background-color: #85cddb !important;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        .dx-popup-wrapper > .dx-overlay-content {
            /*transform: initial !important;*/
            top: 35px !important;
        }
         .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #3255EF !important;
            color: #fff;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Report By Total Count</a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
       <li>
            <button style="display: block;" id="Print_Report" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPageResult();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Report</span></button></li>

        <li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;">
                <i class="btn-label ion-refresh"></i>
                <span class="bold" data-translate="_reflesh">Refresh</span>
            </button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-10">
                        <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                            <div id="gridContainer"></div>
                            <div class="options">
                                <div class="option">
                                    <div id="autoExpand"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <form class="form-horizontal" id="Form_detail">
                            <div class="form-group" style="display: none">
                                <div class="form-control" id="tb_search_text"></div>
                            </div>

                            <div class="form-group">
                                <div class="col-md-12">
                                    <input type="hidden" id="hf_counterType">
                                    <div id="lookup_counterType"></div>
                                </div>
                            </div>

                            <div class="form-group">
                                <div class="col-md-12" id="the_sale_person_form">
                                    <div id="lookup_sale_person_name"></div>
                                    <input type="text" id="hf_sale_person_id" data-parsley-required-message='Select Sale Person.' style="display: none;">
                                </div>

                            </div>

                            <div class="form-group">
                                <label for="dtp_from_date" class="col-md-2 control-label">From</label>
                                <div class="col-md-10">
                                    <div class="date" id="dtp_from_date" style="width: 100%"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="dtp_to_date" class="col-md-2 control-label">To</label>
                                <div class="col-md-10">
                                    <div class="date" id="dtp_to_date" style="width: 100%"></div>
                                </div>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>

    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageReportSummryByTotalCount.js?v="+DateTime.Now)%>'></script>
</asp:Content>
