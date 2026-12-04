$('title').html(get_current_organization_title() + "Country List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');

$('#menu_country').addClass('active-link');
AutoScrollToGroupMenu('menu_country');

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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Country.asmx/GetAllCountryJSON",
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
                } else {
                    reburebuild__country_table(data.d);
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
            dataField: "CountryCode",
            caption: "Country Code",

            cssClass: 'cls',
            allowEditing: false
          //  validationRules: [{ type: "required" }]
        },
        {
            dataField: "CountryName",
            caption: "Country  Name",
            sortIndex: 1,
            sortOrder: "asc",
            cssClass: 'cls',
            validationRules: [{ type: "required" }]
        },
        {
            dataField: "Description",
            caption: "Description",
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
function reburebuild__country_table(data) {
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
        keyExpr: "CountryID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Item Country List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false,

        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize:10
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
        showRowLines: true,
        searchPanel: {
            visible: true
        },
        height: GetHeightOfWindow(),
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
                column: "CountryName",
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

            Save_country('', e.data["CountryName"], e.data["Description"], e.data["CountryCode"]);


        }
        , onRowUpdating: function (e) {

            var _CountryName = e.oldData["CountryName"]; if (e.newData["CountryName"] != null) _CountryName = e.newData["CountryName"];
            var _CountryCode = e.oldData["CountryCode"]; if (e.newData["CountryCode"] != null) _CountryCode = e.newData["CountryCode"];


            var _Description = e.oldData["Description"]; if (e.newData["Description"] != null) _Description = e.newData["Description"];
            Save_country(e.oldData["CountryID"], _CountryName, _Description, _CountryCode);
        },
        onRowRemoved: function (e) {
            DeleteRecordConfirmation(e.data.CountryID);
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
}
function DeleteRecordConfirmation(id) {
    ShowConfirmation_New("Are you sure you want to delete?", "DeleteCountry", id);
}
function Save_country(country_id, country_title, desc, code) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<Save Special group   : Start ");
        $("#panel_list_background2").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Country.asmx/SaveCountry",
            data: "{ " +
                "'country_id':'" + country_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'country_title':'" + esc_quot(country_title) + "' " +
                ",'remark':'" + desc + "' " +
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
    }
    DoLog("<Save Special group   : End ");
}
function DeleteCountry(country_id) {
    DoLog("< Delete Special group   : Start ");
    Pace.start();
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Country.asmx/DeleteCountry",
            data: "{ " +
                "'country_id':'" + country_id + "' " +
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
                    ShowSuccessMessage("Deleted.");
                    Load_List();

                } else if (data.d.toString().split('~')[1] == "We can't find") {
                    $("#panel_list_background2").loading('stop');
                    ShowSuccessMessage("Deleted.");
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
    }
    DoLog("< Delete Special group   : End ");
}
function AddCountry() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        var detailGrid = $("#gridContainer").dxDataGrid("instance");
        detailGrid.addRow();
    }
}