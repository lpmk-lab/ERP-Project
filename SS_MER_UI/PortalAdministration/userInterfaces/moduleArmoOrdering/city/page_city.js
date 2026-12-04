$('title').html(get_current_organization_title() + "Cities");
$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_city').addClass('active-link');

Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCity.asmx/GetAllCityJSON",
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
        keyExpr: "CityID",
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

            SaveCity('', e.data["CityName"], e.data["CityCode"], e.data["Note"]);
            Load_List();

        }, onRowUpdating: function (e) {

            var _cityName = e.oldData["CityName"];
            if (e.newData["CityName"] != null) _cityName = e.newData["CityName"];

            var _cityCode = e.oldData["CityCode"];
            if (e.newData["CityCode"] != null) _cityCode = e.newData["CityCode"];

            var _note = e.oldData["Note"];
            if (e.newData["Note"] != null) _note = e.newData["Note"];

            SaveCity(e.oldData["CityID"], _cityName, _cityCode, _note);
        },
        onRowRemoved: function (e) {
            delete_city(e.data.CityID);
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
            dataField: "CityCode",
            caption: "City Code",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
            
        },
        {
            dataField: "CityName",
            caption: "City Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
        },

        {
            dataField: "Note",
            caption: "Note",

            cssClass: 'cls'
        }

    ];
}

function SaveCity(cityid, cityName, cityCode, note) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCity.asmx/SaveCity",
        data: "{ " +
            "'City_id':'" + cityid + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'City_code':'" + cityCode + "' " +
            ",'City_name':'" + cityName + "' " +
            ",'note':'" + note + "' " +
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

function delete_city(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCity.asmx/DeleteCity",
        data: "{ " +
            "'City_id':'" + id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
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


