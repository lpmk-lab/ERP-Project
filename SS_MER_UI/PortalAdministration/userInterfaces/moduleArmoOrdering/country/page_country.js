$('title').html(get_current_organization_title() + "Countries");
$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_country').addClass('active-link');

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
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCountry.asmx/GetAllCountryJSON",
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
        keyExpr: "CountryID",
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

            SaveCountry('', e.data["CountryCode"], e.data["CountryName"], e.data["Description"]);
            Load_List();

        }, onRowUpdating: function (e) {

            var _countryCode = e.oldData["CountryCode"];
            if (e.newData["CountryCode"] != null) _countryCode = e.newData["CountryCode"];

            var _countryName = e.oldData["CountryName"];
            if (e.newData["CountryName"] != null) _countryName = e.newData["CountryName"];

            var _desc = e.oldData["Description"];
            if (e.newData["Description"] != null) _desc = e.newData["Description"];

            SaveCountry(e.oldData["CountryID"], _countryCode, _countryName, _desc);
        },
        onRowRemoved: function (e) {
            delete_country(e.data.CountryID);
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

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: true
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
            dataField: "CountryCode",
            caption: "Country Code",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]

        },
        {
            dataField: "CountryName",
            caption: "Country Name",
            cssClass: 'cls',
            minwidth: 100,
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Description",
            caption: "Description",
           
            cssClass: 'cls'
        }


    ];
}

function SaveCountry(countryid, countryCode, countryName, desc) {
    
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCountry.asmx/SaveCountry",
        data: "{ " +
            "'Country_id':'" + countryid + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Country_code':'" + countryCode + "' " +
            ",'Country_name':'" + countryName + "' " +
            ",'description':'" + desc + "' " +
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

function delete_country(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCountry.asmx/DeleteCountry",
        data: "{ " +
            "'Country_id':'" + id + "' " +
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


