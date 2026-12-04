$('title').html(get_current_organization_title() + "Location List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_location').addClass('active-link');
AutoScrollToGroupMenu('menu_location');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#tb_search_text').keyup(function (e) {
    Load_List();
});
Load_List();


function dateChanged(ev) {
    Load_List();
}

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

//#region Search History  #3
skip_loading = false;
//reload_current_search();
//#endregion


function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
    //#region Search History  #2
    //if (skip_loading) return;
    //save_current_search();
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocation",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }
            else {
                ShowErrorBoxMessage("Error : You don't have permission to view this record.");
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "LocationCode",
            caption: "Location Code",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
         {
            dataField: "LocationName",
            caption: "Location Name",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: 220,
            sortIndex: 1,
            sortOrder: "asc"
        },
        {
            dataField: "LocationType",
            caption: "Location Type",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }, {
            dataField: "Description",
            caption: "Description ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
    ];
}
function BindTable(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: data,
        showBorders: true,
        height: GetHeightOfWindow(),
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Location Name List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "LocationCode",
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
                GoLocatonDetail(data.LocationID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);

    //    }
    //});
}

function GoLocatonDetail(id) {
    GotoPage('portal/location_detail?id=' + id);

}

function NewLocation() {
    GotoPage('portal/location_detail');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();


$('#date_search').click(function () {
    Load_List();
});

//#region Search History  #1
//function save_current_search() {
//    search_history_ads = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
//        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
//        $('#date_search').is(":checked") + "'~" +
//        $('#period_search').is(":checked") + "~";
//    $.cookie('advanced_list_search_ads', search_history_location, { expires: 1, path: '/' });
//}

//function reload_current_search() {
//    skip_loading = true;
//    search_history_location = $.cookie('advanced_list_search_ads');

//    if (search_history_location != "" && search_history_location != null) {
//        var from_date = moment(search_history_ads.split('~')[0]).format('YYYY-MM-DD');
//        $('#dp_calendar').datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

//        var to_date = moment(search_history_ads.split('~')[1]).format('YYYY-MM-DD');
//        $("#dtp_to_date").dxDateBox({ type: "date", value: to_date });

//        if (search_history_ads.split('~')[2] == "true")
//            $("#date_search").prop("checked", true);

//        if (search_history_ads.split('~')[3] == "true")
//            $("#period_search").prop("checked", true);
//    }

//    skip_loading = false;
//    Load_List();
//}
//#endregion


//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();

}
function KeyBoardNewEvent() {
    NewLocation();

}

//#endregion



