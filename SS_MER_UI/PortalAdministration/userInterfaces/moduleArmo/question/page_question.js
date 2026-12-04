$('title').html("Question List");
$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_question').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#tb_search_text').keyup(function (e) {
    Load_List();
});
Load_List();

function Load_List() {
    $('#panel_list_background').loading();

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Question.asmx/GetAllQuestionJSON",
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "QuestionNo",
            caption: "Question No",
            allowHeaderFiltering: true,
            cssClass: 'cls',
        },

        {
            dataField: "QuestionText",
            caption: "Question Text",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },

        {
            dataField: "QuestionSeq",
            caption: "Seq",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "Priority",
            caption: "Priority",
            allowHeaderFiltering: true,
            cssClass: 'cls',
        },

        {
            dataField: "IsMandatory",
            caption: "Is Mandatory",
            type: "boolean",
            allowHeaderFiltering: true,
            cssClass: 'cls',
        },

        {
            dataField: "IsImportant",
            caption: "Is Important",
            type: "boolean",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

    ];
}
function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "QuestionID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Question List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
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
            pageSize: 20
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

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
        editing: {
            mode: 'row'
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoQuestionDetail(data.QuestionID);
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

function GoQuestionDetail(id) {
    GotoPage('portal/question_detail?id=' + id);

}

function NewQuestion() {
    GotoPage('portal/question_detail');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();



