$('title').html("Survey List");
$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_survey').addClass('active-link');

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
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Survey.asmx/GetAllSurveyJSON",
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
            dataField: "Question",
            caption: "Question",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "Option",
            caption: "Option",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "OptionA",
            caption: "Option A",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "OptionB",
            caption: "Option B",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },

        {
            dataField: "OptionC",
            caption: "Option C",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "OptionD",
            caption: "Option D",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }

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
        keyExpr: "SurveyID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Survey List",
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
                GoSurveyDetail(data.SurveyID);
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

function GoSurveyDetail(id) {
    GotoPage('portal/survey_detail?id=' + id);

}

function NewSurvey() {
    GotoPage('portal/survey_detail');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();



