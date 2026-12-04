$('title').html("Item Group List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_uomBar').addClass('active-link');
AutoScrollToGroupMenu('menu_uomBar');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#tb_search_text').keyup(function (e) {
    Load_List();
});
Load_List();


function dateChanged(ev) {
    Load_List();
}




//#region Search History  #3
skip_loading = false;
//reload_current_search();
//#endregion



//Function_Name - Load_List
//To get List of Mst_ItemGroup data from Web Api
//Parameter is RequestID to check permission in assessing Api Data
function Load_List() {
    $('#panel_list_background').loading();

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetAllBarcode",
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


var Columns = [];
function Build_ColumnHeader() {

    Columns = [
{
    dataField: "ItemName",
        caption: "Item Name",
            cssClass: 'cls',
                allowHeaderFiltering: true,
        },
{
    dataField: "UomLabel",
        caption: "Uint",
            allowHeaderFiltering: false,
                cssClass: 'cls'
},
        {
            caption: "BarcodeNo",
            dataField: "BarcodeNo",
            allowHeaderFiltering: true

        },
        {
            caption: "Remark",
            dataField: "Remark",
            allowHeaderFiltering: false

        },

        ,
        {
            caption: " Status",
            dataField: "Status",
            allowHeaderFiltering: true

        }


    ];


}


//Function_Name - BindTable
//To bind Mst_ItemGroup data from Web Api to Web UI
//Parameter is list of Mst_ItemGroup data
function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: data,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemBarcodeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Item Item Unit Barcode List",
            allowExportSelectedData: false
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
            pageSize: 20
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

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                NewItemUOMBarcode(data.ItemBarcodeID);
                dataGrid.clearSelection();
            }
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

//Function_Name - NewItemUOMBarcode
//To redirect ItemGroupDetail  with id
//Parameter is  ItemGrroup id to redirect
function NewItemUOMBarcode(id) {
    GotoPage('portal/itembarcode_detial?id=' + id);

}
//Function_Name - NewItemUOMBarcode
//To redirect New ItemGroupDetail  with id
//Parameter is  ItemGrroup id to redirect
function NewItemUOMConvertion() {
    GotoPage('portal/itembarcode_detial');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();


$('#date_search').click(function () {
    Load_List();
});




//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();

}
function KeyBoardNewEvent() {
    NewItemUOMConvertion();

}

//#endregion



