$('title').html(get_current_organization_title() + "Staff List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_operator').addClass('active-link');
AutoScrollToGroupMenu('menu_operator');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

Load_List();
//#region Search History  #3
skip_loading = false;

//#endregion

function Load_List() {
    $('#panel_list_background').loading();
    //#region Search History  #2
    //if (skip_loading) return;
    //save_current_search();
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperator",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            //",'from_date':'" + moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "' " +
            //",'to_date':'" + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "' " +
            //",'search_date':'" + $('#date_search').is(":checked") + "' " +
            //",'search_period':'" + $('#period_search').is(":checked") + "' " +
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
            dataField: "OperatorCode",
            caption: "Staff Code",
            cssClass: 'cls',
            width: 220,
            allowColumnResizing: true
        },
        {
            dataField: "OperatorName",
            caption: "Staff Name",
            cssClass: 'cls'
        },
        {
            dataField: "OperatorType",
            caption: "Staff Type",
            cssClass: 'cls'
        },

        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },

        {
            dataField: "ContactInfo",
            caption: "Contact Info",
            cssClass: 'cls'
        },

          {
            dataField: "Address",
            caption: "Address",
            cssClass: 'cls'
        }
        , {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            groupIndex:0
        },
    ];
}

function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: data,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        height: GetHeightOfWindow(),
        focusedRowEnabled: true,
        keyExpr: "OperatorID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Operator List",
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
            showPageSizeSelector: false,
            visible: false
        },
        paging: {
            pageSize: 20
        },
        summary: {
            totalItems: [{
                column: "OperatorCode",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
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
                GoOperatorDetail(data.OperatorID);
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

function GoOperatorDetail(id) {
    GotoPage('portal/staff?id=' + id);

}

function NewRequest() {
    GotoPage('portal/staff');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();





//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    //Load_List();
}

function KeyBoardNewEvent() {
    NewRequest();

}

//#endregion



