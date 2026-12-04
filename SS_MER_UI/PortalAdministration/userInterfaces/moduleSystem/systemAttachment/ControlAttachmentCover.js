//New
$('#div_upload_panel').modal({ show: false });
$('#div_upload2').modal({ show: false });

//$('#label1').val(request_attachment_label1);
//$('#label2').val(request_attachment_label2);

function new_Attachment1() {
    request_attachment_type1 = "";
    request_attachment_id1 = "";
    request_attachment_no1 = "";
    $('#attachment_box_header').hide();
    $('#attachment_box_action').hide();
}

function new_Attachment2() {
    request_attachment_type2 = "";
    request_attachment_id2 = "";
    request_attachment_no2 = "";
    $('#attachment_box_header2').hide();
    $('#attachment_box_action2').hide();
}

function showUploadPanel2(url) {
    $('#iframe_upload2').attr('src', "attachmentv2?" + url);
    $('#div_upload2').modal('show');
}

function hideUploadPanel1() {
    $('#div_upload_panel').modal('hide');
}

function hideUploadPanel2() {
    $('#div_upload2').modal('hide');
}

function AttachmentRefresh2() {
    Load_Attachment2();
}

function DeleteAttachmentConfirmation2(AttachmentID) {
    ShowConfirmation("Are you sure you want to delete?", "DeleteAttachment2", AttachmentID);
}

function Load_Attachment2() {
    Pace.start();

    $('#attachment_box_header2').show();
    $('#attachment_box_action2').show();
    $('#comment_box').show();
    $.ajax({

        url: baseUrl() + "WebServices/WebService_Attachment.asmx/getAllAttachmentByRefType",
        data: "{ " +
            "'record_type':'" + request_attachment_type2 + "' " +
            ",'record_id':'" + request_attachment_id2 + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                generate_Attachment_list2(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Images2 = [];
function generate_Attachment_list2(records) {
    var allCardsCode = '';
    rowindex = 0;
    Images2 = [];
    $.each(records, function (key, val) {
        rowindex++;
        var src = "/PortalAdministration/img/Uploaded/NewsImage/" + records[key]['ImageURL'];
        the_template = $('#div_small_image_template2').html();

        allCardsCode += the_template.replace()

            .replace("[ImageID2]", records[key]['ImageURLID'])
            .replace("[ImageURL2]", src)
            .replace("[ImageURLID2]", records[key]['ImageURLID']);
    });

    $('#div_attached_small_images2').empty();
    $('#div_attached_small_images2').append(allCardsCode);
    $("#div_attached_small_images2").unitegallery({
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
}

function AttachmentPrint1() {
    localStorage.setItem('print_imgs', JSON.stringify(Images));
    window.open('printandpreview', '_blank');
}

function AttachmentPrint2() {
    localStorage.setItem('print_imgs', JSON.stringify(Images));
    window.open('printandpreview', '_blank');
}

//Cover--Photo--Upload--Functions

function showCoverUploadPanel(url) {
    $('#iframe_cover_upload').attr('src', "attachmentv2?" + url);
    $('#div_upload_panel').modal('show');
}

function RefreshCoverPhoto() {
    LoadCoverPhoto();
}

function DeleteCoverConfirmation(AttachmentID) {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCoverPhoto", AttachmentID);
}

function DeleteCoverPhoto(AttachmentID) {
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
                LoadCoverPhoto();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function LoadCoverPhoto() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "WebServices/WebService_Attachment.asmx/getAllAttachmentByRefType",
        data: "{ " +
            "'record_type':'" + request_attachment_type1 + "' " +
            ",'record_id':'" + request_attachment_id1 + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        asyn: true,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                generateCoverPhoto(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

var coverimgs = [];
function generateCoverPhoto(records) {
    var allCardsCode = '';
    rowindex = 0;
    coverimgs = [];
    $.each(records, function (key, val) {
        rowindex++;
        var src = "/PortalAdministration/img/Uploaded/NewsImage/" + records[key]['ImageURL'];
        the_template = $('#div_cover_template').html();

        allCardsCode += the_template.replace()

            .replace("[ImageID1]", records[key]['ImageURLID'])
            .replace("[ImageURL1]", src)
            .replace("[ImageURL1]", src)
            .replace("[ImageURLID1]", records[key]['ImageURLID']);
    });

    $('#div_attached_cover').empty();
    $('#div_attached_cover').append(allCardsCode);
    $("#div_attached_cover").unitegallery({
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
        $(obj).attr('onclick', 'DeleteCoverConfirmation("' + $(obj).attr('href') + '");return false;');
    });

    $('#Bar').remove();

}