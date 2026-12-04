<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageLabResult.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageLabResult" %>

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
        #container .invoice-total {
    max-width: 166px;
    float: right;
}
        h3.h3.text-uppercase.text-thin.mar-no.text-primary {
            text-align: center;
        }

        h3.h4.text-uppercase.text-thin.mar-no.text-primary {
            text-align: center;
        }
  #tb_inv_remark {
   
     font-size: 12px !important;
}
        @media print {
            body, page {
                margin: 0;
                box-shadow: 0;
                font-size: 16px;
            }
            #tb_inv_remark {
    border: none;
    background-color: transparent;
    resize: none;
    outline: none;
     font-size: 12px!important;
     margin-right:0;
}
            .invoice-total{
                margin-right:-20px;
 }
            html, body {
                margin-top: -30px !important;
            }

            h3.text-uppercase.text-thin.mar-no.text-primary {
                text-align: center;
                font-size: 16px;
            }

            .text-main {
                font-size: 16px;
            }

            .clearfix {
                margin-top: -15px;
            }
        }
                #font-size-body{
                font-size:16px
                
            }
                      /*#container .invoice-summary tbody>tr td {
    border: none;
}*/
          /*#container .invoice-summary tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0;
}
                 #container .invoice-summary tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0;
}
          .invoice-details tbody>tr>td {
    vertical-align: middle;
    margin: 0;
    padding: 0px 0px !important;
}tr.bg-trans-dark {
    font-size: 16px;
}tr.bg-trans-dark {
    font-size: 16px;
}
 #container .invoice-masthead {
    text-align: center;
    padding-bottom: 5px;
    margin-bottom: 5px;
    margin-top: -15px;
}*/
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
                        <div class="invoice-masthead">

                            <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold;font-size:16px;">LAGABAR  HOSPITAL</h3>
                            <h3 class="h3 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px;font-size:16px;">No-512/514, Maydarwai Rd, Ward (F), North Okkalapa.</h3>
                            <h3 class="h4 text-uppercase text-thin mar-no text-primary"style="font-size: 16px;">09-259499720,09-259499727</h3>

                        </div>
                        <div class="invoice-bill row">
                            <div class="col-sm-8 " style="display: none">
                                <address>
                                    <strong class="text-main">Patient Name; :&nbsp</strong>
                                    <%--  <span id="patient_name"></span>--%>
                                    <br>
                                    <div style="margin-top: 5px;"></div>
                                    <strong class="text-main">Patient No :&nbsp; </strong>
                                    <%--   <span id="patient_no"></span>--%>
                                    <br>
                                    <div style="margin-top: 5px; display: none;"></div>
                                    <strong class="text-main" style="display: none;">Address : &nbsp;</strong>
                                    <span id="address_no" style="display: none;"></span>
                                    <br>
                                    <div class="cur" style="display: none;">
                                        <strong class="text-main">Currency Rate : &nbsp;</strong>
                                        <span id="cur_rate"></span>
                                    </div>
                                    <br>
                                </address>
                            </div>
                           <%-- <div class="col-sm-12 ">--%>
                                <table class="invoice-details" style="float:left;margin-left: 10px;font-size: 16px;">

                                    <tbody>
                                        <tr>
                                            <td class="text-main " style="font-size:16px ;float:left">Patient</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info " style=" font-size:16px"><span id="patient_name"></span></td>
                                            
                                        </tr>
                                        <tr>
                                            <td class="text-main " style="font-size:16px ;float:left">Patient age</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info " style=" font-size:16px"><span id="patient_age"></span></td>
                                            
                                        </tr>
                                           <tr>
                                           
                                            <td class="text-main " style="font-size:16px;float:left">Invoice</td>
                                            <td class="text-main "  style="font-size:16px">:&nbsp;</td>
                                            <td class="text-info "><span id="invoice_no"></span></td>
                                           
                                        </tr>
                                        <tr>
                                             <td class="text-main " style="font-size:16px;float:left">Phone No</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info "><span id="patient_no"></span></td> 
                                           
                                        </tr>
                                        <tr>
                                             <td class="text-main  " style="font-size:16px;float:left">Date</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info "><span id="invoice_date"></span></td>
                                        </tr> 
                                        <tr>
                                             <td class="text-main  " style="font-size:16px;float:left">Referred by</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info "><span id="doctor"></span></td>
                                        </tr>
                                     <%--   <tr>
                                           <%-- <td class="text-main text-bold ">Phone No</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class=""><span id="patient_no"></span></td>--%>
                                         <%--   <td class="text-main text-bold " style="width: 15%;">Date </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td  style="width: 45%;"><span id="invoice_date"></span></td>--%>
                                       <%-- </tr>    --%>                             
                                    </tbody>
                                </table>
                            <%--</div>--%>
                            <%--   <div class="col-sm-12 ">
                                <table class="invoice-details" >

                                    <tbody>
                                        <tr>
                                               <td class="text-main text-bold ">Patient Name :&nbsp </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info text-bold text-right"><span id="patient_name" style="float:left;"></span></td>
                                            <td class="text-main text-bold ">Invoice</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info text-bold text-right"><span id="invoice_no"></span></td>
                                        </tr>
                                     <%--   <tr style="display:none;">
                                            <td class="text-main text-bold">Order Status</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td><span class="badge badge-success" id="order_status"></span></td>
                                        </tr>--%>
                            <%--   <tr>
                                            <td class="text-main text-bold " >Patient No :&nbsp;  </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right"><span id="patient_no"></span></td>
                                            <td class="text-main text-bold ">Billing Date </td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-right"><span id="invoice_date"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>--%>
                        </div>
                        <div id="item" style="margin-right: 10px;
    margin-left: 10px;"></div>
                  
                        <div class="clearfix"style="margin-top: -19px;margin-bottom: -29px;padding: 0;">
                         
                            <table class="table invoice-total" style="text-align:right!important">
                                <tbody>
                                    <tr style="font-size: 12px;">
                                        <td><textarea class="form-control" rows="10" id="tb_inv_remark" ></textarea></td>
                                      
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
                        </div>
                                 
                        <table style="width:100% ;display:none ">
                                <tbody>
                                    <tr style="font-size: 11px;">
                                        <td style="width:100%;text-align:center"> ဝယ်ပြီးပစ္စည်းပြန်မလဲပေးပါ ကျေးဇူးတင်ပါသည်။</td>
                                     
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

                        <div style="text-align: right; margin-top: 1%;font-size:16px;">
                            Print On :<span id="print_on_date"> </span>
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
    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageLabResult.js")%>'></script>
</asp:Content>

