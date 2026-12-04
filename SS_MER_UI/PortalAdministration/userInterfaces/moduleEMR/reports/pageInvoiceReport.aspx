<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageInvoiceReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageInvoiceReport" %>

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
            margin-top:5px !important;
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
        .invoice-summary-total {
    width:100%;
    margin-top:15px;
    border-collapse:collapse;
    font-size:16px;
}


.invoice-summary-total td {
    padding:6px 10px;
}


.invoice-summary-total td:first-child {
    text-align:left;
    width:70%;
}


.invoice-summary-total td:last-child {
    text-align:right;
    width:30%;
}


.invoice-summary-total tr {
    border-bottom:0px dotted #999;
}


.invoice-summary-total .net-amount {
    border-top:1px dotted #000;
    font-size:16px;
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

        /* PRINT STYLES */
        @media print {
            body, page {
                margin: 0;
                box-shadow: 0;
                font-size:16px;
            }

            html, body {
                margin-top: -30px !important;
            }

            h3.text-uppercase.text-thin.mar-no.text-primary {
                text-align: center;
                font-size: 12px;
            }
             h3.text-uppercase.text-thin.mar-no.text-secondary {
                text-align: center;
                font-size: 8px;
            }
            .text-main {
                font-size:18px;
            }

            .clearfix {
                margin-top: -15px;
            }
            
            /* Ensures table headers repeat properly on each page split */
            .print-master-table {
                width: 100%;
            }
            .print-master-thead {
                display: table-header-group;
            }
        }
         #font-size-body{
                font-size:16px
                
            }
         #container .invoice-summary tbody>tr td {
    border: none;
}
          #container .invoice-summary tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0;
}
          #container .invoice-summary thead>tr>th {
    font-weight: 100;
    padding-top: 25px;
    padding-bottom: 15px;
}
          .invoice-details tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0px 0px !important;
}tr.bg-trans-dark {
    font-size:16px;
}
 #container .invoice-masthead {
    text-align: center;
    padding-bottom: 5px;
    margin-bottom: 5px;
    margin-top: -15px;
}
 hr {
  border: none;
  border-top: 1px dotted #000;
  color: #fff;
  background-color: #fff;
  margin:1px 1px 1px 1px;
  width: 100%;
}.invoice-header {
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:5px;
}

.company-info {
    width:70%;
    text-align:center;
}

.company-info h2 {
    font-size:28px;
    font-weight:bold;
    margin:0;
}

.company-info p {
    margin:3px;
    font-size:14px;
}


.qr-section {
     font-size:10px;
    width:15%;
    text-align:center;
}


.customer-card {

    border:1px solid #ddd;
    border-radius:8px;
    padding:10px;
    margin-top:10px;

}

/* ==========================================================================
   BOLDER ITEM TABLE STYLES (Targeting .invoice-table AND any table inside #item)
   ========================================================================== */
.invoice-table, #item table {
    width:100%;
    border-collapse:collapse;
    margin-top:15px;
    border: 2px solid #000 !important; /* Bold external border */
}

.invoice-table th, #item table th {
    background:#f5f5f5;
    border: 2px solid #000 !important; /* Bold header borders */
    padding:8px;
    font-weight: bold;
}

.invoice-table td, #item table td {
    border: 1.5px solid #333 !important; /* Bold grid borders */
    padding:6px;
}
/* ========================================================================== */

.invoice-total {

    margin-top:15px;
    width:100%;
}


.invoice-total td {

    padding:5px;
    font-size:16px;

}


.bank-box {
    border: 1px dashed #555;
    padding: 6px 10px;
    margin-top: 10px;
    font-size: 12px;
}

.bank-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 20px;
    row-gap: 3px;
    margin-top: 4px;
}


.footer-message {

    text-align:center;
    margin-top:20px;
    font-size:18px;

}

/* Master Structure layout styling */
.print-master-table {
    width: 100%;
    border-collapse: collapse;
}
.print-master-table td {
    border: none;
    padding: 0;
}

.voucher-header-info {
    font-family: 'Pyidaungsu', 'Padauk', 'Myanmar3', Arial, sans-serif;
    color: #1a365d; /* Dark blue tone matching the print image */
    font-size: 13px;
    line-height: 1.5;
  }

  .voucher-header-info p {
  margin-left:100px
  }

  .info-row {
      margin-left:25px;
    margin-bottom: 2px;
  }

  .phone-row {
    padding-left: 42px; /* Indents phone line right under address text */
    font-weight: bold;
    font-size: 14px;
    color: #1a365d;
  }

  .inline-phone {
    font-weight: bold;
    font-size: 14px;
    color: #1a365d;
    margin-left: 5px;
  }

  .hallo {
    display: inline-block;
    min-width: 30px;
  }
</style>

</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">


   
<div id="page-content">
    <div class="row">
        <div class="col-md-9">
            <div class="panel" id="font-size-body">
                <div class="panel-body">
                    
                    <table class="print-master-table">
                        <thead class="print-master-thead">
                            <tr>
                                <td>
                                    <div class="invoice-header">
                                         <div class="qr-section">
      <img src='<%= ResolveUrl("~/PortalAdministration/img/MTPLogo.jpg") %>' width="100" height="100" />
      <div></div>
  </div>
                                        <div class="company-info">
                                            <h1>မိုးသောက်ပန်း</h1>
                                             <p>ကုန်မျိုးစုံ လက်လီ/လက်ကား ရောင်းဝယ်ရေး</p>
                                        </div>
                                        <div class="qr-section">
                                            <img src='<%= ResolveUrl("~/PortalAdministration/img/Example.jpg") %>' width="80" height="80" />
                                            <div >U Soe Myint Naing</div>
                                        </div>
                                    </div>
                                     
                                        
<div class="voucher-header-info">
  <!-- Line 1: Shop Address -->
  <div class="info-row">
    <span class="hallo inline-phone">ဆိုင် - အမှတ်(၃၀)၊ က-ပ-ရ ဆိုင်ခန်း၊ (၆)ကွေ့မီးပွိုင့်အနီး၊ သုဓမ္မာလမ်းမကြီး၊ မြောက်ဥက္ကလာပမြို့နယ်၊ ရန်ကုန်မြို့။</span>
  </div>
  
  <!-- Line 2: Shop Phone Numbers (Indented under Shop) -->
   <div class="info-row">
         <span class="hallo inline-phone">Ph - 09 751290200, 09 441688050</span>
  </div>

  <!-- Line 3: Warehouse Address & Phone inline -->
  <div class="info-row">
    <span class="hallo inline-phone">ဂိုဒေါင် - အမှတ်(၅၆၂)၊ စံပယ်(၃)လမ်း၊ (ဌ)ရပ်ကွက်၊ မြောက်ဥက္ကလာပမြို့နယ်။</span> <span class="inline-phone">Ph: 09 740012350</span>
  </div>
</div>
                                        
                                    <hr/>
                                </td>
                            </tr>
                        </thead>
                        
                        <tbody>
                            <tr>
                                <td>
                                    <table style="font-size:15px; width: 100%;">
                                        <tr>
                                            <td style="width:20%">ဝယ်သူအမည် :</td>
                                            <td style="width:40%" id="patient_name"></td>
                                            <td style="width:20%">ရက်စွဲ :</td>
                                            <td style="width:30%;text-align:right" id="invoice_date"> </td>
                                        </tr>
                                        <tr>
                                            <td style="width:20%">နေရပ် :</td>
                                            <td style="width:40%" id="address_no"></td>
                                               <td style="width:20%">ဘောင်ချာနံပါတ် :</td>
                                       <td style="width:30%;text-align:right" id="invoice_no"> </td>
                                           
                                        </tr>   
                                        <tr>
                                            <td style="width:20%">ဖုန်း :</td>
<td style="width:40%"  id="patient_no" ></td>
                                       
                                               <td style="width:20%"> ရောင်းသူ:</td>
                                       <td style="width:30%;text-align:right" id="sale_person" > </td>
                                        
                                        </tr>
                                        <tr>
                                                 <td style="width:20%">Invoice:</td>
     <td style="width:40%"id="invoice_type"></td>
                                            <td style="width:20%">print date :</td>
                                            <td style="width:30%;text-align:right"  id="print_on_date"> </td>
                                        </tr>
                                    </table>
                                    
                                    <div id="item" style="margin-right: 10px; margin-left: 10px;"></div>
                                              
                                    <table class="invoice-summary-total">
                                        <tbody>
                                            <tr id="trDiscount">
                                            
                                                <td>Discount</td>
                                                <td id="disc"></td>
                                            </tr>
                                            <tr id="trTax">
                                                <td>Tax</td>
                                                <td id="tax"></td>
                                            </tr>
                                            <tr id="trOr1">
                                                <td>ပါကင်မဲလဲ အလိုက် ငွေ</td>
                                                <td id="other1"></td>
                                            </tr>
                                            <tr id="trOr2">
                                                <td>အလုံး မဲလဲ အလိုက် ငွေ</td>
                                                <td id="other2"></td>
                                            </tr>
                                            <tr id="trcrdrec">
                                                <td>Credit Receive</td>
                                                <td id="creditReceiveAmt"></td>
                                            </tr>
                                 
                                            <tr class="net-amount" id="trnetamt">
                                                <td><b>ကျန်ငွေ</b></td>
                                                <td><b id="NetAmt"></b></td>
                                            </tr>
                                            <tr class="net-amount" id="totalCreamt">
                                                <td><b>ယခင်ကြွေးကျန်ငွေ</b></td>
                                                <td><b id="TotalCredit"></b></td>
                                            </tr>
                                                       <tr id="trLuck">
               <td>မဲလဲငွေ</td>
               <td id="luckydraw"></td>
           </tr>
                                            <tr class="net-amount" id="totalCreditAmtRow">
                                                <td><b>စုစုပေါင်းကြွေးကျန်ငွေ</b></td>
                                                <td><b id="TotalCreditAmt"></b></td>
                                            </tr>    
                                            <tr id="trpayAmt">
                                                <td>ပေးချေငွေ</td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    
              <%--                  <div class="bank-box">
    စုစုပေါင်းအလေးချိန် - <div id="weight" style="display: inline-block; font-weight: bold;"></div>Kg
</div>
<hr />--%>
                                    
                                    <table style="width:100%;">
                                        <tbody>
                                            <tr style="font-size:15px;">
                                                 <td style="width:100%;text-align:center"><span id="Warning-sing"></span></td>
                                            </tr>
                                            <tr></tr>
                                            <tr style="font-size:15px;">
                                                <td style="width:100%;text-align:center">ဝယ်ယူအားပေးမှုကို အထူးကျေးဇူးတင်ရှိပါသည်။</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    
                           
<div class="bank-box">
    

    <div class="bank-list">
        <span>KBZ Bank: 27251199906450601</span>
        <span>CB Bank: 0050600500213907</span>
        <span>AYA Bank: 40027604250</span>
        <span>MAB Bank: 0970181097000024012          -U Soe Myint Naing</span>
     
    </div>
</div>


                                   
                                   <%-- <div style="text-align: right; margin-top: 1%;font-size:18px;">
                                        Print On :<span id="print_on_date"> </span>
                                    </div>--%>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    </div>
            </div>
        </div>
        
        <div class="col-md-3 no-print">
            <div class="panel">
                <div class="panel-body">
                    <div class=" invoice_lookup" id="lookup_invoice_no">
                        <input type="hidden" id="hf_invoice_id">
                    </div>
                    <input type="checkbox" id="toggleCredit" /> <span> show ကြွေးကျန်</span>
                    <input type="checkbox" id="togglelocation" /> <span> show WareHouse</span>
                    <div class="row">
                        <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block">
                            <i class="demo-pli-printer "></i>Print Invoice
                        </a>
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
   
    <script src='<%= ResolveUrl("pageInvoiceReport.js")%>'></script>
</asp:Content>
