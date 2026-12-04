//#region Module Description
/*
  *Module Name         : Credit Paid Remain List
  *Date of creation    : 01 / 02 / 2022

  *Summary of module
   Show the Credit Paid Remain list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <--   Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    5.saveHistoryForCurrentSearchDate()

    <--   Functions for Credit Paid Remain List -->
    7.loadCreditPaidRemainList()
    9.newCreditPaid()

    <--   Functions for date period -->
    10.KeyBoardRefreshEvent()
    11.KeyBoardNewEvent()

  *History of modification
   1. Date  : 01 / 02 / 2022
      Author: Khin Theint ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
////#endregion
//* function Name -btn_previous_day()
//Author1: Systematic
//Author2: La Pyae Min Khant
//Date: 9 / 9 / 2020
//Description: To get previous day in Date picker
//    * /
function btn_previous_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}
/* function Name -btn_next_day ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get next day in Date picker
  */
function btn_next_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

/* Variables for date period */
var $searchDateCalendar = $('#dp_calendar');
var $searchPeriodDateBox = $("#dtp_to_date");
var $previousDateBtn = $('#previousDate_btn');
var $nextDateBtn = $("#nextDate_btn");
var $searchDateChk = $('#date_search');
var $searchPeriodChk = $('#period_search');
var $searchTmrDueDate = $('#tmr_due_date');

/* When starting the first loading page with the history date initially, we will bind dates to the calendar and date box.
 * Once the dates are binded, have the date-changed events to show the list but we don't want to do these events in the first loading page
 * and want to show the list after binding all history date.So we check this condition with the "SkipLoadingList" variable. */
var SkipLoadingList;


/* Variables for Material Request */
var CPR_DxDataGrid = "";
var $crDataGrid = $("#gridContainer");
var $crPanel = $('#panel_list_background');
var $newPaidBtn = $('#newReceiveBtn');
var refreshCRListBtn = $('#refreshCRListBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Payable  Balance");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_creditpaidremain').addClass('active-link');
    ScrollToGroupMenu('menu_creditpaidremain');
    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForCR();
    SkipLoadingList = false;
    loadCPRListBySearchHistoyDate();
});
function ScrollToGroupMenu(elementId) {
    var targetElement = document.getElementById(elementId);

    if (!targetElement) {
        console.warn("ScrollToGroupMenu: Element with ID '" + elementId + "' not found.");
        return;
    }

    // Optionally, scroll the window
    targetElement.scrollIntoView({
        behavior: 'smooth',   // can be 'auto' or 'smooth'
        block: 'start',       // 'start', 'center', 'end', or 'nearest'
        inline: 'nearest'
    });

    console.log("ScrollToGroupMenu: Scrolled to #" + elementId);
}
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
        .change(loadCreditPaidRemainList).on('changeDate', loadCreditPaidRemainList);

    $searchPeriodDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            loadCreditPaidRemainList();
        }
    });


    $previousDateBtn.on('click', previousDay);
    $nextDateBtn.on('click', nextDay);
    $searchDateChk.on('click', loadCreditPaidRemainList);
    $searchPeriodChk.on('click', loadCreditPaidRemainList);
    $searchTmrDueDate.on('click', loadCreditPaidRemainList);
}

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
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
function loadCPRListBySearchHistoyDate() {
    SkipLoadingList = true;
    var search_history = $.cookie('advanced_list_search');

    if (search_history != "" && search_history != null) {
        var from_date = moment(search_history.split('~')[0]).format('YYYY-MM-DD');
        $searchDateCalendar.datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history.split('~')[1]).format('YYYY-MM-DD');
        $searchPeriodDateBox.dxDateBox({ type: "date", value: to_date });

        if (search_history.split('~')[2] == "true")
            $searchDateChk.prop("checked", true);

        if (search_history.split('~')[3] == "true")
            $searchPeriodChk.prop("checked", true);
    }
    SkipLoadingList = false;
    loadCreditPaidRemainList();
}

/* Description : To save searched date period as history date in cookie */
function saveHistoryForCurrentSearchDate() {
    var search_history = moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $searchDateChk.is(":checked") + "~";
    $searchPeriodChk.is(":checked") + "~";
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });

}

//#endregion

//#region Functions for Purchase Order List

/* Description : Declaration dev express functions and events for Purchase Order (PO) */
function delcDxAndEventsForCR() {
    var ColumnHeaderForPaidRemainList = [
        {
            dataField: "SupplierName",
            caption: "Supplier Name",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "PONo",
            caption: "PO No",
            cssClass: 'cls'
        },
        {
            dataField: "PODate",
            caption: "PO Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            sortOrder:"desc"
        },
        {
            dataField: "DueDate",
            caption: "Due Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "SupplierCode",
            caption: "Supplier Code",
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "TotalCost",
            caption: "Total Cost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "Balance",
            caption: "Remain Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        }
    ];
    CPR_DxDataGrid = $crDataGrid.dxDataGrid({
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
            fileName: "Credit Paid Remain List",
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
                    column: "PODate",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "Balance",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} "
                }
            ]
        },
        columns: ColumnHeaderForPaidRemainList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        }, onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goPODetailInfo(data.POID);
                PO_DxDataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && ConvertDate(e.data.DueDate) <= ConvertDate(new Date())) {
                e.rowElement.css('background', '#ffb6c1');
            }


        }
    }).dxDataGrid("instance");

    $newPaidBtn.on('click', newCreditPaid);
    refreshCRListBtn.on('click', loadCreditPaidRemainList);
}
function goPODetailInfo(id) {
    GotoPage('portal/purchase_order?id=' + id);
}
/* Description : To get the list of purchase order by searched date period
   Return      : Json data object string for purchase order list */
function loadCreditPaidRemainList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $crPanel.loading();
        if (SkipLoadingList) return;
        saveHistoryForCurrentSearchDate();
        DoLog("<-- Load Credit Remain List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/GetAllCrediPaidRemainJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                from_date: moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD'),
                to_date: moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD'),
                search_period: $searchPeriodChk.is(":checked").toString(),
                tmr_due_date: $searchTmrDueDate.is(":checked").toString()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    CPR_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $crPanel.loading('stop');
                DoLog("<-- Load Credit Remain List :: End");
            },
            error: function (xhr, msg) {
                $crPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To create a new Purchase Order record*/
function newCreditPaid() {
    GotoPage('portal/payable_note');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadCreditPaidRemainList();
}

function Refresh() {
    loadCreditPaidRemainList();
}

function KeyBoardNewEvent() {
    newCreditPaid();
}
  //#endregion



