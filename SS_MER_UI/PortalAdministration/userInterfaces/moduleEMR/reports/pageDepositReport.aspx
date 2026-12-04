<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageDepositReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageDepositReport" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        div#lookup_deposit_no {
            margin-bottom: 8px;
            /* width: 72px; */
            margin-left: -10px;
            margin-right: -10px;
        }

        td.ItemGroup {
            font-weight: bold;
        }

        img#img_smart {
            width: 180px;
        }

        .btnAvsearch {
            width: 65px;
            margin-left: 13px;
            margin-right: 13px;
        }

        .invoice-text {
            margin-top: 28px;
            padding-right: 20px;
        }

        #container .invoice-masthead > .invoice-text {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: 0;
            float: unset;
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
            html,
            body {
                margin-top: -40px !important;
            }
        }

        #container .invoice-masthead {
            text-align: center;
            padding-bottom: 20px;
            margin-top:5px !important;
            margin-bottom: 10px;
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
    <%--   Start:: Deposit Search Panel--%>
    <div id="popup_deposit_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body" id="deposit_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="DepositNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_deposit_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_deposit_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_deposit_new(); return false;">New<i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_deposit_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_depositSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Deposit Search Panel--%>

    <!--Page content-->
    <!--===================================================-->
    <div id="page-content">
        <div class="row">
            <div class="col-md-9">
                <div class="panel">
                    <div class="panel-body">
                        <%--   <div class="invoice-masthead">
                            <div class="invoice-text">
                                <h3 class="h3 text-uppercase text-thin mar-no text-primary">Deposit Receipt Form</h3>
                            </div>
                            <div class="invoice-brand" style="white-space: nowrap">
                                  <div class="col-sm-2 invoice-logo">
                                    <img src='<%= ResolveUrl("../../../img/platform/SMART-Logo-v3.jpg")%>' id="img_smart">
                                </div>
                            </div>
                        </div>       --%>
                        <br />
                        <br />
                        <div class="invoice-masthead">
                                                    <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold; font-size: 16px;"> စန်းသော်တာ</h3>
                            <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold; font-size: 16px;" id="BranchType"> </h3>
    
                            <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-size: 16px;" id="Branchaddress"></h3>
                          <%--  <h3 class="h4 text-uppercase text-thin mar-no text-primary" style="font-size: 16px;">ဖုန်း 01-662606 ၊ 09-8616909 ၊ 09-424794621</h3>--%>

                        </div>
                        <div id="item"></div>
                       <div>
                          <%-- <h6>အခန်းမနေဖြစ်လျှင်ငွေပြန်မအမ်းပါ။</h6>
                           <br />
                           <h6>CHECK IN - 2:00 PM</h6>
                           <h6>CHECK OUT - 12:00 PM</h6>--%>
                          
                           <h4 style="display:inline;">CHECK IN - 2:00 PM &nbsp&nbsp&nbsp&nbsp </h4>
                           <h4 style="display:inline">CHECK OUT - 12:00 PM</h4>
                           <br />
                            <h4 style="">အခန်းမနေဖြစ်လျှင်ငွေပြန်မအမ်းပါ။</h4>

                       </div>
                      
                    </div>
                </div>
            </div>
            <div class="col-md-3 no-print">
                <div class="panel">
                    <div class="panel-body">
                        <div class=" deposit_lookup" id="lookup_deposit_no">
                            <input type="hidden" id="hf_deposit_id">
                        </div>
                        <div class="row">
                            <%-- <a href="javascript:window.print()" class="btn btn-lg btn-default btn-block"><i class="demo-pli-search "></i> Search by Visit No </a>--%>
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print Deposit </a>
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
    <script src='<%= ResolveUrl("pageDepositReport.js")%>'></script>
</asp:Content>
