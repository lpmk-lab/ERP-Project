<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="page_Mst_SupplierDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleMaster.MstStockInsupplier.page_Mst_SupplierDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
 <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.min.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.min.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/bootstrap-datepicker/bootstrap-datepicker.min.css")%>' rel="stylesheet" />
    <style>
   
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }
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
    <li><a href="stock_in_supplier">Suppliers</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Supplier code</a></li>
    <li class="BredCrud" style="display:none;" id="tb_supno_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_supno"  onclick="CopyToClipboard('tb_supno');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveSupplier();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



    <div id="page-content">
        <div class="panel">
            <div class="panel-body" id="panel_list_background">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                    <label for="dtp_start" class="col-md-2 control-label">Start Date</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dtp_start" style="width: 100%"></div>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" data-translate="Manufacturer Name">Supplier Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_name" placeholder="Suppliers Name" maxlength="30" data-parsley-required-message='Require Supplier Name' required>
                                    </div>
                                    <label for="tb_code" class="col-md-2 control-label" data-translate="Consignment Supplier Code" style="text-align: right; display: none;">Consignment Code</label>
                                    <div class="col-md-4" style="display: none;">
                                        <input type="text" class="form-control" id="tb_code" placeholder=" Consignment  Code" maxlength="50" readonly>
                                    </div>
                                </div>

                                <div class="form-group">

                                    <label for="tb_person" class="col-md-2 control-label" data-translate="Contact Person">Contact Person</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_person" placeholder="Contact Person" maxlength="50">
                                    </div>
                                    <label for="tb_mail" class="col-md-2 control-label" data-translate="Mail" style="text-align: right">Mail</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_mail" placeholder="Mail" maxlength="50" data-parsley-type="email" data-parsley-trigger="focusout">
                                    </div>
                                </div>


                                <div class="form-group">
                                    <label for="tb_info" class="col-md-2 control-label" data-translate="ContactInfo">Contact Info</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_info" placeholder="Contact Info" maxlength="300"></textarea>
                                    </div>
                                </div>


                                <div class="form-group">
                                    <label for="tb_source" class="col-md-2 control-label" data-translate="Source">Source</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_source" placeholder="Source" maxlength="300"></textarea>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_des" class="col-md-2 control-label" data-translate="Description">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_des" placeholder="Description" maxlength="300"></textarea>
                                    </div>
                                </div>

                                <div class="form-group" style="display: none;">
                                    <div class="col-md-2 control-label"></div>
                                    <div class="col-md-2" style="margin-top: 10px;">
                                        <input id="cb_is_checkConsignment" class="magic-checkbox" type="checkbox">
                                        <label for="cb_is_checkConsignment" style="margin-left: 6px;">Is Consignment Supplier?</label>
                                    </div>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
<script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
        <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_Mst_SupplierDetail.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">


    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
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
             <div class="col-md-12" >
                  
                <button style="display: block; margin-top:10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;" >
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
                 </div>
            </div>
    </div> 
      <div class="row">
        <div class="col-md-12">
            <label for="tb_note"></label>
            <div class="col-md-12">
                <small><span id="lbl_created"></span></small>
                <br />
                <small><span id="lbl_modified"></span></small>
            </div>
        </div>
    </div>
</asp:Content>