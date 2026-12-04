$('title').html(get_current_organization_title() + "Stock In List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_stockIn').addClass('active-link');
AutoScrollToGroupMenu('menu_stockIn');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");




function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

$('#dp_calendar').datepicker({
    format: "dd/ MM/yyyy",
    todayBtn: "linked",
    autoclose: true,
    todayHighlight: true
}).datepicker("setDate", new Date())
    .change(dateChanged)
    .on('changeDate', dateChanged);
function dateChanged(ev) {
    Load_List();
}
$("#dtp_to_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        Load_List();
    }
});

function btn_previous_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

function btn_next_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

$('#period_search').click(function () {
    Load_List();
});

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

//#region Search History  
skip_loading = false;
reload_current_search();
//#endregion

//#region Load_List
function Load_List() {
     var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Load_List:: Start");
        $('#panel_list_background').loading();
        if (skip_loading) return;
        save_current_search();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockIn.asmx/GetAllStockInJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'from_date':'" + moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "' " +
                ",'to_date':'" + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "' " +
                ",'search_date':'" + $('#date_search').is(":checked") + "' " +
                ",'search_period':'" + $('#period_search').is(":checked") + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $('#panel_list_background').loading('stop');
                }
                else {
                    BindTable(data.d);
                    $('#panel_list_background').loading('stop');
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("--> Load_List :: End ");
    }
}


function BindTable(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "StockInID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Stock In List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
        paging: {
            pageSize: 10
        },
        pager: {
            visible: false,
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true
        },
        scrolling: {
            mode: "virtual"
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        height: GetHeightOfWindow(),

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
        summary: {
            totalItems: [
                {
                    column: "StockInDate",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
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
                GoStockInDetail(data.StockInID);
                dataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.StockInStatus.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');

            }
            else if (e.rowType == 'data' && e.data.StockInStatus.indexOf("Completed") != -1) {
                e.rowElement.css('background', '#90ee90');
            }

            else if (e.rowType == 'data' && e.data.StockInStatus == 'Cancelled') {
                e.rowElement.css('background', '#ffb6c1');   
            }
        }
    }).dxDataGrid("instance");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "StockInDate",
            caption: "StockIn Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            width: 220
        },
        {
            dataField: "StockInNo",
            caption: "StockIn No",
            cssClass: 'cls',
            sortOrder: "desc"
        },
        {
            dataField: "LocationName",
            caption: "Location",
            cssClass: 'cls'
        },
        {
            dataField: "StockInStatus",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
        }

    ];
}
//#endregion

checkedSinglePage();
function GoStockInDetail(id) {
    GotoPage('portal/stockIn?id=' + id);
}

function NewRequest() {
    GotoPage('portal/stockIn');
}

function ImportExcel() {
    GotoPage('portal/stockIn_excelImport');
}

function Refresh() {
    Load_List();
}


$('#date_search').click(function () {
    Load_List();
});

//#region Search History  #1
function save_current_search() {
    search_history = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $('#period_search').is(":checked") + "~";
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });
}

function reload_current_search() {
    skip_loading = true;
    search_history = $.cookie('advanced_list_search');

    if (search_history != "" && search_history != null) {
        var from_date = moment(search_history.split('~')[0]).format('YYYY-MM-DD');
        $('#dp_calendar').datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history.split('~')[1]).format('YYYY-MM-DD');
        $("#dtp_to_date").dxDateBox({ type: "date", value: to_date });

        if (search_history.split('~')[2] == "true")
            $("#date_search").prop("checked", true);

        if (search_history.split('~')[3] == "true")
            $("#period_search").prop("checked", true);
    }

    skip_loading = false;
    Load_List();
}
//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    Load_List();
}

function KeyBoardNewEvent() {
    NewRequest();

}
//#endregion


