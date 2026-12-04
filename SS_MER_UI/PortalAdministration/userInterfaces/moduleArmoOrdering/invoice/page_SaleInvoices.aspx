<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmoOrdering/master/FullFrameMaster_ArmoOrdering.master" AutoEventWireup="true" CodeBehind="page_SaleInvoices.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmoOrdering.invoice.page_SaleInvoices" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewSaleInvoice();return false;">
                <i class="btn-label ion-plus-round"></i>
                <span class="bold">New</span></button></li>
        <li>
            <button class="btn  btn-dark   btn-rounded  btn-labeled" type="button" style="display: block;" onclick="Refresh();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>

    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="vaadin:file-text-o" data-inline="false"></span>&nbsp; Invoice List </h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Ordering</a></li>
        <li class="active">Invoice List</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

     <div id="page-content">
        <div class="panel">
          
            <div class="panel-body">
                 <h3><i  class="ion-arrow-up-a"></i> Invoice List<span  class="list_total_amount"></span></h3>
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
                                <div class="col-md-1"></div>
                                <div class="col-md-11">
                                    <div class="checkbox">
                                        <input id="date_search" class="magic-checkbox" type="checkbox">
                                        <label for="date_search">Search by date?</label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group" >
                               <input type="hidden" id="hf_township_name" />
                               <div id="lookup_township"></div>
                           </div>

                            <div class="form-group" >
                               <input type="hidden" id="hf_customer_name" />
                               <div id="lookup_customer" style="display:none"></div>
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
                                        <label for="period_search">Search by date period?</label>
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
    <script src='<%= ResolveUrl("page_SaleInvoices.min.js")%>'></script>
</asp:Content>
