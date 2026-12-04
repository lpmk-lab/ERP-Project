//#region Module Description
/*
  *Module Name         : Customer List
  *Date of creation    : 13/ 10 / 2021
  *Author              : La Pyae Min Khant

  *Summary of module
   Show the Customer list 
   Create new record by clicking "New" button and also reload the list by clicking "Reload" button.

  *Functions in module


    <--   Functions for Customer List -->
    6.delcDxAndEventsForCustomer()
    7.loadCustomerList()
    8.goCustomerDetailInfo(id)
    9.newRequestCustomer()

    <--   Functions for ShortCut-->
    10.KeyBoardRefreshEvent()
    11.KeyBoardNewEvent()


*/
//#endregion

/* Variables for Customer List */
var Customer_DxDataGrid = "";
var $customerDataGrid = $("#gridContainer");
var $customerPanel = $('#panel_list_background');
var $newCustomerBtn = $('#newCustomerBtn');
var $refreshCustomerListBtn = $('#refreshCustomerListBtn');
var $searchPeriodChk = $('#period_search');

$(function () {
    $('title').html(get_current_organization_title() + "Customer List");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_customer').addClass('active-link');
    AutoScrollToGroupMenu('menu_customer');

    checkedSinglePage();
    delcDxAndEventsForCustomer();
    loadCustomerList();
});


//#region Functions for Customer List

/* Description : Declaration dev express functions and events for Customer*/
var dt = new Date();
function delcDxAndEventsForCustomer() {
    var ColumnHeaderForMRList = [
        {
            dataField: "CustomerCode",
            caption: "Customer Code",
            cssClass: 'cls',
            sortOrder:'desc'
        },
        {
            dataField: "CustomerName",
            caption: "Customer Name",
            cssClass: 'cls',
            sortOrder: "aesc"
        },
        {
            dataField: "ContactPerson",
            caption: "Phone No",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "Address",
            cssClass: 'cls'
        },      
        {
            dataField: "Email",
            caption: "Mail",
            cssClass: 'cls'
        },
        {
            column: "CreditLimit",
            caption: "Credit Limit",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "DOB",
            caption: "Date Of Birth",
            dataType: 'date',
            format: 'dd/MM/yyyy',
            cssClass: 'cls'
        }
   
    ];

    Customer_DxDataGrid = $customerDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CustomerID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Customer List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
        paging: {
            pageSize: 10
        },
        pager: {
            visible: false,
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true
        },
        scrolling: {
            mode: "virtual"
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        height: GetHeightOfWindow(),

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
        summary: {
            totalItems: [
                {
                    column: "CustomerCode",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: ColumnHeaderForMRList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
            var columnChooserView = options.component.getView("columnChooserView");
            if (!columnChooserView._popupContainer) {
                columnChooserView._initializePopupContainer();
                columnChooserView.render();
                columnChooserView._popupContainer.option("position", { of: options.element, my: "right top", at: "right top", offset: "0 50" });
            }
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goCustomerDetailInfo(data.CustomerID);
                Customer_DxDataGrid.clearSelection();
            }
        },
   
    }).dxDataGrid("instance");

    $newCustomerBtn.on('click', newRequestCustomer);
    $refreshCustomerListBtn.on('click', loadCustomerList);
    $searchPeriodChk.on('click', loadCustomerList);
}

/* Description : To get the list of Customer
   Return      : Json data object string for Customer list */
function loadCustomerList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $customerPanel.loading();
        DoLog("<-- Load Material Request List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetAllCustomerJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                search_period: $searchPeriodChk.is(":checked").toString(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    //delcDxAndEventsForCustomer();
                    var dataGrid = $("#gridContainer").dxDataGrid("instance");
                    dataGrid.hideColumnChooser();
                    Customer_DxDataGrid.option('dataSource', JSON.parse(data.d));

                }
                $customerPanel.loading('stop');
                DoLog("<-- Load Material Request List :: End");
            },
            error: function (xhr, msg) {
                $customerPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

/* Description : To view detail information of selected material request by clicking one row of the data list
   Parameter   : id ( Customer ID ) */
function goCustomerDetailInfo(id) {
    GotoPage('portal/mst_patient?id=' + id);
}

/* Description : To create a new Customer record*/
function newRequestCustomer() {
    GotoPage('portal/mst_patient');
}

function ImportExcel() {
    GotoPage('portal/customer_importExcel');
}

//#endregion

//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    loadCustomerList();
}

function KeyBoardNewEvent() {
    newRequestCustomer();

}
    //#endregion
