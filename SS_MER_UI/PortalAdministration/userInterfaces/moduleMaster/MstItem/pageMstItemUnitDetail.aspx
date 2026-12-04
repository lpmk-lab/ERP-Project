<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Master.master" AutoEventWireup="true" CodeBehind="pageMstItemUnitDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleMaster.MstItem.pageMstItemUnitDetail" %>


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
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveItemUnit();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
        <li>
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
     <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;Item Unit</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Master</a></li>
        <li><a href="mst_items"> Item Units</a></li>
        <li class="active">Item Unit Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->

</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">
                <div class="panel">
                    <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="ItemUnitDetail"> Item Unit- Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />

                                 <div class="form-group">
                                    <div class="col-md-2 control-label ">
                                        <a href='' onclick="GoItemDetail();" class=" btn-link text-semibold">Item Name</a>
                                        <i class="btn-label ion-refresh btn-link" onclick="load_item_list();"></i>
                                    </div>
                                    <div class="col-md-3">
                                        <input type="hidden" id="hf_item_name" />
                                        <div id="lookup_item_name"></div>
                                    </div>
                                    <label for="tb_code" class="col-md-2 control-label" data-translate="ItemUnitCode"><mark>Item Unit Code</mark></label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_code" placeholder="ItemUnitCode" data-parsley-required-message='Require Code.' required>
                                    </div>
                                </div>


                                <div class="form-group">
                                    <label for="tb_qty" class="col-md-2 control-label" data-translate="Qty">Item Qty</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_qty" placeholder="Qty">
                                    </div>
                                      <label for="tb_price" class="col-md-2 control-label" data-translate="Price">Item Price</label>
                                    <div class="col-md-3">
                                        <input type="text" class="form-control" id="tb_price" placeholder="Price">
                                    </div>
                                </div>
                         
                             
                                 <div class="form-group">
                                       <label for="is_default" class="col-md-2 control-label" data-translate="DefaultUnit">Default Unit</label>
                                        <div class="col-md-3">
                                            <input type="checkbox" name="cb_is_default" id="is_default" class="magic-checkbox" checked />
                                            <label for="is_default">Default</label>
                                        </div>                                   
                                    </div>

                                  <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="Remark">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="2" id="tb_remark" ></textarea>
                                    </div>
                                </div>
                                 <div class="form-group">
                                    <label for="tb_des" class="col-md-2 control-label" data-translate="Description">Unit Description</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" id="tb_des" ></textarea>
                                    </div>
                                </div>
                               
                               
                         
                                <div class="form-group">
                                    <label for="tb_note" class="col-md-2 control-label"></label>
                                    <div class="col-md-9">
                                        <small><span id="lbl_created"></span></small>
                                        <br />
                                        <small><span id="lbl_modified"></span></small>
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
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
     <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%=ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js") %>'></script>
     <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageMstItemUnitDetail.min.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
     <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:10px;">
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

</asp:Content>
