/* URL and Title of Store Receipt Page */
$('title').html(get_current_organization_title() + "Stock Receive List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_receipt').addClass('active-link');
AutoScrollToGroupMenu('menu_receipt');
$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

/* function Name -ConvertDate (sdate)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To Change the devexpress Date box Selected Date Value To Date String Format(eg-2020/08/01)
   Parameters :Date Fromat From devexpress Date box
    Return     : Date String Format(eg-2020/08/01)
  */

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

/*Creating Date Picker */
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

/*Creating Date box */
$("#dtp_to_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        Load_List();
    }
});

/* function Name -btn_previous_day ()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To get previous day in Date picker
  */
function btn_previous_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

/* function Name -btn_next_day ()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To get next day in Date picker
  */
function btn_next_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

/* function Name -period_search-Click ()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To Show Receipt List  When Click Period Search Check Box
  */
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

/* function Name Load_List()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   10/9 /2020
   Description: To get the list of Receipt form API 
    Parameters :RequestID,searchText,from_date,to_date,search_date,search_period
    Return     : List of Receipt form API
  */
function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
        //#region Search History  #2
        if (skip_loading) return;
        save_current_search();
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/GetAllReceiptJSON",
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
    }
}

/* function BindTable(data)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    9/9 /2020
   Description: To bind the Receipt List to Devexpress Table
    Parameters : Receipt List Json Format String
    Return     : Table of Receipt  List
  */
function BindTable(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        height: GetHeightOfWindow(),
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "ReceiptID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Store Receive List " + dt.getDate().toString() + "/" + (dt.getMonth()+1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "ReceiptOn",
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
                GoReceiptDetail(data.ReceiptID);
                dataGrid.clearSelection();
            }
        },
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.ReceiptStatus.indexOf("New") != -1) {
                e.rowElement.css('background', 'white');
              
} 
            else if (e.rowType == 'data' && e.data.ReceiptStatus.indexOf("Received") != -1) {
                e.rowElement.css('background', '#90ee90');
            }
            else if (e.rowType == 'data' && e.data.ReceiptStatus == 'Cancelled') {
                e.rowElement.css('background', '#ffb6c1');
            }
        }
    }).dxDataGrid("instance");

}

/*Build Column Show the Receipt Data */
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "ReceiptOn",
            caption: "Receive Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm:ss a",
            cssClass: 'cls'
        },
        {
            dataField: "ReceiptNo",
            caption: "Receive No",
            cssClass: 'cls'
        },
        {
            dataField: "SRRefType",
            caption: "Ref Type",
            cssClass: 'cls'
        },
        {
            dataField: "SRRefNo",
            caption: "Ref No",
            cssClass: 'cls'
        },
        {
            dataField: "ReceiptPersonName",
            caption: "Receive By",
            cssClass: 'cls'
        },    
        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls'
        }, 
        {
            dataField: "ReceiptStatus",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0
        }
    ];
}

checkedSinglePage();

/* function GoReceiptDetail(data)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To redirect the Receipt Detail page when Click Each Row in Dev Receipt List Table 
    Parameters :Receipt ID
  */
function GoReceiptDetail(id) {
    GotoPage('portal/store_receive?id=' + id);
}

/* function NewRequest()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To redirect the Receipt Detail page when Click Add New Button
 
  */
function NewRequest() {
    GotoPage('portal/store_receive');
}

/* function Refresh()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: refresh the List of table when Click the Refresh Button
  */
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


