$('title').html(get_current_organization_title() + "Cars");
$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_vehicle').addClass('active-link');

AutoScrollToGroupMenu('menu_vehicle');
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
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCar.asmx/GetAllCarJSON",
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
        keyExpr: "CarID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Car List",
            allowExportSelectedData: false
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

        height: 600,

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
                GoCarDetail(data.CarID);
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "CarNo",
            caption: "Car No",
            
            cssClass: 'cls',
           
            
        },
        {
            dataField: "CarCode",
            caption: "Car Code",
           
            cssClass: 'cls'
        },
        {
            dataField: "DriverCode",
            caption: "Driver Code",

            cssClass: 'cls',


        },
        {
            dataField: "SaleManCode",
            caption: "Sale Man Code",

            cssClass: 'cls'
        },
        {
            dataField: "HelperCode",
            caption: "Helper Code",

            cssClass: 'cls',


        },
        {
            dataField: "VehicleCode",
            caption: "Vehicle Code",

            cssClass: 'cls'
        }

       
    ];
}

checkedSinglePage();
function GoCarDetail(id) {
    GotoPage('portal/mstCar_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/mstCar_detail');
}

function Refresh() {
    Load_List();
}


