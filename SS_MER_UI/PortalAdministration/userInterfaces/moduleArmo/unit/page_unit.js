//#region product option  
//#region product option  
$('title').html("Unit List");


$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_unit').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
Load_unit_List();
function Load_unit_List() {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Unit.asmx/GetAllUnitJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindUnitTable(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindUnitTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gc_unit").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "UnitID",
        editing: {
            mode: "row",
            allowUpdating: true,
            allowAdding: true,
            allowDeleting: true,
            confirmDelete: false,
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }, onRowInserting: function (e) {

            SaveUnit('', e.data["UnitName"], e.data["UnitName_Uni"], e.data["Remark"]);
            Load_unit_List();

        }, onRowUpdating: function (e) {

            var _unitName = e.oldData["UnitName"];
            if (e.newData["UnitName"] != null) _unitName = e.newData["UnitName"];

            var _unitName_Uni = e.oldData["UnitName_Uni"];
            if (e.newData["UnitName_Uni"] != null) _unitName_Uni = e.newData["UnitName_Uni"];

            var _remark = e.oldData["Remark"];
            if (e.newData["Remark"] != null) _remark = e.newData["Remark"];

            SaveUnit(e.oldData["UnitID"], _unitName, _unitName_Uni, _remark);
        },
        onRowRemoved: function (e) {
            delete_unit(e.data.UnitID);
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
        columnResizingMode: "nextColumn",
        columnMinWidth: 30,
        columnAutoWidth: false,
        columnChooser: {
            enabled: true,
            mode: "select"
        },
        columns: UnitColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },

    }).dxDataGrid("instance");

    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);

        }
    });
}

var UnitColumns = [];
function Build_ColumnHeader() {
    UnitColumns = [

        {
            dataField: "UnitName",
            caption: "Unit Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "UnitName_Uni",
            caption: "Unit Name UniCode",
            cssClass: 'cls',
            minWidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
            minWidth: 100,
        },


    ];
}



function SaveUnit(unitid, unitName, unitNameUni, Remark) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Unit.asmx/SaveUnit",
        data: "{ " +
            "'unit_id':'" + unitid + "' " +
            ",'unit_name':'" + unitName + "' " +
            ",'unit_name_uni':'" + unitNameUni + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_unit_List();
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

function delete_unit(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Unit.asmx/DeleteUnit",
        data: "{ " +
            "'unit_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_unit_List();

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

//#endregion
