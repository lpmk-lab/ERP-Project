<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageLuckDrawCollectDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleBilling.LuckyDrawCollect.pageLuckDrawCollectDetail" %>
<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
   <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
   <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        @media (max-width: 767.98px) {
            .menucrumb {
                padding-top: 0;
            }
        }

        .modal-title {
            color: #000 !important;
        }

        .form-group {
            margin-bottom: 7px;
        }

        #page-content {
            padding: 10px 20px 0;
        }

        #page-content {
            padding: 10px 20px 0;
            /*font-size: 18px;*/
        }

        .panel.itemin {
            margin-top: 21px;
            background-color: #f7f7f7;
            margin-bottom: 8px;
        }

        .dx-widget {
            color: #333;
            font-weight: 400;
            /*font-size: 16px;*/
            line-height: 1.35715;
        }
          button#btn_item_new {
    width: 100%;
}
        .btnAvsearch {
            width: 81px;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }        

        #lookup_currency {
            padding: 0px;
            margin-left: -5px;
        }

        li.BredCrud {
            margin-right: -15px;
            margin-left: -10px;
        }

        label.col-md-1.control-label {
            padding-left: 25px;
        }

        .dx-texteditor.dx-editor-outlined {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
        }

        .form-control {
            height: 33px;
            border-radius: 3px;
            box-shadow: none;
            border: 1px solid rgba(0,0,0,.13);
            transition-duration: .5s;
        }

        #tb_qty input[type=text] {
            text-align: right;
        }

        .dx-texteditor-input {
            padding-top: 0px !important;
            padding-bottom: 0px !important;
        }
        #tb_qty .parsley-errors-list {
    display: none !important;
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
        .expire{
            margin-left: 15px;
        }
    </style>
</asp:Content>


<asp:Content ID="Content8" ContentPlaceHolderID="ContentPlaceTitle" runat="server">
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Inventory </a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="stockIns">Luck Collect List</a></li>
    <li class="BredCrud"><a href="#">> </a></li>
    <li><a href="#">Luck Collect No </a></li>
    <li class="BredCrud" style="display: none;" id="tb_sinumber_bredcrud"><a href="#">> </a></li>
    <li><a href="#" id="tb_sinumber" onclick="CopyToClipboard('tb_sinumber');return false;"></a></li>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveStockIn(false);return false;" id="save_btn"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button>
        </li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button>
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
                        <!--Panel body-->
                        <div class="panel-body" id="panel_list_background">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                <div class="form-group">
                                </div>
                                <div class="form-group">
                                    <label for="dtp_stockIn_on" class="col-md-4 control-label" style="text-align: right">In Date</label>
                                    <div class="col-md-8">
                                        <div class="date" id="dtp_stockIn_on" style="width: 100%"></div>
                                    </div>
                                </div>
                                <div class="form-group" style="display: none">
                                    <label for="tb_no" class="col-md-4 control-label" data-translate="StockInNo" style="text-align: right">In No</label>
                                    <div class="col-md-8">
                                        <input type="text" class="form-control" id="tb_no" placeholder="StockIn No" readonly>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="hf_status" class="col-md-4 control-label" data-translate="" style="text-align: right">Status</label>
                                    <div class="col-md-8">
                                        <input type="hidden" id="hf_status">
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_location" class="col-md-4 control-label " style="text-align: right">Location<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-8">
                                        <div id="lookup_location">
                                        </div>
                                        <input type="text" id="hf_location_id" data-parsley-required-message='Please Fill Location ' style="display: none;" required>
                                    </div>
                                </div>
                         <div class="form-group"  >
           <label for="hf_generic_name_id" class="col-md-4 control-label" id="lbl_generic_name">Catagory</label>
      <div class="col-md-8" id="the_generic_name_form">
          <div class="company_lookup" id="lookup_generic_name"></div>
          <input type="hidden" id="hf_generic_name_id">
      </div>
             <div id="div_itemgroup_control_popup" style="display: none;">
                 <div class="btn-group ">
                     <%--      <button class="btn btn-primary" id="created_Info"><i class="ion-plus-round"></i>&nbsp;New</button>
                         <button class="btn btn-success" id="modified_Info"><i class=" ion-refresh"></i>&nbsp;Refresh</button>--%>
                 </div>
             </div>
         </div>
                            <div class="form-group" >
                  <label for="tb_no" class="col-md-4 control-label" data-translate="StockInNo" style="text-align: right">Total</label>
                  <div class="col-md-8">
                      <input type="text" class="form-control" id="tb_Total" placeholder="Total" readonly>
                  </div>
              </div>
                       
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-8" style="margin-bottom: 20px;">
               
             
                     
                                    <div class="panel">
                                        <div class="panel-body">
                                         
                                                
                                                 
                                                        <div id="gv_item"></div>
                                              <div style="display:none"  id="gridContainerLuckDaw"></div>
                                            <br />
                                                       <div class="form-group">
                                                              <input type="hidden" id="hf_invitem">
               <label for="hf_status" class="col-md-2 control-label" data-translate="" style="text-align: right">Item Name</label>
               <div class="col-md-4">
                   <input type="hidden" id="hf_item">
                   <div id="lookup_item"></div>
               </div>
           </div>
                                            <div class="form-group">

    <label class="col-md-1 control-label" style="text-align:right">
        Qty
    </label>
    <div class="col-md-2">
        <input type="number"
               id="txt_qty"
               class="form-control"
               min="0"
               step="1"
               value="0">
    </div>

    <label class="col-md-1 control-label" style="text-align:right">
        FOC Qty
    </label>
    <div class="col-md-2">
        <input type="number"
               id="txt_foc_qty"
               class="form-control"
               min="0"
               step="1"
               value="0">
    </div>

</div>

<div class="form-group">

    <label class="col-md-4 control-label" style="text-align:right">
        Percentage
    </label>
    <div class="col-md-2">
        <input type="number"
               id="txt_percentage"
               class="form-control"
               min="0"
               max="100"
               step="0.01"
               value="0">
    </div>

    <label class="col-md-1 control-label" style="text-align:right">
        Per Amt
    </label>
    <div class="col-md-2">
        <input type="number"
               id="txt_percentage_amt"
               class="form-control"
               min="0"
               step="0.01"
               value="0">
    </div>

</div>
   <div class="form-group">
       <span class="col-md-5"></span>
       <div class="col-md-7">
           <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveStockInItem('GetData');return false;"><i class="btn-label ion-refresh" style="font-size: medium"></i><span class="bold" style="font-size: medium">Save Item</span></button>
       </div>
   </div>
                                                    </div>
                                                
                                
                                           
                                   
                                    </div>
                                </div>
                   
 
                    
                       <%--   Start:: Location Search Panel--%>
   <div id="popup_location_search"  >
       <div id="panel_list_background5"></div>
       <div class="panel">
           <div class="panel-body">
               <div class="row">
                   <div class="col-md-12">
                       <form class="form-horizontal" onsubmit="return false;">
                           <div class="form-group">
                               <label for="tb_no" class="col-md-1 control-label" data-translate="">Search</label>
                               <div class="col-md-3">
                                   <div class="form-control" id="tb_location_search"></div>
                               </div>
                               <div class="col-md-1">
                                   <button type="button" class="btn btn-success btn-block btnAvsearch" onclick="Load_search_location_List(); return false;">Search <i class="ion-search"></i></button>
                               </div>
                               <div class="col-md-1">
                                   <button type="button" class="btn btn-info btn-block btnAvsearch" onclick="search_location_new(); return false;">New <i class="ion-plus"></i></button>
                               </div>
                               <div class="col-md-1">
                                   <button type="button" class="btn btn-danger btn-block btnAvsearch" onclick="search_location_clear_value(); return false;">Clear  <i class="ion-close"></i></button>
                               </div>
                           </div>
                       </form>
                   </div>
               </div>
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
   <%-- <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>--%>
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <%--<script src='<%= ResolveUrl("page_EMRInvoiceDetail.js?v="+DateTime.Now)%>'></script>--%>
    <script src='<%= ResolveUrl("pageLuckDrawCollectDetail.js")%>'></script>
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
                <button style="display: block;" class="btn  btn-primary btn-block   btn-rounded btn-labeled " type="button" onclick="DeleteRecordConfirmation();return false;" id="delete_btn">
                    <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Cancel Vouchers</span></button>
            </div>
        </div>
            <br>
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
