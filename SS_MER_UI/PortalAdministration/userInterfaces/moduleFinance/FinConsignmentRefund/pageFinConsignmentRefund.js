/* Variables for Consignment Refund List */
var ConRefund_DxDataGrid = "";
var $conRefundDataGrid = $("#gridContainer");
var $conRefundPanel = $('#panel_list_background');
var $newBtn = $('#newBtn');
var $refreshBtn = $('#refreshBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Consignment Refund List");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_consignment_refund').addClass('active-link');
    AutoScrollToGroupMenu('menu_consignment_refund');

    checkedSinglePage();
    delcDxAndEventsForConRefund();
    //#region Search History  #3
    skip_loading = false;
    reload_current_search();
    //#endregion
});

$('#dp_calendar').datepicker({
    format: "dd/ MM/yyyy",
    todayBtn: "linked",
    autoclose: true,
    todayHighlight: true
}).datepicker("setDate", new Date())
    .change(dateChanged)
    .on('changeDate', dateChanged);
function dateChanged(ev) {
    loadConRefundList();
}

$("#dtp_to_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        loadConRefundList();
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
    loadConRefundList();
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
    loadConRefundList();
}
//#endregion

//#region Functions for Consignment Refund List

/* Description : Declaration dev express functions and events for Consignment Refund*/
var dt = new Date();
function delcDxAndEventsForConRefund() {
    var ColumnHeaderForMRList = [
        {
            dataField: "ConRefundNo",
            caption: "ConRefund No",
            cssClass: 'cls',
            sortOrder: 'desc'
        },
        {
            dataField: "StartDate",
            caption: "Start Date",
            dataType: 'date',
            format: 'dd/MM/yyyy',
            cssClass: 'cls'
        },
        {
            dataField: "EndDate",
            caption: "End Date",
            dataType: 'date',
            format: 'dd/MM/yyyy',
            cssClass: 'cls'
        },
        {
            dataField: "SupplierName",
            caption: "Supplier Name",
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "Amount",
            caption: "Amount",
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
        }
    ];

    ConRefund_DxDataGrid = $conRefundDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ConRefundID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "ConRefund List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "ConRefundNo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: ColumnHeaderForMRList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
            var columnChooserView = options.component.getView("columnChooserView");
            if (!columnChooserView._popupContainer) {
                columnChooserView._initializePopupContainer();
                columnChooserView.render();
                columnChooserView._popupContainer.option("position", { of: options.element, my: "right top", at: "right top", offset: "0 50" });
            }
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goConRefundDetailInfo(data.ConRefundID);
                ConRefund_DxDataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');
            }
            else if (e.rowType == 'data' && e.data.Status.indexOf("Completed") != -1) {
                e.rowElement.css('background', '#90ee90');
            }
        }
    }).dxDataGrid("instance");

    $newBtn.on('click', newRequestConRefund);
    $refreshBtn.on('click', loadConRefundList);
}

/* Description : To get the list of Consignment Refund
   Return      : Json data object string for Consignment Refund list */
function loadConRefundList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $conRefundPanel.loading();
        DoLog("<-- Load Consignment Refund List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Consignment_Refund.asmx/GetAllConsignmentRefundJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                from_date: moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD'),
                to_date: moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD'),
                search_date: ($('#date_search').is(":checked")).toString(),
                search_period: ($('#period_search').is(":checked")).toString()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    var dataGrid = $("#gridContainer").dxDataGrid("instance");
                    dataGrid.hideColumnChooser();
                    ConRefund_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $conRefundPanel.loading('stop');
                DoLog("<-- Load Consignment Refund List :: End");
            },
            error: function (xhr, msg) {
                $conRefundPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : To view detail information of selected Consignment Refund by clicking one row of the data list
   Parameter   : id ( ConRefund ID ) */
function goConRefundDetailInfo(id) {
    GotoPage('portal/consignment_refund?id=' + id);
}

/* Description : To create a new Consignment Refund record*/
function newRequestConRefund() {
    GotoPage('portal/consignment_refund');
}

function ImportExcel() {
    GotoPage('portal/customer_importExcel');
}
//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadConRefundList();
}

function KeyBoardNewEvent() {
    newRequestConRefund();
}
//#endregion