$('title').html(get_current_organization_title() + "Generics List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_generic').addClass('active-link');
AutoScrollToGroupMenu('menu_generic');

$("#tab-main").tabs();

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
var isSaveEvtDisable = true;
//#region Load List
Load_List();
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
        Save_Generic("Save");
}
function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Load  List   : Start ");
        $('#panel_list_background').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetGenericJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +

                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $('#panel_list_background').loading('stop');
                    isSaveEvtDisable = true;
                }
                else {
                    reburebuild__iten_generic_table(data.d);
                    $('#panel_list_background').loading('stop');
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
            dataField: "GenericName",
            caption: "Generic Name",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2
            }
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
        }

    ];
}

checkedSinglePage();
function reburebuild__iten_generic_table(data) {
    var dt = new Date();
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "GenericID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Item Generic  List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false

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
                column: "GenericName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            ]
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {

            editRowKey = e.key;
        }
        , onRowInserting: function (e) {

            Save_Generic('', e.data["GenericName"], e.data["Description"]);


        }
        , onRowUpdating: function (e) {

            var _GenericName = e.oldData["GenericName"]; if (e.newData["GenericName"] != null) _GenericName = e.newData["GenericName"];


            var _Description = e.oldData["Description"]; if (e.newData["Description"] != null) _Description = e.newData["Description"];
            Save_Generic(e.oldData["GenericID"], _GenericName, _Description);
        },
        onRowRemoved: function (e) {
            DeleteRecordConfirmation(e.data.GenericID);

        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Save Generic
function Save_Generic(spe_group_id, spe_group_name, desc) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<Save Special group   : Start ");
        $("#panel_list_background2").loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SaveGeneric",
            data: "{ " +
                "'generic_id':'" + spe_group_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'generic_name':'" + spe_group_name + "' " +
                ",'desc':'" + desc + "' " +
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
}
//#endregion

//#region Delete
function DeleteRecordConfirmation(id) {
    ShowConfirmation("Are you sure you want to delete?", "DeleteGeneric", id);
    Load_List();
}

function DeleteGeneric(spe_group_id) {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("< Delete Special group   : Start ");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/DeleteGeneric",
            data: "{ " +
                "'generic_id':'" + spe_group_id + "' " +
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
                    return;
                }            
             
                else if (data.d.toString().split('~')[1] == "We can't find") {
                    $("#panel_list_background2").loading('stop');
                    ShowSuccessMessage("Deleted.");
                    Load_List();
                    return;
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
}
//#endregion

//#region Add Generic
function AddItemGeneric() {
    var detailGrid = $("#gridContainer").dxDataGrid("instance");
    detailGrid.addRow();
}
//#endregion