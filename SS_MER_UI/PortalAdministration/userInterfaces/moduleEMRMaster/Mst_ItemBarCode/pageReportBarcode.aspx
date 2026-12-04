<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="pageReportBarcode.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_ItemBarCode.pageReportBarcode" %>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Barcode Label Report</title>
  <!-- JsBarcode Library -->
  <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js"></script>
  
  <style>
    /* Global Styles */
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      background-color: #f4f4f9;
      color: #333;
    }

    .no-print {
      margin-bottom: 20px;
    }

    .print-btn {
      padding: 10px 20px;
      font-size: 16px;
      font-weight: bold;
      color: #fff;
      background-color: #007bff;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .print-btn:hover {
      background-color: #0056b3;
    }

    /* Label Grid Layout */
    .labels-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 15px;
    }

    /* Individual Label Card */
    .barcode-card {
      background: #fff;
      border: 1px dashed #ccc;
      border-radius: 6px;
      padding: 12px;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      page-break-inside: avoid;
    }

    .item-title {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 2px;
      text-transform: uppercase;
    }

    .item-meta {
      font-size: 12px;
      color: #555;
      margin-bottom: 8px;
    }

    .barcode-svg {
      max-width: 100%;
      height: auto;
    }

    /* Print Optimization */
    @media print {
      .no-print {
        display: none !important;
      }

      body {
        background: none;
        margin: 0;
        padding: 0;
      }

      .labels-container {
        grid-template-columns: repeat(3, 1fr); /* Adjust grid columns for label paper */
        gap: 10px;
      }

      .barcode-card {
        border: 1px solid #000;
        box-shadow: none;
      }
    }
  </style>
</head>
<body>

  <div class="no-print">
    <button class="print-btn" onclick="window.print()">Print Labels</button>
       <button class="print-btn"onclick="UrlClose();return false;">back</button>
       
  </div>

  <div class="labels-container" id="labelsContainer"></div>
  <script src='<%= ResolveUrl("../../../js/jquery.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/jquery-ui/jquery-ui.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../js/bootstrap.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../js/nifty.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/bootstrap-timepicker/bootstrap-timepicker.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/datatables/media/js/jquery.dataTables.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/cookie/jquery.cookie.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/toastr/toastr.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/moment/moment.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/systematic/jquery.systematic.common.js")%>'></script>
<link href='<%= ResolveUrl("../../../plugins/period_picker.5.4.2.pro/jquery.periodpicker.min.css")%>' rel="stylesheet" />
<script src='<%= ResolveUrl("../../../plugins/period_picker.5.4.2.pro/jquery.periodpicker.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/switchery/switchery.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../plugins/jquery-loading/jquery.loading.min.js")%>'></script>
<script src='<%= ResolveUrl("../../../js/demo/nifty-demo.min.js")%>'></script>
 <script src='<%= ResolveUrl("pageReportBarcode.js")%>'></script>
</body>
</html>