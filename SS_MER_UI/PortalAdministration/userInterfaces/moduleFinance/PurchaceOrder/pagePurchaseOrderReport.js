

var $searchFromDateBox = $("#from_date");
var $searchToDateBox = $("#to_date");
var SkipLoadingList;
var From_DxDateBox = "";
var To_DxDateBox = "";
/* Variables for Material Request */
var PO_DxDataGrid = "";
var $poDataGrid = $("#gridContainer");
var $poPanel = $('#panel_list_background');
var $refreshPOListBtn = $('#refreshPOListBtn');

/* Variables for Supplier*/
var Supplier_DxAutoComplete = "";

var $supplierID = $("#hf_supplier_id");
var $supplierAutoComplete = $("#lookup_supplier_no");



/* Variables for Item */
var Item_DxAutoComplete = "";

var $itemID = $("#hf_item_id");
var $itemAutoComplete = $("#lookup_item_no");
function NewPDFReport() {
    GotoPage('portal/po_reporthtml');
}

//#region Common Function

function convertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
  
 
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

//#endregion

$(function () {
    $('title').html(get_current_organization_title() + "Purchase Order Report");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_po_report').addClass('active-link');
    ScrollToGroupMenu('menu_po_report');

    checkedSinglePage();
    delcDxAndEventsForDatePeriod();
    //delcDxAndEventsForPO();
    loadSupplierList();
    delcDxForSupplier();
    delcDxForItem();
    loadItemList();
    IsAnotherUserLogin();
    delcDxAndEventsForPO();
    loadPOList();
});

function ScrollToGroupMenu(elementId) {
    var targetElement = document.getElementById(elementId);

    if (!targetElement) {
        console.warn("ScrollToGroupMenu: Element with ID '" + elementId + "' not found.");
        return;
    }

    // Optionally, scroll the window
    targetElement.scrollIntoView({
        behavior: 'smooth',   // can be 'auto' or 'smooth'
        block: 'start',       // 'start', 'center', 'end', or 'nearest'
        inline: 'nearest'
    });

    console.log("ScrollToGroupMenu: Scrolled to #" + elementId);
}
//#region Functions for date period
var FromDate_Date = convertDate(new Date());
var ToDate_Date = convertDate(new Date());
/* Description : Declaration dev express functions and events for date period */
function delcDxAndEventsForDatePeriod() {

    From_DxDateBox= $searchFromDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            FromDate_Date = convertDate(From_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');

    To_DxDateBox= $searchToDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            ToDate_Date = convertDate(To_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
    
}

function loadItemList() {
    DoLog("<-- Load Item List:: Start");
    
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            search_text: "",
            item_group_type: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
               
                Item_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'ItemNameAndItemNo'
                });


            }
          
            DoLog("<-- Load Item List:: End");
        },
        error: function (xhr, msg) {
          
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
//#region Functions for Item

/* Description : Declaration dev express for Item */
function delcDxForItem() {
    Item_DxAutoComplete = $itemAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
           
        },
        onValueChanged: function (data) {
            if (data.value == "" || data.value == null) {
                $itemID.val("");
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $itemID.val(data.selectedItem.ItemID);

            }
        },
     
    }).dxAutocomplete("instance");


   
}






function loadSupplierList() {
    DoLog("<-- Load Item List:: Start");

    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                Supplier_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'SupplierName'
                });


            }

            DoLog("<-- Load Item List:: End");
        },
        error: function (xhr, msg) {

            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
//#region Functions for Item

/* Description : Declaration dev express for Item */
function delcDxForSupplier() {
    Supplier_DxAutoComplete = $supplierAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {
            if (data.value == "" || data.value==null) {
                $supplierID.val("");
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $supplierID.val(data.selectedItem.SupplierID);

            }
        },

    }).dxAutocomplete("instance");



}


//#region Functions for Purchase Order List

/* Description : Declaration dev express functions and events for Purchase Order (PO) */
function delcDxAndEventsForPO() {
    var ColumnHeaderForPOList = [
        {
            dataField: "PONo",
            caption: "PO No",
            cssClass: 'cls',
            sortOrder: "desc"
        },
        {
            dataField: "PODate",
            caption: "PO Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
           // width: 150
        },
        {
            dataField: "SupplierName",
            caption: "Supplier",
            cssClass: 'cls'
        },
       
      {
            dataField: "ItemName",
            caption: "Item(Brand)",
            cssClass: 'cls'
        },     {
            dataField: "Unit",
            caption: "Unit",
            cssClass: 'cls'
        },
       
      
       {
           dataField: "POQty",
           caption: "PO Qty",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            allowEditing: false,
          //  width: 80

        }
        , 
       {
           dataField: "FOCQty",
           caption: "FOC Qty",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            allowEditing: false,
           // width: 80

        }
        , 
       {
           dataField: "TotalPOQty",
           caption: "Total PO Qty",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            allowEditing: false,
          //  width: 80

        }  , 
       {
           dataField: "Price",
           caption: "Buying Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
           // width: 80

        } , 
       {
           dataField: "FinalPrice",
           caption: "Net Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
          //  width: 80

        }
    ];
    PO_DxDataGrid = $poDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "POItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Purchase Order List",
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
                    column: "PONo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "FinalPrice",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " Total Cost: {0}"
                }
            ]
        },
        columns: ColumnHeaderForPOList,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
          
        },
 
    }).dxDataGrid("instance");

  
    $refreshPOListBtn.on('click', loadPOList);
}

/* Description : To get the list of purchase order by searched date period
   Return      : Json data object string for purchase order list */
function loadPOList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        //if (SkipLoadingList) return;
        $poPanel.loading();
        save_current_search();
        DoLog("<-- Load Purchase Order List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/GetAllPOItemJSON",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                from_date: FromDate_Date,
                to_date: ToDate_Date,
                ItemID: $itemID.val(),
                SupplierID: $supplierID.val()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    PO_DxDataGrid.option('dataSource', JSON.parse(data.d));
                }
                $poPanel.loading('stop');
                DoLog("<-- Load Purchase Order List :: End");
            },
            error: function (xhr, msg) {
                $poPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

function save_current_search() {
    search_historyForPDF = moment($('#from_date').dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        moment($("#to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#hf_item_id').val() + "'~" +
        $("#hf_supplier_id").val() + "~" 
        ;
    $.cookie('search_historyForPDF', search_historyForPDF, { expires: 1, path: '/' });
}
