<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageYearlyDashboard.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.CashFlowDashboard.pageYearlyDashboard" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%= ResolveUrl("../../../plugins/morris-js/morris.css")%>' rel="stylesheet" />
  <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
  <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
  <link href='<%=ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
       
 <style>
     @media (max-width: 767.98px) {
         .menucrumb {
             padding-top: 0;
         }
     }

     label#credit_lable {
         padding-left: 23px;
     }

     div#CbCheck {
         height: 62px;
         /* margin-left: 40%; */
         float: right;
         padding: 0px !important;
     }

     span#TitleGrid {
         font-size: 24px;
         font-weight: 800;
         margin-top: 13px;
         margin-bottom: -6px;
         margin-left: 0%;
         color: #4d627b;
         width: 27%;
     }

     .list_total_amount {
         margin-top: 13px;
         font-weight: 800;
         font-size: 24px;
         color: #4d627b;
     }

     div#panel_list4_background {
         padding-top: 0px;
     }

     div#chart2 {
         height: 301px;
     }

     div#chart2 {
         margin-top: 50px;
     }

     div#chart3 {
         margin-top: 50px;
     }

     div#chart3 {
         height: 301px;
     }

     .morris-legend-items {
         display: inline-block;
         padding-left: 3px!important;
         font-size: 15px;
         vertical-align: middle;
         font-family:'Pyidaungsu';
     }

     span.income {
         float: right;
         margin-right: 28px;
     }

     h4#profit {
         float: right;
         margin-right: 22px;
     }

     .dx-datagrid-borders .dx-datagrid-rowsview, .dx-datagrid-headers + .dx-datagrid-rowsview {
         max-height: 173px !important;
     }

     .modal-title {
         font-size: 16px !important;
         font-family: 'Pyidaungsu' !important;
     }
 </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
     <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                 <%--<h3><i  class="ion-arrow-up-a"></i><span  class="list_total_amount"></span></h3>--%>
                     <%--  <div class="col-md-12">
                           <div class="col-md-1" style="text-align:right"><h4><label for="monthy">Month</label></h4></div>
                              <div class="col-md-4">
                                <div class="dx-field-value" style="float: left;">
                                    <div id="escape"></div>
                                </div>
                               </div>
                        </div>--%>
                <div class="col-md-1" style="text-align: right">
                    <h4>
                        <label for="monthy">Month</label></h4>
                </div>
                <div class="col-md-3" style="padding: 0px;">
                    <div class="input-group mar-btm">
                        <span class="input-group-btn">
                            <button class="btn btn-block btn-success " type="button" onclick="btn_previous_day();return false;">
                                <i class="ion-arrow-left-a" style="font-size: 16px;" id="prevoi"></i>
                            </button>
                        </span>
                        <div class="date form-control col-md-2" id="escape" style="width: unset"></div>
                        <span class="input-group-btn">
                            <button class="btn btn-block btn-success " type="button" onclick="btn_next_day();return false;">
                                <i class="ion-arrow-right-a" style="font-size: 16px;"></i>
                            </button>
                        </span>
                    </div>
                </div>
                        <div class="col-md-1" style="display:none;" >
                            <div class="checkbox pad-btm text-left">
                                <input value="" type="checkbox" id="cb_cash" class="magic-checkbox" checked="checked" />
                                <label for="cb_cash">Cash</label>
                            </div>
                        </div>
                        <div class="col-md-1"  style="display:none;">
                        <div class="checkbox pad-btm text-right">
                            <input value="" type="checkbox" id="cb_credit" class="magic-checkbox" />
                            <label for="cb_credit" >Credit</label>
                        </div>
                    </div>
                    <!-- Morris JS Full Content -->
                    <!---------------------------------->
                    <div class="row">
                        <div class="col-md-10" id="Chart">
                            <!-- Bar Chart -->
                            <!---------------------------------->                                                
                                <div class="panel-body" id="panel_list4_background">
                                    <div class="dx-viewport">
                                        <div class="demo-container">
                                            <div id="chart">
                                            </div>
                                        </div>
                                    </div>                                                  
                                    <%--  <div class="">
                                        <h4>ေန႕အလုိက္ ဝင္ေငြ / ထြက္ေငြ ျပ ဇယား</h4>
                                        <p>This graph show the  <code>income / expense</code> that will give clear view for your referece.</p>
                                    </div>--%>
                                        </div>
                        </div>
                            <!---------------------------------->
                        <%--  <div class="col-md-3">
                            <div id="demo-morris-area-legend-full" class="text-center"></div>
                                    <div id="div_chart_daily_flow" class="morris-full-content" style="height: 300px"></div>

                        </div>
                        --%>
                        <div class="col-md-2">
                            <!-- Donut Chart -->
                            <!---------------------------------->                                               
                                <div class="col-md-12" id="CbCheck">
                                <div id="demo-morris-area-legend-full"></div>
                                <div id="div_chart_daily_flow" class="morris-full-content" style="height: 300px"></div>
                                </div>
                                <div id="div_chart_InOUT" class="morris-donut" style="height: 300px"></div>
                                <div id="data"></div>
                        </div>
                    </div>
                    <h4 class="modal-title" id="profit"> <span data-translate=""></span><span  class="totalProfit" ></span></h4>
                </div>
            </div>
    </div>
     <div id="page-content">
        <div class="panel" id="income">
                <div class="panel-body">
                        <div class="row">
                            <div class="panel-heading">
                            <%--<h4 class="modal-title"><span data-translate="">Income - Summary ( </span><span  class="DateIncome" ></span>) <span class="income" data-translate="">Total Income-<span  class="totalincome" ></span></span></h4>--%>
                                <h4 class="modal-title"><span data-translate="">Income - Summary <span class="income" data-translate="">Total Income-<span  class="totalincome" ></span></span></h4>
                            </div>
                            <div class="col-md-12" id="BtomGrid">
                                <div class="row">
                                    <span id="TitleGrid"> </span> 
                                </div>
                                <div class="col-md-12" >
                                    <div class="col-md-5" >
                                        <div id="chart2"></div>               
                                    </div>
                                    <div class="col-md-7" >                                
                                        <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                                        <div id="gridContainer"></div>
                                    </div>
                                    </div>
                                    </div>
                                </div>
                        </div>
                 </div>
        </div>
    </div>
     <div id="page-content">
        <div class="panel" id="Expense">
            <div class="panel-body">
                <div class="row">
                    <div class="panel-heading">
                      <%--  <h4 class="modal-title"><span data-translate="">Expense - Summary ( </span><span  class="DateExpense" ></span>)<span class="income" data-translate="">Total Expense-<span  class="totalexpense" ></span></span></h4>--%>
                        <h4 class="modal-title"><span data-translate="">Expense - Summary <span class="income" data-translate="">Total Expense-<span  class="totalexpense" ></span></span></h4>
                    </div>
                    <div class="col-md-12" >
                        <div class="row">
                            <span > </span> 
                            </div>
                        <div class="col-md-12" >
                            <div class="col-md-5" >
                            <div id="chart3"></div>
                                </div>
                            <div class="col-md-7" >                                
                        <div class="dx-viewport demo-container" id="panel_list_background2" style="min-height: 300px;">
                            <div id="gridContainer2"></div>
                        </div>
                            </div>
                        </div>
                    </div>                                  
                </div>
            </div>
        </div>
         </div>
    <div id="upper">
    </div>
    <div id="lower">
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
     <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Finance</a></li>
    <li class="BredCrud"><a href="#">> </a></li>      
    <li><a href="#">Yearly Dashboard</a></li>
</asp:Content>
<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/morris-js/morris.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/morris-js/raphael-js/raphael.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>        
<script src='<%= ResolveUrl("pageYearlyDashboard.js?v="+DateTime.Now)%>'></script>
</asp:Content>
