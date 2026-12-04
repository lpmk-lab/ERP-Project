$('title').html(get_current_organization_title() + "Program Groups");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_programGroup').addClass('active-link');
AutoScrollToGroupMenu('menu_programGroup');


$("#tab-main").tabs();
var user_Control = [];
user_Control = JSON.parse(localStorage.getItem('UserControl'));
if (user_Control != null) {
    if (user_Control.AllowCreate) {
        $(".usercontrol_create").css("display", "block");
    }
    if (user_Control.AllowDelete) {
        $(".usercontrol_delete").css("display", "block");
    }

};

Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/GetAllProgramgroupJSON",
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
    //var dataGrid = $("#gridContainer").dxDataGrid({
    //    dataSource: result,
    //    showBorders: true,
    //    rowAlternationEnabled: true,
    //    showRowLines: true, 
    //    focusedRowEnabled: true,
    //    loadPanel: {
    //        enabled: true
    //    },   
    //    keyExpr: "UserID",
    //    selection: {
    //        mode: "single"
    //    },
    //    "export": {
    //        enabled: true,
    //        fileName: "User",
    //        allowExportSelectedData: false
    //    },
    //    headerFilter: {
    //        visible: true
    //    },
    //    hoverStateEnabled: true,
    //    paging: {
    //        pageSize: 20
    //    },
    //    pager: {
    //        showPageSizeSelector: true,
    //        allowedPageSizes: [20, 40, 60],
    //        showInfo: true
    //    },

    //    allowColumnReordering: true,
    //    allowColumnResizing: true,
    //    columnResizingMode: "nextColumn",
    //    columnMinWidth: 50,
    //    columnAutoWidth: true,
    //    grouping: {
    //        autoExpandAll: true
    //    },

    //    searchPanel: {
    //        visible: true
    //    },
    //    groupPanel: {
    //        visible: true
    //    },
    //    columns: Columns,
    //    onContentReady: function (options) {
    //        var $dataGridElement = options.element,
    //            isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

    //        $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
    //    },
    //    onSelectionChanged: function (selectedItems) {
    //        var data = selectedItems.selectedRowsData[0];
    //        if (data) {
    //            GoUser(data.UserID);
    //        }
    //    }
    //}).dxDataGrid("instance");

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        columnHidingEnabled: true,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        height: 700,
        focusedRowEnabled: true,
        loadPanel: {
            enabled: true
        },
        keyExpr: "SystemGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "User",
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
        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        searchPanel: {
            visible: true
        },
        groupPanel: {
            emptyPanelText: "Use the context menu of header columns to group data",
            visible: true
        },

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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoProgramGroup(data.SystemGroupID);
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
            dataField: "GroupSeq",
            caption: "Sequence",
            cssClass: 'cls',

        },
        {
            dataField: "GroupCode",
            caption: "Group Code",
            cssClass: 'cls',

        },
        {
            dataField: "GroupName",
            caption: "Group Name",
            cssClass: 'cls',

        },
        {
            dataField: "Note",
            caption: "Note",
            encodeHtml: false,
            cssClass: 'cls',

        },
        {
            dataField: "AllowUse",
            caption: "AllowUse",
            cssClass: 'cls',

        },




    ];
}


checkedSinglePage();
function GoProgramGroup(id) {
    GotoPage('Portal/programGroup?id=' + id);
}
function NewProgramGroup() {
    GotoPage('Portal/programGroup');
}


function Refresh() {
    Load_List();
}





//#region User Role Drop Down










