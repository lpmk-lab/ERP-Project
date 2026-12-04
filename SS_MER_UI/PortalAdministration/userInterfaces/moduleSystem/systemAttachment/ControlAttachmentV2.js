//New
$('#div_upload').modal({ show: false });

function new_Attachment() {
    request_attachment_type = "";
    request_attachment_id = "";
    request_attachment_no = "";
    $('#attachment_box_header').hide();
    $('#attachment_box_action').hide();
}

function DeleteImage(id) {
    Pace.start();

    $('#comment_box').show();
    $.ajax({
        //record_type, record_id
        url: baseUrl() + "WebServices/WebService_Attachment.asmx/deleteAttachment",
        data: "{ " +
            "'AttachmentID':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                //generate_Attachment_list(data.d);
                AttachmentRefresh();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}


function AttachmentPrint() {

    localStorage.setItem('print_imgs', JSON.stringify(Images));
    window.open('printandpreview', '_blank');

}

//Gallery--Functions
function showUploadPanel(url) {
    $('#iframe_gallery_upload').attr('src', "attachmentv2?" + url);
    $('#div_gallery_upload').modal('show');
}
function hideUploadPanel() {
    $('#div_gallery_upload').modal('hide');
}

function DeleteAttachmentConfirmation(id) {

    ShowConfirmation("Are you sure you want to delete?", "DeleteAttachment", id);

}

function RefreshGallery() {
    LoadGallery();
}

function DeleteAttachment(AttachmentID) {
    Pace.start();

    $('#comment_box').show();
    $.ajax({
        //record_type, record_id
        url: baseUrl() + "WebServices/WebService_Attachment.asmx/deleteAttachment",
        data: "{ " +
            "'AttachmentID':'" + AttachmentID + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        asyn: true,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                RefreshGallery();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function LoadGallery() {
    Pace.start();

    $('#attachment_box_header').show();
    $('#attachment_box_action').show();
    $('#comment_box').show();
    $.ajax({
        //record_type, record_id
        url: baseUrl() + "WebServices/WebService_Attachment.asmx/getAllAttachment",
        data: "{ " +
            "'record_type':'" + request_attachment_type + "' " +
            ",'record_id':'" + request_attachment_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        asyn: true,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                generate_Attachment_list(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Images = [];
function generate_Attachment_list(records) {
    var allCardsCode = '';
    rowindex = 0;
    Images = [];
    $.each(records, function (key, val) {
        rowindex++;
        var src = "/PortalAdministration/img/Uploaded/NewsImage/" + records[key]['ImageURL'];
        the_template = $('#div_gallery_template').html();

        allCardsCode += the_template.replace()
            .replace("[ImageID]", records[key]['ImageURLID'])
            .replace("[ImageURL]", src)
            .replace("[ImageURL]", src)
            .replace("[ImageURLID]", records[key]['ImageURLID']);
    });

    $('#div_attached_images').empty();
    $('#div_attached_images').append(allCardsCode);
    $("#div_attached_images").unitegallery({
        tile_enable_shadow: false,
        tile_enable_icons: true,
        tile_enable_extra_icons: true,
        tile_enable_extra_icons_class: 'ui-heart',
        tile_show_link_icon: true,
        tile_enable_textpanel: true,
        tile_textpanel_source: "title",
        tile_textpanel_always_on: true,
    });

    $('.ug-icon-link').each(function (i, obj) {
        $(obj).attr('onclick', 'DeleteAttachmentConfirmation("' + $(obj).attr('href') + '");return false;');
    });

    $('#Bar').remove();
}


