$('title').html(get_current_organization_title() + "Items");
$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_favourite').addClass('active-link');


$("#tab-main").tabs();



$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdFavourite.asmx/GetAllFavouriteJSON",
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
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "FavouriteID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Favourite List",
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
                GoFavouriteDetail(data.FavouriteID);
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
            dataField: "Date",
            caption: "Date",
            dataType: "date",
            format: 'dd-MM-yyyy',
            cssClass: 'cls',
            allowHeaderFiltering: false,
        },
        {
            dataField: "MobileID",
            caption: "Mobile ID",
            cssClass: 'cls',

        },
        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls'
        },

        {
            dataField: "Type",
            caption: "Type",
            cssClass: 'cls'
        },

        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },

        {
            dataField: "URL",
            caption: "URL",
            cssClass: 'cls'
        },

    ];
}

checkedSinglePage();
function GoFavouriteDetail(id) {
    GotoPage('portal/favourite_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/favourite_detail');
}

function Refresh() {
    Load_List();
}


