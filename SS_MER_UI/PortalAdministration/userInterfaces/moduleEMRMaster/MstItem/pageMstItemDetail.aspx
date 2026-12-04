<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstItemDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstItem.pageMstItemDetail" %>

<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>
<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachmentCover.ascx" TagPrefix="uc2" TagName="ControlAttachment1" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("~/PortalAdministration/plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        body {
            font-family: 'Pyidaungsu' !important;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#UserLog {
            padding-left: 18.2%;
            padding-top: 20px;
        }

        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
        }

        li.BredCrud {
            /*font-size: large;*/
            margin-right: -15px;
            margin-left: -10px;
        }

        label {
            /*font-size: 1.25vw!important;*/
            color: #000 !important;
            font-family: 'Pyidaungsu';
        }

        #panel_list_backgroundD .btn-success {
            margin-bottom: 10px !important;
        }

        .photo-upload-title {
            border-bottom: 1px solid #eee;
            margin-bottom: 15px;
            padding-bottom: 10px;
            font-size: 16px;
            font-weight: 700;
            font-family: 'Pyidaungsu';
        }

        .dx-header-row > td > .dx-datagrid-text-content {
            color: #000;
            vertical-align: middle !important;
            /*font-size:1.25vw;*/
            font-family: 'Pyidaungsu';
        }

        .dx-widget {
            color: #333;
            font-weight: 400;
            /*font-size: 1.25vw;*/
            font-family: 'Pyidaungsu';
            line-height: 1.35715;
        }

        .btn-labeled:not(.btn-block):not(.form-icon) {
            /*font-family: inherit;
            font-size: 1.25vw;*/
        }

        .mar-btm {
            margin-bottom: 15px;
            /*font-size: 1.25vw;*/
        }

        #btn_Research {
            /*font-size: 1.25vw;*/
            padding-top: 3px;
            margin-top: -1px;
        }

        .btnAvsearch {
            width: 87px;
            margin-left: 10px;
            /*margin-right: 10px;*/
            margin-bottom: 22px;
        }

        .btn.btn-danger.btn-block.btnAvsearch, .btn.btn-info.btn-block.btnAvsearch {
            /*font-size: 15px;*/
            margin-left: -20px;
        }

        .dx-toolbar .dx-toolbar-items-container {
            height: 46px;
            overflow: visible;
        }

        .form-control {
            height: 39px;
            /*font-size: 15px;*/
            border-radius: 3px;
            box-shadow: none;
            border: 1px solid rgba(0,0,0,.13);
            transition-duration: .5s;
        }

        .input-group .btn:not(.btn-lg):not(.btn-sm):not(.btn-xs) {
            max-height: 46px;
        }

        .form-horizontal .control-label {
            text-align: right !important;
        }

        .form-group {
            margin-bottom: 6px !important;
        }

        /*.parsley-errors-list{
            display:none!important;
        }*/

        .dx-layout-manager .dx-label-h-align .dx-field-item-label .dx-field-item-label-content {
            text-align: right !important;
        }

        .dx-button-has-icon .dx-button-content {
            padding: 8px 0px !important;
        }

        .dx-popup-content {
            padding: 0px !important;
        }

        .dx-popup-title.dx-toolbar .dx-button-has-icon .dx-button-content {
            padding: 0px !important;
        }
    </style>
</asp:Content>
<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="items">Items(Brand)</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Item(Brand) no</a></li>
    <li class="BredCrud" style="display: none;" id="tb_productno_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_productno"  onclick="CopyToClipboard('tb_productno');return false;"></a></li>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="new_btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="urlClose_btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <!--Nav tabs-->
        <!--Tabs Content-->
        <div class="tab-content">
            <div id="tab_body_1" class="tab-pane fade active in">
                <div class="row" id="panel_list_background">
                    <div class="col-md-12">
                        <div class="panel">
                            <div class="panel-body" style="padding-bottom: 0px;">
                                <div class="tabs-container" id="tab-main">
                                    <div class="panel-body">
                                        <form class="form-horizontal" id="Form_detail">
                                            <input type="hidden" id="tb_id" value="" />
                                            <div class="row">
                                                <div class="col-md-8">
                                                    <div class="form-group">
                                                        <label for="tb_itemno" class="col-md-2 control-label" data-translate="" style="display: none;">Item(Brand) No</label>
                                                        <div class="col-md-4" style="display: none;">
                                                            <input type="text" class="form-control" id="tb_itemno" placeholder="Item(Brand) No">
                                                        </div>
                                                        <label for="tb_name" class="col-md-3 control-label">Item(Brand) Name <span style="color: red">&nbsp;*</span></label>
                                                        <%--                                                <div class="col-md-1"></div>--%>
                                                        <div class="col-md-9">
                                                            <input type="text" class="form-control" id="tb_name" placeholder="Item(Brand) Name" data-parsley-required-message='Please Fill Item Name.' required>
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_manualcode" class="col-md-3 control-label">Item(Brand) Manual Code</label>
                                                        <%--                                                <div class="col-md-1"></div>--%>
                                                         <div class="col-md-9">
                                                            <input type="text" class="form-control" id="tb_manualcode" placeholder="Item(Brand) Manual Code">
                                                        </div>
                                                    </div>
                                                    <div class="form-group" style="display:none;">
                                                        <label for="hf_itemgroup_id" class="col-md-3 control-label" id="lbl_itemgroup">Generic</label>
                                                        <div class="col-md-9" id="the_itemgroup_form">
                                                            <div class="station_lookup" id="lookup_itemGroup_name"></div>
                                                            <input type="hidden" id="hf_itemgroup_id">
                                                        </div>
                                                        <div id="div_itemgroup_control_popup" style="display: none;">
                                                            <div class="btn-group ">
                                                                <%--      <button class="btn btn-primary" id="created_Info"><i class="ion-plus-round"></i>&nbsp;New</button>
                                                                    <button class="btn btn-success" id="modified_Info"><i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="hf_generic_name_id" class="col-md-3 control-label" id="lbl_generic_name">Catagory</label>
                                                        <div class="col-md-4" id="the_generic_name_form">
                                                            <div class="company_lookup" id="lookup_generic_name"></div>
                                                            <input type="hidden" id="hf_generic_name_id">
                                                        </div>
                                                        <label for="hf_brand_name_id" class="col-md-1 control-label" id="lbl_brand_name"style="display: none;">FDA</label>
                                                        <div class="col-md-4" id="the_brand_name_form" style="display: none;">
                                                            <div class="company_lookup" id="lookup_brand_name"></div>
                                                            <input type="hidden" id="hf_brand_name_id">
                                                        </div>
                                                    </div>

                                                    <div class="form-group">
                                                        <label for="tb_searchname" class="col-md-3 control-label">Searching Keys</label>
                                                        <div class="col-md-9">
                                                            <input type="text" class="form-control" id="tb_searchname" placeholder="Item(Brand) Search Name">
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_seq" class="col-md-3 control-label" data-translate="">Weight(Kg)</label>
                                                        <div class="col-md-4">
                                                            <input type="text" class="form-control" id="tb_seq" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                        </div>
                                                        <label for="tb_warning_qty" class="col-md-3 control-label" data-translate=" " style="text-align: right">Minimum Alert Qty</label>
                                                        <div class="col-md-2">
                                                            <input type="text" class="form-control" id="tb_warning_qty" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                        </div>
                                                    </div>
                                                    <div class="form-group" style="display:none">
                                                        <label for="hf_status" class="col-md-3 control-label" data-translate="">Status</label>
                                                        <div class="col-md-3">
                                                            <input type="hidden" id="hf_status">
                                                            <div id="lookup_status"></div>
                                                        </div>
                                                          <label for="hf_supplier_name_id" class="col-md-3 control-label" id="lbl_supplier_name">Supplier</label>
                                                        <div class="col-md-3" id="the_supplier_name_form">
                                                            <div class="company_lookup" id="lookup_supplier_name"></div>
                                                            <input type="hidden" id="hf_supplier_name_id">
                                                        </div>
                                                        <div class="col-md-1"></div>
                                                        <label for="tb_price" class="col-md-2 control-label" data-translate=" " style="text-align: right; display: none">Price Per Unit</label>
                                                        <div class="col-md-3" style="display: none">
                                                            <input type="text" class="form-control" id="tb_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-md-4">
                                                    <div class="photo-upload-title"><b>Cover Photo Upload:</b></div>
                                                    <div class="col-md-12 " style="margin-bottom: 25px;">
                                                        <uc2:ControlAttachment1 runat="server" ID="ControlAttachment1" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div class="form-group">
                                                        <label for="tb_remark" class="col-md-2 control-label" data-translate="">Item(Brand) Description </label>
                                                        <div class="col-md-10">
                                                            <textarea class="form-control" rows="2" id="tb_remark" placeholder="Item(Brand) Description"></textarea>
                                                        </div>
                                                    </div>
                                                    <div class="form-group">
                                                        <label for="tb_note" class="col-md-2 control-label" data-translate="AlertNote">Item(Brand) Caution</label>
                                                        <div class="col-md-10">
                                                            <textarea class="form-control" rows="2" placeholder="Enter Item(Brand) Caution" id="tb_note"></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="form-group">
                                                    <div class="col-md-2"></div>
                                                    <div class="col-md-2" style="margin-top: 10px;">
                                                        <input id="cb_is_Material" class="magic-checkbox" type="checkbox">
                                                        <label for="cb_is_Material">IsMaterial</label>
                                                    </div>
                                                     <div class="col-md-2" style="margin-top: 10px;">
                                                        <input id="cb_is_stockcount" class="magic-checkbox" type="checkbox">
                                                        <label for="cb_is_stockcount">Not Check Stock</label>
                                                    </div>      
                                                     <div class="col-md-2" style="margin-top: 10px;display:block" >
                                                        <input id="cb_is_checkExpire" class="magic-checkbox" type="checkbox">
                                                        <label for="cb_is_checkExpire">Check Expire</label>
                                                    </div>          
                                                    <div class="col-md-2" style="margin-top: 10px;" >
                                                        <input id="cb_is_luckdraw" class="magic-checkbox" type="checkbox">
                                                        <label for="cb_is_luckdraw">Luck Draw</label>
                                                    </div>                                             
                                                </div>
                                            </div>
                                    </div>
                                    </form>                                   
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="tab-content">
            <div id="tab_body" class="tab-pane fade active in">
                <div class="row" id="panel_list_backgroundD">
                    <div class="col-md-12">
                        <div class="panel" style="padding: 10px;">
                            <!--Panel heading-->
                            <%--<div class="panel-heading">
                            </div>--%>
                            <div class="panel-body">
                                <%--                                <input type="hidden" value="" id="UOMID"/>--%>
                                <div class="row">
                                    <div class="col-md-6">
                                        <div id="UOM_Show_form">
                                            <div class="btn btn-success" style="cursor: pointer;" id="addUOM_btn">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                            <span data-translate="_issuenote" class="modal-title">Unit (<span class="acceptCount">0</span>)                                               
                                            </span>
                                            <div id="gv_itemUom"></div>
                                        </div>
                                    </div>
                                            <div class="col-md-6">
                 <div id="doc_comment_show_form">
                     <div class="btn btn-success" style="cursor: pointer;" id="addConVer_btn">
                         <i class="btn-label ion-plus-round"></i>
                     </div>
                     <span data-translate="_issuenote" class="modal-title">Conversion (<span class="convertionCount">0</span>)                                               
                     </span>
                     <div id="gv_itemuom_conver"></div>
                 </div>
             </div>
                                </div>
                                <br />
                                <div class="row">
                       
                                         <div class="col-md-6">
         <div id="item_price_show_form">
             <div class="btn btn-success" style="cursor: pointer;"
                 onclick="addItemPrice();return false;">
                 <i class="btn-label ion-plus-round"></i>
             </div>
             <span data-translate="_issuenote" class="modal-title">Price (<span class="PriceCount">0</span>)                                               
             </span>
             <div id="gv_item_price"></div>
         </div>
     </div>
                                    <div class="col-md-6">
                                        <div id="UOM_barcode_Show_form">
                                            <div class="btn btn-success" style="cursor: pointer;" id="addBarCode_btn">
                                                <i class="btn-label ion-plus-round"></i>
                                            </div>
                                            <span data-translate="_issuenote" class="modal-title">Barcode (<span class="barcodeCount">0</span>)                                               
                                            </span>
                                            <div id="gv_itemuom_barcode"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="tab-content">
            <div class="tab-pane fade active in">
                <div class="row">
                    <div class="col-md-12">
                        <div class="panel" style="padding: 15px 10px;">
                            <fieldset>
                                <legend style="font-size: 16px; font-weight: 700; font-family: 'Pyidaungsu';">Gallery:</legend>
                                <div class="col-md-12 ">
                                    <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                </div>
                            </fieldset>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <%--   Start:: Brand Search Panel--%>
    <div id="popup_brand_search" style="display: none;">
        <div class="panel">
            <div class="panel-body">
                <div class="row" style="display: none;">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_item_brand_search" class="col-md-1 control-label">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_brand_search"></div>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-success btn-block" id="loadbrandList_btn">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-info btn-block" id="requestNewbrand_btn">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block" id="clearSelectedbrandName_btn">Clear Value <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_brandSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Brand Search Panel--%>

    <%--   Start:: Generic Search Panel--%>
    <div id="popup_generic_search" style="display: none;">
        <div class="panel">
            <div class="panel-body">
                <div class="row" style="display: none;">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_item_generic_search" class="col-md-1 control-label">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_generic_search"></div>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-success btn-block" id="loadgenericList_btn">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-info btn-block" id="requestNewGeneric_btn">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block" id="clearSelectedGenericName_btn">Clear Value <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_genericSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Generic Search Panel--%>
    <%--   Start:: Supplier Search Panel--%>
    <div id="popup_supplier_search" style="display: none;">
        <div class="panel">
            <div class="panel-body">
                <div class="row" style="display: none;">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_item_supplier_search" class="col-md-1 control-label">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_supplier_search"></div>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-success btn-block" id="loadsupplierList_btn">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-info btn-block" id="requestNewSupplier_btn">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block" id="clearSelectedSupplierName_btn">Clear Value <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_supplierSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Supplier Search Panel--%>
    <%--   Start:: Item Group Search Panel--%>
    <div id="popup_itemGroup_search" style="display: none;">
        <div class="panel">
            <div class="panel-body">
                <div class="row" style="display: none;">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_station_search" class="col-md-1 control-label">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_group_search"></div>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-success btn-block" id="loadStationList_btn">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-info btn-block" id="requestNewStation_btn">New <i class="ion-plus"></i></button>
                                  
                                </div>
                                <div class="col-md-2">
                                    <button type="button" class="btn btn-danger btn-block" id="clearSelectedStationName_btn">Clear Value <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_itemGroupSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Group Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachmentV2.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachmentCover.js")%>'></script>
    <script src='<%= ResolveUrl("pageMstItemDetail.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">
        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="btn_Research">Search</button>
                    </span>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="delete_btn">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="GoToLog();return false;">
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
