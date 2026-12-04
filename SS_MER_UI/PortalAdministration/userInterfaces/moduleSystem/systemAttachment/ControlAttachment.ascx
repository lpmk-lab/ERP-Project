<%@ Control Language="C#" AutoEventWireup="true" CodeBehind="ControlAttachment.ascx.cs" Inherits=" SS_MER_UI.PortalAdministration.userInterfaces.moduleSystem.systemAttachment.ControlAttachment" %>
<div class="col-md-12" style="border:1px solid silver; border-radius:10px; margin-left:-5px;padding:20px; min-height:100px;">
    <div class="panel" style="margin:10px;">
       <button class="btn btn-success  btn-labeled"  " type="button" onclick="UploadGallery();return false;" style="width:105px;">
            <i class="btn-label demo-pli-file-word"></i><span class="bold" style="font-size:16px;">Upload</span>
       </button>
        <button class="btn btn-info  btn-labeled"  " type="button" onclick="RefreshGallery();return false;" style="width:105px;">
            <i class="btn-label ion-refresh"></i><span class="bold" style="font-size:16px;">Refresh</span>
        </button>
    </div>              
    <div id="div_gallery_template" style="display:none">
            <a href="[ImageID]"  imageid="[ ImageURLID ]"  >
				<img alt=""
					    src="[ImageURL]"
					    data-image="[ImageURL]"
					    data-description=""
					    style="display:none" />
			</a>
    </div>
	<div class="panel">
			<div id="div_attached_images" style="display:none;text-align:left; "> </div>
	</div>                
</div>
 <div class="modal fade zawgi-font" id="div_gallery_upload" tabindex="-1" role="dialog" aria-hidden="true" style="display: none;">
    <div class="modal-dialog modal-md" style="border: 1px solid silver;">
        <div class="modal-content">
            <div class="modal-header text-center">
                <h4 class="modal-title">Please upload your file</h4>
            </div>
            <div class="modal-body" style="text-align: center;">
                <p id="confirmation_message" class="messagbox-font"></p>
                <iframe id="iframe_gallery_upload" style="height:350px;width:100%" src="">
                </iframe>
            </div>
            <div class="modal-footer"> 
                <button type="button" class="btn btn-primary  btn-rounded  btn-labeled"  onclick="LoadGallery();return false;" data-dismiss="modal"><i class="btn-label ion-checkmark"></i>Close</button>
            </div>
        </div>
    </div>
</div>
<!--Unite Gallery [ OPTIONAL ]-->

<script src='<%= ResolveUrl("../../../js/jquery.min.js")%>'></script>
<link href='<%=ResolveUrl("../../../plugins/image-picker/image-picker.css")%>' rel="stylesheet">
<script src='<%=ResolveUrl("../../../plugins/image-picker/image-picker.js")%>'></script>
<%--<script src='<%=ResolveUrl("../../../plugins/image-picker/image-picker.min.js")%>'></script>--%>
<link href='<%=ResolveUrl("../../../plugins/unitegallery/css/unitegallery.css")%>' rel="stylesheet">
<script src='<%=ResolveUrl("../../../plugins/unitegallery/js/unitegallery.js")%>'></script>
<script src='<%=ResolveUrl("../../../plugins/unitegallery/themes/tilesgrid/ug-theme-tilesgrid.js")%>'></script>


