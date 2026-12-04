$('title').html(get_current_organization_title() + "Question Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_question').addClass('active-link');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetQuestion(GetURLData('id'));

}
else {
    LoadNew();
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


function SaveQuestion() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Question.asmx/SaveQuestion",
        data: "{ " +
            "'question_id':'" + $("#tb_id").val() + "' " +
            ",'question_no':'" + $("#tb_no").val() + "' " +
            ",'question_text':'" + esc_quot($("#tb_text").val()) + "' " +
            ",'question_seq':'" + $("#tb_seq").val() + "' " +
            ",'ques_priority':'" + $("#tb_priority").val() + "' " +
            ",'is_mandatory':'" + $("#chk_mandatory").is(":checked") + "' " +
            ",'is_important':'" + $("#chk_important").is(":checked") + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#tb_id').val(data.d.toString().split('~')[1]);
                GetQuestion(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "question_detail?id=" + data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");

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

    $("#tab_detail_header").html('Create Question');
    $("#tb_id").val("");
    $("#tb_no").val("");
    $("#tb_text").val("");
    $("#tb_seq").val("");
    $("#tb_priority").val("");
    $('#chk_mandatory').prop('checked', false);
    $('#chk_important').prop('checked', false);

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "question_detail");




}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteQuestion");
}
function DeleteQuestion() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Question.asmx/DeleteQuestion",
        data: "{ " +
            "'question_id':'" + $("#tb_id").val() + "' " +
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
function GetQuestion(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Question.asmx/GetQuestion",
        data: "{ " +
            "'question_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["QuestionID"]);

                $("#tab_detail_header").html(data.d["QuestionNo"]);
                if (data.d['IsMandatory'] == true)
                    $("#chk_mandatory").prop("checked", true);
                else
                    $("#chk_mandatory").prop("checked", false);

                if (data.d['IsImportant'] == true)
                    $("#chk_important").prop("checked", true);
                else
                    $("#chk_important").prop("checked", false);

                $("#tb_no").val(data.d["QuestionNo"]);
                $("#tb_text").val(data.d["QuestionText"]);
                $("#tb_seq").val(data.d["QuestionSeq"]);
                $("#tb_priority").val(data.d["Priority"]);

           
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

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/question_list');
    }
    else {
        window.close();
    }

}

//#region Single Search
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Question.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetQuestion(data.d.toString().split('~')[1]);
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
    SaveQuestion();
}

function KeyBoardRefreshEvent() {
    GetQuestion($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end