$('title').html(get_current_organization_title() + "Ads Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_ads').addClass('active-link');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {

    GetAds(GetURLData('id'));
}
else {
    LoadNew();
}

var post_Date = ConvertDate(new Date());
$("#dtp_post_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        post_Date = ConvertDate($("#dtp_post_date").dxDateBox('instance').option('value'));
    }
});

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function SaveRecordVerification() {
    
    var parsleyForm = $('#Form_detail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {

        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}

function SaveAds() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Ads.asmx/SaveAds",
        data: "{ " +
            "'ads_id':'" + $("#tb_id").val() + "' " +
            ",'cover_photo':'" + $("#tb_coverphoto").val() + "' " +
            ",'post_date':'" + post_Date + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetAds(data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
                var url = "";
                if (GetURLData('id') !== null && GetURLData('id') !== "") {
                    url = document.location.href;
                    var urlSplit = url.split("#");
                    document.location = urlSplit[0];
                }

                else {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops." + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region New Record
function LoadNew() {

    Pace.start();
    
    $("#tab_detail_header").html('Create New Ads');
    $("#tb_id").val("");

    $("#dtp_post_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    
    $("#tb_coverphoto").val("");
    $("#tb_remark").val("");
    
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    new_Attachment();
    AttachmentRefresh();
    $('.parsley-errors-list').hide();

    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "ads_detail");
}
//#endregion


//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteAds");
}
function DeleteAds() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Ads.asmx/DeleteAds",
        data: "{ " +
            "'ads_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                LoadNew();
                ShowSuccessMessage("Deleted.");

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

//#region Load Record
function GetAds(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Ads.asmx/GetAds",
        data: "{ " +
            "'ads_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["AdsID"]);

                //$("#tab_detail_header").html(data.d["tb_twp_code"]);
                
                $("#tb_coverphoto").val(data.d["CoverPhoto"]);
                $("#tb_remark").val(data.d["Remark"]);

                var post_date = new Date(JsonDateToFormat(data.d["PostDateTime"]));
                $("#dtp_post_date").dxDateBox({
                    type: "date",
                    value: post_date
                });
                
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                //attachment ads
                request_attachment_id = data.d["AdsID"];
                request_attachment_type = "ads";
                Load_Attachment();


                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//attachement news
function UploadAttachment() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please firstly , click Save buttom.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "ads";
        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=ads');
    }

}

checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/ads');
    }
    else {
        window.close();
    }

}

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Ads.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetAds(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Found.");
            }
            else {
                ShowErrorMessage(data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

//shortcut
function KeyBoardSaveEvent() {
    SaveAds();
}

function KeyBoardRefreshEvent() {
    GetAds($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end