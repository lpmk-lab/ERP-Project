//#region Module Description
/*
  *Module Name         : Credit Remain List
  *Date of creation    : 01 / 02 / 2022

  *Summary of module
   Show the Credit Remain list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <--   Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    4.loadRemainListBySearchHistoyDate()
    5.saveHistoryForCurrentSearchDate()

    <--   Functions for Credit Remain List -->
    6.delcDxAndEventsForCreditRemain()
    7.loadCreditRemainList()
    9.newCreditReceive()

    <--   Functions for date period -->
    10.KeyBoardRefreshEvent()
    11.KeyBoardNewEvent()

  *History of modification
   1. Date  : 01 / 02 / 2022
      Author: Nang Nilar Tun ( Systematic )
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
var $searchDateChk = $('#date_search');
var $searchPeriodChk = $('#period_search');
var $searchTmrDueDate = $('#tmr_due_date');

/* When starting the first loading page with the history date initially, we will bind dates to the calendar and date box.
 * Once the dates are binded, have the date-changed events to show the list but we don't want to do these events in the first loading page
 * and want to show the list after binding all history date.So we check this condition with the "SkipLoadingList" variable. */
var SkipLoadingList;

//function Name -btn_previous_day()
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

/* Variables for Material Request */
var CR_DxDataGrid = "";
var $crDataGrid = $("#gridContainer");
var $crPanel = $('#panel_list_background');
var $newReceiveBtn = $('#newReceiveBtn');
var $refreshCRListBtn = $('#refreshCRListBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Credit Balance");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_creditremain').addClass('active-link');
    AutoScrollToGroupMenu('menu_creditremain');
    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForCR();
    SkipLoadingList = false;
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
    $searchDateChk.on('click', loadCRList);
    $searchPeriodChk.on('click', loadCRList);
    $searchTmrDueDate.on('click', loadCRList);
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
function loadCRListBySearchHistoyDate() {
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
    loadCRList();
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
    var ColumnHeaderForCRList = [
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "InvoiceNo",
            caption: "Invoice No",
            cssClass: 'cls'
        },
        {
            dataField: "InvoiceDate",
            caption: "Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            sortOrder:"desc"
        },
        {
            dataField: "CreditDueDate",
            caption: "Alert Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Customer Code",
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "TotalCost",
            caption: "Total Cost	",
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
        keyExpr: "InvoiceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Credit Remain List",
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
                    column: "InvoiceDate",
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
        columns: ColumnHeaderForCRList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },     
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && ConvertDate(e.data.CreditDueDate) <= ConvertDate(new Date())) {
                e.rowElement.css('background', '#ffb6c1');
            }
        

        }
    }).dxDataGrid("instance");

    $newReceiveBtn.on('click', newCreditReceive);
    $refreshCRListBtn.on('click', loadCRList);
}

/* Description : To get the list of purchase order by searched date period
   Return      : Json data object string for purchase order list */
function loadCRList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $crPanel.loading();
        if (SkipLoadingList) return;
        saveHistoryForCurrentSearchDate();     
        DoLog("<-- Load Credit Remain List :: Start");    
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetAllCreditInvoiceJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                searchText: "",
                from_date: moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD'),
                to_date: moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD'),
                search_date: $searchDateChk.is(":checked").toString(),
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
                    CR_DxDataGrid.option('dataSource', JSON.parse(data.d));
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
function newCreditReceive() {
    GotoPage('portal/credit_note');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadCRList();
}

function Refresh() {
    loadCRList();
}

function KeyBoardNewEvent() {
    newCreditReceive();
}
  //#endregion



