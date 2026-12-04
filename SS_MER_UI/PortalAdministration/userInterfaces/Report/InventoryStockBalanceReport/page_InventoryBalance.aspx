<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_InventoryBalance.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.Report.InventoryStockBalanceReport.page_InventoryBalance" %>
<%@ Register Assembly="DevExpress.XtraReports.v22.2.Web.WebForms, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.XtraReports.Web" TagPrefix="dx" %>

<%@ Register Assembly="DevExpress.Web.ASPxRichEdit.v22.2, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web.ASPxRichEdit" TagPrefix="dx" %>
<%--<%@ Register Src="~/PortalAdministration/userInterfaces/moduleCommon/lookup_location.ascx" TagPrefix="uc1" TagName="lookup_location" %>
<%@ Register Src="~/PortalAdministration/userInterfaces/moduleCommon/lookup_supplier.ascx" TagPrefix="uc2" TagName="lookup_supplier" %>--%>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
     <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        #panel_list_background {
            position: relative;
        }

        .loading-overlay-content {
            position: absolute;
            top: 30%;
            left: 50%;
            margin: -50px 0px 0px -50px;
        }

        .mar-no {
            margin-top: -10px !important;
        }

        .pad-all {
            padding: 6px;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory Balance</a></li>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <div id="page-content">
        <div class="panel" style="margin-top: 10px;">
            <div class="panel-heading" style="border-bottom: 2px solid silver">
                <div class="panel-control"></div>
                <h2 class="panel-title" style="font-weight: 900">
                    <i class="ion-speedometer"></i>
                    Inventory Balance</h2>
            </div>
            <div class="panel-body">
                <div class="panel">
                    <div class="row">
                        <div class="col-md-12" style="padding: 0px !important;" id="Form_detail">
                            <div class="form-group">
                                <asp:HiddenField runat="server" ID="hf_selected_id" ClientIDMode="Static" Value="" />
                                <div class="row" style="background-color: azure; margin-left: 2px; margin-right: 2px; }">

                                    <div class="col-md-1" style="text-align: right; display: none">
                                        <label for="tb_name" class="control-label" style="text-align: right; padding-top: 10px;">From</label>

                                    </div>



                                    <div class="col-md-2" style="display: none">
                                        <%-- <input type="text" class="form-control" id="tb_search_from_date" placeholder="" runat="server" clientidmode="Static">--%>
                                        <div class="date" id="tb_search_from_date" style="width: 100%"></div>
                                    </div>



                                    <div class="col-md-1" style="text-align: right">
                                        <label for="tb_name" class="control-label" style="text-align: right; padding-top: 10px;">Date</label>
                                    </div>
                                    <div class="col-md-2">
                                        <%-- <input type="text" class="form-control" id="tb_search_to_date" placeholder="" runat="server" clientidmode="Static">--%>
                                        <div class="date" id="tb_search_to_date" style="width: 100%"></div>

                                    </div>
                                
                                    <div class="col-md-1" style="text-align: right">
                                        <label for="lookup_location" class="control-label" style="text-align: right; padding-top: 10px;">Store</label>
                                    </div>
                                    <div class="col-md-2" id="lookup_location"></div>
                                    <input type="text" id="hf_location_id"  style="display: none;"/>

                                   <div class="col-md-1" style="text-align: right">
                                        <label for="lookup_supplier" class="control-label" style="text-align: right; padding-top: 10px;">Supplier</label>
                                    </div>
                                    <div class="col-md-3" id="lookup_supplier_no"></div>
                                    <input type="text" id="hf_supplier_id"  style="display: none;"/>
                                    <div class="col-md-2">

                                        <asp:LinkButton runat="server" Style="cursor: pointer;" ID="btn_refresh_report"
                                            OnClientClick="return do_get_data();"
                                            OnClick="btn_showreceived_Click">
                                    
                                   <div class="panel panel-info panel-colorful media middle pad-all" style="background-color:#203572 !important;height:36px;text-align:center;margin-bottom:10px;">
					                <div class="media-left">
					                    <div class="pad-hor">
					                        <i class="ion-search icon-2x"></i>
					                    </div>
					                </div>
					                <div class="media-body" style="text-align:left">
					                
					                    <p class="mar-no"> Report</p>
					                </div>
					            </div>
                                    
                                        </asp:LinkButton>
                                    </div>

                                </div>

                                <br />

                                <br />

                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-12">
                            <div id="rp_view" style="min-height: 300px; border: 1px solid silver;">
                                <script>
                                    function initViewer(s, e) {
                                        var reportPreview = s.GetPreviewModel().reportPreview;
                                        var currentExportOptions = reportPreview.exportOptionsModel;
                                        var optionsUpdating = false;

                                        var fixExportOptions = function (options) {
                                            try {
                                                optionsUpdating = true;
                                                if (!options) {
                                                    currentExportOptions(null);
                                                } else {
                                                    //  delete options["pdf"];
                                                    delete options["mht"];
                                                    delete options["html"];
                                                    delete options["txt"];
                                                    delete options["Text"];
                                                    currentExportOptions(options);
                                                }
                                            } finally {
                                                optionsUpdating = false;
                                            }
                                        };
                                        currentExportOptions.subscribe(function (newValue) {
                                            !optionsUpdating && fixExportOptions(newValue);
                                        });
                                        fixExportOptions(currentExportOptions());
                                    }
                                    function customizeActions(s, e) {

                                        const itemsToHide = [

                                            DevExpress.Report.Preview.ActionId.Print,
                                            DevExpress.Report.Preview.ActionId.PrintPage,
                                            DevExpress.Report.Preview.ActionId.Search,
                                        ]
                                        e.Actions.filter(function (i) { return itemsToHide.indexOf(i.id) !== -1; }).forEach(function (i) { i.visible = false; });

                                    }



                                </script>
                                <div id="panel_list_background" style="min-height: 150px;">
                                    <dx:ASPxWebDocumentViewer ID="report_viewer" runat="server">
                                        <ClientSideEvents CustomizeMenuActions="customizeActions" Init="initViewer" />
                                    </dx:ASPxWebDocumentViewer>
                                     <dx:ASPxRichEdit ID="richEditor_temp" ClientIDMode="Static" Style="display: none;" runat="server">
                                    </dx:ASPxRichEdit>
                                </div>
                            </div>
                        </div>
                          
                    </div>

                    <br />


                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
     <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../../plugins/storage-api/jquery.storageapi.js") %>'></script>
    <script src='<%= ResolveUrl("page_InventoryBalance.js?v="+DateTime.Now)%>'></script>
     <%--<script src='<%= ResolveUrl("pageFinIncome.js?v="+DateTime.Now)%>'></script>--%>
</asp:Content>