//#region Module Description
/*
  *Module Name         : Credit Receive List
  *Date of creation    : 01 / 02 / 2022
  *Author              : Nang Nilar Htun

  *Summary of module
   Show the Credit Receive list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <--   Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    4.loadCreditReceiveListBySearchHistoyDate()
    5.saveHistoryForCurrentSearchDate()

    <--   Functions for Credit Receive List -->
    6.delcDxAndEventsForCR()
    7.loadCRList()
    8.goCRDetailInfo(id)
    9.newRequestCR()

    <--   Functions for date period -->
    10.KeyBoardRefreshEvent()
    11.KeyBoardNewEvent() 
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
var CR_DxDataGrid = "";
var $crDataGrid = $("#gridContainer");
var $crPanel = $('#panel_list_background');
var $newReceiveBtn = $('#newReceiveBtn');
var $refreshReceiveListBtn = $('#refreshReceiveListBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Credit Note");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_creditrereceive').addClass('active-link');
    AutoScrollToGroupMenu('menu_creditrereceive');
    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForCR();
    loadCRListBySearchHistoyDate();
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
        .change(loadCRList).on('changeDate', loadCRList);

    $searchPeriodDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            loadCRList();
        }
    });

    $previousDateBtn.on('click', previousDay);
    $nextDateBtn.on('click', nextDay);
    $searchPeriodChk.on('click', loadCRList);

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
function loadCRListBySearchHistoyDate() {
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
    loadCRList();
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
function delcDxAndEventsForCR() {
    var ColumnHeaderForCRList = [
        {
            dataField: "CreditReceivedNo",
            caption: "Receive No",
            cssClass: 'cls',
            sortOrder: "desc",
            width: 200
        },
        {
            dataField: "ReceivedDate",
            caption: "Receive Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            width: 200
        },
        {
            dataField: "CustomerName",
            caption: "Patient",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "ReceivedAmount",
            caption: "Receive Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 150

        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
        },
        {
            dataField: "CreatedByCode",
            caption: "Created By",
            cssClass: 'cls',

        }
    ];
    CR_DxDataGrid = $crDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CreditReceivedID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Credit Receive List",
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
                    column: "CreditReceivedNo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "ReceivedAmount",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} "
                }
            ]
        },
        columns: ColumnHeaderForCRList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goCRDetailInfo(data.CreditReceivedID);
                CR_DxDataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');

            }
            else if (e.rowType == 'data' && e.data.Status.indexOf("Completed") != -1) {
                e.rowElement.css('background', '#90ee90');
            }

            else if (e.rowType == 'data' && e.data.Status == 'Cancelled') {
                e.rowElement.css('background', '#ffb6c1');
            }
        }
    }).dxDataGrid("instance");

    $newReceiveBtn.on('click', newRequestCR);
    $refreshReceiveListBtn.on('click', loadCRList);
}

/* Description : To get the list of purchase order by searched date period
   Return      : Json data object string for purchase order list */
function loadCRList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SkipLoadingList) return;
        $crPanel.loading();
        DoLog("<-- Load Credit Receive List :: Start");
        saveHistoryForCurrentSearchDate();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceive.asmx/GetAllCreditReceiveJSON",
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
                    CR_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $crPanel.loading('stop');
                DoLog("<-- Load Credit Receive List :: End");
            },
            error: function (xhr, msg) {
                $crPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To view detail information of selected purchase order by clicking one row of the data list
   Parameter   : id ( Purchase Order ID ) */
function goCRDetailInfo(id) {
    GotoPage('portal/credit_note?id=' + id);
}

/* Description : To create a new Purchase Order record*/
function newRequestCR() {
    GotoPage('portal/credit_note');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadCRList();
}

function KeyBoardNewEvent() {
    newRequestCR();
}
    //#endregion
