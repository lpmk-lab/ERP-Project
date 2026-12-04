<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockBalance.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.reportBalance.pageStockBalance" %>
<%@ Register Assembly="DevExpress.XtraReports.v22.2.Web.WebForms, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.XtraReports.Web" TagPrefix="dx" %>

<%@ Register Assembly="DevExpress.Web.ASPxRichEdit.v22.2, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web.ASPxRichEdit" TagPrefix="dx" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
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
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="row">
                        <div class="col-md-9">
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
                                    <dx:ASPxWebDocumentViewer ID="docViwer" runat="server">
                                        <ClientSideEvents CustomizeMenuActions="customizeActions"
                                            Init="initViewer" />
                                    </dx:ASPxWebDocumentViewer>
                                    <dx:ASPxRichEdit ID="richEditor_temp" ClientIDMode="Static" Style="display: none;" runat="server">
                                    </dx:ASPxRichEdit>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3" style="padding: 0px !important;" id="Form_detail">
                            <div class="form-group">
                                <asp:HiddenField runat="server" ID="hf_selected_id" ClientIDMode="Static" Value="" />

                                <div class="col-md-12">
                                    <div class="col-md-2">
                                        <label for="tb_name" class="control-label" style="text-align: left; padding-top: 10px;">From</label>
                                    </div>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_search_from_date" placeholder="" runat="server" clientidmode="Static">
                                    </div>
                                </div>

                                <div class="col-md-12">
                                    <div class="col-md-2">
                                        <label for="tb_name" class="control-label" style="text-align: left; padding-top: 10px;">To</label>
                                    </div>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_search_to_date" placeholder="" runat="server" clientidmode="Static">
                                    </div>
                                </div>

                                <div class="col-md-12" style="margin-bottom: 10px;">
                                    <div class="col-md-2">
                                        <label for="tb_from_city" class="control-label" style="text-align: left; padding-top: 10px;">Sale Man</label>
                                    </div>
                                    <div class="col-md-10">
                                        <div id="lookup_saleman"></div>
                                        <input type="text" id="hf_saleman_id" data-parsley-required-message='Please Fill Sale Man.' style="display: none;">
                                    </div>

                                </div>




                                <br />


                                <div class="col-md-12">

                                    <asp:LinkButton runat="server" Style="cursor: pointer;" ID="btn_refresh_report"
                                        OnClientClick="do_get_data();"
                                        OnClick="btn_showreceived_Click">
                                    
                                    <div class="panel panel-info panel-colorful media middle pad-all" style="background-color:#203572 !important;height:50px;text-align:center;margin-bottom:10px;">
					                <div class="media-left">
					                    <div class="pad-hor">
					                        <i class="ion-search icon-2x"></i>
					                    </div>
					                </div>
					                <div class="media-body">
					                  <%--  <p class="text-2x mar-no text-semibold">Search</p>--%>
					                    <p class="mar-no">Reload the report</p>
					                </div>
					            </div>
                                    
                                    </asp:LinkButton>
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
    <script src='<%= ResolveUrl("page_Sale_ReportBySaleMan.js")%>'></script>
</asp:Content>



