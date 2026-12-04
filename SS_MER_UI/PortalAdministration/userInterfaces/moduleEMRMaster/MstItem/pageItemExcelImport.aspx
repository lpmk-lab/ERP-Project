<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageItemExcelImport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstItem.pageItemExcelImport" %>

<%@ Register Assembly="DevExpress.Web.v22.2, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web" TagPrefix="dx" %>
<%@ Register Assembly="DevExpress.Web.ASPxSpreadsheet.v22.2, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.Web.ASPxSpreadsheet" TagPrefix="dx" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <style>
        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
       <li><a href="items">Item</a></li>
    <li  class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Excel Import</a></li>

</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
     
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
  
    <asp:HiddenField runat="server" ID="hf_stage" Value="upload" />
    <asp:HiddenField runat="server" ID="hf_company_id" Value="upload" />
    <script type="text/javascript">  
        function FileUploaded(s, e) {
            if (e.isValid) {
                $("#uploaded_filename").html(e.callbackData);
                ShowSuccessMessage("Upload successfully. Please click review button.");
            }
        }
    </script>

    <div id="page-content">

        <div class="panel" style="padding-top: 15px;">
            <div class="panel" id="panel_list_background">

                <div class="tabs-container" id="tab-main">
                    <!--Panel heading-->
                    <div class="panel-heading" style="display: none;">
                        <div class="panel-control">
                            <ul class="nav nav-tabs">
                                <li class="tab-menu" id="tab_list_menu"><a href="#tab-list" data-toggle="tab"><span data-translate="_Listing">Listing</span><span class="pull-right badge badge-primary list_count">0</span></a></li>
                                <li class="tab-menu" id="tab_search_menu"><a href="#tab-search" data-toggle="tab"><span class="_search" data-translate="_search">Search</span></a></li>
                            </ul>
                        </div>

                    </div>

                    <div class="panel-body">
                        <div class="tab-content col-md-12">

                            <div class="tab-pane fade in " id="tab-list" style="min-height: 900px; display: block;">
                                <div class="row">
                                    <div class="col-md-2">
                                        <a href="/PortalAdministration/Upload/SampleItemImport.xlsx" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" target="_blank"><i class="btn-label ion-checkmark"></i>Sample Excel Download</a>
                                    </div>

                                    <br />
                                    <br />
                                </div>
                                <div class=" bg-warning pad-all">
                                    Excel header format :
                                    <blockquote class="bq-sm bq-open bq-close mar-no">
                                        <dx:ASPxLabel ID="lbl_excel_column_format" runat="server" Text=""></dx:ASPxLabel>
                                    </blockquote>
                                </div>


                                <div runat="server" id="div_upload_panel" class="row">
                                    <div class="col-md-12">
                                        <div class="panel  " style="background-color: #f5f5f; border: 1px solid silver;">
                                            <div class="panel-heading">
                                                <h3 class="panel-title">Please select the excel file: </h3>
                                            </div>
                                            <div class="pad-all">

                                                <dx:ASPxUploadControl runat="server" ID="ASPxUploadControl1"
                                                    ShowUploadButton="false"
                                                    ShowProgressPanel="true"
                                                    AutoStartUpload="true"
                                                    OnFileUploadComplete="ASPxUploadControl1_FileUploadComplete">
                                                    <AdvancedModeSettings EnableMultiSelect="false" EnableFileList="True" EnableDragAndDrop="True" />
                                                    <ValidationSettings MaxFileSize="6291456" AllowedFileExtensions=".xls,.xlsx" />
                                                    <ClientSideEvents fileuploadcomplete="function(s, e) { FileUploaded(s, e) }"/>
                                                </dx:ASPxUploadControl>
                                                <div id="uploaded_filename" class="excel-file-name"></div>                                                

                                            </div>
                                            <div class="panel-footer">
                                                <button class="btn  btn-success   btn-rounded  btn-labeled btnOpenView" id="btn_open_excel"
                                                    type="button" runat="server" onserverclick="btn_open_excel_ServerClick">
                                                    <i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Open & view the excel file</span></button>
                                                  <dx:ASPxLabel ID="lbl_excel_file_error" runat="server" Text="" Style="padding: 10px;"></dx:ASPxLabel>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div runat="server" id="div_excel_panel" class="row pad-all" style="display: none">
                                    <button class="btn  btn-dark   btn-rounded  btn-labeled  " id="btn_upload_view"
                                        type="button" runat="server" onserverclick="btn_upload_view_ServerClick">
                                        <i class="btn-label ion-plus"></i><span class="bold" data-translate="_reflesh">Upload excel file again?</span></button>
                                    <button class="btn  btn-success   btn-rounded  btn-labeled  " id="btn_import"
                                        type="button" runat="server" onserverclick="btn_import_ServerClick">
                                        <i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Import excel file.</span></button>
                                    <dx:ASPxLabel ID="lbl_error_message" runat="server" Text="" Style="padding: 10px; "></dx:ASPxLabel>
                                    <br />
                                    <br />
                                    <dx:ASPxSpreadsheet ID="mySpreadSheet" runat="server" WorkDirectory="~/App_Data/WorkDirectory" Width="100%" Height="600px" Style="padding: 0px; border: 1px solid gray;"></dx:ASPxSpreadsheet>
                                    <br />
                                    <dx:ASPxLabel ID="lbl_log" EncodeHtml="false" runat="server" Text="" Style="padding: 10px; color: green;"></dx:ASPxLabel>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("~/PortalAdministration/js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageItemExcelImport.js?v="+DateTime.Now)%>'></script>
</asp:Content>
