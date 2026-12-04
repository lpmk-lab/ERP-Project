$('title').html(get_current_organization_title() + "Branch List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_branch').addClass('active-link');
AutoScrollToGroupMenu('menu_branch');

$("#tab-main").tabs();

$('#tb_search_text').keyup(function (e) {
    Load_List();
});



//#region Load List
Load_List();

function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Load  List   : Start ");
        $('#panel_list_background').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/GetAllBranchAutoCompleteJSON",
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
            dataField: "BranchNo",
            caption: "Branch No",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
         
        },
          {
              dataField: "BranchName",
              caption: "Branch Name",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
         
        },
        {
            dataField: "BranchPhone",
            caption: "Type",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
         
        },
        {
            dataField: "BranchAddress",
            caption: "Address",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2,
                editorType: 'dxTextArea',
                editorOptions: {
                    height: 100,
                },

            }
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
        keyExpr: "BranchID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Branch  List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                column: "BranchNo",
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

            Save_Branch('', e.data["BranchNo"], e.data["BranchName"], e.data["BranchPhone"], e.data["BranchAddress"]);


        }
        , onRowUpdating: function (e) {

            var _BranchNo = e.oldData["BranchNo"]; if (e.newData["BranchNo"] != null) _BranchNo = e.newData["BranchNo"];


            var _BranchName = e.oldData["BranchName"]; if (e.newData["BranchName"] != null) _BranchName = e.newData["BranchName"];
            var _BranchPhone = e.oldData["BranchPhone"]; if (e.newData["BranchPhone"] != null) _BranchPhone = e.newData["BranchPhone"];
            var _BranchAddress = e.oldData["BranchAddress"]; if (e.newData["BranchAddress"] != null) _BranchAddress = e.newData["BranchAddress"];
            Save_Branch(e.oldData["BranchID"], _BranchNo, _BranchName, _BranchPhone, _BranchAddress);
        },
        onRowRemoved: function (e) {
            DeleteRecordConfirmation(e.data.BranchID);

        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Save Generic
function Save_Branch(brandID, BrandNo, BrandName, BranchPhone, BranchAddress) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<Save Special group   : Start ");
        $("#panel_list_background2").loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/SaveBranch",
            data: "{ " +
                "'branch_id':'" + brandID + "' " +
                ",'branch_no':'" + BrandNo + "' " +
                ",'branch_name':'" + BrandName+ "' " +
                ",'address':'" + BranchAddress + "' " +
                ",'phone':'" + BranchPhone + "' " +
                ",'email':'" + '' + "' " +
                ",'fax':'" + '' + "' " +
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
    ShowConfirmation("Are you sure you want to delete?", "DeleteBranch", id);
    Load_List();
}

function DeleteBranch(spe_group_id) {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("< Delete Special group   : Start ");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/DeleteBranch",
            data: "{ " +
                "'branch_id':'" + spe_group_id + "' " +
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