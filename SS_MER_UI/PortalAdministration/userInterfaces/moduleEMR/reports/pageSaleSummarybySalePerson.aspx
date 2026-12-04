<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageSaleSummarybySalePerson.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageSaleSummarybySalePerson" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        div#lookup_invoice_no {
            margin-bottom: 8px;
            margin-left: -10px;
            margin-right: -10px;
        }

        .btnAvsearch {
            width: 65px;
            margin-left: 13px;
            margin-right: 13px;
        }

        #container .invoice-masthead {
            text-align: center;
            padding-bottom: 5px;
            margin-bottom: 5px;
        }

        [class^="col-"]:not(.pad-no) {
            padding-left: 0px;
        }

        #container .invoice-total > tbody > tr td:last-child {
            width: 30%;
        }

        .invoice-summary thead > tr > th {
            padding-top: 5px !important;
            padding-bottom: 5px !important;
        }

        .table > tbody > tr > td {
            padding: 5px;
        }

        h3.h5.text-uppercase.text-thin.mar-no.text-primary {
            text-align: center;
        }

        h3.h3.text-uppercase.text-thin.mar-no.text-primary {
            text-align: center;
        }

        h3.h4.text-uppercase.text-thin.mar-no.text-primary {
            text-align: center;
        }

        @media print {
            body, page {
                margin: 0;
                box-shadow: 0;
                font-size: 10px;
            }

            html, body {
                margin-top: -30px !important;
            }

            h3.text-uppercase.text-thin.mar-no.text-primary {
                text-align: center;
                font-size: 12px;
            }

            .text-main {
                font-size: 10px;
            }

            .clearfix {
                margin-top: -15px;
            }

            #print_date {
                margin-top: -15px;
            }
        }

        #font-size-body {
            font-size: 16px
        }
        #container .table td {
    border-top: 0px solid rgba(0,0,0,.07);
}
        #container .invoice-summary tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0;
}
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <!--Page content-->
    <!--===================================================-->
    <div id="page-content">
        <div class="row">
            <div class="col-md-9">
                <div class="panel" id="font-size-body">
                    <div class="panel-body">
                        <div class="invoice-masthead">

                            <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold; font-size: 16px;">LAGABAR  HOSPITAL</h3>
                            <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-size: 16px;">No-512/514, Maydarwai Rd, Ward (F), North Okkalapa.</h3>
                            <h3 class="h4 text-uppercase text-thin mar-no text-primary" style="font-size: 16px;">09-259499720,09-259499727</h3>

                        </div>

                        <div id="item"></div>

                         <div class="row">
                        <div class="col-md-6" style="text-align: left; margin-top: 1%; font-size: 12px;">
                            Print By :<span id="user_name"> </span>
                        </div>

                        <div id="print_date" class="col-md-6" style="text-align: right; margin-top: 1%; font-size: 12px;">
                            Print On :<span id="print_on_date"> </span>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 no-print">
                <div class="panel">
                    <div class="panel-body">
                        <div class=" invoice_lookup" id="lookup_invoice_no">
                            <input type="hidden" id="hf_invoice_id">
                        </div>
                        <div class="row">
                            <%-- <a href="javascript:window.print()" class="btn btn-lg btn-default btn-block"><i class="demo-pli-search "></i> Search by Visit No </a>--%>
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print </a>
                            <%--<a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                            --%>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageSaleSummarybySalePerson.js")%>'></script>
</asp:Content>

