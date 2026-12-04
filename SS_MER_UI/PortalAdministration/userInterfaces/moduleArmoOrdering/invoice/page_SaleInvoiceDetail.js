$('title').html(get_current_organization_title() + "Item Detail");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_invoice').addClass('active-link');

$("#hf_customer_id").hide();
$("#hf_type_id").hide();
$("#hf_item_id").hide();
$("#hf_customertype_id").hide();

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('.invoice_final_calculator').on('input', function () {
    calculate_invoice_amount();
});

var current_cargoitem_id = '';

var arr_cargo_item = [];

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/invoice_list');
    }
    else {
        window.close();
    }

}


$('#tb_qty').on('input', function () {
    calculate_item_cost();
});
$('#tb_price').on('input', function () {
    calculate_item_cost();
});
$('#tb_item_service_amt').on('input', function () {
    calculate_item_cost();
});




var invoice_date = ConvertDate(new Date());
$("#dtp_invoicedate").dxDateBox({
    //displayFormat: "dd/MM/yyyy",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        invoice_date = ConvertDate($("#dtp_invoicedate").dxDateBox('instance').option('value'));
    }
});

var print_date = ConvertDate(new Date());
$("#dtp_printdate").dxDateBox({
    //displayFormat: "dd/MM/yyyy",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        print_date = ConvertDate($("#dtp_printdate").dxDateBox('instance').option('value'));
    }
});


Load_Item_List();

var way_id = "";
if (GetURLData('wayid') != null && GetURLData('wayid') != "") {
    way_id = GetURLData('wayid');
}
if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_InvoiceType();
    Load_Customer_List();
    var invoice_id = GetURLData('id');
    GetRecord(invoice_id);
}
else {
    localStorage.clear();
    Load_InvoiceType();
    Load_Customer_List();
    var data = "";
    rebuild_cargo_item_table(data);
    LoadNew();

}



function ConvertDate(sdate) {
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
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd + " " + strTime;
    return output;
}

var customer_id = "";
function Load_Customer_List() {
    $("#div_customer_control_popup").dxPopover({
        target: "#lbl_customer",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstCustomer.asmx/GetAllCustomerDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_customer").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'CustomerID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CustomerName;
                    },
                    placeholder: "Choose Customer Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            customer_id = "";
                        }
                        else {
                            customer_id = $("#lookup_customer").dxLookup("instance").option('value');
                            $('#hf_customer_id').val(customer_id);
                            $('#the_form_customer .parsley-errors-list li').hide();


                        }

                        $('#hf_customer_id').val(customer_id);
                    }


                });
                if ($("#hf_customer_id").val() != null || $("#hf_customer_id").val() != "") {
                    $("#lookup_customer").dxLookup('instance').option('value', $("#hf_customer_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}



var type_id = '';
function Load_InvoiceType() {
    var status_data = [
        {
            "StatusID": "Cash",
            "StatusName": "Cash"
        },
        {
            "StatusID": "Credit",
            "StatusName": "Credit"
        }

    ];
    $("#lookup_invoicetype").dxLookup({
        items: status_data,
        showClearButton: true,
        valueExpr: 'StatusID',
        closeOnOutsideClick: true,
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Choose Status",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                type_id = "";


            }
            else {
                type_id = $("#lookup_invoicetype").dxLookup("instance").option('value');
                $('#hf_type_id').val(type_id);
                $('#the_form_invoicetype .parsley-errors-list li').hide();
            }
            $("#hf_type_id").val(type_id);

        }
    });
    if ($("#hf_type_id").val() != null || $("#hf_type_id").val() != "") {
        $("#lookup_invoicetype").dxLookup('instance').option('value', $("#hf_type_id").val());

    }

}

//#region Delate

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteWayInvoice");
}
function DeleteWayInvoice() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/DeleteInvoice",
        data: "{ " +
            "'InvoiceID':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                LoadNew();
                ShowSuccessMessage("Deleted.");
                window.history.replaceState({}, document.title, "invoicedetail");
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregionDelete

//#region Load Record
function GetRecord(invoice_id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/GetSaleInvoice",
        data: "{ " +
            "'InvoiceID':'" + invoice_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["InvoiceID"]);
                $("#tb_vouncer_no").val(data.d["InvoiceNo"]);

                var invoice_date = new Date(JsonDateToFormat(data.d["InvoiceDate"]));
                $("#dtp_invoicedate").dxDateBox({
                    type: "datetime",
                    value: invoice_date
                });

                var print_date = new Date(JsonDateToFormat(data.d["PrintDate"]));
                if (data.d["PrintDate"] == null) {
                    $("#dtp_printdate").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_printdate").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: print_date
                    });
                }
                $("#tb_invoice_remark").val(data.d["Remark"]);
                $("#tb_other1_title").val(data.d["OtherNote1"]);
                $("#tb_other2_title").val(data.d["OtherNote2"]);
                $("#tb_total_item_cost").val(data.d["InvoiceAmount"] == null ? 0 : NumberWithCommas(data.d["InvoiceAmount"]));
                $("#tb_other1_amount").val(data.d["OtherAmount1"] == null ? 0 : NumberWithCommas(data.d["OtherAmount1"]));
                $("#tb_other2_amount").val(data.d["OtherAmount2"] == null ? 0 : NumberWithCommas(data.d["OtherAmount2"]));
                $("#tb_discount_amount").val(data.d["Discount"] == null ? 0 : NumberWithCommas(data.d["Discount"]));
                $("#tb_invoice_amount").val(data.d["TotalCost"] == null ? 0 : NumberWithCommas(data.d["TotalCost"]));
                arr_cargo_item = [];
                rowindex = 0;
                //#region Invoice Item
                $.ajax({
                    url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/GetInvoiceItemJSON",
                    data: "{ " +
                        "'InvoiceID':'" + invoice_id + "' " +
                        ",'RequestID':'" + get_current_user_id() + "' " +
                        " }",
                    dataType: 'json',
                    type: "POST",
                    contentType: "application/json; charset=utf-8",
                    success: function (data) {
                        if (data.d != null) {
                            records = data.d;
                            $.each(records, function (key, val) {
                                rowindex++;
                                arr_cargo_item.push({
                                    InvoiceItemID: records[key]['InvoiceItemID'],
                                    ItemID: records[key]['ItemID'],
                                    Unit: records[key]['Unit'],
                                    Price: records[key]['Price'],
                                    Qty: records[key]['Qty'],
                                    QtyFoc: records[key]['QtyFoc'],
                                    Cost: records[key]['Cost'],
                                    Remark: records[key]['Remark'],
                                    ServiceAmount: records[key]['ServiceAmount'],
                                    Name: records[key]['ItemName']
                                });
                            });
                            $('.itemCount').html(rowindex);
                            rebuild_cargo_item_table(JSON.stringify(arr_cargo_item));
                        }
                        $('#panel_item_list_background').loading('stop');
                    },
                    error: function (xhr, msg) {
                        LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                        $('#panel_item_list_background').loading('stop');
                    }
                });


                $("#hf_type_id").val(data.d["InvoiceType"]);
                $("#lookup_invoicetype").dxLookup('instance').option('value', data.d["InvoiceType"]);
                $("#hf_customer_id").val(data.d["CustomerID"]);
                $("#lookup_customer").dxLookup('instance').option('value', data.d["CustomerID"]);

                ShowSuccessMessage("Loaded.");

            }
            else {
                ShowErrorBoxMessage("Oops, we can't find the record. ");


            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            $('#panel_item_list_background').loading('stop');
            $('#page-content').loading('stop');
        }
    });
}
//#endregion


//#region

function SaveRecordVerification() {

    var parsleyForm = $('#the_from_invoice').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

function SaveSaleInvoice() {
    if (SaveRecordVerification() == false)

        return;
    Pace.start();
    var item_notes = '';
    $.each(arr_cargo_item, function (key, val) {
        if (item_notes != "") item_notes = item_notes + "~";
        item_notes = item_notes +
            arr_cargo_item[key]['InvoiceItemID'] + "^" +
            arr_cargo_item[key]['ItemID'] + "^" +
            arr_cargo_item[key]['Unit'] + "^" +
            arr_cargo_item[key]['Price'] + "^" +
            arr_cargo_item[key]['Qty'] + "^" +
            arr_cargo_item[key]['QtyFoc'] + "^" +
            arr_cargo_item[key]['Cost'] + "^" +
            arr_cargo_item[key]['Remark'] + "^" +
            arr_cargo_item[key]['ServiceAmount'] + "^";
    });


    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/SaveSaleInvoice",
        data: "{ " +
            "'invoice_ID':'" + $("#tb_id").val() + "' " +
            ",'way_ID':'" + way_id + "' " +
            ",'customer_id':'" + customer_id + "' " +
            ",'invoice_Date':'" + invoice_date + "' " +
            ",'print_date':'" + print_date + "' " +
            ",'invoice_no':'" + $("#tb_vouncer_no").val() + "' " +
            ",'invoice_type':'" + type_id + "' " +
            ",'remark':'" + esc_quot($("#tb_invoice_remark").val()) + "' " +
            ",'discount':'" + $("#tb_discount_amount").val() + "' " +
            ",'other_amount1':'" + $("#tb_other1_amount").val() + "' " +
            ",'other_note1':'" + $("#tb_other1_title").val() + "' " +
            ",'other_amount2':'" + $("#tb_other2_amount").val() + "' " +
            ",'other_note2':'" + $("#tb_other2_title").val() + "' " +
            ",'invoice_amount':'" + $("#tb_total_item_cost").val() + "' " +
            ",'total_cost':'" + $("#tb_invoice_amount").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'itemNotes':'" + item_notes + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_vouncer_no").val(data.d.toString().split('~')[2]);
                ShowSuccessMessage("Saved.");
                if (GetURLData('wayid') !== null && GetURLData('wayid') !== "" && GetURLData('id') == "") {
                    url = document.location.href + "&id=" + data.d.toString().split('~')[1];
                    document.location = url;
                }
                else if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }


            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion Save_region

//#region New Record
function LoadNew() {
    Pace.start();
    $("#tb_id").val("");
    $("#tab_detail_header").html('Create Way Invoice');
    $("#tb_vouncer_no").val("");
    $("#dtp_invoicedate").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#dtp_printdate").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#hf_type_id").val("");
    $("#lookup_invoicetype").dxLookup('instance').option('value', "");
    $("#hf_customer_id").val("");
    $("#lookup_customer").dxLookup('instance').option('value', "");
    $("#tb_invoice_remark").val("");
    $("#tb_discount_amount").val("");
    $("#tb_total_item_cost").val("");
    $("#tb_other1_title").val("");
    $("#tb_other1_amount").val("");
    $("#tb_other2_title").val("");
    $("#tb_other2_amount").val("");
    $("#tb_invoice_amount").val("");
    var rowindex = 0;
    $('.itemCount').html(rowindex);
    arr_cargo_item = [];
    localStorage.clear();
    var data = "";
    rebuild_cargo_item_table(data);
    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "wayinvoice_detail");
}
//#endregion


//#region temp data calculation
function generateQuickGuid() {
    return Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);
}


var item_id = "";
var item_name = "";
function Load_Item_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_item").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'ItemID',
                    Name: 'displayExpr',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ItemName;
                    },
                    placeholder: "Choose Item Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            item_id = "";

                        }
                        else {
                            item_id = $("#lookup_item").dxLookup("instance").option('value');
                            item_name = $("#lookup_item").dxLookup("instance").option('displayValue');
                            $('#hf_item_id').val(item_id);
                            $('#the_form_customer .parsley-errors-list li').hide();
                            GetUnitAndPriceByItemID(item_id);


                        }

                        $('#hf_item_id').val(item_id);
                    }


                });
                if ($("#hf_item_id").val() != null || $("#hf_item_id").val() != "") {
                    $("#lookup_item").dxLookup('instance').option('value', $("#hf_item_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function add_invoice_item() {
    var total_invoice_cost = 0;
    var rowindex = 0;
    if ($('#hf_item_id').val() != "" && $('#hf_item_id').val() != "") {
        if (current_cargoitem_id == '') {
            current_cargoitem_id = generateQuickGuid();

            var obj = {
                "InvoiceItemID": current_cargoitem_id,
                "ItemID": item_id,
                "Unit": $("#tb_unit").val(),
                "Price": $("#tb_price").val(),
                "Qty": $("#tb_qty").val(),
                "QtyFoc": $("#tb_qty_foc").val(),
                "Cost": $("#tb_cost").val(),
                "Remark": $("#tb_item_remark").val(),
                "ServiceAmount": $("#tb_item_service_amt").val(),
                "Name": item_name
            };
            var old_item = [];
            old_item = localStorage.getItem("InvoiceItem");
            if (old_item == null) {
                arr_cargo_item = [];
                arr_cargo_item.push(obj);
            }
            else {
                old_item = JSON.parse(localStorage.getItem("InvoiceItem"));
                arr_cargo_item = [];
                $.each(old_item, function (key, value) {

                    arr_cargo_item.push({ 'InvoiceItemID': old_item[key]["InvoiceItemID"], 'ItemID': old_item[key]["ItemID"], 'Unit': old_item[key]["Unit"], 'Price': old_item[key]["Price"], 'Qty': old_item[key]["Qty"], 'QtyFoc': old_item[key]["QtyFoc"], 'Cost': old_item[key]["Cost"], 'Remark': old_item[key]["Remark"], 'ServiceAmount': old_item[key]["ServiceAmount"], 'Name': old_item[key]["Name"] });
                });
                arr_cargo_item.push(obj);
            }
        }
        else {

            $.each(arr_cargo_item, function (key, val) {
                if (arr_cargo_item[key]['InvoiceItemID'] == current_cargoitem_id) {
                    arr_cargo_item[key]['ItemID'] = item_id;
                    arr_cargo_item[key]['Unit'] = $('#tb_unit').val();
                    arr_cargo_item[key]['Price'] = $('#tb_price').val();
                    arr_cargo_item[key]['Qty'] = $('#tb_qty').val();
                    arr_cargo_item[key]['QtyFoc'] = $('#tb_qty_foc').val();
                    arr_cargo_item[key]['Cost'] = $('#tb_cost').val();
                    arr_cargo_item[key]['Remark'] = $('#tb_item_remark').val();
                    arr_cargo_item[key]['ServiceAmount'] = $('#tb_item_service_amt').val();
                    arr_cargo_item[key]['Name'] = item_name;
                    return;
                }
            });
        }
        $.each(arr_cargo_item, function (key, value) {
            rowindex++;
            total_invoice_cost += Number(arr_cargo_item[key]["Cost"]);
        });
        $('#tb_total_item_cost').val(NumberWithCommas(total_invoice_cost));
        $('#tb_invoice_amount').val(NumberWithCommas(total_invoice_cost));
        calculate_invoice_amount();

        localStorage.setItem('InvoiceItem', JSON.stringify(arr_cargo_item));
        rebuild_cargo_item_table(localStorage.getItem("InvoiceItem"));
        $('.itemCount').html(rowindex);
        $('#dialogBox_Detail_Form').modal('hide');

    }
    else {
        $('#dialogBox_Detail_Form').modal('show');
        ShowInfoMessage("Please Choose Item !");
    }
    return false;
}


var Columns = [];
function Build_ColumnHeader() {

    Columns = [
        {
            caption: "Name",
            dataField: "Name",
            allowHeaderFiltering: false
        },
        {
            dataField: "Unit",
            caption: "Unit",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            allowHeaderFiltering: false
        },
        {
            dataField: "Qty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "QtyFoc",
            caption: "FOC",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "ServiceAmount",
            caption: "Service Fee",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "Cost",
            caption: "Cost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: false
        }
    ];


}

function rebuild_cargo_item_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    var dataGrid = $("#gv_invoiceitem").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        keyExpr: "InvoiceItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Sale Invoice",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: false
        },
        columns: Columns,
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoInvoiceItemDetail(data.InvoiceItemID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
function GoInvoiceItemDetail(InvoiceItemID) {
    current_cargoitem_id = InvoiceItemID;
    $.each(arr_cargo_item, function (key, val) {
        if (arr_cargo_item[key]['InvoiceItemID'] == InvoiceItemID) {
            $('#hf_item_id').val(arr_cargo_item[key]['ItemID']);
            $("#lookup_item").dxLookup('instance').option('value', arr_cargo_item[key]['ItemID']);
            $('#tb_unit').val(arr_cargo_item[key]['Unit']);
            $('#tb_price').val(arr_cargo_item[key]['Price']);
            $('#tb_qty').val(arr_cargo_item[key]['Qty']);
            $('#tb_qty_foc').val(arr_cargo_item[key]['QtyFoc']);
            $('#tb_cost').val(arr_cargo_item[key]['Cost']);
            $('#tb_item_remark').val(arr_cargo_item[key]['Remark']);
            $('#tb_item_service_amt').val(arr_cargo_item[key]['ServiceAmount']);
            $('#dialogBox_Detail_Form').modal('show');
            $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
                $(this).find('#tb_price').focus();
            });

            return;
        }
    });
}
function add_new_invoice_item() {
    current_cargoitem_id = '';
    $("#hf_item_id").val("");
    $("#lookup_item").dxLookup('instance').option('value', "");
    $('#tb_unit').val('');
    $('#tb_price').val('');
    $('#tb_qty').val('');
    $('#tb_qty_foc').val('');
    $('#tb_cost').val('');
    $('#tb_item_service_amt').val('');
    $('#tb_item_remark').val('');
    $('#tb_item_remark').focus();

    $('#dialogBox_Detail_Form').modal('show');
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_unit').focus();
    });
}
function DeleteItemRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "delete_invoice_item");
}
function delete_invoice_item() {
    var total_invoice_cost = 0;
    var rowindex = 0;
    if (current_cargoitem_id == "") {
        add_new_invoice_item();
    } else {
        $.each(arr_cargo_item, function (key, val) {
            if (arr_cargo_item[key]['InvoiceItemID'] == current_cargoitem_id) {
                arr_cargo_item.splice(key, 1);
                localStorage.setItem('InvoiceItem', JSON.stringify(arr_cargo_item));
                rebuild_cargo_item_table(localStorage.getItem("InvoiceItem"));

                $.each(arr_cargo_item, function (key, value) {
                    rowindex++;
                    total_invoice_cost += Number(arr_cargo_item[key]["Cost"]);

                });
                $('.itemCount').html(rowindex);
                $('#tb_total_item_cost').val(NumberWithCommas(total_invoice_cost));
                $('#tb_invoice_amount').val(NumberWithCommas(total_invoice_cost));
                calculate_invoice_amount();
                //$('#tb_invoice_amount').val(NumberWithCommas(total_invoice_cost));
                add_new_invoice_item();
                return false;
            }
        });
    }

}

function GetUnitAndPriceByItemID(item_id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/GetUnitAndPriceByItemID",
        data: "{ " +
            "'ItemID':'" + item_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_unit").val(data.d["Unit"]);
                $("#tb_price").val(data.d["Price"]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
function calculate_item_cost() {
    var qty = 0;
    if ($('#tb_qty').val() != "") {
        qty = parseInt($('#tb_qty').val());
    }
    var price = 0;
    if ($('#tb_price').val() != "") {
        price = parseFloat($('#tb_price').val());
    }
    var cost = qty * price;
    var service_amt = 0;
    if ($('#tb_item_service_amt').val() != "") {
        service_amt = parseFloat($('#tb_item_service_amt').val());
    }

    var final_cost = cost + service_amt;
    $('#tb_cost').val(final_cost);

}


//#endregion


var calculating_invoice = false;

function calculate_invoice_amount() {
    // if (calculating_invoice) return;
    // calculating_invoice = true;
    var total_item_cost = CommasToNumber('tb_total_item_cost');
    var discount = CommasToNumber('tb_discount_amount');

    var other1 = CommasToNumber('tb_other1_amount');
    var other2 = CommasToNumber('tb_other2_amount');

    var final_amount =
        total_item_cost - discount + other1 + other2;

    $('#tb_invoice_amount').val(NumberWithCommas(Math.round(final_amount)));

    // calculating_invoice = false;


}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetRecord(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Found.");
            }
            else {
                ShowErrorMessage(data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

function GoCustomerDetail() {
    window.open('customer_detail?id=' + customer_id);
}

