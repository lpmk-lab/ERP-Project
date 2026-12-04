$('title').html(get_current_organization_title() + "Issue List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_issue').addClass('active-link');
AutoScrollToGroupMenu('menu_issue');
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



//#region Search History  #3
skip_loading = false;
reload_current_search();
//#endregion

//#region MR List
function BindMRTable(data) {
    Build_MRColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridMRContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        height: 700,
        focusedRowEnabled: true,
        keyExpr: "MRID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Material Request List",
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
        columns: MRColumns,
     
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
                Issue_fromMR("Are you sure you want to issue this record?", "Load_List", data.MRNo + '~' + data.MRID + '~' + data.StationID + '~' + data.StationName);

            }

        }
    }).dxDataGrid("instance");

}

function Issue_fromMR(Message, ContinueFunction, Paramenter1) {
    $('#confirmation_messages').html(Message);
    $('#div_confirmations').modal('show');
    $('#btn_confirmation_yess').on("click", function () {
        if (Paramenter1 == null || Paramenter1 == undefined)
            window[ContinueFunction]();
        else if (Paramenter1 != null || Paramenter1 != undefined)
            GotoPage('portal/issue_detail?mr_no=' + Paramenter1.split('~')[0] + '&mr_id=' + Paramenter1.split('~')[1] + '&station_id=' + Paramenter1.split('~')[2] + '&station_name=' + Paramenter1.split('~')[3]);
        $('#div_confirmations').modal('hide');
    });
}

function IssueConfirmation() {

}
var MRColumns = [];
function Build_MRColumnHeader() {
    MRColumns = [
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
}

function Load_MRList() {
    $('#panel_mr_list_background').loading();
    //#region Search History  #2
    console.log("<-- Load MR  List :: Start");
    if (skip_loading) return;
    save_current_search();
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/GetAllMRDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindMRTable(data.d);
                $('#panel_mr_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    console.log("<-- Load MR  List :: End");
}
//#endregion

//#region Load Issue List
function Load_List() {
    console.log("<-- Load Issue  List :: Start");
    $('#panel_list_background').loading();
    //#region Search History  #2
    if (skip_loading) return;
    save_current_search();
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/GetAllIssueJSON",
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
                BindTable(data.d);
                Load_MRList();                             
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    $('#panel_list_background').loading('stop');
    console.log("<-- Load Issue  List :: End");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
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
            cssClass: 'cls'
        }
    ];
}

function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        height: 700,
        focusedRowEnabled: true,
        keyExpr: "IssueID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Issue List",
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
                    column: "IssueOn",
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
                GoIssueDetail(data.IssueID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

function GoIssueDetail(id) {
    GotoPage('portal/issue_detail?id=' + id);

}

function NewRequest() {
    GotoPage('portal/issue_detail');
}

function Refresh() {

    Load_List();
}
checkedSinglePage();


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



