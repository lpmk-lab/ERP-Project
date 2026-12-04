$('title').html(get_current_organization_title() + "Speciality Group List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');

$('#menu_allergy_group').addClass('active-link');
AutoScrollToGroupMenu('menu_allergy_group');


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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyTypeGroup.asmx/GetAllAllergyTypeGroupJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                reburebuild__table(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var result = [{
    "StatusID": "Active",
    "StatusName": "Active"
},
{
    "StatusID": "Inactive",
    "StatusName": "Inactive"
}
];

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "AllergyTypeGroupName",
            caption: "Allergy Type Group Name",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2,

            },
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
function reburebuild__table(data) {

    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    //$(".barcodeCount").text(result.length);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "AllergyTypeGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Allergy Type Group  List",
            allowExportSelectedData: false,

        },
        height: 700,
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: true
        },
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
            confirmDelete: true,
        }, summary: {
            totalItems: [{
                column: "AllergyTypeGroupName",
                summaryType: "count",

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

            Save_AllergyType_group('', e.data["AllergyTypeGroupName"], e.data["Description"]);


        }
        , onRowUpdating: function (e) {

            var _AllergyTypeGroupName = e.oldData["AllergyTypeGroupName"]; if (e.newData["AllergyTypeGroupName"] != null) _AllergyTypeGroupName = e.newData["AllergyTypeGroupName"];
           
            var _Description = e.oldData["Description"]; if (e.newData["Description"] != null) _Description = e.newData["Description"];
            Save_AllergyType_group(e.oldData["AllergyTypeGroupID"], _AllergyTypeGroupName, _Description);
        },
        onRowRemoved: function (e) {
            DeleteGroup(e.data.AllergyTypeGroupID);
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
function Save_AllergyType_group(group_id, group_name , desc, ) {

    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyTypeGroup.asmx/SaveAllergyTypeGroup",
        data: "{ " +
            "'allergy_group_id':'" + group_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'allergy_group_title':'" + group_name + "' " +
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
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteGroup(group_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyTypeGroup.asmx/DeleteAllergyTypeGroup",
        data: "{ " +
            "'allergy_group_id':'" + group_id + "' " +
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
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
function AddAllergyTypeGroup() {
    var detailGrid = $("#gridContainer").dxDataGrid("instance");
    detailGrid.addRow();
}