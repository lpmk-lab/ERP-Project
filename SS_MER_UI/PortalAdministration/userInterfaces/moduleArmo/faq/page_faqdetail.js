$('title').html(get_current_organization_title() + "Faq Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_faq').addClass('active-link');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {

    GetFaq(GetURLData('id'));
}
else {
    LoadNew();
}

var entry_Date = ConvertDate(new Date());
$("#dtp_entry_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        entry_Date = ConvertDate($("#dtp_entry_date").dxDateBox('instance').option('value'));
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

function SaveFaq() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Faq.asmx/SaveFaq",
        data: "{ " +
            "'faq_id':'" + $("#tb_id").val() + "' " +
            ",'category':'" + $("#tb_category").val() + "' " +
            ",'category_uni':'" + $("#tb_category_uni").val() + "' " +
            ",'crop':'" + $("#tb_crop").val() + "' " +
            ",'crop_uni':'" + $("#tb_crop_uni").val() + "' " +
            ",'question':'" + $("#tb_question").val() + "' " +
            ",'question_uni':'" + $("#tb_question_uni").val() + "' " +
            ",'answer':'" + $("#tb_answer").val() + "' " +
            ",'answer_uni':'" + $("#tb_answer_uni").val() + "' " +
            ",'user_id':'" + $("#tb_userid").val() + "' " +
            ",'user_name':'" + $("#tb_username").val() + "' " +
            ",'entry_date':'" + entry_Date + "' " +
            ",'publish':'" + $("#chk_publish").is(":checked") + "' " +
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
                //GetFaq(data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Faq');
    $("#tb_id").val("");

    $("#dtp_entry_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });

    $("#tb_category").val("");
    $("#tb_category_uni").val("");
    $("#tb_crop").val("");
    $("#tb_crop_uni").val("");
    $("#tb_question").val("");
    $("#tb_question_uni").val("");
    $("#tb_answer").val("");
    $("#tb_answer_uni").val("");
    $("#tb_userid").val("");
    $("#tb_username").val("");
    $("#tb_remark").val("");
    $('#chk_publish').prop('checked', false);

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_userid").focus();
    $('#dialogBox_Detail_Form').modal('show');
    
    window.history.replaceState({}, document.title, "faq_detail");
}
//#endregion


//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteFaq");
}
function DeleteFaq() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Faq.asmx/DeleteFaq",
        data: "{ " +
            "'faq_id':'" + $("#tb_id").val() + "' " +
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
function GetFaq(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Faq.asmx/GetFaq",
        data: "{ " +
            "'faq_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["FaqID"]);

                //$("#tab_detail_header").html(data.d["tb_twp_code"]);

                $("#tb_category").val(data.d["Category"]);
                $("#tb_category_uni").val(data.d["Category_Uni"]);
                $("#tb_crop").val(data.d["Crop"]);
                $("#tb_crop_uni").val(data.d["Crop_Uni"]);
                $("#tb_question").val(data.d["Question"]);
                $("#tb_question_uni").val(data.d["Question_Uni"]);
                $("#tb_answer").val(data.d["Answer"]);
                $("#tb_answer_uni").val(data.d["Answer_Uni"]);
                $("#tb_userid").val(data.d["UserID"]);
                $("#tb_username").val(data.d["UserName"]);
                $("#tb_remark").val(data.d["Remark"]);

                if (data.d['Publish'] == true)
                    $("#chk_publish").prop("checked", true);
                else
                    $("#chk_publish").prop("checked", false);

                var entry_date = new Date(JsonDateToFormat(data.d["EntryDateTime"]));
                $("#dtp_entry_date").dxDateBox({
                    type: "date",
                    value: entry_date
                });


                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                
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

checkedSinglePage();

function UrlClose() {
    
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/faqs');
    }
    else {
        window.close();
    }

}


//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Faq.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetFaq(data.d.toString().split('~')[1]);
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
    SaveFaq();
}

function KeyBoardRefreshEvent() {
    GetFaq($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end