$('title').html(get_current_organization_title() + "Stock Exception List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_exception').addClass('active-link');
AutoScrollToGroupMenu('menu_exception');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");



//#region  declaration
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
$('#period_search').click(function () {
    Load_List();
});

$('#tb_search_text').keyup(function (e) {
    Load_List();
});
$('#date_search').click(function () {
    Load_List();
});
//#endregion

//#region common function
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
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
//#endregion


//#region Search History  #3
skip_loading = false;
reload_current_search();
//#endregion

//#region Stock Exception 
function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Load_List :: Start");
        $('#panel_list_background').loading();
        //#region Search History  #2
        if (skip_loading) return;
        save_current_search();
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockException.asmx/GetAllStockExceptionJSON",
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
                if (data.d != null) {
                    if (data.d.indexOf("Error") != -1) {
                        ShowErrorBoxMessage("Oops. " + data.d.toString());
                        $('#panel_list_background').loading('stop');
                    } else {
                        BindTable(data.d);
                        $('#panel_list_background').loading('stop');
                    }
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Load_List :: End ");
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
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "StockExceptionID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Stock Exception List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "Date",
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
                GoStockExceptionDetail(data.StockExceptionID);
                dataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');
              
            }
            else if (e.rowType == 'data' && e.data.Status.indexOf("Pending") != -1) {
                e.rowElement.css('background', '#F6E96C');
            }
            else if (e.rowType == 'data' && e.data.Status == 'Completed') {
                e.rowElement.css('background', '#90ee90');
            }
            else if (e.rowType == 'data' && e.data.Status == 'Rejected') {
                e.rowElement.css('background', '#ffb6c1');
            }
        }
    }).dxDataGrid("instance");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "Date",
            caption: "Exception Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
          
        },
        {
            dataField: "FromLocation",
            caption: "From Location",
            cssClass: 'cls'
        },
        {
            dataField: "UserName",
            caption: "User Name",
            cssClass: 'cls'
        },
        {
            dataField: "ExceptionType",
            caption: "Exception Type",
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            groupIndex:0
        },
        {
            dataField: "RequestByName",
            caption: "RequestBy",
            cssClass: 'cls'
        },
         {
             dataField: "RequestOn",
             caption: "Request Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
          
        },

    ];
}

function GoStockExceptionDetail(id) {
    GotoPage('portal/stock_exception?id=' + id);
}

function NewRequest() {
    GotoPage('portal/stock_exception');
}

function Refresh() {
    Load_List();
}
//#endregion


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


