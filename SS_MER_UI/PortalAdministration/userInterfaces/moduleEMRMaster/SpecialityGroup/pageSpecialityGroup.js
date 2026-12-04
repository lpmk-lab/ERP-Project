$('title').html(get_current_organization_title() + "Speciality Group List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');

$('#menu_speciality_group').addClass('active-link');
AutoScrollToGroupMenu('menu_speciality_group');


$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    DoLog("<-Load  List   : Start ");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_SpecialityGroup.asmx/GetAllSpecialityGroupJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                reburebuild__itemuom_barcode_table(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Load  List   : End ");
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
            dataField: "SpecialityGroupName",
            caption: "Speciality Group Name",

            cssClass: 'cls',
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2,
              
            },
        }, {
            dataField: "Status",
            caption: "Status",

            cssClass: 'cls',
            lookup: {
                dataSource: result,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            width:90

        },
        {
            dataField: "ShowSeq",
            caption: "Sequence",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 90,
            visible: false
       
        }
        ,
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
function reburebuild__itemuom_barcode_table(data) {

    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    //$(".barcodeCount").text(result.length);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "SpecialityGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Speciality Group  List",
            allowExportSelectedData: false,

        },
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
                column: "SpecialityGroupName",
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

            Save_Special_group('', e.data["SpecialityGroupName"], e.data["ShowSeq"], e.data["Description"], e.data["Status"]);


        }
        , onRowUpdating: function (e) {

            var _SpecialityGroupName = e.oldData["SpecialityGroupName"]; if (e.newData["SpecialityGroupName"] != null) _SpecialityGroupName = e.newData["SpecialityGroupName"];
            var _ShowSeq = e.oldData["ShowSeq"]; if (e.newData["ShowSeq"] != null) _ShowSeq = e.newData["ShowSeq"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _Description = e.oldData["Description"]; if (e.newData["Description"] != null) _Description = e.newData["Description"];
            Save_Special_group(e.oldData["SpecialityGroupID"], _SpecialityGroupName, _ShowSeq, _Description, _Status);
        },
        onRowRemoved: function (e) {
            DeleteSpecialGroup(e.data.SpecialityGroupID);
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
function Save_Special_group(spe_group_id, spe_group_name, show_seq, desc, status) {
    DoLog("<Save Special group   : Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_SpecialityGroup.asmx/SaveSpecialityGroup",
        data: "{ " +
            "'spe_group_id':'" + spe_group_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'spe_group_name':'" + spe_group_name + "' " +
            ",'show_seq':'" + show_seq + "' " +
            ",'desc':'" + desc + "' " +
            ",'status':'" + status + "' " +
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
    DoLog("<Save Special group   : End ");
}
function DeleteSpecialGroup(spe_group_id) {
    DoLog("< Delete Special group   : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_SpecialityGroup.asmx/DeleteUOM",
        data: "{ " +
            "'spe_group_id':'" + spe_group_id + "' " +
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

        DoLog("< Delete Special group   : End ");
}
function AddSpecialGroup() {
    var detailGrid = $("#gridContainer").dxDataGrid("instance");
    detailGrid.addRow();
}