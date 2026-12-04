/* URL and Title of Stock Transfer Voucher Page Edit */
$('title').html(get_current_organization_title() + "Stock Move Voucher");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_stockMove').addClass('active-link');
AutoScrollToGroupMenu('menu_stockMove');

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetStockMoveReport(GetURLData('id'));
    lookup_voucher();
}
else {
    GetStockMoveReport(GetURLData('id'));
    lookup_voucher();
}

function ConvertDateTime(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    var ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    hh = hh ? hh : 12; // the hour '0' should be '12'
    mm = mm < 10 ? '0' + mm : mm;
    var strTime = (hh < 10 ? '0' : '') + hh + ':' + mm + ':00 ' + ampm;
    var output = (dd < 10 ? '0' : '') + dd + '/' + (month < 10 ? '0' : '') + month + '/' + +date.getFullYear() +
        " " + strTime;
    return output;
}
function GetStockMoveReport(id) {
    DoLog("<-- Get StockMove Voucher :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/GetStockMoveReport",
        data: "{ " +
            "'StockMoveVoucher_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#from_location").html(result["FromLocationName"]);
                $("#to_location").html(result["ToLocationName"]);
                $("#BranchType").html(result["BranchType"]);
                $("#Branchaddress").html(result["BranchAddress"]);
                $("#stock_move_no").html(result["StockMoveNo"]);

                $("#po_date").html(result["Date"]);

                $("#item").html(result["Item"]);

                var today = new Date();
                var date_now = ConvertDateTime(today);

                $("#print_on_date").html(date_now);

                lookup_voucher();
                $("#hf_stockMove_id").val(result["LocationMoveID"]);

                $('#lookup_stockMove_no').dxTextBox("instance").option('value', result["StockMoveNo"]);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get StockMove Voucher :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//START:: Search invoice Panel

//Creating  look up box 
function lookup_voucher() {
    $(".invoice_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the voucher",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {

        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                //text: "Search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_invoice();
                    $('#invoice_grid').css('display', 'block');
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                //text: "Search",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_invoice_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_invoice() {
    current_search_partient_text_control = "lookup_stockMove_no"; //Search engine change
    var popup_invoice_search = $("#popup_invoice_search").dxPopup().dxPopup("instance");
    popup_invoice_search.show();
}
//Clear Value
function search_invoice_clear_value() {
    if (current_search_partient_text_control == "lookup_stockMove_no") {

        $("#hf_stockMove_id").val("");
        $('#lookup_stockMove_no').dxTextBox("instance").option('value', "");
        BindTable_Invoice_SearchList("[]");
    }
    var popup_invoice_search = $("#popup_invoice_search").dxPopup("instance");
    popup_invoice_search.hide();
}
//New invoice
function search_invoice_new() {
    GotoPageNewTab("portal/stockMove");
}


var tb_invoice_search_text;
var popup_invoice_search;
var current_search_partient_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_invoice_search_text = $("#tb_invoice_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type supplier name or no.",
        onEnterKey: function (data) {
            Load_search_invoice_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_invoice_search = $("#popup_invoice_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            width: 900,
            title: "Search the invoice",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Invoice_SearchList("[]");
                //$("#gridContainer_invoiceSearch").html('');
                tb_invoice_search_text.option('value', '');
                tb_invoice_search_text.focus();


            }
        })
});

/* function Load_search_invoice_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get invoice List fromSearchAllinvoiceDetailJSON web API and bind advence search list table calling BindTable_invoice_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_invoice_List() {
    DoLog("<-- Search Voucher :: Start");
    $("#panel_list_background2").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        //position: { of: "#employee" },
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
            //setTimeout(function () {
            //    loadPanel.hide();
            //}, 3000);
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background2").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/SearchAllVoucherJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_invoice_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Invoice_SearchList(data.d);
                //console.log("return_data", data.d);
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Voucher :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
/*Build Column Show the invoice Data
  */
var Columns_Invoice = [];
function Build_ColumnHeader_Invoice_search() {
    Columns_Invoice = [
        {
            dataField: "MoveDate",
            caption: "Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "MoveNo",
            caption: "Move No",
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls'
        }

        //{
        //    dataField: "TotalCost",
        //    caption: "Cost	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //}
    ];
}
/* function BindTable_invoice_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the invoice   List to Devexpress Table /This function is call from Load_search_invoice_List function
    Parameters : invoice List Json Format String
    Return     : Table of invoice List
  */
function BindTable_Invoice_SearchList(data) {
    Build_ColumnHeader_Invoice_search();

    var dataGrid = $("#gridContainer_invoiceSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationMoveID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Stock Move Voucher List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 450,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },

        summary: {
            totalItems: [{
                column: "MoveNo",
                summaryType: "count"
            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: Columns_Invoice,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_invoice_search = $("#popup_invoice_search").dxPopup("instance");
                popup_invoice_search.hide();

                if (current_search_partient_text_control == "lookup_stockMove_no") {
                    $("#hf_stockMove_id").val(data.LocationMoveID);
                    GetStockMoveReport(data.LocationMoveID);
                    $('#lookup_stockMove_no').dxTextBox("instance").option('value', data.MoveNo);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
//END:: Search invoice Panel