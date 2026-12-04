<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageStockExceptionDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleInventory.stockException.pageStockExceptionDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }
          
        button#btn_item_new {
    width: 100%;
}
        input[type="time"]::-webkit-clear-button {
            display: none;
        }

        #lookup_requestby .dx-lookup-field {
            color: #272929;
        }

        .btnAvsearch {
            width: 75px;
            /*margin-left: 10px;
            margin-right: 10px;*/
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        /*div#page-content2 {
            margin-left: -10px;
        }*/

        div#tab-content {
            /* margin-right: 9px; */
            /*margin-left: 10px;
            padding-right: 0px;*/
        }

        .control-label{
             padding-left:0 !important;
            padding-right:5px !important;
        }

        li.BredCrud {
            font-size: large;
            margin-right: -15px;
            margin-left: -10px;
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
                 button#new_item {
    width: 100%;
}
     
    </style>
</asp:Content>

<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="stock_exceptions">Stock Exceptions </a></li>
    <li  class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Stock Exception No</a></li>
    <li class="BredCrud" style="display:none;" id="tb_senumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_senumber" onclick="CopyToClipboard('tb_senumber');return false;"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveStockException();return false;" id="save_btn" ><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="GotoPage('portal/stock_exceptions');return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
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
                <div class="panel-body">
                    <div class="panel">
                        <div class="tabs-container" id="tab-main">
                            <!--Panel body-->
                            <div class="panel-body" id="panel_list_background" style="padding:0px;">
                                <form class="form-horizontal" id="Form_detail">
                                    <input type="hidden" id="tb_id" value="" />                               
                                    <div class="form-group" id="tb_exception_form" style="display:none;">
                                        <label for="hf_status" class="col-md-5 control-label" data-translate="" style="text-align: right;">Exception No.</label>
                                        <div class="col-md-7">
                                            <input type="text" class="form-control" id="tb_exception_no"  readonly>
                                        </div>                                    
                                    </div>
                                     <div class="form-group">                                    
                                        <label for="dtp_sec_on" class="col-md-5 control-label" style="text-align: right">Date</label>
                                        <div class="col-md-7">
                                            <div class="date" id="dtp_sec_on" style="width: 100%"></div>
                                        </div>                                     
                                    </div>
                                    <div class="form-group">
                                        <label for="hf_status" class="col-md-5 control-label" data-translate="" style="text-align: right">Status</label>
                                        <div class="col-md-7">
                                            <input type="hidden" id="hf_status" data-parsley-required-message='Please Fill Status ' style="display: none;" >
                                            <div id="lookup_status"></div>
                                        </div>
                                    </div>
                                        <div class="form-group">
                                        <label for="hf_status" class="col-md-5 control-label" data-translate="" style="text-align: right">Case Type<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div id="lookup_stock_exception_type"></div>
                                              <input type="text" id="hf_stock_exception_type" data-parsley-required-message='Please Fill Type' style="display: none;" required>
                                        </div>
                                     </div>
                                           <div class="form-group">
                                        <label for="tb_from_location" class="col-md-5 control-label" id="lbl_from_location" style="text-align: right">From Location<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div id="lookup_from_location">
                                            </div>
                                            <input type="text" id="hf_from_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;"  required>
                                        </div>
                                    </div>
                                        <div class="form-group" id="Div_supplier" >
                                        <label for="tb_supplier" class="col-md-5 control-label" id="lbl_stock_in_supplier">Supplier</label>
                                        <div class="col-md-7" id="the_supplier_form">
                                        <div id="lookup_supplier"></div>
                                         <input type="text" id="hf_supplier_id" style="display: none;" >
                                        </div>                                
                                             </div>
                                     <div class="form-group" style="display:none">>
                                         <label for="tb_to_location"  style="text-align: right" class="col-md-5 control-label" data-translate="To Location">To Location </label>
                                        <div class="col-md-7">
                                            <input type="text" class="form-control" id="tb_to_location" placeholder="To Location ">
                                        </div>                           
                                        <div class="col-md-3" style="display:none">
                                            <div id="lookup_to_location">
                                            </div>
                                            <input type="text" id="hf_to_location_id"  style="display: none;"  >
                                        </div>
                                     </div>
                                    <div class="form-group">
                                        <label for="dtp_mr_on" class="col-md-5 control-label" style="text-align: right">User<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                             <input type="text" class="form-control" id="tb_caseUser" placeholder="Exception case by user " data-parsley-required-message='Please Fill User Name ' required>
                                        </div>
                                    </div>
                                 
                             
                                     <div class="form-group" style="display:none">
                                        <label for="tb_from_station" class="col-md-5 control-label" id="lbl_from_station " style="text-align: right">From station</label>
                                        <div class="col-md-7">
                                            <div id="lookup_from_station">
                                            </div>
                                            <input type="text" id="hf_from_station_id" data-parsley-required-message='Please Fill station ' style="display: none;"  >
                                        </div>                                        
                                    </div>
                                      <div class="form-group" style="display:none">
                                        <label for="tb_to_station"  style="text-align: right" class="col-md-5 control-label" data-translate="To station">To station </label>
                                        <div class="col-md-7">
                                            <input type="text" class="form-control" id="tb_to_station" placeholder="To station ">
                                        </div>
                                        <div class="col-md-3" style="display:none">
                                            <div id="lookup_to_station">
                                            </div>
                                            <input type="text" id="hf_to_station_id" data-parsley-required-message='Please Fill station ' style="display: none;" >
                                        </div>
                                    </div>
                                      <div class="form-group" style="display:none">
                                        <label for="tb_request_by" class="col-md-5 control-label " id="lbl_request_by" style="text-align: right">Request By<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div id="lookup_requestby"></div>
                                            <input type="text" id="hf_requestby_id" data-parsley-required-message='Please Fill Request By ' style="display: none;" >
                                        </div>                                   
                                    </div>
                                  <div class="form-group" style="display:none">
                                         <label for="dtp_request_on" class="col-md-5 control-label" style="text-align: right">Request On<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div class="date" id="dtp_request_on" style="width: 100%"></div>
                                        </div>
                                    </div>
                                      <div class="form-group" style="display:none">
                                        <label for="tb_request_by" class="col-md-5 control-label " id="lbl_status_by" style="text-align: right">Status By<span style="color: red" id="status_by_validation_symbol">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div id="lookup_statusby"></div>
                                            <input type="text" id="hf_statusby_id" data-parsley-required-message='Please Fill Status By ' style="display: none;">
                                        </div>                                     
                                    </div>
                                   <div class="form-group" style="display:none">
                                        <label for="dtp_request_on" class="col-md-5 control-label" style="text-align: right">Status On<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                            <div class="date" id="dtp_status_on" style="width: 100%"></div>
                                        </div>
                                    </div>
                                    <div class="form-group" style="display:none">
                                        <label for="dtp_mr_on" class="col-md-5 control-label" style="text-align: right">Description<span style="color: red">&nbsp;*</span></label>
                                        <div class="col-md-7">
                                             <textarea  class="form-control" id="tb_caseDesp" placeholder="Description" data-parsley-required-message='Please Fill Description ' ></textarea>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
           </div>
           <div class="col-md-8">
                <div class="pannel">
                    <div class="row" style="margin-bottom:20px;">
                        <div id="tab-content" class="col-md-12">
                            <div id="tab_body" class="tab-pane fade active in">
                                <div class="row" id="panel_list_backgroundD">
                                    <div class="col-md-12">
                                        <div class="panel" >
                                            <div class="panel-body">
                                                <div class="row">
                                                    <div class="col-md-12">
                                                        <div id="Item_Show_form">
<%--                                                            <span data-translate="_issuenote" class="modal-title">Stock Exception Item (<span class="acceptCount" id="ExceptionItemCount">0</span>)                                                </span>
--%>
                                                            <div id="gv_item"></div>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="row gray-section">
                                                    <div id="page-content2" class="col-md-12 inner-gray-section">
                                                        <div class="tab-content">
                                                            <div id="tab_body-new_order_item" class="tab-pane fade active in">
                                                                <div class="row" id="Item">
                                                                    <div class="col-md-12">
                                                                        <div class="panel panel-gray-section">
                                                                            <div class="panel-body">
                                                                                <div class="row">
                                                                                    <input type="hidden" id="tb_exception_item_id" value="" />
                                                                                    <form class="form-horizontal" id="Item_Form_detail">
                                                                                        <div class="form-group">
                                                                                            <label for="tb_no" class="col-md-1 control-label" data-translate="OrderNo">Item <span style="color: red">&nbsp;*</span></label>
                                                                                            <div class="col-md-11">
                                                                                                <div id="lookup_item_no"></div>
                                                                                                <input type="text" id="hf_item_id" data-parsley-required-message='Please Fill Item ' style="display: none;" required>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="form-group" style="display:none;">
                                                                                            <label for="hf_generic_name_id" class="col-md-2 control-label" data-translate="lbl_generic_name" style="padding: 0px;">Grouping</label>
                                                                                            <div class="col-md-10">
                                                                                                <div class="itemgeneric_lookup" id="lookup_generic_name"></div>
                                                                                                <input type="text" class="form-control" id="hf_generic_name_id" style="display: none;">
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="form-group" id="warning" style="display: none;">
                                                                                            <div class="alert alert-warning" role="alert" id="note">
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="form-group">
                                                                                            <label for="tb_no" class="col-md-1 control-label" data-translate="OrderNo">Unit<span style="color: red">&nbsp;*</span></label>
                                                                                            <div class="col-md-2" id="the_itemgroup_form">
                                                                                                <div id="lookup_itemunit"></div>
                                                                                                <input type="text" class="form-control" id="hf_itemunit_id" style="display: none;" data-parsley-required-message='Please Fill unit ' required>
                                                                                            </div>
                           <%--                                                                 <ol class=" col-md-5 button-list" id="check_expire" style="display: block">
                                                                        <li>
                                                                            <button type="button" class="btn btn-dark btn-block btn-labeled" onclick="CheckExpireForm(); return false;" id="btn_item_expire"><i class="btn-label ion-checkmark"></i><span class="bold">Check Expire Data</span></button>
                                                                        </li>

                                                                    </ol>--%>
                                                                                              <label for="tb_qty" class="col-md-1 control-label" data-translate="OrderNo">Qty<span style="color: red">&nbsp;*</span></label>
                                                                                            <div class="col-md-2">
                                                                                                <input type="text" class="form-control numberonly" id="tb_qty"  value="0"  style="text-align:right;" onkeyup="Get_Total_Price()" data-parsley-required-message='Please Fill quantity ' required>
                                                                                            </div>
                                                                                             <label for="tb_qty" class="col-md-1 control-label" data-translate="OrderNo"  style="text-align:center;">x</label>
                                                                                              <div class="col-md-1">
                                                                                                <input type="text" class="form-control numberonly" id="tb_def_qty"  value="0"  style="text-align:right;" <%--onkeyup="Get_Total_Price()" --%> readonly>
                                                                                            </div>
                                                                                            <label for="tb_qty" class="col-md-1 control-label" data-translate="OrderNo"style="text-align:center;">=</label>
                                                                                           
                                                                                              <div class="col-md-2">
                                                                                                <input type="text" class="form-control numberonly" id="tb_total_qty"  value="0"  style="text-align:right;" <%--onkeyup="Get_Total_Price()" --%> readonly>
                                                                                            </div>
                                                                                              <label for="tb_balance" class="col-md-1 control-label" id="lbl_balance" style="color: red!important;text-align:center!important;">...</label>
                                                                                        </div>
                                                                               
                                                                                         <div class="form-group">
                                                                                            <label for="tb_price" class="col-md-1 control-label">Price</label>
                                                                                            <div class="col-md-5">
                                                                                                <input type="text" class="form-control numberonly" id="tb_price" value="0" style="text-align:right;" onkeyup="Get_Total_Price()" data-parsley-required-message='Please Fill  cost'  required>
                                                                                            </div>
                                                                                             <label for="tb_qty" class="col-md-1 control-label"  >Cost</label>
                                                                                            <div class="col-md-5">
                                                                                                <input type="text" class="form-control" id="tb_cost" value="0" style="text-align:right;"   tabindex="-1"  readonly >
                                                                                            </div>
                                                                                        </div>
                                                                                         <div class="form-group">
                                                                                              <div class="col-md-12">
                                    <div ID="demo-container" margin-top: 1%;">
                                        <div id="gridContainer_expireSearch"></div>
                                    </div>
                                </div>
                                                                                             </div>
                                                                                        <div class="form-group" style="display:none">
                                                                                            <label for="tb_remark" class="col-md-2 control-label" data-translate="OrderNo">Remark</label>
                                                                                            <div class="col-md-10">
                                                                                                <textarea class="form-control" rows="3" id="tb_item_remark"placeholder="Remark"></textarea>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="form-group" style="display:none;">
                                                                                            <div class="col-md-12">
                                                                                                <small><span id="lbl_item_created"></span></small>
                                                                                                <br />
                                                                                                <small><span id="lbl_item_modified"></span></small>
                                                                                                <br />
                                                                                            </div>
                                                                                        </div>                                                           
                                                                                    </form>
                                                                                </div>
                                                                                      <div class="form-group" style="display: none;">
                                                                    <label for="tb_item_expire" class="col-md-2 control-label" data-translate="OrderNo">Item Expire</label>
                                                                    <div class="col-md-10">
                                                                        <textarea class="form-control" rows="2" id="tb_item_expire" placeholder="Item Expire"></textarea>
                                                                    </div>
                                                                </div>
                                                                                <div class="row">
                                                                                    <ol class="menucrumb button-list col-md-12" style="text-align: right; padding: 0 !important;">
                                                                                        <li>
                                                                                            <button type="button" class="btn btn-success btn-block btn-labeled button-save" onclick="Save_stockException_item(); return false;" id="save_item" disabled><i class="btn-label ion-checkmark"></i><span class="bold">Save Item</span></button>
                                                                                        </li>
                                                                                        <li>
   
                                                                                            <button type="button" id="new_item" class="btn btn-info btn-block btn-labeled button-new" onclick="NewExceptionItem(); return false;" id="btn_item_new"><i class="btn-label ion-plus-round"></i><span class="bold">New Item</span></button>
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
    </div>

     <%--   Start::From Location Search Panel--%>
    <div id="popup_from_location_search" style="display: none">
        <div id="from_location_panel_list_background"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_fromLocation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_location_List('from_loc'); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_from_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_fromLlocation_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_FromLocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::From Location Search Panel--%>

    <%--   Start::To Location Search Panel--%>
    <div id="popup_to_location_search" style="display: none">
        <div id="to_location_panel_list_background"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_toLocation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_location_List('to_loc')return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_to_location_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_to_location_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_ToLocationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::To Location Search Panel--%>

    <%--   Start::From station Search Panel--%>
    <div id="popup_from_station_search" style="display: none">
        <div id="from_station_panel_list_background"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_fromstation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_station_List('from_station'); return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_from_station_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_fromLstation_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_FromstationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::From station Search Panel--%>

    <%--   Start::To station Search Panel--%>
    <div id="popup_to_station_search" style="display: none">
        <div id="to_station_panel_list_background"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                                <div class="col-md-3">
                                    <div class="form-control" id="tb_tostation_search"></div>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_station_List('to_station')return false;">Search <i class="ion-search"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_to_station_new(); return false;">New <i class="ion-plus"></i></button>
                                </div>
                                <div class="col-md-1">
                                    <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_to_station_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class=" demo-container" style="min-height: 300px;">
                            <div id="gridContainer_TostationSearch"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <%--   End::To station Search Panel--%>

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
            <div class="panel-body" id="item_generic_grid" style="display: none">
                <div class="row">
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
      <%--   Start:: Expire Form--%>
    <div id="popup_expire_form" style="display: none">
        <div id="panel_list_background_expire_from"></div>
        <div class="panel">
            <div class="panel-body">
                <div class="row">
                    <div class="col-md-12">
                        <form class="form-horizontal" onsubmit="return false;">
                            <div class="form-group">
                                <label for="tb_balance" class="col-md-5 control-label" id="lbl_error" style="color: red!important; text-align: left!important; margin-top: -3%;"></label>
                                <div class="col-md-12">
                                    <span class="col-md-4" style="font-size: 16px; font-weight: bold; margin-left: -10px;">Choose Expire Date</span>
                                    <div style="background-color: turquoise;">
                                        <input type="text" class="form-control col-md-1 " id="out_qty" style="border: none; width: 7%; padding: 0px; text-align: right; margin: 0px;" readonly />
                                        <input type="text" class="form-control col-md-1" id="total_qty" style="border: none; width: 7%; padding: 0px; text-align: left; margin: 0px;" readonly />
                                    </div>
                                    <div class="col-md-2"></div>
                                    <div class="col-md-2">
                                        <button type="button"  id="saveExpireBtn" class="btn btn-success btn-block btnAvsearch expire" onclick="SaveExpireData(); return false;">Save <i class="ion-checkmark"></i></button>
                                    </div>

                                    <div class="col-md-2">
                                        <button type="button" class="btn btn-danger btn-block btnAvsearch expire" onclick="search_expire_from_clear_value(); return false;">Cancel  <i class="ion-close"></i></button>
                                    </div>
                                </div>
                                <br />
                               
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    </div>
    <%--   End:: Expire --%>
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.min.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>
    <%--<script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <%--<script src='<%= ResolveUrl("pageStockExceptionDetail.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("pageStockExceptionDetail.js")%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;"id="delete_btn">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete this record</span></button>
            </div>
        </div>
          <br/>
                <div class="row">
            <div class="col-md-12">
                <button style="display: block;" id="backtoInitaial_invoice" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="ChangetoInitalStageConfirmation();return false;">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Reset this record</span></button>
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

