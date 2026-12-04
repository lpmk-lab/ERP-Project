$('title').html(get_current_organization_title() + "Survey Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_survey').addClass('active-link');


$("#tab-main").tabs();


if (GetURLData('id') != null && GetURLData('id') != "") {
    //load_prize_list();
    GetSurvey(GetURLData('id'));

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


function SaveSurvey() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/SaveSurvey",
        data: "{ " +
            "'survey_id':'" + $("#tb_id").val() + "' " +
            ",'question':'" + $("#tb_question").val() + "' " +
            ",'option':'" + $("#tb_option").val() + "' " +
            ",'optionA':'" + $("#tb_optionA").val() + "' " +
            ",'optionB':'" + $("#tb_optionB").val() + "' " +
            ",'optionC':'" + $("#tb_optionC").val() + "' " +
            ",'optionD':'" + $("#tb_optionD").val() + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#tb_id').val(data.d.toString().split('~')[1]);
                GetSurvey(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "survey_detail?id=" + data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Survey');
    $("#tb_id").val("");
    $("#tb_question").val("");
    $("#tb_option").val("");
    $("#tb_optionA").val("");
    $("#tb_optionB").val("");
    $("#tb_optionC").val("");
    $("#tb_optionD").val("");
    $("#tb_remark").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "survey_detail");




}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSurvey");
}
function DeleteSurvey() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/DeleteSurvey",
        data: "{ " +
            "'survey_id':'" + $("#tb_id").val() + "' " +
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
function GetSurvey(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/GetSurvey",
        data: "{ " +
            "'survey_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SurveyID"]);

                $("#tab_detail_header").html(data.d["Question"]);
                $("#tb_question").val(data.d["Question"]);
                $("#tb_option").val(data.d["Option"]);
                $("#tb_optionA").val(data.d["OptionA"]);
                $("#tb_optionB").val(data.d["OptionB"]);
                $("#tb_optionC").val(data.d["OptionC"]);
                $("#tb_optionD").val(data.d["OptionD"]);         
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



//function GoPrizeDetail() {
//    GotoPage('Portal/prize_detail?id=', '_blank');
//}
//checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/survey_list');
    }
    else {
        window.close();
    }

}

//#region Single Search
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetSurvey(data.d.toString().split('~')[1]);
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
    SaveSurvey();
}

function KeyBoardRefreshEvent() {
    GetSurvey($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

//#region answer
Load_Survey_List();
Load_answer_List();

function Load_answer_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/GetAllAnswerJSONBySurvey",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'survey_id':'" + GetURLData('id') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "AnswerID",
        editing: {
            mode: "row",
            allowUpdating: true,
            allowDeleting: true
            //allowAdding: true
        },
        selection: {
            mode: "single"
        },
        //"export": {
        //    enabled: true,
        //    fileName: "Survey Answer List",
        //    allowExportSelectedData: false
        //},
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: true
        },
        paging: {
            pageSize: 50
        },
        //columnChooser: {
        //    enabled: true,
        //    mode: "select"
        //},

        height: 640,

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        //searchPanel: {
        //    visible: true
        //},
        groupPanel: {
            visible: true
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onRowRemoved: function (e) {
            DeleteSurveyAnswer(e.data.AnswerID);
        },
        onRowUpdated: function (e) {
            var data_mobileID;
            var data_customerName;
            var data_customerPhone;
            var data_ansA;
            var data_ansB;
            var data_ansC;
            var data_ansD;
            var data_remark;
            var data_survey;
            $.ajax({
                url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/GetSurveyAnswer",
                data: "{ " +
                    "'answer_id':'" + e.key + "' " +
                    ",'RequestID':'" + get_current_user_id() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d != null) {
                        data_survey = data.d.SurveyID;
                        data_mobileID = data.d.MobileID;
                        data_customerName = data.d.CustomerName;
                        data_customerPhone = data.d.CustomerPhone;
                        data_ansA = data.d.AnswerA;
                        data_ansB = data.d.AnswerB;
                        data_ansC = data.d.AnswerC;
                        data_ansD = data.d.AnswerD;
                        data_remark = data.d.Remark;

                        if (e.data.MobileID == null) {
                            e.data.MobileID = data_mobileID;
                        }
                        if (e.data.SurveyID == null) {
                            e.data.SurveyID = data_survey;
                        }
                        if (e.data.CustomerName == null) {
                            e.data.CustomerName = data_customerName;
                        }
                        if (e.data.CustomerPhone == null) {
                            e.data.CustomerPhone = data_customerPhone;
                        }
                        if (e.data.AnswerA == null) {
                            e.data.AnswerA = data_ansA;
                        }
                        if (e.data.AnswerB == null) {
                            e.data.AnswerB = data_ansB;
                        }
                        if (e.data.AnswerC == null) {
                            e.data.AnswerC = data_ansC;
                        }
                        if (e.data.AnswerD == null) {
                            e.data.AnswerD = data_ansD;
                        }
                        if (e.data.Remark == null) {
                            e.data.Remark = data_remark;
                        }
                        SaveUpdatedValue(e.key, e.data.MobileID, e.data.CustomerName, e.data.CustomerPhone, e.data.AnswerA, e.data.AnswerB, e.data.AnswerC, e.data.AnswerD, e.data.SurveyID, e.data.Remark);
                    }
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                }
            });
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoSurveyAnswerDetail(data.AnswerID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);
    //    }
    //});
}

var survey;
Load_Survey_List();
function Load_Survey_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/GetAllSurveyJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                survey = JSON.parse(data.d);
            }
        }
    });
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "MobileID",
            caption: "Mobile ID",
            cssClass: 'cls',
            groupIndex: 0

        },

        {
            dataField: "CustomerName",
            caption: "Customer Name",
            cssClass: 'cls'
        },

        {
            dataField: "CustomerPhone",
            caption: "Customer Phone",
            cssClass: 'cls'
        },

        {
            dataField: "AnswerA",
            caption: "Answer A",
            cssClass: 'cls'
        },
        {
            dataField: "AnswerB",
            caption: "Answer B",
            cssClass: 'cls'
        },

        {
            dataField: "AnswerC",
            caption: "Answer C",
            cssClass: 'cls'
        },

        {
            dataField: "AnswerD",
            caption: "Answer D",
            cssClass: 'cls'
        },

     

   

    ];
}

function DeleteSurveyAnswer(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/DeleteSurveyAnswer",
        data: "{ " +
            "'answer_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                var surveyAnswer = JSON.parse(data.d.toString().split('~')[1]);
                BindTable(surveyAnswer);
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                BindTable(surveyAnswer);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function SaveUpdatedValue(id, Mobile_ID, Customer_Name, Customer_Phone, Answer_A, Answer_B, Answer_C, Answer_D, Survey_ID, Remark) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/SaveSurveyAnswer",
        data: "{ " +
            "'answer_id':'" + id + "' " +
            ",'mobile':'" + Mobile_ID + "' " +
            ",'customer_name':'" + Customer_Name + "' " +
            ",'customer_phone':'" + Customer_Phone + "' " +
            ",'answerA':'" + Answer_A + "' " +
            ",'answerB':'" + Answer_B + "' " +
            ",'answerC':'" + Answer_C + "' " +
            ",'answerD':'" + Answer_D + "' " +
            ",'survey_id':'" + Survey_ID + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                ShowSuccessMessage("Saved.");
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        }
    });
}

checkedSinglePage();
function GoSurveyAnswerDetail(id) {
    GotoPage('portal/surveyAnswer_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/surveyAnswer_detail');
}

function Refresh() {
    Load_List();
}
//#end region