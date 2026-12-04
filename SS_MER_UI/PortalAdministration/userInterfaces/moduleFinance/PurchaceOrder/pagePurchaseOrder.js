//#region Module Description
/*
  *Module Name         : Purchase Order List
  *Date of creation    : 21 / 09 / 2021
  *Author              : Hein Wai Yan Win

  *Summary of module
   Show the Purchase Order (PO) list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <--   Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    4.loadPOListBySearchHistoyDate()
    5.saveHistoryForCurrentSearchDate()

    <--   Functions for Purchase Order (PO) List -->
    6.delcDxAndEventsForPO()
    7.loadPOList()
    8.goPODetailInfo(id)
    9.newRequestPO()

    <--   Functions for date period -->
    10.KeyBoardRefreshEvent()
    11.KeyBoardNewEvent()

  *History of modification
   1. Date  : 06 / 09 / 2021
      Author: Kyu Kyu Thinn ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion


/* Variables for date period */
var $searchDateCalendar = $('#dp_calendar');
var $searchPeriodDateBox = $("#dtp_to_date");
var $previousDateBtn = $('#previousDate_btn');
var $nextDateBtn = $("#nextDate_btn");
var $searchPeriodChk = $('#period_search');

/* When starting the first loading page with the history date initially, we will bind dates to the calendar and date box.
 * Once the dates are binded, have the date-changed events to show the list but we don't want to do these events in the first loading page
 * and want to show the list after binding all history date.So we check this condition with the "SkipLoadingList" variable. */
var SkipLoadingList;

/* Variables for Material Request */
var PO_DxDataGrid = "";
var $poDataGrid = $("#gridContainer");
var $poPanel = $('#panel_list_background');
var $newPOBtn = $('#newPOBtn');
var $refreshPOListBtn = $('#refreshPOListBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Purchase Order List");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_po').addClass('active-link');
    AutoScrollToGroupMenu('menu_po');

    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForPO();
    loadPOListBySearchHistoyDate();
    IsAnotherUserLogin();
});

//#region Functions for date period

/* Description : Declaration dev express functions and events for date period */
function delcDxAndEventsForDatePeriod() {

    $searchDateCalendar.datepicker({
        format: "dd/ MM/yyyy",
        todayBtn: "linked",
        autoclose: true,
        todayHighlight: true,
        setDate: new Date()
    }).datepicker("setDate", new Date())
        .change(loadPOList).on('changeDate', loadPOList);

    $searchPeriodDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            loadPOList();
        }
    });

    $previousDateBtn.on('click', previousDay);
    $nextDateBtn.on('click', nextDay);
    $searchPeriodChk.on('click', loadPOList);

}

/* Description : To get previous date of current selected date in calendar */
function previousDay() {
    var selected_date = $searchDateCalendar.datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $searchDateCalendar.datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

/* Description : To get next date of current selected date in calendar */
function nextDay() {
    var selected_date = $searchDateCalendar.datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $searchDateCalendar.datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

/* Description : To search the material request list by saved history date in cookie */
function loadPOListBySearchHistoyDate() {
    SkipLoadingList = true;
    var search_history = $.cookie('advanced_list_search');

    if (search_history != "" && search_history != null) {
        var from_date = moment(search_history.split('~')[0]).format('YYYY-MM-DD');
        $searchDateCalendar.datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history.split('~')[1]).format('YYYY-MM-DD');
        $searchPeriodDateBox.dxDateBox({ type: "date", value: to_date });

        if (search_history.split('~')[3] == "true")
            $searchPeriodChk.prop("checked", true);
    }
    SkipLoadingList = false;
    loadPOList();
}

/* Description : To save searched date period as history date in cookie */
function saveHistoryForCurrentSearchDate() {
    var search_history = moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $searchPeriodChk.is(":checked") + "~";
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });
}

//#endregion

//#region Functions for Purchase Order List

/* Description : Declaration dev express functions and events for Purchase Order (PO) */
function delcDxAndEventsForPO() {
    var ColumnHeaderForPOList = [
        {
            dataField: "PONo",
            caption: "PO No",
            cssClass: 'cls',
            sortOrder: "desc"
        },
        {
            dataField: "PODate",
            caption: "PO Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            width: 220
        },
        {
            dataField: "SupplierName",
            caption: "Supplier",
            cssClass: 'cls'
        },
        //{
        //    dataField: "UserName",
        //    caption: "Approved By",
        //    cssClass: 'cls',
        //    visible: true
        //},
        {
            dataField: "PaymentStatus",
            caption: "Payment Status",
            cssClass: 'cls',
            visible: true
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0
        }, {
            dataField: "TotalCost",
            caption: "TotalCost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80

        }, {
            dataField: "VoucherPayAmount",
            caption: "Pay",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80

        }, {
            dataField: "CreditPaidAmount",
            caption: "Credit Pay",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80

        },
        {
            dataField: "Balance",
            caption: "Remain",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80

        },
        {
            dataField: "TotalPOQty",
            caption: "PO Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80,
           
        },
        {
            dataField: "Received",
            caption: "Qty Proceed",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80,
           
        },
        {
            dataField: "Remain",
            caption: "Qty Balance",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 80
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
            //visible: false
        },
    ];
    PO_DxDataGrid = $poDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "POID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Purchase Order List",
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
                    column: "PONo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "TotalCost",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} "
                }
            ]
        },
        columns: ColumnHeaderForPOList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goPODetailInfo(data.POID);
                PO_DxDataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status == 'New') {
                e.rowElement.css('background', 'white');
            }
            else if (e.rowType == 'data' && e.data.Status == 'Completed') {
                e.rowElement.css('background', '#D9B6F2');
            }
            else if (e.rowType == 'data' && e.data.Status == 'Partially Received') {
                e.rowElement.css('background', '#e4d45e');
            }
            else if (e.rowType == 'data' && e.data.Status == 'Fully Received') {
                e.rowElement.css('background', '#90ee90');
            }
            else if (e.rowType == 'data' && e.data.ReceiptStatus == 'Cancel') {
                e.rowElement.css('background', '#ffb6c1');
            }
        }
    }).dxDataGrid("instance");

    $newPOBtn.on('click', newRequestPO);
    $refreshPOListBtn.on('click', loadPOList);
}

/* Description : To get the list of purchase order by searched date period
   Return      : Json data object string for purchase order list */
function loadPOList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SkipLoadingList) return;
        $poPanel.loading();
        DoLog("<-- Load Purchase Order List :: Start");
        saveHistoryForCurrentSearchDate();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/GetAllPOJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                from_date: moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD'),
                to_date: moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD'),
                search_period: $searchPeriodChk.is(":checked").toString(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    PO_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $poPanel.loading('stop');
                DoLog("<-- Load Purchase Order List :: End");
            },
            error: function (xhr, msg) {
                $poPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To view detail information of selected purchase order by clicking one row of the data list
   Parameter   : id ( Purchase Order ID ) */
function goPODetailInfo(id) {
    GotoPage('portal/purchase_order?id=' + id);
}

/* Description : To create a new Purchase Order record*/
function newRequestPO() {
    GotoPage('portal/purchase_order');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadPOList();
}

function KeyBoardNewEvent() {
    newRequestPO();

}

    //#endregion
