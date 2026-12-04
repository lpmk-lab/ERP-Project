$('title').html(get_current_organization_title() + "Warehouse");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_warehouse').addClass('active-link');

var ware_house;
Load_Warehouse_List();
function Load_Warehouse_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdWarehouse.asmx/GetAllWarehouseJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                ware_house = JSON.parse(data.d);
            }
            Load_List();
        }
    });
}

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdWarehouse.asmx/GetAllWarehouseJSON",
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
        focusedRowEnabled: true,
        keyExpr: "WarehouseID",
        editing: {
            mode: "row",
            allowUpdating: true,
            allowAdding: true,
            allowDeleting: true,
            confirmDelete: false
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }, onRowInserting: function (e) {

            SaveWarehouse('', e.data["WarehouseName"], e.data["WarehouseAddress"]);
            Load_List();

        }, onRowUpdating: function (e) {

            var _warehouseName = e.oldData["WarehouseName"];
            if (e.newData["WarehouseName"] != null) _warehouseName = e.newData["WarehouseName"];

            var _warehouseAddress = e.oldData["WarehouseAddress"];
            if (e.newData["WarehouseAddress"] != null) _warehouseAddress = e.newData["WarehouseAddress"];

            SaveWarehouse(e.oldData["WarehouseID"], _warehouseName, _warehouseAddress);
        },
        onRowRemoved: function (e) {
            DeleteWarehouse(e.data.WarehouseID);
        },
        selection: {
            mode: "single"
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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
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
            dataField: "WarehouseName",
            caption: "Warehouse Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }],

        },
        {
            dataField: "WarehouseAddress",
            caption: "Warehouse Address",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
        },
    ];
}

function SaveWarehouse(warehouseid, warehouse_name, warehouse_address) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdWarehouse.asmx/SaveWarehouse",
        data: "{ " +
            "'warehouse_id':'" + warehouseid + "' " +
            ",'name':'" + warehouse_name + "' " +
            ",'address':'" + warehouse_address + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_List();
                return true;
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);

            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            return false;
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            return false;

        }
    });
}

function DeleteWarehouse(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdWarehouse.asmx/DeleteWarehouse",
        data: "{ " +
            "'warehouse_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_List();

            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function Refresh() {
    Load_List();
}

//#endregion


