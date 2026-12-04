$('title').html(get_current_organization_title() + "Station List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');

$('#menu_station').addClass('active-link');
AutoScrollToGroupMenu('menu_station');

$("#tab-main").tabs();

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();

function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Load  List   : Start ");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/GetAllStationJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $('#panel_list_background').loading('stop');
                }
                else {
                    reburebuild__station_table(data.d);
                    $('#panel_list_background').loading('stop');
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Load  List   : End ");
}
}



var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "StationCode",
            caption: "Station Code",
            cssClass: 'cls',
            allowEditing :false
            //validationRules: [{ readOnly: true }]
        },
        {
            dataField: "StationName",
            caption: "Station  Name",
            cssClass: 'cls',
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Address",
            caption: "Address",
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            },
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            },
            cssClass: 'cls'
        },

    ];
}

checkedSinglePage();
//function GoBrandDetail(id) {
//    GotoPage('portal/mstBrand_detail?id=' + id);
//}

//function NewRequest() {
//    GotoPage('portal/mstBrand_detail');
//}

//function Refresh() {
//    Load_List();
//}
//function KeyBoardRefreshEvent() {
//    Load_List();

//}
//function KeyBoardNewEvent() {
//    NewRequest();

//}
function reburebuild__station_table(data) {
    var dt = new Date();
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    //$(".barcodeCount").text(result.length);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "StationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Station List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false,

        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 10
        },
        pager: {
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true,
            visible: false
        },
        scrolling: {
            mode: "virtual"
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,
       showRowLines:true,
        searchPanel: {
            visible: true
        },
        height: 700,
        groupPanel: {
            visible: false
        },
        columns: Columns,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false
            ,
            allowDeleting: true,
            confirmDelete: false,
        }, summary: {
            totalItems: [{
                column: "StationCode",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            }
            ]
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {

            editRowKey = e.key;
        }
        , onRowInserting: function (e) {

            Save_Station('', e.data["StationName"], e.data["Remark"], e.data["StationCode"], e.data["Address"]);


        }
        , onRowUpdating: function (e) {

            var _StationName = e.oldData["StationName"]; if (e.newData["StationName"] != null) _StationName = e.newData["StationName"];
            var _StationCode = e.oldData["StationCode"]; if (e.newData["StationCode"] != null) _StationCode = e.newData["StationCode"];
            var _Address = e.oldData["Address"]; if (e.newData["Address"] != null) _Address = e.newData["Address"];


            var _Remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _Remark = e.newData["Remark"];
            Save_Station(e.oldData["StationID"], _StationName, _Remark, _StationCode, _Address);
        },
        onRowRemoved: function (e) {
            DeleteRecordConfirmation(e.data.StationID);
            Load_List();
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

        }
    }).dxDataGrid("instance");
    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);

    //    }
    //});
    function DeleteRecordConfirmation(id) {
        ShowConfirmation("Are you sure you want to delete?", "DeleteStation", id);
    }
}
function Save_Station(station_id, station_title, desc, code,address) {
    DoLog("<Save Special group   : Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/SaveStation",
        data: "{ " +
            "'station_id':'" + station_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'station_title':'" + esc_quot(station_title)   + "' " +
            ",'remark':'" + desc + "' " +
            ",'address':'" + address + "' " +
            ",'code':'" + code + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                Load_List();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                Load_List();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<Save Special group   : End ");
}
function DeleteStation(station_id) {
    DoLog("< Delete Special group   : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/DeleteStation",
        data: "{ " +
            "'station_id':'" + station_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());


                $("#panel_list_background2").loading('stop');
                Load_List();

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString());
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

    DoLog("< Delete Special group   : End ");
}
function AddStation() {
    var detailGrid = $("#gridContainer").dxDataGrid("instance");
    detailGrid.addRow();
}