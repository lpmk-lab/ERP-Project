$('title').html("Places");
$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_place').addClass('active-link');
AutoScrollToGroupMenu('menu_place');

$("#tab-main").tabs();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
$('.user').html($.cookie('staffname'));
$('.usercompany').html($.cookie('companyname'));
var login_company_id = "";
if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
    login_company_id = $.cookie('LoginCompanyID');

}
var user_id = "";
if ($.cookie('userid') != null && $.cookie('userid') != "") {
    user_id = $.cookie('userid');

}

Load_List();


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Place.asmx/GetAllPlaceJSON",
        data: "{ " +
            "'RequestID':'" + user_id + "' " +
            ",'CompanyID':'" + login_company_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        height: 600,
        focusedRowEnabled: true,
        keyExpr: "PlaceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Place List",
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

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: true
        },
        paging: {
            pageSize: 50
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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoPlaceDetail(data.PlaceID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);

        }
    });
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "CompanyName",
            caption: "Company Name",
            cssClass: 'cls'
        },
        {
            dataField: "StaffName",
            caption: "Staff Name",
            cssClass: 'cls'
        },
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "Lat",
            caption: "Lat",
            cssClass: 'cls'
        },
        {
            dataField: "Long",
            caption: "Long",
            cssClass: 'cls'
        }

       
    ];
}

//checkedSinglePage();
function GoPlaceDetail(id) {
    GotoPage('portal/place_detail?id=' + id);
}

function NewPlace() {
    GotoPage('portal/place_detail');
}

function Refresh() {
    Load_List();
}

function KeyBoardRefreshEvent() {
    Load_List();
}

function KeyBoardNewEvent() {
    NewPlace();
}
