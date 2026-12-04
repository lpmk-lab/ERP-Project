<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageLabResult.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.MouldOutSide.pageLabResult" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
         .btn-info:focus{
              background-color:#0d8cf3 !important
         }
.dx-toolbar-button:nth-of-type(1) span {  
    color: red;  
 
}  

.dx-toolbar-button:nth-of-type(2) span {  
    color: green;  
}     .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#page-content2 {
            padding-left: 1.8%;
            padding-right: 0px;
            padding-top: 1%;
        }


        #tb_prepaid input.dx-texteditor-input {
            text-align: right;
        }

        label#disper {
            text-align: center !important;
        }

        #tb_qty input.dx-texteditor-input {
            text-align: right;
        }

        #tb_Discount input.dx-texteditor-input {
            text-align: right;
        }

        #tb_disc input.dx-texteditor-input {
            text-align: right;
        }

        #tb_qty .parsley-errors-list {
            display: none;
        }

        #tb_Discount .parsley-errors-list {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
        }

        ol#Bu_Lnk {
            margin-top: 10px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 85px;
            border-radius: 14px;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.me_button.btn_go {
            width: 100px;
        }

        .btn_go {
            background: #0aa344;
            border-radius: 14px;
        }

        .alert-warning {
            color: #856404;
            background-color: #fff3cd;
            border-color: #ffeeba;
        }

        .alert {
            position: relative;
            padding: .75rem 1.25rem;
            margin-bottom: 1rem;
            border: 1px solid transparent;
            border-radius: .25rem;
        }
            button.btn.btn-info.btn-block.btn-labeled.button-new {
            width: auto;
        }

        button.btn.btn-success.btn-rounded.usercontrol_create.new_button {
            width: 98px;
            border-radius: 14px;
            font-size: 14px;
        }

        div#add_payemnt {
            margin-bottom: 5px;
        }

        #lookup_currency {
            padding: 0px;
            margin-left: -5px;
        }

        .dx-clear-button-area {
            display: none;
        }

        .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #0aa344;
            color: #fff;
        }

        .btn-primary, .label-primary, .badge-primary, .progress-bar-primary, .alert-primary, .bg-primary {
            background-color: #3255EF !important;
            color: #fff;
        }
           .button-list li {
            display: inline-block;
            padding-left: 0px;
            padding-top: 0px !important;
        }

        ol.col-md-6.button-list {
            height: 0px;
        }

        button#btn_item_expire {
            height: 36px;
            /* margin-top: -1px; */
        }

        .expire {
            margin-left: 30px;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Sale </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="lab_results">Lab Results </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Lab Result</a></li>
    <li class="BredCrud" style="display: none;" id="tb_invNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_invNo" onclick="CopyToClipboard('tb_invNo');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
      
       <li>
            <button style="display: block;" id="Print_invoice_Result" class="btn btn-primary  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="GoPageResult();return false;"><i class="btn-label ion-printer"></i><span class="bold" data-translate="_save">Print Invoice Result</span></button></li>

       <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="menucrumb" id="Bu_Lnk">
        <%--        <li>
            <button class="btn btn-success  btn-rounded  usercontrol_create new_button btn_go" type="button" onclick="GoPage();return false;">
            <span class="iconify" data-icon="uil:invoice" data-inline="false"></span>
            <br />
            <span class="bold" data-translate="_save">Print Invoice</span></button>
        </li>--%>
    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->

</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="row">
            <div class="col-md-4">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                    <label for="dtp_invoice_on" class="col-md-5 control-label">Invoice Date</label>
                                    <div class="col-md-7">
                                        <input type="text" class="form-control" id="Invoice_date" placeholder="Patient No" readonly>
                                    </div>
                                </div>
                                 
                               
                              
                                <div class="form-group">
                                    <label for="tb_customer" class="col-md-5 control-label " style="text-align: right" id="lbl_customer">Patient Name</label>
                                    <div class="col-md-7">
                                       <input type="text" class="form-control" id="patientName" placeholder="Patient No" readonly>
                                    </div>
                                </div>
                          
                                 
                              
                                   
                              
                                <div class="form-group">
                                    <label for="tb_doctor" class="col-md-5 control-label " style="text-align: right" id="lbl_doctor">Refer Doctor</label>
                                    <div class="col-md-7">
                                         <input type="text" class="form-control" id="referDoctor" placeholder="Refer Doctor" readonly>
                                    </div>
                                </div>
                                    
                              
                                <div class="form-group">
                                    <label for="tb_patient_age" class="col-md-5 control-label" data-translate="Patient age">Patient Age</label>
                                          <div class="col-md-7">
                                        <input type="text" class="form-control" id="tb_patient_age" tabindex="-1" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_inv_remark" class="col-md-5 control-label" data-translate="OrderNo">Remark</label>
                                    <div class="col-md-7">
                                        <textarea class="form-control" rows="3" id="tb_inv_remark" placeholder="Remark"></textarea>
                                    </div>
                                   
                                </div>
                               
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-8">
                <div class="tab-content">
                    <div id="tab_body-new_order_item" class="tab-pane fade active in">
                        <div class="row" id="panel_list_background_New_order_Item">
                            <div class="col-md-12">
                                <div class="panel">
                                    <div class="panel-body" id="item_grig">
                                        <div class="row">
                                            <div class="col-md-12">
                                                <div id="_form">
                                                    <%--   <div class="btn btn-success" style="cursor: pointer;"
                                                    onclick="NewOrderItem();return false;">
                                                    <i class="btn-label ion-plus-round"></i>
                                                </div>--%>
                                                    <%--                                                <span data-translate="_issuenote" class="modal-title">Invoice Item (<span class="acceptCount">0</span>)                                                </span>--%>
                                                    <div id="gv_item"></div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../js/parsley.js") %>'></script>
   <%-- <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <%--<script src='<%= ResolveUrl("page_EMRInvoiceDetail.js?v="+DateTime.Now)%>'></script>--%>
     <script src='<%= ResolveUrl("pageLabResult.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">

</asp:Content>
