$('title').html(get_current_organization_title() + "SurveyAnswer");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_surveyAnswer').addClass('active-link');


$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_Survey_List();
Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SurveyAnswer.asmx/GetAllSurveyAnswerJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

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
        "export": {
            enabled: true,
            fileName: "Survey Answer List",
            allowExportSelectedData: false
        },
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
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        //height: 600,

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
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
                        SaveUpdatedValue(e.key, e.data.MobileID, e.data.CustomerName, e.data.CustomerPhone,  e.data.AnswerA, e.data.AnswerB, e.data.AnswerC, e.data.AnswerD,e.data.SurveyID, e.data.Remark);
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


    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);
        }
    });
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
            cssClass: 'cls'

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

        {
            dataField: "SurveyID",
            caption: "Question",
            cssClass: 'cls',
            lookup: {
                dataSource: survey,
                displayExpr: "Question",
                valueExpr: "SurveyID"

            }
        },

        {
            dataField: "Remark",
            caption: "Remark",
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


//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List($("#tb_id").val());
}
function KeyBoardNewEvent() {
    NewRequest();
}

//#endregion



