$('title').html(get_current_organization_title() + "ItemGroup");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_itemGroup').addClass('active-link');

var item_group;
Load_ItemGroup_List();
function Load_ItemGroup_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroupJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                item_group = JSON.parse(data.d);
            }
            Load_List();
        }
    });
}

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroupJSON",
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
        keyExpr: "ItemGroupID",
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

            SaveItemGroup('', e.data["ItemGroupCode"], e.data["ItemGroupName"], e.data["ItemGroupSeq"], e.data["Note"]);
            Load_List();

        }, onRowUpdating: function (e) {

            var _itemGroupCode = e.oldData["ItemGroupCode"];
            if (e.newData["ItemGroupCode"] != null) _itemGroupCode = e.newData["ItemGroupCode"];

            var _itemGroupName = e.oldData["ItemGroupName"];
            if (e.newData["ItemGroupName"] != null) _itemGroupName = e.newData["ItemGroupName"];

            var _itemGroupSeq = e.oldData["ItemGroupSeq"];
            if (e.newData["ItemGroupSeq"] != null) _itemGroupSeq = e.newData["ItemGroupSeq"];

            var _note = e.oldData["Note"];
            if (e.newData["Note"] != null) _note = e.newData["Note"];

            SaveItemGroup(e.oldData["ItemGroupID"], _itemGroupCode, _itemGroupName, _itemGroupSeq, _note);
        },
        onRowRemoved: function (e) {
            DeleteItemGroup(e.data.ItemGroupID);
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

        //height: 600,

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
            dataField: "ItemGroupCode",
            caption: "Item Group Code",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "ItemGroupName",
            caption: "Item Group Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "ItemGroupSeq",
            caption: "Seq",
            cssClass: 'cls',
        },
 
        {
            dataField: "Note",
            caption: "Note",
            cssClass: 'cls'
        },

    ];
}

function SaveItemGroup(groupid, groupCode, groupName, groupSeq, groupNote) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemGroup.asmx/SaveItemGroup",
        data: "{ " +
            "'group_id':'" + groupid + "' " +
            ",'group_code':'" + groupCode + "' " +
            ",'group_name':'" + groupName + "' " +
            ",'group_seq':'" + groupSeq + "' " +
            ",'note':'" + groupNote + "' " +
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

function DeleteItemGroup(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemGroup.asmx/DeleteItemGroup",
        data: "{ " +
            "'group_id':'" + id + "' " +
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


