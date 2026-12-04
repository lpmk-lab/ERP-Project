//#region Module Description
/*
  *Module Name         : Material Request List
  *Date of creation    :
  *Author              :

  *Summary of module
   Show the material request (MR) list by the history dates initially.If no searched history dates, show the list by today date.
   Can search the list with date period , create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module
    <-- Functions for date period -->
    1.delcDxAndEventsForDatePeriod()
    2.previousDay()
    3.nextDay()
    4.loadStockIssuesListBySearchHistoyDate()
    5.saveHistoryForCurrentSearchDate()

    <-- Functions for Store Issues List -->
    6.delcDxAndEventsForStockIssue()
    7.loadStockIssuesList()
    8.goStockIssuesDetailInfo(id)

    <-- Functions for Material Request List -->
    9.delcDxAndEventsForMR()
    10.loadMRList()
    11.issue_fromMR(Message, MRID, MRNo, StationID, StationName)

    <-- Functions for keyboard shortcut -->
    12.KeyBoardRefreshEvent()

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

/* Variables for store issues */
var StockIssues_DataGrid = "";
var $stockIssuesListPanel = $('#stockIssues_panel_list_background');
var $stockIssuesDataGrid = $("#stockIssues_gridContainer");
var $refreshStockIssueListBtn = $('#refreshStockIssuesListBtn');

/* Variables for Material Request */
var MR_DataGrid = "";
var $mrListPanel = $('#mr_panel_list_background');
var $mrDataGrid = $("#mr_gridContainer");

$(function () {
    $('title').html(get_current_organization_title() + "Issue List");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_issue').addClass('active-link');
    AutoScrollToGroupMenu('menu_issue');

    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    delcDxAndEventsForStockIssue();
    delcDxAndEventsForMR();
    loadMRList();
    loadStockIssuesListBySearchHistoyDate();
    

});
function reFreshBtnClick(){
    loadMRList();
}
//#region Functions for date period

/* Description : Declaration dev express functions and events for date period */
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
function delcDxAndEventsForDatePeriod() {

    $searchDateCalendar.datepicker({
        format: "dd/ MM/yyyy",
        todayBtn: "linked",
        autoclose: true,
        todayHighlight: true,
        setDate: new Date()
    })
        .on('changeDate', loadStockIssuesList);

    $searchPeriodDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            loadStockIssuesList();
        }
    });

    $previousDateBtn.on('click', previousDay);
    $nextDateBtn.on('click', nextDay);
    $searchPeriodChk.on('click', loadStockIssuesList);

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
function loadStockIssuesListBySearchHistoyDate() {  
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
    loadStockIssuesList();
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

//#region Functions for Store Issues List

/* Description : Declaration dev express functions and events for Store Issues */
var dt = new Date();
function delcDxAndEventsForStockIssue() {
    var ColumnHeaderStockIssue = [
        {
            dataField: "IssueOn",
            caption: "Issue Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "IssueNo",
            caption: "Issue No",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "desc"
        },
        {
            dataField: "MRNo",
            caption: "MR No",
            cssClass: 'cls'
        },
        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls'
        },
        {
            dataField: "IssueStatus",
            caption: "Status",
            cssClass: 'cls',
            groupIndex:0
        }
    ];
    StockIssues_DataGrid = $stockIssuesDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        height: GetHeightOfWindow(),
        focusedRowEnabled: true,
        keyExpr: "IssueID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Store Issue List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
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

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        searchPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        summary: {
            totalItems: [
                {
                    column: "IssueOn",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: ColumnHeaderStockIssue,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goStockIssuesDetailInfo(data.IssueID);
                StockIssues_DataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.IssueStatus.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');

            }
            else if (e.rowType == 'data' && e.data.IssueStatus.indexOf("Issued") != -1) {
                e.rowElement.css('background', '#90ee90');
            }
            else if (e.rowType == 'data' && e.data.IssueStatus.indexOf("Rejected") != -1) {
                e.rowElement.css('background', '#ffb6c1');
            }
        }
    }).dxDataGrid("instance");
    $refreshStockIssueListBtn.on('click', reFreshBtnClick);
}

/* Description : To get the list of store issues list by searched date period
    Return      : Json data object string for store issues list */
function loadStockIssuesList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SkipLoadingList) return;
        saveHistoryForCurrentSearchDate();
        $stockIssuesListPanel.loading();
        DoLog("<-- Load Store Issues List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/GetAllIssueJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                from_date: moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD'),
                to_date: moment($searchPeriodDateBox.dxDateBox('instance').option('value')).format('YYYY-MM-DD'),
                search_date: moment($searchDateCalendar.datepicker("getDate")).format('YYYY-MM-DD'),
                search_period: $searchPeriodChk.is(":checked").toString()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    StockIssues_DataGrid.option('dataSource', JSON.parse(data.d));
                }
                $stockIssuesListPanel.loading('stop');
                DoLog("<-- Load Store Issues List :: End");
            },
            error: function (xhr, msg) {
                $stockIssuesListPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To view detail information of selected store issue by clicking one row of the data list
    Parameter   : id ( Store Issue ID ) */
function goStockIssuesDetailInfo(id) {
    GotoPage('portal/issue_detail?id=' + id);
}


//#endregion

//#region Functions for Material Request List

/* Description : Declaration dev express functions and events for Material Request (MR) */
function delcDxAndEventsForMR() {
    var ColumnHeaderForMRList = [
        {
            dataField: "MRDate",
            caption: "MR Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "MRNo",
            caption: "Request No",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "desc"
        },
        {
            dataField: "MRType",
            caption: "Request Type",
            cssClass: 'cls'
        }
    ];
    MR_DataGrid = $mrDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        height: GetHeightOfWindow(),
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
        searchPanel: {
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

        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.MRStatus == "Partial Issued") {
                e.rowElement.css('background', '#0ab1fc');
                e.rowElement.css('color', '#FAFAFA');
            }
            else {
                e.rowElement.css('color', '#333');
            }

        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                issue_fromMR("Are you sure you want to issue this record?", data.MRID, data.MRNo, data.StationID, data.StationName);
           
            }

        }
    }).dxDataGrid("instance");
}

/* Description : To get the list of material request with only status (Requested,Partial Issued)
    Return      : Json data object string for material request list */
function loadMRList() {

    $mrListPanel.loading();
    DoLog("<-- Load Material Request List :: Start");
    
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/GetAllMRDataJSON",
        data: JSON.stringify({
             RequestID : get_current_user_id() ,
            }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.indexOf("Error") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            else {
                MR_DataGrid.option('dataSource', JSON.parse(data.d));
            }        
            $mrListPanel.loading('stop');
            DoLog("<-- Load Material Request List :: End");
        },
        error: function (xhr, msg) {
            $mrListPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Description : To create new issues for selected material request record
    * Parameter   : Message (Confirmation Message),
                    MRID (Material Request ID),
                    MRNo (Material Request No),
                    StationID (Station ID),
                    StationID (Station No),
    Return      : If sure to create , go to issues form to create with ID and No. of Material Request and ID and Name of Station  */
function issue_fromMR(Message, MRID, MRNo, StationID, StationName) {
$('#confirmation_messages').html(Message);
$('#div_confirmations').modal('show');
$('#btn_confirmation_yess').on("click", function () {
    GotoPage('portal/issue_detail?mr_id=' + MRID + '&mr_no=' + MRNo + '&station_id=' + StationID + '&station_name=' + StationName);
    $('#div_confirmations').modal('hide');
});
    $('#btn_confirmation_no').on("click", function () {
        GotoPage('portal/issue_list');
    });
    }
    //#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
  loadStockIssuesList();
}
//#endregion