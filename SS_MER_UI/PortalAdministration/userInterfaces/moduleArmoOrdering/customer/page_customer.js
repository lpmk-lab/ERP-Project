$('title').html(get_current_organization_title() + "Customers");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_customer').addClass('active-link');

$("#tab-main").tabs();

Load_List();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function Load_List() {
   
    Pace.start();
    
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCustomer.asmx/GetAllCustomerDataJSON",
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
        keyExpr: "CustomerID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Customer List",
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

        //height: 600,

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
                GoCustomerDetail(data.CustomerID);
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
            dataField: "CustomerName",
            caption: "Customer Name",
            cssClass: 'cls'


        },
        {
            dataField: "TownshipName",
            caption: "Township",
            cssClass: 'cls'
        },
        {
            dataField: "DefaultCustomer",
            caption: "Default Customer",
            cssClass: 'cls'
        },
        {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls'
        },
    ];
}

checkedSinglePage();

function GoCustomerDetail(id) {
    GotoPage('portal/customer_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/customer_detail');
}

function Refresh() {
    Load_List();
}

//#region keyboard shortcut

function KeyBoardRefreshEvent() {
    Load_List($("#tb_id").val());
}
function KeyBoardNewEvent() {
    NewRequest();
}

//#endregion

