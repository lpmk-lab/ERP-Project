<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="rpt_Visit_Sticker.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.visit.rpt_Visit_Sticker" %>

<%@ Register Assembly="DevExpress.XtraReports.v22.2.Web.WebForms, Version=22.2.3.0, Culture=neutral, PublicKeyToken=b88d1754d700e49a" Namespace="DevExpress.XtraReports.Web" TagPrefix="dx" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title></title>
    <script>  
        function removeExportItemsByText(items, text) {
            for (var i = 0; i < items.length; i++) {
                if (items[i].text === text) {
                    items.splice(i, 1);
                    return;
                }
            }
        }
        function customizeActions(s, e) {
            var actionExportTo = e.Actions.filter(function (action) { return action.text === "Export To"; })[0];
            removeExportItemsByText(actionExportTo.items, "XLS"); //remove XLS item  
            removeExportItemsByText(actionExportTo.items, "XLSX"); //remove XLSX item  
            removeExportItemsByText(actionExportTo.items, "HTML"); //remove html item  
            removeExportItemsByText(actionExportTo.items, "MHT"); //remove MHT item  
            removeExportItemsByText(actionExportTo.items, "Text"); //remove Text item  
            removeExportItemsByText(actionExportTo.items, "CSV"); //remove CSV item  

            //add custom action  
            e.Actions.push({
                text: "Show report help",
                imageClassName: "dxrd-custom-export-image",
                disabled: ko.observable(false),
                visible: true,
                clickAction: function () {
                    popReportHelp.Show()
                }
            });
        }
        function initViewer(s, e) {
            //report viwer zoom to 100%
            s.previewModel.reportPreview.zoom(1);
            //report viwer remove export others format
            var reportPreview = s.GetPreviewModel().reportPreview;
            
            reportPreview.showMultipagePreview(true); 
            var currentExportOptions = reportPreview.exportOptionsModel;
            var optionsUpdating = false;
            var fixExportOptions = function (options) {
                try {
                    optionsUpdating = true;
                    if (!options) {
                        currentExportOptions(null);
                    } else {
                        delete options["xls"];
                        delete options["xlsx"];
                        delete options["mht"];
                        delete options["html"];
                        delete options["textExportOptions"];
                        delete options["csv"];
                        delete options["docx"];
                        delete options["rtf"];
                        delete options["image"];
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
            //add custom action  
            e.Actions.push({
                text: "Show report help",
                imageClassName: "dxrd-custom-export-image",
                disabled: ko.observable(false),
                visible: true,
                clickAction: function () {
                    popReportHelp.Show()
                }
            });
        }
    </script>
</head>
<body>
    <form id="form1" runat="server">
        <div>
            <dx:ASPxWebDocumentViewer runat="server" ID="report_viwer">
                <ClientSideEvents CustomizeMenuActions="customizeActions" Init="initViewer" />
            </dx:ASPxWebDocumentViewer>
        </div>
    </form>
</body>
</html>
