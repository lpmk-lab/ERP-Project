<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pagePurchaseOrderReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleFinance.PurchaceOrder.pagePurchaseOrderReport" %>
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

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-datagrid-content .dx-datagrid-table{
            font-family:'Pyidaungsu';
            color:#000;
        }

        .dx-datagrid-group-panel .dx-group-panel-item{
            color:#000;
            font-family:'Pyidaungsu';
        }
        /*.dx-popup-wrapper > .dx-overlay-content {
            top: 35px !important;
        }*/
         .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Purchase Orders Report</a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
     <ol class="menucrumb">
     <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="NewPDFReport();return false;">
            <i class="btn-label ion-printer"></i>
            <span class="bold">PDF Report</span>
            </button>
            </li>
        <li>
         
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
     <div id="page-content">
        <div class="panel">
            <div class="panel-body" style="padding: 13px 0px 11px 0px;">
                <div class="row">
                <div style="float:left;width:76%;padding-left:10px">
                     <div class="col-md-12">
                    <div class="dx-viewport demo-container" id="panel_list_background" style="min-height: 300px;">
                        <div id="gridContainer"></div>
                        <div class="options">
                            <div class="option">
                                <div id="autoExpand"></div>
                            </div>
                        </div>
                    </div>
                         </div>
                </div>
                <div style="float:left;width:22%">
                    <Form class="form-horizontal" id="Form_detail">
                          <div class="form-group">
                                <label for="from_date" class="col-md-3 control-label" style="text-align: right !important">Item</label>
                                <div class="col-md-9">
                                <div id="lookup_item_no"></div>
                                <input type="text" id="hf_item_id"  style="display: none;">
                                </div>                                
                           </div>  
                        <div class="form-group">
                                <label for="from_date" class="col-md-3 control-label" style="text-align: right !important">Supplier</label>
                                <div class="col-md-9">
                                <div id="lookup_supplier_no"></div>
                                <input type="text" id="hf_supplier_id"  style="display: none;">
                                </div>                                
                           </div>
                    <div class="form-group">
                                <label for="from_date" class="col-md-3 control-label" style="text-align: right !important">From </label>
                                <div class="col-md-9">
                                    <div class="date" id="from_date" style="width: 100%"></div>
                                </div>                                
                           </div>
                     <div class="form-group">
                                <label for="to_date" class="col-md-3 control-label" style="text-align: right !important">To </label>
                                <div class="col-md-9">
                                    <div class="date" id="to_date" style="width: 100%"></div>
                                </div>                                
                           </div>
                        <div class="form-group">
                            <div class="col-md-3"></div>
                             <div class="col-md-9">
                                  <button class="btn  btn-success   btn-rounded  btn-labeled" type="button" style="display: block; width:100%" id="refreshPOListBtn">
                <i class="btn-label ion-refresh"></i>
                <span class="bold" data-translate="_reflesh">Generate</span>
            </button>
                                 </div>
                        </div>

                    </Form>
                </div>
                    </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>

<asp:Content ID="Content7" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("pagePurchaseOrderReport.js")%>'></script>
</asp:Content>
