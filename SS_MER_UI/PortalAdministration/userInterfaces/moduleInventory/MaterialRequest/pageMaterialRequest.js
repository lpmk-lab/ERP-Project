//#region Module Description
/*
  *Module Name         : Material Request List
  *Date of creation    :
  *Author              :

  *Summary of module
   Show the material request (MR) list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <--   Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    4.loadMRListBySearchHistoyDate()
    5.saveHistoryForCurrentSearchDate()

    <--   Functions for Material Request (MR) List -->
    6.delcDxAndEventsForMR()
    7.loadMRList()
    8.goMRDetailInfo(id)
    9.newRequestMR()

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
var MR_DxDataGrid = "";
var $mrDataGrid = $("#gridContainer");
var $mrPanel = $('#panel_list_background');
var $newMRBtn = $('#newMRBtn');
var $refreshMRListBtn = $('#refreshMRListBtn');

$(function () {
    $('title').html(get_current_organization_title() + "Material Request List");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_mr').addClass('active-link');
    AutoScrollToGroupMenu('menu_mr');

    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForMR();
    loadMRListBySearchHistoyDate();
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
    }).on('changeDate', loadMRList);

    $searchPeriodDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            loadMRList();
        }
    });

    $previousDateBtn.on('click', previousDay);
    $nextDateBtn.on('click', nextDay);
    $searchPeriodChk.on('click', loadMRList);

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
function loadMRListBySearchHistoyDate() {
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
    loadMRList();
}

/* Description : To save searched date period as history date in cookie */
function saveHistoryForCurrentSearchDate() {   
    search_history = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $searchPeriodChk.is(":checked") + "~";
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });
}

//#endregion

//#region Functions for Material Request List

/* Description : Declaration dev express functions and events for Material Request (MR) */
var dt = new Date();
function delcDxAndEventsForMR() {
    var ColumnHeaderForMRList = [
        {
            dataField: "MRDate",
            caption: "Request Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            width: 220
        },
        {
            dataField: "MRNo",
            caption: "Request No",
            cssClass: 'cls',
            sortOrder: "desc"
        },
        {
            dataField: "MRType",
            caption: "Request Type",
            cssClass: 'cls'
        },
        {
            dataField: "StationName",
            caption: "Station Name",
            cssClass: 'cls'
        },
        {
            dataField: "RequestToID",
            caption: "Request To",
            cssClass: 'cls'
        }
        ,
        {
            dataField: "MRStatus",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0,
            sortOrder:"asc"
        }
    ];

    MR_DxDataGrid = $mrDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "MRID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Material Request List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "MRDate",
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
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goMRDetailInfo(data.MRID);
                MR_DxDataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.MRStatus.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');            
            }
            else if (e.rowType == 'data' && e.data.MRStatus.indexOf("Checked") != -1) {
                e.rowElement.css('background', '#D9B6F2');            
    }
            else if (e.rowType == 'data' && e.data.MRStatus.indexOf("Requested") != -1) {
                e.rowElement.css('background', '#F6E96C');            
    }

            else if (e.rowType == 'data' && e.data.MRStatus.indexOf("Partial Issued") != -1) {
                e.rowElement.css('background', '#0ab1fc');     
                e.rowElement.css('color', 'white');
            }
            else if (e.rowType == 'data' && e.data.MRStatus == 'Issued') {
                e.rowElement.css('background', '#90ee90');    
            }
            else if (e.rowType == 'data' && e.data.MRStatus == 'Rejected') {
                e.rowElement.css('background', '#ffb6c1');   
            }
        }
    }).dxDataGrid("instance");

    $newMRBtn.on('click', newRequestMR);
    $refreshMRListBtn.on('click', loadMRList);
}

/* Description : To get the list of material request by searched date period
   Return      : Json data object string for material request list */
function loadMRList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SkipLoadingList) return;
        $mrPanel.loading();
        DoLog("<-- Load Material Request List :: Start");
        saveHistoryForCurrentSearchDate();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/GetAllMRJSON",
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
                    MR_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $mrPanel.loading('stop');
                DoLog("<-- Load Material Request List :: End");
            },
            error: function (xhr, msg) {
                $mrPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To view detail information of selected material request by clicking one row of the data list
   Parameter   : id ( Material Request ID ) */
function goMRDetailInfo(id) {
    GotoPage('portal/mr_detail?id=' + id);
}

/* Description : To create a new material request record*/
function newRequestMR() {
    GotoPage('portal/mr_detail');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadMRList();
}

function KeyBoardNewEvent() {
    newRequestMR();

}

    //#endregion
