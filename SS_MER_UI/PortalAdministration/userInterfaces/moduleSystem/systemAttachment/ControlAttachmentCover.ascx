<%@ Control Language="C#" AutoEventWireup="true" CodeBehind="ControlAttachmentCover.ascx.cs" Inherits="SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.systemAttachment.ControlAttachmentCover" %>
<style>
    .ug-gallery-wrapper.ug-theme-default {
        min-width: 310px !important;
    }

    .upload-btn button{
        margin:0px 2px;
    }

    .upload-btn {
        display: flex;
        justify-content: center;
        flex-direction: row;
    }

    #div_attached_cover .ug-thumb-wrapper.ug-tile{
        width:90%!important;
    }

    #div_attached_cover .ug-thumbs-grid-inner{
        width:90%!important;
        height:100%!important;
    }

    #div_attached_cover .ug-thumbs-grid {
        display: flex;
        justify-content: center;
    }
</style>
<div class="col-md-12" style="border:1px solid silver; border-radius:10px; margin-left:-5px;padding:20px; min-height:100px;">
    <div id="div_cover_template" style="display:none">
        <a href="[ImageID1]"  imageid="[ ImageURLID1 ]"  >
			<img alt=""
					src="[ImageURL1]"
					data-image="[ImageURL1]"
					data-description=""
					style="display:none" />
		</a>
    </div>
	<div class="panel">
		<div id="div_attached_cover" style="display:none;text-align:left; "> </div>
	</div>
    <div class="panel upload-btn">
        <button class="btn btn-success  btn-labeled"  " type="button" onclick="UploadCoverPhoto();return false;" style="width:105px;">
            <i class="btn-label demo-pli-file-word"></i><span class="bold" style="font-size:16px;">Upload</span>
        </button>
        <button class="btn btn-info  btn-labeled"  " type="button" onclick="RefreshCoverPhoto();return false;" style="width:105px;">
            <i class="btn-label ion-refresh"></i><span class="bold" style="font-size:16px;">Refresh</span>
        </button>
    </div>
</div>
 <div class="modal fade zawgi-font" id="div_upload_panel" tabindex="-1" role="dialog" aria-hidden="true" style="display: none;">
    <div class="modal-dialog modal-md" style="border: 1px solid silver;">
        <div class="modal-content">
            <div class="modal-header text-center">
                <h4 class="modal-title">Please upload your file</h4>
            </div>
            <div class="modal-body" style="text-align: center;">
                <p id="confirmation_message2" class="messagbox-font"></p>
                <iframe id="iframe_cover_upload" style="height:350px;width:100%" src=""></iframe>
            </div>
            <div class="modal-footer"> 
                <button type="button" class="btn btn-primary  btn-rounded  btn-labeled"  onclick="LoadCoverPhoto();return false;" data-dismiss="modal"><i class="btn-label ion-checkmark"></i>Close</button>
            </div>
        </div>
    </div>
</div>

<%--<div class="col-md-12">
     <label id="label2">Company Cover</label>
</div>

 <div class="col-md-12" style="border:1px solid silver; border-radius:10px; margin-left:-5px;padding:20px; min-height:100px;">
            <div class="panel" style="margin:10px;">
       <button class="btn btn-success  btn-labeled"  " type="button" onclick="UploadAttachment2();return false;" id="attachment_box_action2">
        <i class="btn-label demo-pli-file-word"></i><span class="bold">Upload</span></button>
     <button class="btn btn-info  "  " type="button" onclick="AttachmentRefresh2();return false;">
         <i class="btn-label ion-refresh"></i></button>
                </div>
        
       
                    <div id="div_small_image_template2" style="display:none">
                
                            <a href="[ImageID2]"  imageid="[ ImageURLID2 ]"  >
                                 
					                    <img alt=""
					                         src="[ImageURL2]"
					                         data-image="[ImageURL2]"
					                         data-description=""
					                         style="display:none" />
                                       
					                </a>
                    </div>
					    <div class="panel">
					         
					            <div id="div_attached_small_images2" style="display:none;text-align:left; "> 
					            </div>
					     
					    </div> 
                

    </div>


<div>

</div>

 <div class="modal fade zawgi-font" id="div_upload2" tabindex="-1" role="dialog" aria-hidden="true" style="display: none;">
        <div class="modal-dialog modal-md" style="border: 1px solid silver;">
            <div class="modal-content">
                <div class="modal-header text-center">
                    <h4 class="modal-title">Please upload your file</h4>

                </div>
                <div class="modal-body" style="text-align: center;">
                    <p id="confirmation_message" class="messagbox-font"></p>
                    <iframe id="iframe_upload2" style="height:350px;width:100%" src="">

                    </iframe>
                </div>
                <div class="modal-footer"> 
                     
                    <button type="button" class="btn btn-primary  btn-rounded  btn-labeled"  onclick="Load_Attachment2();return false;" data-dismiss="modal"><i class="btn-label ion-checkmark"></i>Close</button>

                </div>
            </div>
        </div>
    </div>--%>

<script src='<%= ResolveUrl("../../../js/jquery.min.js")%>'></script>
<link href='<%=ResolveUrl("../../../plugins/image-picker/image-picker.css")%>' rel="stylesheet">
<script src='<%=ResolveUrl("../../../plugins/image-picker/image-picker.js")%>'></script>
<link href='<%=ResolveUrl("../../../plugins/unitegallery/css/unitegallery.min.css")%>' rel="stylesheet">
<script src='<%=ResolveUrl("../../../plugins/unitegallery/js/unitegallery.min.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/unitegallery/themes/tilesgrid/ug-theme-tilesgrid.js")%>'></script>
 
