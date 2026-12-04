/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "InPatient Report");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_inPatientReport').addClass('active-link');
ScrollToGroupMenu('menu_inPatientReport');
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
if (GetURLData('id') != null && GetURLData('id') != "") {
    GeInpatientReport(GetURLData('id'));
    lookup_invoice();
}
else {
    GeInpatientReport(GetURLData('id'));
    lookup_invoice();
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
    var output = (dd < 10 ? '0' : '') + dd + '/' + (month < 10 ? '0' : '') + month + '/' + +date.getFullYear()  +
       " " + strTime;
    return output;
}

function GeInpatientReport(id) {
    DoLog("<-- Ge Invoice Report :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/GetInpatientReport",
        data: "{ " +
            "'invoice_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#patient_name").html(result["CustomerName"]);
                $("#operation_type").html(result["OperationType"]);
                $("#invoice_no").html(result["InvoiceNo"]);
             
                $("#invoice_date").html(result["Date"]);
                $("#adm_date").html(result["AdmissionDate"]);
                $("#dep_date").html(result["DepositDate"]);
                $("#item").html(result["Item"]);
                $("#BranchType").html(result["BranchType"]);
                $("#Branchaddress").html(result["BranchAddress"]);
                $("#inpatient_Total").html(result["InpatientTotal"]);
                if (parseInt(result["OTTotal"].split(',').join('')) <= 0) {

                    $(".display_inpatient").hide();
                } else {
                    $(".display_inpatient").show();
                }
                var Discount = parseInt(result["Discount"].split(',').join(''));
                if (Discount== 0) {

                    $(".is_deposit").hide();
                    $("#finalBalance").hide();
                    
                } else {
                    $(".is_deposit").show();
                    $("#finalBalance").show();
                    
                }
                if (parseInt(result["Balance"].split(',').join('')) < 0) {

                    $("#balance").html("Deposit Refund");
                    $("#BalanceTotal").html(NumberWithCommas(parseInt(result["Balance"].split(',').join(''))*(-1)));
                    
            }
                else if (parseInt(result["Balance"].split(',').join('')) > 0){
                    $("#balance").html("Final Balance");
                    $("#BalanceTotal").html(result["Balance"]);
            }
                
                $("#ot_Total").html(result["OTTotal"]);
                $("#age").html(result["Age"].toString());
                $("#total_Total").html(result["TotalCost"]);
                $("#depositTotal").html(result["Discount"]);
                //$("#BalanceTotal").html(result["Balance"]);
                var today = new Date();
                var date_now = ConvertDateTime(today);

                $("#print_on_date").html(date_now);
                $("#saleperson").html(result["Saleperson"]);

                lookup_invoice();
                $("#hf_invoice_id").val(data.d["InvoiceID"]);
               
                 
  

                $('#lookup_invoice_no').dxTextBox("instance").option('value', data.d["InvoiceNo"]);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Ge Invoice Report :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//START:: Search invoice Panel

//Creating  look up box 
function lookup_invoice() {
    $(".invoice_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the invoice",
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
    current_search_partient_text_control = "lookup_invoice_no"; //Search engine change
    var popup_invoice_search = $("#popup_invoice_search").dxPopup().dxPopup("instance");
    popup_invoice_search.show();
}
//Clear Value
function search_invoice_clear_value() {
    if (current_search_partient_text_control == "lookup_invoice_no") {

        $("#hf_invoice_id").val("");
        $('#lookup_invoice_no').dxTextBox("instance").option('value', "");
        BindTable_Invoice_SearchList("[]");
    }
    var popup_invoice_search = $("#popup_invoice_search").dxPopup("instance");
    popup_invoice_search.hide();
}
//New invoice
function search_invoice_new() {
    GotoPageNewTab("portal/inpatient_invoice");
}


var tb_invoice_search_text;
var popup_invoice_search;
var current_search_partient_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_invoice_search_text = $("#tb_invoice_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type partient name or no.",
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
    DoLog("<-- Search Invoice :: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/SearchAllInpatientInvoiceJSON",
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
            DoLog("--> Search Invoice :: End");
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
            dataField: "VoucherDate",
            caption: "Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "InPatientVoucherNo",
            caption: "In patient Invoice No",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
     
        {
            dataField: "TotalCost",
            caption: "Cost	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        }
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
        keyExpr: "InPatientVoucherID",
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
                column: "InPatientVoucherNo",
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

                if (current_search_partient_text_control == "lookup_invoice_no") {
                    $("#hf_invoice_id").val(data.InPatientVoucherID);
                    GeInpatientReport(data.InPatientVoucherID);
                    $('#lookup_invoice_no').dxTextBox("instance").option('value', data.InPatientVoucherNo);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
//END:: Search invoice Panel




