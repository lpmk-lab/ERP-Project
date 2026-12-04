<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageLabInvoiceReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageLabInvoiceReport" %>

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
            body, page {
                margin: 0;
                box-shadow: 0;
                font-size: 10px;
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
                font-size: 10px;
            }

            .clearfix {
                margin-top: -15px;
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
    font-size: 10px;
}
 #container .invoice-masthead {
    text-align: center;
    padding-bottom: 5px;
    margin-bottom: 5px;
    margin-top: -15px;
}
 hr {
  border: none;
  border-top: 1px solid #5C5E5A;
  color: #fff;
  background-color: #fff;
  margin:1px 1px 1px 1px;
  width: 100%;
}
 #watermark
{ 
  position: fixed;
  bottom: 30%;
  right: 28%;
  opacity: 0.1;
  color: black;

  height: 50%;
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
 @media (min-width: 1200px) {
      #watermark
{ 
  position: fixed;
  bottom: 50%;
  right: 31%;
  opacity: 0.1;
  color: black;

  height: 50%;
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
 }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <%--   Start:: Patient Search Panel--%>
    <div id="popup_invoice_search" style="display: none">
        <div id="panel_list_background2"></div>
        <div class="panel">
            <div class="panel-body" id="invoice_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="InvoiceNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_invoice_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_invoice_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_invoice_new(); return false;">New<i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_invoice_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_invoiceSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Patient Search Panel--%>

    <!--Page content-->
    <!--===================================================-->
    <div id="page-content">
        <div class="row">
          <div class="col-md-9">
                <div class="panel" id="font-size-body">
                    <div class="panel-body">
                         <img src='/PortalAdministration/img/STD.jpg'/ style="width:70px;height:70px;position:absolute">
                       <div class="invoice-masthead">
                         
                            <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold; font-size: 14px;">စန်းသော်တာ</h3>
                            <h5 class="h3 text-uppercase text-thin mar-no text-secondary" style="padding-bottom: 5px; font-size: 13px;" id="BranchType">
                                <%--မျက်စိအထူးကု ဆေးခန်း--%>
                               </h5>
                         <%--  <h5 class="h3 text-uppercase text-thin mar-no text-secondary" style="padding-bottom: 5px; font-size: 13px;">
                               
                                မျက်မှန်အရောင်းခန်းမ</h5>--%>
                         
                            <pre class="h5  text-thin text-secondary" style="margin: 0px 0px 0px 0px;font-size: 10px;line-height: 14px;border: 0px;background-color: white" id="Branchaddress"><%--တိုက်အမှတ်(ဘီ-၄)၊အခန်း(ဘီ-၁)၊သမိုင်းလမ်းဆုံ
ရန်ကုန်အင်းစိန်လမ်းမကြီး၊အမှတ်(၃)ရပ်ကွက်၊
မရမ်းကုန်းမြို့နယ်၊ရန်ကုန်မြို့၊
ဖုန်း၊ 09-8616909၊ 09-424794621
ဘိုကင်တင်ရန် ဖုန်း၊ 09-454863365--%> </pre>
                            <hr />
                        </div>
                     
                      <table style="font-size:10px;width: 100%;">

  <tr>
    <td style="width:12%;font-size:14px">အမည်  &nbsp;&nbsp;&nbsp;&nbsp;:</td>
    <td style="width:43%;border-bottom: 1pt solid  #5C5E5A;font-size:14px" id="patient_name"></td>
   <td style="width:15%;font-size:14px">ဘောင်ချာနံပတ် :</td>
    <td  style="width:30%;text-align:left;border-bottom: 1pt solid  #5C5E5A;font-size:14px"  id="invoice_no"></td>
    
  </tr>
                          
  <tr>
    <td style="width:12%;font-size:14px">နေရပ် &nbsp;&nbsp;&nbsp; &nbsp;:</td>
    <td style="width:43%;border-bottom: 1pt solid  #5C5E5A;font-size:14px"  id="address_no"></td>
    <td style="width:15%;font-size:14px">နေ့စွဲ  &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; :</td>
    <td style="width:30%;text-align:left;border-bottom: 1pt solid  #5C5E5A;font-size:14px" id="invoice_date"> </td>
    
  </tr>
                        <%--    <tr>
    <td style="width:12%">&nbsp;&nbsp;&nbsp; &nbsp;:</td>
    <td  style="border-bottom: 1pt solid  #5C5E5A;" colspan="3" ></td>
  
    
    
  </tr>--%>
</table>
                        
                        <div id="item" style="margin-right: 10px;
    margin-left: 10px;"></div>
                  
                

                      
                        
                               <hr style="margin-top:10px" />   
                        <table style="width:100% ; ">
                                <tbody>
                                    <tr style="font-size: 12px;">
                                        <td style="width:100%;text-align:center"> *****Thank You*****</td>
                                     
                                    </tr>
                                    <%-- <tr>
                                        <td><strong>Payment :</strong></td>
                                        <td><span id="payment"></span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Balance :</strong></td>
                                        <td><span id="total"></span></td>
                                    </tr>
                                    <tr>
                                        <td><strong id="currency">TOTAL :</strong></td>
                                        <td><span id="CurrencyTotal"></span></td>
                                    </tr>--%>
                                </tbody>
                            </table>
                        <%--<div style="font-size:11px;width:100%">--%>
                           
                           
                       <%-- </div>--%>

                        <div style="text-align: right; margin-top: 1%;font-size:14px;">
                            Print On :<span id="print_on_date"> </span>
                        </div>
                          <div id="watermark">
                               <img src='/PortalAdministration/img/STD.jpg'/ style="width:500px;height:300px;">
 
</div>
                        <%--  <hr class="new-section-sm bord-no">
                        <div class="well well-sm">
                            <p class="text-bold text-main text-uppercase">Notes &amp; Information</p>
                            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.</p>
                            <p>If you have any questions concerning this invoice, please contact <strong class="text-main">billing[at]mycompany.com</strong></p>
                        </div>--%>
                    </div>
                </div>
            </div>
            <div class="col-md-3 no-print">
                <div class="panel">
                    <div class="panel-body">
                        <div class=" invoice_lookup" id="lookup_invoice_no">
                            <input type="hidden" id="hf_invoice_id">
                        </div>
                        <div class="row">
                            <%-- <a href="javascript:window.print()" class="btn btn-lg btn-default btn-block"><i class="demo-pli-search "></i> Search by Visit No </a>--%>
                            <a href="javascript:window.print()" class="btn btn-lg btn-primary btn-block"><i class="demo-pli-printer "></i>Print Invoice </a>
                            <%--<a href="#" onclick="GotoEMRRecord(); return false;" class="btn btn-warning btn-lg btn-block">Go to medical record</a>
                            --%>
                        </div>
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
        <script src='<%=ResolveUrl("../../../js/jquery.classyqr.min.js") %>'></script>
    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageLabInvoiceReport.js")%>'></script>
</asp:Content>
