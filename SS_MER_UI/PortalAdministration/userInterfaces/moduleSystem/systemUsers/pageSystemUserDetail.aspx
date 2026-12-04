<%@ Page Title="" Language="C#" MasterPageFile="~/PortalAdministration/userInterfaces/moduleSystem/masterFiles/FullFrameMaster_HR.Master" AutoEventWireup="true" CodeBehind="pageSystemUserDetail.aspx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.systemUsers.pageSystemUserDetail" %>

<asp:Content ID="Content1" ContentPlaceHolderID="ContentPlaceHolder_CSS" runat="server">
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.common.css")%>' rel="stylesheet" />
    <link href='<%=ResolveUrl("../../../plugins/WidgetsGallery/css/dx.light.css")%>' rel="stylesheet" />
    <style>
        .customClass {
            height: 300px !important;
        }

        .dx-overlay-wrapper {
            z-index: 17000 !important;
        }

        @media (max-width: 767.98px) {
            .panel-body{
                margin-top:70px;
            }
        }
        
        /*for ipad*/
         @media only screen and (min-device-width: 481px) and (max-device-width: 1024px) and (orientation:portrait) {
                 .menucrumb{
                     padding-top:70px;
                     text-align:left;
                 }
                 .panel-body{
                     margin-top:37px;
                 }
            }

            @media only screen and (min-device-width: 481px) and (max-device-width: 1024px) and (orientation:landscape) {
                 .menucrumb{
                     padding-top:70px;
                     text-align:left;
                 }
                 .panel-body{
                     margin-top:37px;
                 }
            }
    </style>
</asp:Content>

<asp:Content ID="Content6" ContentPlaceHolderID="ContentPlaceHolder_TopLeftMenu" runat="server">
    <ol class="menucrumb">
        <li>
            <button style="display: none;" class="btn btn-success  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="SaveUser();return false;"><i class="btn-label ion-checkmark"></i><span class="bold" data-translate="_save">Save</span></button></li>
        <li>
            <button style="display: none;" class="btn  btn-dark   btn-rounded btn-labeled usercontrol_delete" type="button" onclick="DeleteRecordConfirmation();return false;">
                <i class="btn-label ion-trash-b"></i><span class="bold" data-translate="_delete">Delete</span></button></li>
        <li>
            <button style="display: none;" class="btn btn-dark  btn-rounded  btn-labeled usercontrol_create" type="button" onclick="LoadNew();return false;"><i class="btn-label ion-plus-round"></i><span class="bold" data-translate="_new">New</span></button></li>
        <li>
            <button style="display: block;" class="btn  btn-dark   btn-rounded  btn-labeled" type="button" onclick="RefreshItem();return false;"><i class="btn-label ion-refresh"></i><span class="bold" data-translate="_reflesh">Refresh</span></button></li>
        <li>
            <button style="display: block;" data-dismiss="modal" class="btn btn-dark  btn-rounded  btn-labeled" type="button" onclick="UrlClose();return false;"><i class="btn-label ion-close"></i><span class="bold" data-translate="_close">Close</span></button></li>

    </ol>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder_Header" runat="server">
    <!--Page Title-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <div id="page-title">
        <h1 class="page-header text-overflow">ဝန်ထမ်းများ</h1>
    </div>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End page title-->


    <!--Breadcrumb-->
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <ol class="breadcrumb">
        <li><a href="#"><i class="demo-pli-home"></i></a></li>
        <li>စနစ် စီမံခြင်</li>
        <li><a href="users">ဝန်ထမ်းများ</a></li>


    </ol>
    <!--~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~-->
    <!--End breadcrumb-->
</asp:Content>
<asp:Content ID="Content3" ContentPlaceHolderID="ContentPlaceHolder_Body" runat="server">
    <div id="page-content">
        <div class="panel">
            <div class="panel-body">

                <div class="modal-body">


                    <div class="col-md-12">
                        <form id="form" class="form-horizontal">
                            <input type="hidden" id="tb_id" value="" />

                            <div class="form-group">
                                <label for="tb_name" class="  col-md-2  control-label">အမည်</label>
                                <div class=" col-md-4">
                                    <input type="text" class="form-control" id="tb_name" placeholder="အမည်" data-parsley-required-message='အမည် ထည့်သွင်းပေးပါ။' required>
                                </div>

                                <label for="tb_code" class="col-md-2 control-label">ကုဒ်နံပါတ်</label>
                                <div class="col-md-4">
                                    <input type="text" class="form-control" id="tb_code" placeholder="ကုဒ်နံပါတ်"  data-parsley-required-message='ကုဒ်နံပါတ် ထည့်သွင်းပေးပါ။' required>
                                </div>

                            </div>
                            <div class="form-group">
                                <label for="tb_role" class="col-md-2 control-label">သုံးစွဲခွင့်</label>
                                <div class="col-md-4" id="tb_role_form">
                                     <div id="lookup_role"></div>
                                    <input type="text" id="tb_role_id" value=""  data-parsley-required-message='သုံးစွဲခွင့် ထည့်သွင်းပေးပါ။' required />
                                   
                                </div>


                                <label for="tb_staff_email" class="col-md-2 control-label">အီးမေး(လ်)</label>
                                <div class="col-md-4">
                                    <input type="email" class="form-control" id="tb_staff_email" name="email" autocomplete="off" placeholder="အီးမေး(လ်)"  data-parsley-required-message='အီးမေး(လ်) ထည့်သွင်းပေးပါ။' required>
                                </div>

                            </div>


      

                            <div id="pnl_password" class="form-group">
                                <label for="tb_password" class="col-md-2 control-label">လျှိုဝှက် နံပါတ်</label>
                                <div class="col-md-10">
                                    <input type="password" class="form-control" id="tb_password" autocomplete="off" placeholder="လျှိုဝှက် နံပါတ်" data-parsley-required-message='လျှိုဝှက် နံပါတ် ထည့်သွင်းပေးပါ။' required>
                                </div>
                            </div>

                            <div id="pnl_confirmpassword" class="form-group">
                                <label for="tb_confirm_password" class="col-md-2 control-label">Confirm Pasword</label>
                                <div class="col-md-10">
                                    <input type="password" class="form-control" id="tb_confirm_password" placeholder="Enter Confirm Password" data-parsley-equalto-message='လျှိုဝှက် နံပါတ် နှင့်တူညီရပါမည်။'  data-parsley-required-message='Confirm Password ထည့်သွင်းပေးပါ။'  data-parsley-equalto="#tb_password" required>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="lookup_department" class="col-md-2 control-label">ဌာန</label>
                                <div>
                                    <div class="col-md-4" id="tb_department_form">
                                        <div id="lookup_department"></div>
                                         <input type="text" id="tb_department_id" value=""  data-parsley-required-message='ဌာန ထည့်သွင်းပေးပါ။' required />
                                    </div>
                                </div>
                                <label for="lookup_position" class="col-md-2 control-label">ရာထူး</label>
                                <div class="col-md-4" id="tb_position_form">
                                    <div id="lookup_position"></div>
                                      <input type="text" id="tb_position_id" value="" data-parsley-required-message='ရာထူး ထည့်သွင်းပေးပါ။' required  />
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_contact_info" class="col-md-2 control-label">ဆက်သွယ်ရန်</label>
                                <div class="col-md-10">
                                    <textarea class="form-control" rows="3" placeholder="ဆက်သွယ်ရန်" id="tb_contact_info"></textarea>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="tb_note" class="col-md-2 control-label">မှတ်ချက်</label>
                                <div class="col-md-6">
                                    <textarea class="form-control" rows="7" placeholder="မှတ်ချက်" id="tb_note"></textarea>
                                </div>
                                <div class="col-md-4">


                                    <div class="col-md-12 ImageContainer" id="item_image_zone">

                                        <input type="hidden" id="tb_imageid" value="" />
                                        <input type="hidden" id="Ref_type" value="" />
                                        <div id="image_item" style="display: none;">
                                            <label class="col-md-12">လက်မှတ်တင်ရန်</label>
                                            <img id="bind_item_image_src" src='' style="width: 100%; height: 100%;" /><br />
                                            <br>
                                            <button id="btn_changeImage" class="btn btn-dark btn-icon btn-sm btn-rounded" onclick="changeItemImage();return false;"><i class="demo-psi-pen-5 icon-lg"></i>&nbsp; <span class="bold" data-translate="_edit">ပြင်ရန်</span></button>
                                            &nbsp &nbsp
                                                    <button id="btn_deleteImage" class="btn btn-dark btn-icon btn-sm btn-rounded " onclick="deleteImage();return false;"><i class="ion-close-circled icon-lg"></i>&nbsp;<span class="bold" data-translate="_delete">Delete</span></button>
                                        </div>
                                        <div id="Image_drop_zone" style="display: none;">
                                            <label class="col-md-12">လက်မှတ်တင်ရန်</label>
                                            <button id="btn_uploadImage" class="btn btn-dark btn-icon btn-sm btn-rounded" onclick="UploadItemImage1();return false;" style="padding-left: 3px;"><i class="ion-upload icon-lg"></i>&nbsp;<span class="bold" data-translate="_upload">ပုံတင်ရန်</span></button>
                                        </div>


                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="tb_note" class="col-md-2 control-label"></label>
                                <div class="col-md-4">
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
</asp:Content>
<asp:Content ID="Content4" ContentPlaceHolderID="ContentPlaceHolder_JS" runat="server">
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/jszip.min.js")%>'></script>
    <script src='<%=ResolveUrl("../../../plugins/WidgetsGallery/js/dx.all.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/backDetect/jquery.backDetect.js")%>'></script>
    <script src='<%= ResolveUrl("../../../plugins/easyautocomplete/jquery.easy-autocomplete.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemAttachment/ControlAttachment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemComment/controlComment.js")%>'></script>
    <script src='<%= ResolveUrl("../../moduleSystem/systemApproval/controlApproval.js")%>'></script>
      <script src='<%=ResolveUrl("../../../js/parsley.js") %>'></script>
    <script src='<%= ResolveUrl("pageSystemUserDetail.js")%>'></script>
</asp:Content>
