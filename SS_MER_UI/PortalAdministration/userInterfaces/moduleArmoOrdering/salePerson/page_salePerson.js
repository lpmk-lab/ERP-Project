  $('title').html("Sale Person List");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_person').addClass('active-link');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_SalePerson_List();
function Load_SalePerson_List() {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstSalePerson.asmx/GetAllSalePersonJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindSalePersonTable(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function BindSalePersonTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gc_person").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "SalePersonID",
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

            SaveSalePerson('', e.data["SalePersonCode"], e.data["SalePersonName"], e.data["Designation"], e.data["Email"], e.data["Remark"]);
            Load_SalePerson_List();

        }, onRowUpdating: function (e) {

            var _salepersonCode = e.oldData["SalePersonCode"];
            if (e.newData["SalePersonCode"] != null) _salepersonCode = e.newData["SalePersonCode"];

            var _salepersonName = e.oldData["SalePersonName"];
            if (e.newData["SalePersonName"] != null) _salepersonName = e.newData["SalePersonName"];

            var _designation = e.oldData["Designation"];
            if (e.newData["Designation"] != null) _designation = e.newData["Designation"];

            var _email = e.oldData["Email"];
            if (e.newData["Email"] != null) _email = e.newData["Email"];

            var _remark = e.oldData["Remark"];
            if (e.newData["Remark"] != null) _remark = e.newData["Remark"];

            SaveSalePerson(e.oldData["SalePersonID"], _salepersonCode, _salepersonName, _designation, _email, _remark);
        },
        onRowRemoved: function (e) {
            delete_saleperson(e.data.SalePersonID);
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
        columns: Columns,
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [

        {
            dataField: "SalePersonName",
            caption: "Sale Person Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "SalePersonCode",
            caption: "Sale Person Code",
            cssClass: 'cls',
            minWidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Designation",
            caption: "Designation",
            cssClass: 'cls',
           
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls',

        },        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
            minWidth: 100,
        },


    ];
}

function SaveSalePerson(personid, personCode, personName, dsignation, email, Remark) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstSalePerson.asmx/SaveSalePerson",
        data: "{ " +
            "'person_id':'" + personid + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'person_code':'" + personCode + "' " +
            ",'person_name':'" + personName + "' " +
            ",'desgination':'" + dsignation + "' " +
            ",'email':'" + email + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                Load_SalePerson_List();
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

function delete_saleperson(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstSalePerson.asmx/DeleteSalePerson",
        data: "{ " +
            "'person_id':'" + id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                Load_SalePerson_List();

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
    Load_SalePerson_List();
}
//#endregion
