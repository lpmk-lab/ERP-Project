$('title').html(get_current_organization_title() + "Townships");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_township').addClass('active-link');

var city;
Load_City_List();
function Load_City_List() {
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
                city = JSON.parse(data.d);
            }
            Load_List();
        }
    });
}

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstTownship.asmx/GetAllTownshipJSON",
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
        keyExpr: "TownshipID",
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

            SaveTownship('', e.data["TownshipCode"], e.data["TownshipName"], e.data["TownshipName2"], e.data["CityID"], e.data["Note"]);
            Load_List();

        }, onRowUpdating: function (e) {

            var _townCode = e.oldData["TownshipCode"];
            if (e.newData["TownshipCode"] != null) _townCode = e.newData["TownshipCode"];

            var _townName = e.oldData["TownshipName"];
            if (e.newData["TownshipName"] != null) _townName = e.newData["TownshipName"];

            var _townName2 = e.oldData["TownshipName2"];
            if (e.newData["TownshipName2"] != null) _townName2 = e.newData["TownshipName2"];

            var _cityId = e.oldData["CityID"];
            if (e.newData["CityID"] != null) _cityId = e.newData["CityID"];

            var _note = e.oldData["Note"];
            if (e.newData["Note"] != null) _note = e.newData["Note"];

            SaveTownship(e.oldData["TownshipID"], _townCode, _townName, _townName2, _cityId, _note);
        },
        onRowRemoved: function (e) {
            delete_township(e.data.TownshipID);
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
            dataField: "TownshipCode",
            caption: "Township Code",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "TownshipName",
            caption: "Township Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "TownshipName2",
            caption: "Township Name 2",
            cssClass: 'cls'
        },
        {
            dataField: "CityID",
            caption: "City Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }],
            lookup: {
                dataSource: city,
                displayExpr: "CityName",
                valueExpr: "CityID"

            }
        },
        {
            dataField: "Note",
            caption: "Note",
            cssClass: 'cls'
        },

    ];
}

function SaveTownship(townid, townCode, townName, townName2, cityId, note) {

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstTownship.asmx/SaveTownship",
        data: "{ " +
            "'Township_id':'" + townid + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Township_code':'" + townCode + "' " +
            ",'Township_name':'" + townName + "' " +
            ",'Township_name2':'" + townName2 + "' " +
            ",'City_id':'" + cityId + "' " +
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

function delete_township(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstTownship.asmx/DeleteTownship",
        data: "{ " +
            "'Township_id':'" + id + "' " +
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


