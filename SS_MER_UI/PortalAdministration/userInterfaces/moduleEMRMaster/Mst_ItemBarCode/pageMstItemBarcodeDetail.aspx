<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleEMRMaster/master/FullFrameMaster_EMR.master" AutoEventWireup="true" CodeBehind="pageMstItemBarcodeDetail.aspx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleEMRMaster.Mst_ItemBarCode.pageMstItemBarcodeDetail" %>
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
        div#UserLog {
    padding-left: 18.2%;
    padding-top: 20px;
}
        h4.modal-title {
    padding: 10px;
}
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
      <ol class="menucrumb">
        <li>
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="Save_item_barcode();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
       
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
    <div id="page-title">
       <h1 class="page-header text-overflow"><span class="iconify" data-icon="icomoon-free:barcode" data-inline="false"></span>&nbsp;Item Barcode 
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">EMR</a></li>
        <li><a href="itembarcode">Item Barcode </a></li>
        <li class="active">Item Barcode Form</li>

    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->


</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">



      <div id="page-content">
        <div class="row" id="panel_list_background">

               <div class="col-md-12">

                <div class="panel  ">
                        <div class="tabs-container" id="tab-main">
                        <!--Panel heading-->
                        <div class="panel-heading">
                            <h4 class="modal-title"><span data-translate="">Item Barcode - Detail Information</span></h4>
                        </div>
                    <div class="panel-body">
                        <form class="form-horizontal" id="Form_detail">
                            <input type="hidden" id="tb_id" value="" />
                  <div  class="col-md-6 control-label">
                                    <div class="form-group">
                                     <label for="tb_township" class="col-md-4 control-label Tools_Label" id="lbl_item" >Item<span style="color: red">&nbsp;*</span></label>
                                    <div class="col-md-8" id="the_item">
                                        <div id="lookup_item"></div>
                                        <input type="text" class="form-control" id="hf_item_id"  style="display: none;"  data-parsley-required-message='Require Item  Name' required>
                                    </div>
                                    <div id="div_itemgroup_control_popup" style="display: none;">
                                        <div class="btn-group ">
                                            <button class="btn btn-primary" onclick="GoItem();  return false;"><i class="ion-plus-round"></i>&nbsp;New</button>
                                            <button class="btn btn-success" onclick="Load_Item_List(); return false;"><i class=" ion-refresh"></i>&nbsp;Refresh</button>
                                        </div>
                                    </div>
                                        </div>                 <div class="form-group">
                                
                                       <label for="tb_township" class="col-md-4 control-label " id="lbl_uom" >Uint<span style="color: red">&nbsp;*</span> </label>
                                    <div class="col-md-8" id="the_uom_form">
                                        <div id="lookup_uom"></div>
                                        <input type="text" class="form-control" id="hf_uom_id"  style="display: none;" data-parsley-required-message='Require Unit  Name' required >
                                    </div>
                               </div>
             
                           <div class="form-group">
                      <label for="hf_status" class="col-md-4 control-label" data-translate="">Status</label>
										<div class="col-md-8">
											<input type="hidden" id="hf_status">
											<div id="lookup_status"></div>                                       
										</div>  
                             </div>
                            <div class="form-group">
                      </div>
                       </div>

                            <div  class="col-md-6 control-label">
                                       <div class="form-group">
                                                      <input type="hidden" id="tb_item_barcode_id" value="" />
                            <label for="tb_barcode_no" class="col-md-4 control-label" style="text-align:right">
                                <span data-translate="">Barcode No<span style="color: red">&nbsp;*</span></span>
                            </label>
             
                            <div class="col-md-8">
                                 <input type="text"   class="form-control" id="tb_barcode_no" placeholder="Enter BarCode No"  data-parsley-required-message='Require Bar  Code' required>
                      </div>
                          </div>
                                <div class="form-group">
                                       <div  class="col-md-4 control-label">
                                           </div>
             <div  class="col-md-3 control-label">
                            <div id="demo" style="padding: 0px; overflow: auto; width: 242px;"></div>
              </div>

                        </div>
                                    </div>
                         
                            
                                

      
                           

                     
                       
                     
                                                    <div  class="col-md-12 control-label">
                                 <div class="form-group">                                  
                                    <label for="" class="col-md-2 control-label" data-translate="Remark"  >Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_remark" placeholder="Remark"></textarea>
                                    </div>
                                </div></div>
                 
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
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
     <script src='<%=ResolveUrl("../../../js/jquery-barcode.js") %>'></script>
    
  
    <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
  
    <%-- <script src='<%=ResolveUrl("../../../js/parsley.min.js") %>'></script>--%>
    <script src='<%= ResolveUrl("pageMstItemBarcodeDetail.js")%>'></script>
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
</asp:Content>
