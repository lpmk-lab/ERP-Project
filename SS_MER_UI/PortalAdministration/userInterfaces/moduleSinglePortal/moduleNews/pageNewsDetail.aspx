<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_Portal.master" AutoEventWireup="true" CodeBehind="pageNewsDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSinglePortal.moduleNews.pageNewsDetail" %>
<%@ Register Src="~/PortalAdministration/userInterfaces/moduleSystem/systemAttachment/ControlAttachment.ascx" TagPrefix="uc1" TagName="ControlAttachment" %>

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
            <button style="display: block;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveNews();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button>
        </li>
        <li>
            <button style="display: block;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        
            <%-- <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled " type="button" onclick="RefreshItem();return false;();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>--%>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>
    </ol>
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow"><i class="ion-ribbon-b"></i>&nbsp;News</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li><a href="#">Portal Module </a></li>
        <li><a href="news">News </a></li>
        <li class="active">News Form</li>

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
                            <h4 class="modal-title"><span data-translate="ProjectDetail">News - Detail Information</span></h4>
                        </div>
                        <%--  <h3><i class="ion-person-stalker">&nbsp;</i><span data-translate="">ရာထူးများ</span></h3>--%>
                        <!--Panel body-->
                        <div class="panel-body">
                            <form class="form-horizontal" id="Form_detail">
                                <input type="hidden" id="tb_id" value="" />
                                 <div class="form-group">
                                    <label for="tb_title" class="col-md-2 control-label" data-translate="NewsTitle">News Title</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" id="tb_title" rows="2" placeholder="News Title"></textarea>
                                    </div>
                                     
                                </div>
                               
                                
                               
                                
                                 <div class="form-group">
                                    <label for="tb_body" class="col-md-2 control-label" data-translate="">Body</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="7" placeholder="Enter your Body" id="tb_body"></textarea>
                                    </div>
                                </div>
                                 <div class="form-group">
                              
                                     <div class="col-md-2 control-label ">
                                       <mark> News Group Name</mark>
                                       
                                    </div>
                       
                                           <div class="col-md-4" id="newsgroup_form">

                                                <div id="lookup_news_gp_id"></div>
                                                <input type="text" id="hf_news_gp_id" value="" data-parsley-required-message='Required News Group Name' required />
                                            </div>
                        <div class="col-md-1">
                                         <div class="btn-group btn-group-xs">
                                            <button class="btn btn-success" onclick="Load_NewsGroupName_List(); return false;"><i class=" ion-refresh"></i></button>
                                            <button class="btn btn-success" onclick="GoNewsGroupName();  return false;"><i class="ion-plus-round"></i></button>

                                        </div>
                                </div>
                                     

                                     <label for="hf_status_id" class="col-md-1 control-label">Status</label>
                                    <div class="col-md-4">
                                        <input type="hidden" id="hf_status_id" value="" />
                                        <div id="lookup_status"></div>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="dt_date" class="col-md-2 control-label">Publish On</label>
                                    <div class="col-md-4">
                                        <div class="date" id="dt_date" style="width: 100%"></div>
                                    </div>
                                    
                                   
                                   <label for="tb_newsno" class="col-md-2 control-label" data-translate="CoverPhoto URL">News No</label>
                                    <div class="col-md-4">
                                        <input type="text" class="form-control" id="tb_newsno" placeholder="News No" readonly>
                                    </div>
                                   
                                    </div>
                                <div class="form-group">
                                   
                                   <label for="tb_coverphoto" class="col-md-2 control-label" data-translate="CoverPhoto URL">CoverPhoto URL</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_coverphoto" placeholder="CoverPhoto URL">
                                    </div>
                                    
                                    
                                </div>
                                <div class="form-group">
                                    <label for="tb_tag" class="col-md-2 control-label" data-translate="Tags">Tags</label>
                                    <div class="col-md-10">
                                        <input type="text" class="form-control" id="tb_tag" placeholder="Tags">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_info" class="col-md-2 control-label" data-translate="">Author Info</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="5" placeholder="Enter description" id="tb_info"></textarea>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label for="tb_remark" class="col-md-2 control-label" data-translate="">Remark</label>
                                    <div class="col-md-10">
                                        <textarea class="form-control" rows="3" placeholder="Enter your remark" id="tb_remark"></textarea>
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
                                <fieldset>
                                      <legend> Image Upload:</legend>
                                      <div class="col-md-offset-2 col-md-8 ">
                                            <h3 class="col-md-12">Image Upload</h3>
                                            <uc1:ControlAttachment runat="server" ID="ControlAttachment" />
                                        </div>
                                      <%-- Start Barcode Image--%>
                                      <div class="col-md-offset-2 col-md-8 ImageContainer" id="item_barcode_zone" style="margin-top:30px;">

                                            <input type="hidden" id="tb_imageid" value="" />
                                            <input type="hidden" id="Ref_type" value="" />
                                            <div id="barcode_item_image" style="display: none;">
                                                <h3 class="col-md-12">Barcode Uploade</h3>
                                                <img id="bind_item_image_src" src='' style="width: 70%; height:50%;" /><br />
                                                <br>
                                                <button id="btn_changeImage" class="btn btn-dark btn-icon btn-sm btn-rounded" onclick="changeItemImage();return false;"><i class="demo-psi-pen-5 icon-lg"></i>&nbsp; <span class="bold" data-translate="_edit">ပြင်ရန်</span></button>
                                                &nbsp &nbsp
                                                <button id="btn_deleteImage" class="btn btn-dark btn-icon btn-sm btn-rounded " onclick="deleteImage();return false;"><i class="ion-close-circled icon-lg"></i>&nbsp;<span class="bold" data-translate="_delete">ဖျက်ရန်</span></button>
                                            </div>
                                            <%--<div id="barcode_drop_zone">
                                                <label class="col-md-12">Barcode Uploade</label>
                                                <button id="btn_uploadImage" class="btn btn-dark btn-icon btn-sm btn-rounded" onclick="UploadBarcode();return false;" style="padding-left: 3px;"><i class="ion-upload icon-lg"></i>&nbsp;<span class="bold" data-translate="_upload">Upload</span></button>
                                            </div>--%>


                                      </div>
                                      <%-- End Barcode Image--%>
                                    </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>
<asp:Content ID="Content5" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
      
    <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>
   <script src="https://cdn.tiny.cloud/1/wddd4i1ythe90bowpg22shhk0yxjxiuwmg1ztyye0cxefq4t/tinymce/5/tinymce.min.js"></script>
    
    <script src='<%= ResolveUrl("pageNewsDetail.min.js")%>'></script>
</asp:Content>
<asp:Content ID="Content6" ContentPlaceHolderID="cph_slider_general_bar" runat="server">
    <div class="form-group" style="padding: 10px;">
        
        <div class="row">
        <div class="col-md-12">
            <div class="input-group mar-btm">
                <input type="text" placeholder="News No/Title/Group/Status" class="form-control" id="tb_single_search">
                <span class="input-group-btn" style="padding-top:1px;">
                    <button class="btn btn-primary" type="button" onclick="do_single_search();return false;">Search</button>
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
