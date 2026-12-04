<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageInpatientReport.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMR.reports.pageInpatientReport" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/bootstrap-datepicker/bootstrap-datepicker.css")%>' rel="stylesheet" />
    <style>
        @media print {
            @page {
                size: A5;
            }
        }

        .invoice-summary thead > tr > th {
            padding-top: 10px !important;
            padding-bottom: 10px !important;
        }

        div#lookup_invoice_no {
            margin-bottom: 8px;
            /* width: 72px; */
            margin-left: -10px;
            margin-right: -10px;
        }

        td.ItemGroup {
            font-weight: bold;
        }

        img#img_smart {
            width: 180px;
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

        .btnAvsearch {
            width: 65px;
            margin-left: 13px;
            margin-right: 13px;
        }

        .invoice-text {
            margin-top: 28px;
            padding-right: 20px;
        }

        #container .invoice-total {
            max-width: unset;
            float: right;
        }

        #container .invoice-masthead {
            text-align: center;
            padding-bottom: 20px;
            margin-top: 5px !important;
            margin-bottom: 15px;
        }

            #container .invoice-masthead > .invoice-text {
                margin-bottom: 0;
                padding-bottom: 0;
                border-bottom: 0;
                float: unset;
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
 body{
     font-size:12px;
 }
 #container .table th {
    font-size: 12px;
    font-weight: 600;
    border-bottom: 1px solid rgba(0,0,0,.07);
    color: #4d627b;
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
                <div class="panel">
                    <div class="panel-body">
                          <img src='/PortalAdministration/img/STD.jpg'/ style="width:100px;height:70px;position:absolute">
                                 <div class="invoice-masthead">
                         
                            <h3 class="h1 text-uppercase text-thin mar-no text-primary" style="padding-bottom: 5px; font-weight: bold; font-size: 14px;">စန်းသော်တာ</h3>
                            <h5 class="h3 text-uppercase text-thin mar-no text-secondary" style="padding-bottom: 5px; font-size: 13px;" id="BranchType">
                               <%--မျက်စိအထူးကု ဆေးခန်း--%>
                               </h5>
                   <%--        <h5 class="h3 text-uppercase text-thin mar-no text-secondary" style="padding-bottom: 5px; font-size: 13px;">
                               </h5>--%>
                         
                            <pre class="h5  text-thin text-secondary" style="margin: 0px 0px 0px 0px;font-size: 10px;line-height: 14px;border: 0px;background-color: white" id="Branchaddress">
                                <%--တိုက် B-4၊ အခန်း B-1၊ ရန်ကုန်- အင်းစိန်လမ်းမကြီး ၊ သမိုင်းလမ်းဆုံ အမှတ် (၃) ရပ်ကွက်၊
မရန်းကုန်းမြို့နယ်၊ ရန်ကုန်။ ဖုန်း 01-662606 ၊ 09-8616909 ၊ 09-424794621--%></pre>
                            <hr />
                        </div>
                       
                        <div class="invoice-bill row">
                            <div class="col-sm-6 text-xs-center">
                                <address>
                                    <span class="text-main" style="font-size:14px">Patient Name :&nbsp;</span>
                                    <span id="patient_name" style="font-size:14px"></span>&nbsp; &nbsp;<span class="text-main" style="font-size:14px">Age :&nbsp;</span><span id="age" style="font-size:14px"></span>
                                    <br>

                                    <span class="text-main" style="font-size:14px">Reg:No : &nbsp;</span>
                                    <span id="invoice_no" style="font-size:14px"></span>
                                    <br>

                                    <span class="text-main" style="font-size:14px">Type of Operation : &nbsp;</span>
                                    <span id="operation_type" style="font-size:14px"></span>
                                    <br>
                                </address>
                            </div>
                            <div class="col-sm-6 text-xs-center">
                                <table class="invoice-details">
                                    <tbody>


                                        <tr>
                                            <td class="text-main " style="font-size:14px">Voucher Date</td>
                                            <td class="text-main " >:&nbsp;</td>
                                            <td class=""><span id="invoice_date" style="font-size:14px"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main " style="font-size:14px">Admission Date</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info "><span id="adm_date" style="font-size:14px"></span></td>
                                        </tr>
                                        <tr>
                                            <td class="text-main " style="font-size:14px">Deposit Date</td>
                                            <td class="text-main ">:&nbsp;</td>
                                            <td class="text-info "><span id="dep_date" style="font-size:14px"></span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                         <hr style="border-bottom: 1px solid; margin:5px;" />
                        <div id="item"></div>
                        <div class="clearfix">
                            <table class="table invoice-total">
                                <tbody>
                                    <tr class="display_inpatient">
                                        <td width="90%"><span id="inpatient" style="font-size:12px">InPatint Voucher Amount :</span></td>
                                        <td width="10%"><span id="inpatient_Total" style="font-size:12px"></span></td>
                                    </tr>
                                    <tr class="display_inpatient">
                                        <td width="90%"> <span id="ot" style="font-size:12px">Operation Voucher Amount :</span></td>
                                        <td width="10%"><span id="ot_Total" style="font-size:12px"></span></td>
                                    </tr>
                                    <tr>
                                        <td  width="90%"><span id="total" style="font-size:12px">Total Amount :</span></td>
                                        <td width="10%"><span id="total_Total" style="font-size:12px"></span></td>
                                    </tr>
                                    <tr class="is_deposit">
                                        <td width="90%"><span id="deposit" style="font-size:12px">Deposit :</span></td>
                                        <td width="10%"><span id="depositTotal" style="font-size:12px"></span></td>
                                    </tr>
                                    <tr id="finalBalance">
                                        <td width="90%"><span id="balance" style="font-size:12px"></span></td>
                                        <td width="10%"><span id="BalanceTotal" style="font-size:12px"></span></td>
                                    </tr>
                                </tbody>
                            </table>

                        </div>
                                               <div id="watermark">
                               <img src='/PortalAdministration/img/STD.jpg'/ style="width:500px;height:300px;">
 
</div>
                        <div style="font-size:12px">
                            Sale Person:<span id="saleperson" style="font-size:12px"> </span>
                        </div>
                        <div style="font-size:12px">
                            Print On :<span id="print_on_date" style="font-size:12px"> </span>
                        </div>
                        <%--  <div class="text-right no-print">
                            <a href="javascript:window.print()" class="btn btn-default"><i class="demo-pli-printer icon-lg"></i></a>
                            <a href="#" class="btn btn-primary">Confirm Payment</a>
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
    <script src='<%= ResolveUrl("pageInpatientReport.js")%>'></script>
</asp:Content>
