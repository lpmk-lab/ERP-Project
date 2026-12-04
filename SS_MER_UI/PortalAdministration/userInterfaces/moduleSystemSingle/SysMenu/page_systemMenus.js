$('title').html(get_current_organization_title() + "User Menu");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_menu').addClass('active-link');
AutoScrollToGroupMenu('menu_system_menu');

$("#tab-main").tabs();

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/GetAllMenuDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.indexOf("Error") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            else {
                BindTable(data.d);
            }
            $('#panel_list_background').loading('stop');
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
        showBorders: false,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "SysMenuID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Menu List",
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
            visible: false
        },
        paging: {
            pageSize: 20
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },
        scrolling: {
            mode: "virtual",
            useNative: false
        },
        height: function () {
            return (($(window).height()) - 172) + "px";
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
                    column: "Menu Name",
                    summaryType: "count",
                  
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
                GoMenuDetail(data.SysMenuID);
                dataGrid.clearSelection();
            }
        },
    }).dxDataGrid("instance");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "Seq",
            caption: "Seq",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            textalign: 'right',
            width: 80,
        },
        {
            dataField: "MenuGroupName",
            caption: "Group Name",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "MenuName",
            caption: "Menu Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "SubMenuName",
            caption: "Sub Menu Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "MenuLogo",
            caption: "Logo",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "IsHeader",
            caption: "Is Header",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            datatype: "checkbox"
        }
    ];
}

checkedSinglePage();
function GoMenuDetail(id) {

    GotoPage('portal/sysmenu_detail?id=' + id);
}

function NewMenu() {

    GotoPage('portal/sysmenu_detail');
}

function Refresh() {
    Load_List();
}


