/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Invoice Report");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_lab_invoice').addClass('active-link');
AutoScrollToGroupMenu('menu_lab_invoice');

if (GetURLData('id') != null && GetURLData('id') != "") {
    GeInvoiceReport(GetURLData('id'));  
    lookup_invoice();
}
else {
    GeInvoiceReport(GetURLData('id'));  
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
    var output = (dd < 10 ? '0' : '') + dd + '/' + (month < 10 ? '0' : '') + month + '/' + +date.getFullYear() +
        " " + strTime;
    return output;
}

function GeInvoiceReport(id) {
    DoLog("<-- Ge Invoice Report :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetInvoiceReport",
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
                $("#patient_no").html(result["Phone"]);
                $("#sale_person").html(result["SalePerson"]);
                $("#address_no").html(result["Address"]);
                $("#invoice_no").html(result["InvoiceNo"]);
                //$("#order_status").html(result["InvoiceStatus"]);              
                $("#invoice_date").html(result["BillingDate"]);              
                $("#item").html(result["Item"]);
                $("#BranchType").html(result["BranchType"]);
                $("#Branchaddress").html(result["BranchAddress"]);
                $("#sub_total").html(result["SubTotal"]);
                $("#payment").html(result["InvoicePayment"]);
                $("#total").html(result["Balance"]);  
                $("#doctor").html(result["doctor"]);  
                $("#patient_age").html(result["PatientAge"]);  
                $("#dis").html(result["Discount"]);
                $("#Final_balance").html(result["Balance"]);
                if (result["Discount"] == "0") {
                    $(".dis").css("display", "none");
                }
                var today = new Date();
                var date_now = ConvertDateTime(today);

                $("#print_on_date").html(date_now);

                lookup_invoice();
                $("#hf_invoice_id").val(result["InvoiceID"]);
                $('#qr').ClassyQR({
                    // signals the library to create the image tag inside the container div.
                    type: 'url', // text/url/sms/email/call/locatithe text to encode in the QR. on/wifi/contact, default is TEXT
                    url: "http://43.228.125.24:2045/portal/lab_result?id=" + id // the text to encode in the QR. 
                });
                //if (result["Currency"] == "MMR") {
                //    $("#currency").css("display", "none");
                //    $(".cur").css("display", "none");
                //    $("#CurrencyTotal").html('');
                //    $("#cur_rate").html('');
                //} else {
                //    $("#currency").css("display", "block");
                //    $(".cur").css("display", "block");
                //    var total_Cur = (result["Currency"]).split("\n")[0];
                //    var totol_CurwithRate = total_Cur.split(":")[1];
                //    var totol_CurwithoutRate = totol_CurwithRate.split(" ")[1];
                //    var cur_rate = parseFloat(result["Cur_total"]) / parseFloat(totol_CurwithoutRate);
                //    var finalamount = ((parseFloat(totol_CurwithoutRate)) *( 5 /  100)) + parseFloat(totol_CurwithoutRate);
                //    $("#CurrencyTotal").html(finalamount.toFixed(2) + " " + totol_CurwithRate.split(" ")[2]);
                //    $("#cur_rate").html("1 "+totol_CurwithRate.split(" ")[2]+" => "+cur_rate.toFixed(2) + "  MMK");
                //}

                $('#lookup_invoice_no').dxTextBox("instance").option('value', result["InvoiceNo"]);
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
    GotoPageNewTab("portal/lab_invoice");
    tb_invoice_search_text.focus();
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
        });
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/SearchAllInvoiceJSON",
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
            dataField: "InvoiceDate",
            caption: "Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "InvoiceNo",
            caption: "Invoice No",
            cssClass: 'cls'
        },
        {
            dataField: "PatientName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "VisitNo",
            caption: "Visit No",
            cssClass: 'cls'
        },
        {
            dataField: "TotalCost",
            caption: "Cost	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },        
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls'         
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
        keyExpr: "InvoiceID",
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
                column: "InvoiceNo",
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
                    $("#hf_invoice_id").val(data.InvoiceID);
                    GeInvoiceReport(data.InvoiceID);
                    $('#lookup_invoice_no').dxTextBox("instance").option('value', data.InvoiceNo);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
//END:: Search invoice Panel




