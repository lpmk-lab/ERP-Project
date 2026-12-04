<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMaterialRequestDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.MaterialRequest.pageMaterialRequestDetail" %>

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

       
        .dx-texteditor-buttons-container > .dx-button{
            padding:8px 0px!important;
        }
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="mr_list">Material Request List</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Material Request</a></li>
    <li class="BredCrud" style="display:none;" id="tb_mrnumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_mrnumber"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" id="saveMR_Btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" id="newMR_Btn"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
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
        <div class="row">
            <div class="col-md-4" style="margin-bottom:20px;">
                <div class="panel">
                <div class="panel-body" id="MR_Form_Panel">
                    <form class="form-horizontal" id="MR_Form_detail">
                        <input type="hidden" id="tb_id" value="" />
                        <div class="form-group">
                            <label for="dtp_mr_on" class="col-md-5 control-label">MR Date</label>
                            <div class="col-md-7">
                                <div class="date" id="dtp_mr_on" style="width: 100%"></div>
                            </div>                            
                        </div>
                        <div class="form-group">
                            <label for="hf_status" class="col-md-5 control-label" data-translate="" style="text-align: right">Status</label>
                            <div class="col-md-7">
                                <input type="hidden" id="hf_status">
                                <div id="lookup_status"></div>
                            </div>
                        </div>
                        <div class="form-group" style="display:none;">
                            <label for="tb_no" class="col-md-5 control-label" data-translate="ExpenseNo" style="text-align: right">Request No</label>
                            <div class="col-md-7">
                                <input type="text" class="form-control" id="tb_no" placeholder="Request No" readonly>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_code" class="col-md-5 control-label" data-translate="MR Type">MR Type </label>
                            <div class="col-md-7">
                                <input type="text" class="form-control" id="tb_MR_Type" placeholder="Request Type ">
                            </div>                            
                        </div>
                        <div class="form-group">
                            <label for="tb_request_by" class="col-md-5 control-label " id="lbl_request_by" style="text-align: right">Request By</label>
                            <div class="col-md-7">
                                <input type="text" class="form-control" id="tb_request_by" placeholder="Request By ">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_request_to" class="col-md-5 control-label " id="lbl_request_to" style="text-align: right">Request To</label>
                            <div class="col-md-7">
                                <input type="text" class="form-control" id="tb_request_to" placeholder="Request To ">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_location" class="col-md-5 control-label" id="lbl_location">Station<span style="color: red">&nbsp;*</span></label>
                            <div class="col-md-7">
                                <div id="textBox_station"></div>
                                <input type="text" id="hf_station_id" data-parsley-required-message='Please Fill Station ' style="display: none;" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_operator" class="col-md-5 control-label" id="lbl_approvedby" style="text-align: right;">Approved By</label>
                            <div class="col-md-7" id="the_a_form">
                                <div id="lookup_approvedby"></div>
                                <input type="text" id="hf_approvedby_id" data-parsley-required-message="Please Fill Approved By." style="display: none;">
                            </div>                            
                        </div>
                        <div class="form-group">
                            <label for="tb_operator" class="col-md-5 control-label" id="lbl_super_approvedby" style="text-align: right;padding-left:0px!important;">Super Approved By</label>
                            <div class="col-md-7" id="the_approve_form">
                                <div id="lookup_superApprovedby"></div>
                                <input type="text" id="hf_superApprovedby_id" data-parsley-required-message='Please Fill Super Approved By.' style="display: none;">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="tb_remark" class="col-md-5 control-label" data-translate="Note">Remark</label>
                            <div class="col-md-7">
                                <textarea class="form-control" rows="3" id="tb_remark" placeholder="Enter Remark"></textarea>
                            </div>
                        </div>
                        <div class="form-group">
                             <label for="tb_remark" class="col-md-5 control-label" data-translate="Note" style="text-align:right">Status Remark</label>
                            <div class="col-md-7">
                                <textarea class="form-control" rows="3" id="tb_sts_remark" placeholder="Enter Status Remark"></textarea>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            </div>
            <div class="col-md-8" style="margin-bottom:20px;">
                    <div class="panel">
                    <div class="panel-body">
                        <div class="row">
                            <div class="col-md-12">
                                <div id="Item_Show_form">
                                    <div id="gv_item"></div>
                                </div>
                            </div>
                        </div>
                        <div class="row gray-section">
                            <div class="col-md-12 inner-gray-section" id="MR_Item_Panal">
                                <div class="row" id="panel_list_background_New_order_Item">
                                    <div class="col-md-12">
                                        <div class="panel panel-gray-section">
                                            <div class="panel-body">
                                                <div class="row">
                                                    <input type="hidden" id="tb_item_id" value="" />
                                                     <input type="hidden" id="hf_itemgrouptype" value="" />
                                                    <form class="form-horizontal" id="MRItem_form">
                                                        <div class="form-group">
                                                            <label for="tb_no" class="col-md-2 control-label" data-translate="OrderNo">Product<span style="color: red">&nbsp;*</span></label>
                                                            <div class="col-md-10">
                                                                <div id="lookup_item_no"></div>
                                                                <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Product ' style="display: none;">
                                                            </div>
                                                        </div>
                                                        <div class="form-group" style="display:none;">
                                                            <label for="hf_generic_name_id" class="col-md-3 control-label" data-translate="lbl_generic_name" style="padding: 0px;">Grouping</label>
                                                            <div class="col-md-9">
                                                                <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;" data-parsley-required-message='Please Fill Grouping'>
                                                            </div>
                                                        </div>
                                                        <div class="form-group" id="warning" style="display: none;">
                                                            <div class="alert alert-warning" role="alert" id="note">
                                                            </div>
                                                        </div>
                                                        <div class="form-group">
                                                            <label for="tb_qty" class="col-md-2 control-label" data-translate="OrderNo">Qty<span style="color: red">&nbsp;*</span></label>
                                                            <div class="col-md-5">
                                                                <input type="text" class="form-control" id="tb_qty" data-parsley-required-message='Please Fill Qty ' required style="height:36px;">
                                                            </div>
                                                            <div class="col-md-5" id="the_itemgroup_form">
                                                                <div id="lookup_itemunit"></div>
                                                                <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;" data-parsley-required-message='Please Fill Item Unit'>
                                                            </div>
                                                        </div>
                                                        <input type="text" class="form-control" id="tb_iss_qty" style="display: none">
                                                        <input type="text" class="form-control" id="tb_total_qty" style="display: none">
                                                        <div class="form-group">
                                                            <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                                            <div class="col-md-10">
                                                                <textarea class="form-control" rows="3" id="tb_remark2" placeholder="Remark"></textarea>
                                                            </div>
                                                        </div>
                                                        
                                                    </form>
                                                </div>
                                                <div class="row">
                                                <ol class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important;">
                                                    <li>
                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save" id="btn_item_save"><i class="btn-label ion-checkmark"></i><span class="bold">Save</span></button>
                                                    </li>
                                                    <li>
                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new" style="width: 100%;" id="btn_item_new"><i class="btn-label ion-plus-round"></i><span class="bold">New</span></button>
                                                    </li>
                                                    <li>
                                                        <button class="btn btn-danger btn-block btn-labeled button-delete" type="button" style="display: block; width: 100%;" id="btn_item_delete"><i class="btn-label ion-close"></i><span class="bold">Delete</span></button>
                                                    </li>
                                                </ol>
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
        
    <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search" style="display: none">
        <div id="item_list_panel"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_ItemSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Search Panel--%>

    <%--   Start:: Station Search Panel--%>
    <div id="popup_station_search" style="display: none">
        <div id="station_list_panel"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_StationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>

    <%--   Start:: Item Generic Search Panel--%>
    <div id="popup_item_generic_search">
        <div id="generic_panel_list"></div>
        <div class="panel">
            <div class="panel-body" id="item_generic_grid">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_itemgenericSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Item Generic Search Panel--%>
</asp:Content>

<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%= ResolveUrl("pageMaterialRequestDetail.js")%>'></script>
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
