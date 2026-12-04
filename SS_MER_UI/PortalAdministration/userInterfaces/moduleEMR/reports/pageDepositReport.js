/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Deposit Report");
$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_deposit').addClass('active-link');
AutoScrollToGroupMenu('menu_deposit');

if (GetURLData('id') != null && GetURLData('id') != "") {
    GeDepositReport(GetURLData('id'));  
    lookup_deposit();
}
else {
    GeDepositReport(GetURLData('id'));  
    lookup_deposit();
}

function GeDepositReport(id) {
    DoLog("<-- Ge Depposit Report :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/GetDepositReport",
        data: "{ " +
            "'deposit_id':'" + id + "' " +          
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);                        
                //var result = data.d;      
                $("#BranchType").html(result["BranchType"]);
                $("#Branchaddress").html(result["BranchAddress"]);
                $("#item").html(result["Item"]);                        
                lookup_deposit();
                $("#hf_deposit_id").val(result["DepositID"]);            
                $('#lookup_deposit_no').dxTextBox("instance").option('value', result["DepositVoucherNo"]);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Ge Depposit Report :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//START:: Search invoice Panel

//Creating  look up box 
function lookup_deposit() {
    $(".deposit_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the deposit",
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
                    search_deposit();
                    $('#deposit_grid').css('display', 'block');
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
                    search_deposit_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_deposit() {
    current_search_partient_text_control = "lookup_deposit_no"; //Search engine change
    var popup_deposit_search = $("#popup_deposit_search").dxPopup().dxPopup("instance");
    popup_deposit_search.show();
}
//Clear Value
function search_deposit_clear_value() {
    if (current_search_partient_text_control == "lookup_deposit_no") {

        $("#hf_deposit_id").val("");
        $('#lookup_deposit_no').dxTextBox("instance").option('value', "");
        BindTable_Deposit_SearchList("[]");
    }
    var popup_deposit_search = $("#popup_deposit_search").dxPopup("instance");
    popup_deposit_search.hide();
}
//New invoice
function search_deposit_new() {
    GotoPageNewTab("portal/deposit");
}


var tb_deposit_search_text;
var popup_deposit_search;
var current_search_partient_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_deposit_search_text = $("#tb_deposit_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type deposit no.",
        onEnterKey: function (data) {
            Load_search_deposit_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_deposit_search = $("#popup_deposit_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            width: 900,
            title: "Search the deposit",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Deposit_SearchList("[]");
                //$("#gridContainer_depositSearch").html('');
                tb_deposit_search_text.option('value', '');
                tb_deposit_search_text.focus();


            }
        })
});

/* function Load_search_deposit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get invoice List fromSearchAllinvoiceDetailJSON web API and bind advence search list table calling BindTable_Deposit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_deposit_List() {
    DoLog("<-- Search Deposit :: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/SearchAllDepositDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_deposit_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Deposit_SearchList(data.d);
                //console.log("return_data", data.d);
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Deposit :: End");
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
            dataField: "depositDate",
            caption: "Deposit Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "DepositVoucherNo",
            caption: "Deposit No",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerName",
            caption: "Customer Name",
            cssClass: 'cls'
        },
        {
            dataField: "Deposit",
            caption: "Deposit Amount	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },        
        {
            dataField: "VoucherStatus",
            caption: "Status",
            cssClass: 'cls'         
        }
    ];
}
/* function BindTable_Deposit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the invoice   List to Devexpress Table /This function is call from Load_search_deposit_List function
    Parameters : invoice List Json Format String
    Return     : Table of invoice List
  */
function BindTable_Deposit_SearchList(data) {
    Build_ColumnHeader_Invoice_search();

    var dataGrid = $("#gridContainer_depositSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "DepositID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Invoice List",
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
                column: "DepositVoucherNo",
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
                var popup_deposit_search = $("#popup_deposit_search").dxPopup("instance");
                popup_deposit_search.hide();

                if (current_search_partient_text_control == "lookup_deposit_no") {
                    $("#hf_deposit_id").val(data.DepositID);
                    GeDepositReport(data.DepositID);
                    $('#lookup_deposit_no').dxTextBox("instance").option('value', data.DepositVoucherNo);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
//END:: Search invoice Panel




