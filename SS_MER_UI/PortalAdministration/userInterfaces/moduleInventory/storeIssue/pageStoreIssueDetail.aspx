<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStoreIssueDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.storeIssue.pageStoreIssueDetail" %>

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

        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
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
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="issue_list">Issue List </a></li>
    <li  class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Issue Detail Form </a></li>
    <li class="BredCrud" style="display:none;" id="tb_isuNo_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_isuNo"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button"  id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" id="closeUrl_btn"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
        </li>
    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
   
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="row">
            <div class="col-md-4">
                  <div class="panel">           
                <div class="tabs-container" id="tab-main">                  
                    <div class="panel-body" id="storeIssue_panel">
                        <form class="form-horizontal" id="StoreIssue_Form">
                            <input type="hidden" id="tb_id" value="" />
                            <div class="form-group">
                            </div>
                            <div class="form-group" style="display:none;">
                                <label for="tb_no" class="col-md-5 control-label" data-translate="IssueNo">Issue No</label>
                                <div class="col-md-7">
                                    <input type="text" class="form-control" id="tb_no" placeholder="Issue No" readonly>
                                </div>                            
                            </div>
                             <div class="form-group">
                                <label for="dtp_issue_on" class="col-md-5 control-label" style="text-align: right">Issue On</label>
                                <div class="col-md-7">
                                    <div class="date" id="dtp_issue_on" style="width: 100%"></div>
                                </div>
                             </div>
                              <div class="form-group">                              
                                <label for="tb_mr_no" class="col-md-5 control-label" data-translate="MRNo" style="text-align: left">MR No</label>
                                <div class="col-md-7">
                                        <input type="hidden" class="form-control" id="tb_mr_id" ">
                                    <input type="text" class="form-control" id="tb_mr_no" placeholder="MR No" readonly>
                                </div>                                 
                            </div>
                            <div class="form-group">
                                <label for="tb_location" class="col-md-5 control-label Tools_Label" style="text-align: right" id="lbl_station">Station<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="textBox_station"> </div>
                                    <input type="text" id="hf_station_id" data-parsley-required-message='Please Fill Station ' style="display: none;" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_location" class="col-md-5 control-label " id="lbl_location">Location<span style="color: red">&nbsp;*</span></label>
                                <div class="col-md-7">
                                    <div id="textBox_location">
                                    </div>
                                    <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_issue_by" class="col-md-5 control-label Tools_Label" id="lbl_issue_by" style="text-align: right">Issue By</label>
                                <div class="col-md-7" id="the_issue_by_form">
                                    <div id="lookup_issue_by"></div>
                                    <input type="text" id="hf_issue_by_id" data-parsley-required-message='Please Fill issues by ' style="display: none;" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <div id="div_issue_by_control_popup" style="display: none;">
                                    <div class="btn-group ">
                                        <button class="btn btn-primary" onclick="GoUserDetail();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                        <button class="btn btn-success"  onclick="Load_User_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                    </div>
                                </div>
                                 <label for="lookup_status" class="col-md-5 control-label" data-translate="">Status</label>
                                <div class="col-md-7">
                                    <div id="lookup_status"></div>
                                    <input type="text" id="hf_status_id"data-parsley-required-message='Please Fill status ' style="display: none;" required>
                                </div> 
                            </div>
                            <div class="form-group">
                                <label for="tb_remark" class="col-md-5 control-label" data-translate="Remark">Remark</label>
                                <div class="col-md-7">
                                    <textarea class="form-control" rows="1" id="tb_remark" placeholder="Enter Remark"></textarea>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            </div>
            <div class="col-md-8">
                <div class="pannel">
                    <div id="tab-content" class="col-md-12">
                        <div id="tab_body" class="tab-pane fade active in">
                            <div class="row" id="panel_list_backgroundD">
                                <div class="col-md-12">
                                      <div class="panel">
                                        <div class="panel-body">
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div id="Item_Show_form">
                                                        <div class="dx-viewport demo-container">
                                                            <div id="StockIssueItem_gridContainer"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row gray-section">
                                                <div id="page-content2" class="col-md-12 inner-gray-section">
                                                    <div class="tab-content">
                                                        <div id="tab_body-new_order_item" class="tab-pane fade active in">
                                                            <div class="row" id="panel_list_background_New_order_Item">
                                                                <div class="col-md-12">
                                                                    <div class="panel panel-gray-section">
                                                                        <div class="panel-body">
                                                                            <div class="row">
                                                                                <input type="hidden" id="tb_issueItem_id" value="" />
                                                                                <form class="form-horizontal" id="issueItem_Form">                                                
                                                                                    <div class="form-group">
                                                                                        <label for="tb_item" class="col-md-2 control-label" data-translate="Item" style="padding: 0px;">Product<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-10">
                                                                                            <div id="lookup_item_no">
                                                                                            </div>
                                                                                            <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Product Name ' style="display: none;" required>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div class="form-group" style="display:none;">
                                                                                        <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name" style="padding: 0px;">Generic</label>
                                                                                        <div class="col-md-10">
                                                                                            <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                                            <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;" data-parsley-required-message='Please Fill generic name'  required>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div class="form-group" id="warning" style="display: none;">
                                                                                        <div class="alert alert-warning" role="alert" id="note">
                                                                                        </div>
                                                                                    </div>

                                                                                    <div class="form-group">
                                                                                        <label for="tb_unit" class="col-md-2 control-label" data-translate="Unit" style="padding: 0px;">Unit<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-10" id="the_itemgroup_form">
                                                                                            <div id="lookup_itemunit"></div>
                                                                                            <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;" data-parsley-required-message='Please Fill item unit ' required>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div class="form-group">
                                                                                        <label for="tb_remained_qty" class="col-md-2 control-label" data-translate="qty" style="padding: 0px;">Remain</label>
                                                                                       <div class="col-md-4">
                                                                                            <input type="text" class="form-control" id="tb_remained_qty" style="text-align: right" readOnly>
                                                                                        </div>                                                    
                                                                                    </div>                                                                                                

                                                                                    <div class="form-group">
                                                                                        <label for="tb_issue_qty" class="col-md-2 control-label" data-translate="qty" style="padding: 0px;">Issue<span style="color: red">&nbsp;*</span></label>
                                                                                        <div class="col-md-4">
                                                                                                <div id="tb_issue_qty"></div>
                                                                                        <input type="text" id="hf_qty_id" data-parsley-required-message='Please Fill issues qty' required style="display:none;">
                                                                                        </div>
                                                                                           <label for="tb_def_qty" class="col-md-2 control-label" data-translate="qty" style="text-align:center!important;">x</label>
                                                                                         <div class="col-md-4">
                                                                                            <input type="text" class="form-control" id="tb_def_qty" placeholder="Default Qty" style="padding: 0px; padding-right:5px;text-align: right;" readonly>
                                                                                          </div>                                                 
                                                                                    </div>
                                                 
                                                                                <div class="form-group">
                                                                                    <label for="tb_total_issue" class="col-md-2 control-label" data-translate="qty" style="padding:0px;">Total</label>
                                                                                    <div class="col-md-4">
                                                                                        <input type="text" class="form-control" id="tb_total_issue" style="text-align: right"  readonly>
                                                                                    </div>                                                
                                                                                         <label for="tb_balance" class="col-md-2 control-label" id="lbl_balance" style="color: red!important;text-align:center!important;">...</label>
                                                                                </div>

                                                                                    <div class="form-group" style="display:none;">
                                                                                        <label for="tb_remark2" class="col-md-3 control-label" data-translate="remark" style="padding: 0px;">Remark</label>
                                                                                        <div class="col-md-9">
                                                                                            <textarea class="form-control" rows="3" id="tb_IssueItem_remark" placeholder="Remark"></textarea>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="form-group">
                                                                                        <label for="tb_note" class="col-md-3 control-label"></label>
                                                                                        <div class="col-md-9">
                                                                                            <small><span id="lbl_addon"></span></small>
                                                                                            <br />
                                                                                        </div>
                                                                                    </div>
                                                                                    
                                                                                </form>
                                                                            </div>
                                                                            <div class="row">
                                                                                <ol class="menucrumb col-md-12 button-list" style="text-align: right; padding: 0 !important;">
                                                                                    <li>
                                                                                        <button type="button" class="btn btn-success btn-block btn-labeled button-save"  id="save_item_btn"><i class="btn-label ion-checkmark"></i><span class="bold">Save</span></button>
                                                                                    </li>
                                                                                    <li>
                                                                                        <button type="button" class="btn btn-info btn-block btn-labeled button-new"  id="new_item_btn"><i class="btn-label ion-plus-round"></i><span class="bold">New</span></button>
                                                                                    </li>
                                                                                    <li>
                                                                                        <button type="button" class="btn btn-warning btn-block btn-labeled button-refresh"  style="display:none" id="refresh_item_btn"><i class="btn-label ion-refresh"></i><span class="bold">Refresh</span></button>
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
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

       <%--   Start:: Item Search Panel--%>
    <div id="popup_item_search" style="display: none">
        <div id="panel_list_background4"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row" style="display: none">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="ItemNo">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_search"></div>
                                </div>
                                <label for="hf_status" class="col-md-1 control-label" data-translate="" style="display: none">Category </label>
                                <div class="col-md-3" style="display:none">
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
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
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

      <%--   Start:: Item Generic Search Panel--%>

    <div id="popup_item_generic_search">
        <div id="panel_list_background3"></div>
        <div class="panel">
            <div class="panel-body" id="item_generic_grid" >
                <div class="row" style="display: none">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_item_group" class="col-md-1 control-label" data-translate="ItemGeneric">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_item_generic_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_item_generic_List(); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_item_generic_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_item_generic_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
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

    <%--   Start:: Location Search Panel--%>
    <div id="popup_location_search" style="display: none">
        <div id="location_list_panel"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_LocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End:: Location Search Panel--%>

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
    <%--   End:: Station Search Panel--%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <script src='<%= ResolveUrl("pageStoreIssueDetail.js")%>'></script>
</asp:Content>

<asp:Content ID="Content5" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">
        <div class="row">
            <div class="col-md-12">
                <div class="input-group mar-btm">
                    <input type="text" placeholder="Type here..." class="form-control" id="tb_single_search">
                    <span class="input-group-btn" style="padding-top: 1px;">
                        <button class="btn btn-primary" type="button" id="singleSearch_btn" >Search</button>
                    </span>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button"  id="delete_btn">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
        <div class="row">
            <div class="col-md-12">
                <button style="display: block; margin-top: 10px" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" id="viewLog_btn">
                    <i class="btn-label ion-clock"></i><span class="bold" data-translate="_delete">Data History</span></button>
            </div>
        </div>
    </div>
    
        <div class="form-group">
           <label for="tb_note" class="col-md-1 control-label"></label>
                 <div class="col-md-10">
                    <small><span id="lbl_created"></span></small>
                     <br />
                      <small><span id="lbl_modified"></span></small>
                      <br />
                 </div>
          </div>
</asp:Content>
