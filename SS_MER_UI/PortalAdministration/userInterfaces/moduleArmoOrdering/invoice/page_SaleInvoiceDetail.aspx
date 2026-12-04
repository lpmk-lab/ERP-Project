<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmoOrdering/master/FullFrameMaster_ArmoOrdering.master" AutoEventWireup="true" CodeBehind="page_SaleInvoiceDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmoOrdering.invoice.page_SaleInvoiceDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
        .panel-control1 {
            height: 100%;
            position: relative;
            float: right;
            padding: 7px 90px 0 5px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSaleInvoice();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>

        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><span class="iconify" data-icon="vaadin:file-text-o" data-inline="false"></span>&nbsp; Sale Invoice Detail </h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Ordering</a></li>
        <li><a href="invoice_list">Invoice List</a></li>
        <li class="active">Invoice Detail</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">

    <div id="page-content">
        <div class="row">
               <div class="col-md-8">
                <form class="form-horizontal" id="the_from_invoice">
                    <input type="hidden" id="tb_id" value="" />
                    <div class="panel  ">
                        <div class="panel-heading">
                            <div class="panel-control">
                            </div>
                            <h3 class="panel-title" data-translate="_invoice_information"> Sale Invoice Detail Information</h3>
                        </div>
                        <div class="panel-body" style="height:295px;">

                               <div class="form-group">
                                    <label for="tb_code" class="col-md-2 control-label" data-translate="_invoice_no">Invoice No.</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_vouncer_no" placeholder="Invoice No." readonly="true" tabindex="-1">
                                </div>
                                  <label for="tb_code" class="col-md-2 control-label" data-translate="_waydate">Date</label>
                                <div class="col-md-4">
                                   <div class="date" id="dtp_invoicedate" style="width: 100%"></div>
                                </div>
                                  
                                   

                            </div>

                                <div class="form-group">
                                            <label for="hf_customer_id" class="col-md-2 control-label Tools_Label" id="lbl_customer"><mark>Customer</mark><span style="color: red">&nbsp;*</span></label>
                                            <div class="col-md-4" id="the_customer_from">
                                                <div id="lookup_customer"></div>
                                                 <input type="text" id="hf_customer_id" data-parsley-required-message='Choose Customer.' required />
                                                  <div class="col-md-1">
                                            <div id="div_customer_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoCustomerDetail(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="Load_Customer_List();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>
                              </div>
                                     <label for="dtp_printdate" class="col-md-2 control-label" data-translate="_printdate">Print Date</label>
                                <div class="col-md-4">
                                   <div class="date" id="dtp_printdate" style="width: 100%"></div>
                                </div>

                         </div>


                            
                              <div class="form-group">
                                   <label for="tb_code" class="col-md-2 control-label" data-translate=""><mark>InvoiceType</mark></label>
                                <div class="col-md-4" id="the_form_invoicetype">
                                   <div id="lookup_invoicetype"></div>
                                  <input type="text" id="hf_type_id" data-parsley-required-message='Please Choose InvoiceType' required>
                                </div>
                               
                            </div>
                            <div class="form-group">
                                 <label for="tb_code" class="col-md-2 control-label" data-translate="">Remark</label>
                                <div class="col-md-10">
                                   <textarea rows="2" class="form-control" id="tb_invoice_remark" placeholder="Invoice Remark"></textarea>
                                </div>
                            </div>

                        </div>
                    </div>
                </form>
                 
             
            </div>
            <div class="col-md-4">

                <div class="panel  ">
                    <div class="panel-heading">
                        <div class="panel-control">
                        </div>
                        <h3 class="panel-title" data-translate="_costing">Costing</h3>
                    </div>
                    <div class="panel-body" style="height:295px;">
                        <form class="form-horizontal">
                            <div class="form-group">
                                <label for="tb_code" class="col-md-3 control-label" data-translate="_totalItemCost">Invoice Cost</label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control invoice_final_calculator" id="tb_total_item_cost"  placeholder="0" style="text-align: right" readonly>
                                </div>
                            </div>
                               <div class="form-group">
                                <label for="tb_code" class="col-md-3 control-label" data-translate="_other1">Other 1</label>
                                <div class="col-md-5">
                                    <input type="text" class="form-control" id="tb_other1_title" placeholder="Other1" style="text-align: left">
                                </div>
                                <div class="col-md-4">
                                    <input type="text" class="form-control invoice_final_calculator" onkeypress="return NumberExpressionWithSign(event.key)" id="tb_other1_amount" placeholder="0" style="text-align: right">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_code" class="col-md-3 control-label" data-translate="_other2">Other 2</label>
                                <div class="col-md-5">
                                    <input type="text" class="form-control" id="tb_other2_title" placeholder="Other2" style="text-align: left">
                                </div>
                                <div class="col-md-4">
                                    <input type="text" class="form-control invoice_final_calculator" id="tb_other2_amount" onkeypress="return NumberExpressionWithSign(event.key)" placeholder="0" style="text-align: right">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_code" class="col-md-3 control-label"><span data-translate="_discount">Discount</span></label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control invoice_final_calculator" onkeypress="return NumberExpressionWithoutSign(event.key)" id="tb_discount_amount" placeholder="0" style="text-align: right">
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_code" class="col-md-3 control-label" data-translate="_finalInvoiceCost">FinalCost</label>
                                <div class="col-md-9">
                                    <input type="text" class="form-control " id="tb_invoice_amount" placeholder="0" style="text-align: right" readonly>
                                </div>
                            </div>



                        </form>

                    </div>
                </div>

           
            </div>


    </div>
          <div class="row">
            <div class="col-md-12">
                <div class="panel" style="height:492px;">
             
                     <div class="panel-heading">
                        <div class="panel-control1">
                            <button class="btn btn-primary  btn-rounded btn-sm  btn-labeled" type="button" onclick="add_new_invoice_item(); $('#dialogBox_Detail_Form').modal('show');return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">အသစ်</span></button>
                            <i class="fa fa-thumbs-o-up fa-lg fa-fw"></i>


                        </div>
                        <h3 class="panel-title">

                            <span class="label label-primary" data-translate="_invoice_items"><span class="itemCount">0</span> Invoice Items </span>
                        </h3>
                    </div>
                      
                    <div class="panel-body">
                         <div class="dx-viewport demo-container">
                            <div id="gv_invoiceitem"></div>
                             <div class="option">
                                    <div id="autoExpand"></div>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        </div>
   
    <div class="modal fade" id="dialogBox_Detail_Form" role="dialog" tabindex="-1" aria-labelledby="demo-default-modal" aria-hidden="true">
        <div class="modal-dialog ">
            <div class="modal-content">

                <!--Modal header-->
                <div class="modal-header">
                    <button type="button" class="close" data-dismiss="modal"><i class="pci-cross pci-circle"></i></button>
                    <h4 class="modal-title" data-translate="">Invoice Item - Detail Information</h4>
                </div>

                <!--Modal body-->
                <div class="modal-body">
                    <form class="form-horizontal">
                        <div class="form-group">

                            <label for="tb_location" class="col-md-2 control-label" >
                                <span data-translate="">Item</span>
                            </label>
                              <div class="col-md-6" id="the_form_item">
                              <div id="lookup_item"></div>
                             <input type="text" id="hf_item_id" />
                                  </div>
                        </div>
                       
                        <div class="form-group">
                            <label for="tb_location" class="col-md-2 control-label">
                                <span data-translate="">Unit</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_unit" placeholder="Enter Unit" style="text-align: right;">
                            </div>
                            <label for="tb_location" class="col-md-2 control-label" style="text-align: right;">
                                <span data-translate="">Price</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_price" placeholder="Enter Price" style="text-align: right;">
                            </div>
                        </div>
                               <div class="form-group">
                            <label for="tb_location" class="col-md-2 control-label">
                                <span data-translate="">Qty</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_qty" placeholder="Enter Qty" style="text-align: right;">
                            </div>
                            <label for="tb_location" class="col-md-2 control-label" style="text-align: right;">
                                <span data-translate="">Qty FOC</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_qty_foc" placeholder="Enter Qty FOC" style="text-align: right;">
                            </div>
                        </div>  
                        <div class="form-group">
                              <label for="tb_location" class="col-md-2 control-label" style="text-align: right;">
                                <span data-translate="">ဝန်ဆောင်ခ</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_item_service_amt" placeholder="Enter Service" style="text-align: right;">
                            </div>
                            <label for="tb_location" class="col-md-2 control-label" style="text-align: right;">
                                <span data-translate="">Cost</span>
                            </label>
                            <div class="col-md-4">
                                <input type="number" min="0" onkeypress="return event.charCode >= 48" class="form-control" id="tb_cost" placeholder="Enter Cost" style="text-align: right;" readonly="true">
                            </div>
                        </div>
                 
                                <div class="form-group">
                                <label for="tb_name" class="col-md-2 control-label" data-translate="">Remark</label>
                              <div class="col-md-10">
                                 <textarea class="form-control" rows="3" placeholder="Enter Remark" id="tb_item_remark"></textarea>
                             </div>
                            </div>
             
                    </form>
                </div>
                <!--Modal footer-->
                <div class="modal-footer">
                    <button class="btn btn-primary  btn-rounded  btn-labeled" type="button" onclick="add_invoice_item();  return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
                    <button class="btn btn-danger  btn-rounded btn-labeled" type="button" onclick="DeleteItemRecordConfirmation(); return false;">
                        <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
                    <button class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="add_new_invoice_item(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
                    <button data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>


                </div>
            </div>
        </div>
    </div>

  
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_SaleInvoiceDetail.min.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">

        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research" onclick="do_single_search();return false;">Search</button>
                    </span>
                </div>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>

            </div>
        </div>
        <div class="row">
            <div class="col-md-12">

                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="">Data History</span></button>
            </div>
        </div>
    </div>
</asp:Content>
