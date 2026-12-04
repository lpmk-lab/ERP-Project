<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleArmoOrdering/master/FullFrameMaster_ArmoOrdering.master" AutoEventWireup="true" CodeBehind="page_customerdetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleArmoOrdering.customer.page_customerdetail" %>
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
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveCustomer();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
      <%--<li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
          </li>--%>
        
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow" data-translate="_customer"><span class="iconify" data-icon="vaadin:clipboard-user" data-inline="false"></span>&nbsp;  Customer</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Ordering</a></li>
        <li><a href="customer_list">Customers </a></li>
        <li class="active">Customer Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="CustomerDetail"> Customer - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                  <div class="form-group">
                                     <label for="tb_name" class="col-md-2 control-label">Customer Code<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_code"  data-parsley-required-message='Require Customer Code' required>
                                    </div>

                                         <label for="hf_township_name" class="col-md-3 control-label Tools_Label" id="lbl_township" style="text-align:right"><mark>Township</mark><span style="color: red">&nbsp;*</span></label>
                                            <div class="col-md-3" id="the_itemGroup_from">
                                                <div id="lookup_township_name"></div>
                                                 <input type="text" id="hf_township_name" data-parsley-required-message='Choose Township.' required />
                                                  <div class="col-md-1">
                                            <div id="div_group_control_popup" style="display: none;">
                                                <div class="btn-group">
                                                    <button class="btn btn-primary" onclick="GoTownshipDetail(); return false;"><i class=" ion-plus-round">&nbsp;New</i></button>
                                                    <button class="btn btn-success" onclick="Load_Township_List();  return false;"><i class=" ion-refresh">&nbsp;Refresh</i></button>

                                                </div>
                                            </div>
                                        </div>
                              </div>
                                </div>

                                <div class="form-group">
                                    <label for="tb_name" class="col-md-2 control-label" >Customer Name<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_name"  data-parsley-required-message='Require Customer Name' required>
                                    </div>
                                    <label for="tb_nameEng" class="col-md-3 control-label" style="text-align:right">Customer Name(English)</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_nameEng" >
                                    </div>
                                </div>
                              
                                <div class="form-group">
                                    <label for="tb_township" class="col-md-2 control-label" data-translate="Phone No">Phone Number</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_phone" >
                                </div>
                                      <label for="tb_township" class="col-md-3 control-label" style="text-align:right">Email</label>
                                <div class="col-md-3">
                                    <input type="email" class="form-control" id="tb_email" >
                                </div>
                                </div>
                                  <div class="form-group">
                                    <label for="tb_note" class="col-md-2 control-label" data-translate="Address">Address</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_address" ></textarea>
                                    </div>
                                </div>
                               
                                 <div class="form-group">
                                    <label for="tb_description" class="col-md-2 control-label" data-translate="Description">Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_description"></textarea>
                                    </div>
                                </div>
                                 <div class="form-group" style="display:none">
                                    <label for="tb_note" class="col-md-2 control-label" data-translate="Note">Note</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_note" ></textarea>
                                    </div>
                                </div>
                               
                                <div class="form-group">
                             <label for="tb_description" class="col-md-2 control-label"></label>
                            <div class="col-md-4">
                                 <input id="cb_defaultcustomer" class="magic-checkbox" type="checkbox">
                                 <label for="cb_defaultcustomer">Default Customer</label>&nbsp
                            </div>
                           
                        </div>
                        <div class="form-group">
                                <label for="tb_note" class="col-md-2 control-label"></label>
                                <div class="col-md-9">
                                    <small data-translate="_createdby"><span ></span></small>
                                    <small><span  id="lbl_created"></span></small>
                                    <br />
                                      <small data-translate="_modifiedby"><span ></span></small>
                                    <small><span id="lbl_modified" ></span></small>
                                    <br />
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
   <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>

  
     <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("page_customerdetail.min.js")%>'></script>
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
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="">Data History</span></button>
                 </div>
            </div>
    </div> 
</asp:Content>
