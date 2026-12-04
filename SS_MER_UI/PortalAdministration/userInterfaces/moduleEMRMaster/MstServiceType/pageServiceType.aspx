<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageServiceType.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.MstServiceType.pageServiceType" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        input[type="time"]::-webkit-clear-button {
            display: none;
        }

        .btnAvsearch {
            width: 75px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        div#page-content2 {
            margin-left: -10px;
        }

        div#tab-content {
            margin-left: 10px;
            padding-right: 0px;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
        }

        .dx-button .dx-button-content {
            padding: 0px !important;
        }
        .row {
    margin: 8px -10px;
}
        .panel.left-btn-div {
    margin-top: 10px;
}
        .dx-button-content {
    height: 33px;
}
 
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Master </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="service_types">Service Types</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">ServiceType code</a></li>
    <li class="BredCrud" style="display:none;" id="tb_sertype_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_sertype"  onclick="CopyToClipboard('tb_sertype');return false;"></a></li>

</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveServiceType_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newServiceType_Btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="closeUrl_Btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
   
</asp:Content>

<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
         
        <div class=" col-md-5">
            <div class="panel">
                <div class="panel-body" id="ServiceType_Form_Panel">
                    <form class="form-horizontal" id="ServiceType_Form_detail">
                        <input type="hidden" id="tb_id" value="" />

                        <div class="form-group ">
                            <label for="tb_name" class="col-md-3 control-label " data-translate="Service Type Name">Service Type <span style="color: red">&nbsp;*</span></label>
                            <div class="col-md-9">
                                <input type="text" class="form-control" id="tb_name" placeholder="Service Type Name" maxlength="100" data-parsley-required-message='Require Service Type Name' required>
                            </div>
                            <label for="tb_code" class="col-md-2 control-label" data-translate="Service Type Code" style="text-align: right; display: none;">Service Type Code</label>
                            <div class="col-md-4" style="display: none;">
                                <input type="text" tabindex="-1" class="form-control" id="tb_code" placeholder="Service Type Code" maxlength="50" readonly>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_service_price" class="col-md-3 control-label" data-translate="Price" style="padding: 0px;">Price</label>
                            <div class="col-md-9">
                                <input type="text" class="form-control" id="tb_service_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                            </div>
                            
                        </div>
                        <div class="form-group">
                        <div class="col-md-15" style="margin-left: 140px;">
                                                                    <input id="cb_is_show_voucher" class="magic-checkbox" type="checkbox">
                                                                    <label for="cb_is_show_voucher">Is Show In Voucher </label>
                                                                    </div>
                            </div>
                    </form>
                </div>
            </div>
            <div class="panel left-btn-div">


                <div class="panel-body">

                    <input type="hidden" id="tb_serive_person_id" value="" />
                    <form class="form-horizontal" id="Form_detail2">
                        <div class="form-group">
                            <label for="tb_item" class="col-md-3 control-label " data-translate="Item" style="padding: 0px;">Service Person<%--<span style="color: red">&nbsp;*</span>--%></label>
                            <div class="col-md-9 ">
                                <div class=" doctor_lookup" id="lookup_doctor"></div>
                                <input type="text" id="hf_doctor_id" style="display: none" required>
                            </div>

                        </div>


                        <div class="form-group">
                            <label for="tb_unit" class="col-md-3 control-label " data-translate="Unit" style="padding: 0px;">Price</label>
                            <div class="col-md-9 FixCol" id="the_itemgroup_form">

                                <input type="text" class="form-control" id="tb_price" style="text-align: right" onkeypress="return NumberExpressionWithoutSign(event.key)">
                            </div>

                        </div>

                        <div class="form-group">
                            <label for="tb_note" class="col-md-3 control-label FixCol"></label>
                            <div class="col-md-9 FixCol">
                                <small><span id="lbl_addon"></span></small>
                                <br />
                            </div>
                        </div>

                        <div class="row">
                            <ol id="mrItem_Btns" class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important;">
                                <li>
                                    <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_item_save" onclick="Save_ServicePeron();return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save</span></button>
                                </li>
                                <li>
                                    <button type="button" class="btn btn-info btn-block btn-labeled button-new" id="btn_item_new" onclick="NewServicePerson(); return false;"><i class="btn-label ion-plus-round"></i><span class="bold">New</span></button>
                                </li>
                                <%--                                                    <li>
                                                        <button class="btn btn-danger btn-block btn-labeled button-delete" type="button" id="btn_item_delete"><i class="btn-label ion-close"></i><span class="bold">Delete</span></button>
                                                    </li>--%>
                            </ol>
                        </div>
                    </form>
                </div>


            </div>




            <div class="panel left-btn-div">
                <div class="panel-body">


                    <div class="col-md-12 inner-gray-section">
                        <div class="panel panel-gray-section">

                            <div class="row">
                                <input type="hidden" id="tb_item_id" value="" />
                                <form class="form-horizontal" id="Form_detail3">
                                    <div class="form-group" style="display: none">
                                        <label for="hf_itemgroup_id" class="col-md-2 control-label" id="lbl_itemgroup">Category</label>
                                        <div class="col-md-10" id="the_itemgroup_form">
                                            <div class="station_lookup" id="lookup_itemGroup_name"></div>
                                            <input type="hidden" id="hf_itemgroup_id">
                                        </div>
                                    </div>
                                    <div class="form-group" style="display: none">
                                        <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name">Item Type</label>
                                        <div class="col-md-10">
                                            <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                            <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                        </div>
                                    </div>
                                    <div class="form-group">
                                        <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Item<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-10">
                                            <div id="lookup_item_no">
                                            </div>
                                            <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item ' style="display: none;" required>
                                        </div>
                                    </div>
                                    <div class="form-group" id="warning" style="display: none;">
                                        <div class="alert alert-warning" role="alert" id="note">
                                        </div>
                                    </div>
                                    <div class="form-group">
                                        <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Unit</label>
                                        <div class="col-md-4">
                                            <div id="lookup_itemunit"></div>
                                            <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;">
                                        </div>
                                        <ol class=" col-md-6 button-list" id="check_expire" style="display: none; margin-left: -20px;">
                                            <li>
                                                <button type="button" class="btn btn-dark btn-block btn-labeled" onclick="CheckExpireForm(); return false;" id="btn_item_expire"><i class="btn-label ion-checkmark"></i><span class="bold">Check Expire Data</span></button>
                                            </li>
                                        </ol>
                                    </div>

                                    <div class="form-group">
                                        <label for="tb_qty" class="col-md-2 control-label" data-translate="OrderNo">Qty</label>
                                        <div class="col-md-4">
                                            <div id="tb_qty"></div>
                                            <input type="hidden" id="hf_qty_id">
                                        </div>
                                        <label for="tb_balance" class="col-md-1 control-label" id="lbl_balance" style="color: red!important; text-align: center!important;">...</label>
                                        <label for="tb_def_qty" class="col-md-1 control-label" data-translate="qty">x</label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right: 5px; text-align: right;" readonly>
                                        </div>
                                    </div>
                                    <div class="form-group" style="display: block;">
                                        <label for="tb_total_qty" class="col-md-2 control-label" data-translate="qty">Total Qty</label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_total_qty" style="text-align: right" onchange="CalculateCost()" readonly>
                                        </div>
                                    </div>
                                    <div class="form-group">
                                        <label for="tb_price" class="col-md-2 control-label" data-translate="OrderNo">Price</label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_item_price" placeholder="Price" style="text-align: right" onkeyup="priceChange(this.value)" onkeypress="return NumberExpressionWithoutSign(event.key)">
                                        </div>
                                        <label for="tb_cost" class="col-md-2 control-label" data-translate="Cost">Cost</label>
                                        <div class="col-md-4">
                                            <input type="text" class="form-control" id="tb_cost" placeholder="Cost" style="text-align: right" tabindex="-1" readonly>
                                        </div>
                                    </div>





                                    <div class="form-group">
                                        <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                        <div class="col-md-10">
                                            <textarea class="form-control" rows="3" id="tb_remark" placeholder="Remark"></textarea>
                                        </div>
                                    </div>

                                </form>
                            </div>
                            <div class="row Item-btn-row">
                                <ol class="menucrumb col-md-12 button-list" style="text-align: right; padding: 0 !important;">
                                    <li>
                                        <button type="button" class="btn btn-success btn-block btn-labeled btn-save-item button-save" id="save_item" onclick="Save_order_item(); return false;"><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                    </li>
                                    <li>
                                        <button type="button" id="new_item" class="btn btn-info btn-block btn-labeled button-new" onclick="NewInvoiceItem(); return false;" style="width: 115px;"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

            </div>






        </div>
       
        <div class="panel col-md-7" style="height: 296px;" >
                  
                                <div class="panel-body">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div id="Item_Show_form">
                                                <span data-translate="_issuenote" class="modal-title">Service Person List (<span class="acceptCount">0</span>)</span>
                                                <div id="gv_service_person" style="margin-top:10px"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
       
     
                            
              
            <div class="col-md-7 panel">
          
                        <div class="panel-body">

                            <div style="min-height: 400px; max-height: 400px;">
                                <%--   <div id="_form">--%>
                                <%--   <div class="btn btn-success" style="cursor: pointer;"
                                                    onclick="NewOrderItem();return false;">
                                                    <i class="btn-label ion-plus-round"></i>
                                                </div>--%>
                                <%--                                                <span data-translate="_issuenote" class="modal-title">Invoice Item (<span class="acceptCount">0</span>)                                                </span>--%>
                                <div id="gv_clinicItem" style="min-height: 400px; max-height: 400px;"></div>
                                <%--</div>--%>
                            </div>
                        </div>


                    </div>

            
     </div>
   
     
           
 
     <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search" style="display: none">
        <div id="panel_list_background4"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="ItemNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-3" style="display: none">
                                    <input type="hidden" id="hf_itemgrouptype">
                                    <div id="lookup_itemgrouptype"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container">
                            <div id="gridContainer_ItemSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Search Panel--%>
     <%--   Start:: Doctor Search Panel--%>

    <div id="popup_doctor_search" style="display: none">
        <div id="panel_list_background5"></div>
        <div class="panel">

            <div class="panel-body" id="doctor_grid" style="display: none">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">

                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="Doctor">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_doctor_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button style="padding-right: 10px" type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_service_persons(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_doctor_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-2">
                                    <button style="padding-left: 10px" type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_doctor_clear_value(); return false;">Clear <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_doctorSearch"></div>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Doctor Search Panel--%>
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%=ResolveUrl("../../../plugins/Mobile-friend/alert.js") %>'></script>
    <%--<script src='<%= ResolveUrl("pageServiceType.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("pageServiceType.js")%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " id="btn_delete_record" type="button">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="btn_view_log">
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
