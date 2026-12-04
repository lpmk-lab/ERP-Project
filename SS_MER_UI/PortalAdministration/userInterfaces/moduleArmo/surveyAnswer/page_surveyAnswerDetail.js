$('title').html(get_current_organization_title() + "Survey Answer Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_surveyAnswer').addClass('active-link');

$('#hf_question').hide();
$("#tab-main").tabs();





if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Survey_List();
    GetSurveyAnswer(GetURLData('id'));

    // request_attachment_type = "Project";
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

function SaveSurveyAnswer() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/SaveSurveyAnswer",
        data: "{ " +
            "'answer_id':'" + $("#tb_id").val() + "' " +
            ",'mobile':'" + $("#tb_mobile").val() + "' " +
            ",'customer_name':'" + $("#tb_custName").val() + "' " +
            ",'customer_phone':'" + $("#tb_custPhone").val() + "' " +
            ",'answerA':'" + $("#tb_ansA").val() + "' " +
            ",'answerB':'" + $("#tb_ansB").val() + "' " +
            ",'answerC':'" + $("#tb_ansC").val() + "' " +
            ",'answerD':'" + $("#tb_ansD").val() + "' " +
            ",'survey_id':'" + $("#hf_question").val() + "' " +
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
                GetSurveyAnswer(data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Survey Answer');
    $("#tb_id").val("");

    $("#tb_mobile").val("");
    $("#tb_custName").val("");
    $("#tb_custPhone").val("");
    $("#tb_ansA").val("");
    $("#tb_ansB").val("");
    $("#tb_ansC").val("");
    $("#tb_ansD").val("");

    $("#hf_question").val("");
    Load_Survey_List();
    $("#tb_remark").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_custName").focus();
    $('#dialogBox_Detail_Form').modal('show');
    //$("#tb_twp_code").focus();
    ////for focus on first page load
    //$('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
    //    $(this).find('#tb_twp_code').focus();
    //});

    window.history.replaceState({}, document.title, "surveyAnswer_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSurveyAnswer");
}
function DeleteSurveyAnswer() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/DeleteSurveyAnswer",
        data: "{ " +
            "'answer_id':'" + $("#tb_id").val() + "' " +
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
function GetSurveyAnswer(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/GetSurveyAnswer",
        data: "{ " +
            "'answer_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["AnswerID"]);

                $("#tab_detail_header").html(data.d["tb_twp_code"]);

                $("#tb_mobile").val(data.d["MobileID"]);
                $("#tb_custName").val(data.d["CustomerName"]);
                $("#tb_custPhone").val(data.d["CustomerPhone"]);
                $("#tb_ansA").val(data.d["AnswerA"]);
                $("#tb_ansB").val(data.d["AnswerB"]);
                $("#tb_ansC").val(data.d["AnswerC"]);
                $("#tb_ansD").val(data.d["AnswerD"]);

                $("#hf_question").val(data.d["SurveyID"]);
                Load_Survey_List();


                $("#tb_remark").val(data.d["Remark"]);

               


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

var survey_id = "";
function Load_Survey_List() {
    $("#div_survey_control_popup").dxPopover({
        target: "#lbl_survey",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/GetAllSurveyJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_question_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'SurveyID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.Question;
                    },
                    placeholder: "Choose Question",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_question").val("");
                        }
                        else {
                            survey_id = $("#lookup_question_name").dxLookup("instance").option('value');
                            $('#hf_question').val(survey_id);
                            //$("#hf_question").val($("#lookup_question_name").dxLookup("instance").option('value'));
                            $('#the_survey_form .parsley-errors-list li').hide();
                        }

                    }


                });
                if ($("#hf_question").val() != null || $("#hf_question").val() != "") {
                    $("#lookup_question_name").dxLookup('instance').option('value', $("#hf_question").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

checkedSinglePage();


function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/surveyAnswer_list');
    }
    else {
        window.close();
    }

}


function GoSurveyDetail() {
    GotoPage('Portal/survey_list?id=' + $("#hf_question").val());
}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetSurveyAnswer(data.d.toString().split('~')[1]);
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
    SaveSurveyAnswer();
}

function KeyBoardRefreshEvent() {
    GetSurveyAnswer($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end