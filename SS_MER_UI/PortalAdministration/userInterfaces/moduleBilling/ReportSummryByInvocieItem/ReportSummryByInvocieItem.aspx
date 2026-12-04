<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="ReportSummryByInvocieItem.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.ReportSummryByInvocieItem.ReportSummryByInvocieItem" %>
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
    background-color: #85cddb  !important;
}
        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
        .dx-popup-wrapper > .dx-overlay-content {
                /*transform: initial !important;*/
            top: 35px !important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance </a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Sale Report by Invoice Item</a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
<%--        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewRequest();return false;">
            <i class="btn-label ion-plus-round"></i>
            <span class="bold">New record</span>
            </button>
        </li>--%>
         <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewPDFReport();return false;">
            <i class="btn-label ion-printer"></i>
            <span class="bold">PDF Report</span>
            </button>
            </li>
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
                            <div class="form-group" style="display:none">
                                <div class="form-control" id="tb_search_text" ></div>
                            </div>

                               <div class="form-group">
                              <input type="hidden" id="hf_counterType">
                            <div id="lookup_counterType"></div>
                            </div>
                                <div class="form-group">
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="Only_consignment" class="magic-checkbox" type="checkbox">
                                        <label for="Only_consignment"> Consignment</label>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group" style="display: none">
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="date_search" class="magic-checkbox" type="checkbox">
                                        <label for="date_search">Search by date?</label>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group">
                                <div id="dp_calendar"></div>
                            </div>
                            <div class="form-group">
                                <div class="col-md-6">
                                    <button class="btn btn-block btn-info " type="button" onclick="btn_previous_day();return false;"><i class="ion-arrow-left-a"></i><span class="bold" data-translate="_close" style="padding: 10px;">Previous</span></button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-block btn-info     " type="button" onclick="btn_next_day();return false;"><span class="bold" data-translate="_close" style="padding: 10px;">Next</span> <i class="ion-arrow-right-a"></i></button>
                                </div>
                            </div>
                            <div class="form-group">
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="period_search" class="magic-checkbox" type="checkbox">
                                        <label for="period_search">Search by Duration</label>
                                    </div>
                                </div>
                            </div>
                            <div class="form-group">
                                <div class="date col-md-12" id="dtp_to_date" style="width: 100%"></div>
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
    <script src='<%= ResolveUrl("ReportSummryByInvocieItem.js?v="+DateTime.Now)%>'></script>
</asp:Content>
