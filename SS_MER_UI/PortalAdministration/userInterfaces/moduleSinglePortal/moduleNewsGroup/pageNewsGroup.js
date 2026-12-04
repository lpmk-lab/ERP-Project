$('title').html(get_current_organization_title() + "News Group List");


$('#menu_portal').addClass('active-sub');
$('#menu_portal_group').addClass('in');
$('#menu_newsgroup').addClass('active-link');
AutoScrollToGroupMenu('menu_newsgroup');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


Load_List();



function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/GetAllNewsGroupJSON",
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
       
        {
            dataField: "NewsGroupName",
            caption: "News Group Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "NewsGroupCode",
            caption: "News Group Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Seq",
            caption: "Seq",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },







    ];
}
function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        height: 500,
        focusedRowEnabled: true,
        keyExpr: "NewsGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "News Group List",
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
            pageSize: 20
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
                GoNewsGroupDetail(data.NewsGroupID);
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

function GoNewsGroupDetail(id) {
    GotoPage('portal/newsgroup_detail?id=' + id);

}

function NewPageNewsGroup() {
    GotoPage('portal/newsgroup_detail');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();


