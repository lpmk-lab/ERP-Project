$('title').html(get_current_organization_title() + "Order Detail");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_order').addClass('active-link');


$("#hf_customer_id").hide();
$("#hf_status_id").hide();
$("#hf_item_id").hide();

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");



var current_cargoitem_id = '';
var arr_cargo_item = [];

function UrlClose() {
    GotoPage('Portal/order_list');
}



$('#tb_qty').on('input', function () {
    calculate_item_cost();
});





var order_date = ConvertDate(new Date());
$("#dtp_orderdate").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        order_date = ConvertDate($("#dtp_orderdate").dxDateBox('instance').option('value'));
    }
});


Load_Item_List();

if (GetURLData('id') != null && GetURLData('id') != "") {
    localStorage.clear();
    Load_Status();
    Load_Customer_List();
    var order_id = GetURLData('id');
    GetRecord(order_id);
}
else {
    localStorage.clear();
    Load_Status();
    Load_Customer_List();
    var data = "";
    rebuild_cargo_item_table(data);
    LoadNew();

}



function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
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
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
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



var status_id = '';
function Load_Status() {
    var status_data = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "OnProgress",
            "StatusName": "OnProgress"
        },
        {
            "StatusID": "Order",
            "StatusName": "Order"
        },
        {
            "StatusID": "Invoiced",
            "StatusName": "Invoiced"
        },
        {
            "StatusID": "Completed",
            "StatusName": "Completed"
        }

    ];
    $("#lookup_status").dxLookup({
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
                status_id = "New";
                $("#hf_status_id").val(status_id);

            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }


        }
    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());

    }

}





//#region Delate

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteOrder");
}
function DeleteOrder() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/DeleteOrder",
        data: "{ " +
            "'OrderID':'" + $("#tb_id").val() + "' " +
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
                window.history.replaceState({}, document.title, "order_detail");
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
var CurrentorderStatus = "";
function GetRecord(order_id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/GetOrder",
        data: "{ " +
            "'OrderID':'" + order_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["OrderID"]);
                $("#tb_order_no").val(data.d["OrderNo"]);

                var order_date = new Date(JsonDateToFormat(data.d["OrderOn"]));
                $("#dtp_orderdate").dxDateBox({
                    type: "date",
                    value: order_date
                });

                $("#tb_order_remark").val(data.d["OrderNote"]);
                $("#tb_order_amount").val(data.d["OrderAmount"] == null ? 0 : NumberWithCommas(data.d["OrderAmount"]));
                $("#hf_status_id").val(data.d["OrdeStatus"]);
                CurrentorderStatus = data.d["OrdeStatus"];
                if (data.d["OrdeStatus"] == "Invoiced" || data.d["OrdeStatus"] == "Completed") {
                    $('#btn_view_invoice').removeAttr('disabled');
                    $("#btn_create_invoice").attr("disabled", "disabled");
                }
                if (data.d["OrdeStatus"] == "Order") {
                    $("#btn_create_invoice").removeAttr('disabled');
                    $('#btn_view_invoice').attr("disabled", "disabled");

                }
                if (data.d["OrdeStatus"] == "New" || data.d["OrdeStatus"] == "OnProgress") {
                    $('#btn_view_invoice').attr("disabled", "disabled");
                    $("#btn_create_invoice").attr("disabled", "disabled");
                }

                $("#lookup_status").dxLookup('instance').option('value', data.d["OrdeStatus"]);
                arr_cargo_item = [];
                rowindex = 0;
                //#region Order Item
                $.ajax({
                    url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/GetOrderItemJSON",
                    data: "{ " +
                        "'OrderID':'" + order_id + "' " +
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
                                    OrderItemID: records[key]['OrderItemID'],
                                    ItemID: records[key]['ItemID'],
                                    OrderQty: records[key]['OrderQty'],
                                    OrderPrice:records[key]['OrderPrice'],
                                    OrderCost: records[key]['OrderCost'],
                                    Remark: records[key]['Remark'],
                                    Name: records[key]['ItemName']
                                });
                            });
                            $('.itemCount').html(rowindex);
                            rebuild_cargo_item_table(JSON.stringify(arr_cargo_item));
                            localStorage.setItem('OrderItem', JSON.stringify(arr_cargo_item));
                        }
                        $('#panel_item_list_background').loading('stop');
                    },
                    error: function (xhr, msg) {
                        LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                        $('#panel_item_list_background').loading('stop');
                    }
                });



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

    var parsleyForm = $('#the_from_order').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

function SaveOrder() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    var item_notes = '';
    $.each(arr_cargo_item, function (key, val) {
        if (item_notes != "") item_notes = item_notes + "~";
        item_notes = item_notes +
            arr_cargo_item[key]['OrderItemID'] + "^" +
            arr_cargo_item[key]['ItemID'] + "^" +
            arr_cargo_item[key]['OrderQty'] + "^" +
            arr_cargo_item[key]['OrderPrice'] + "^" +
            arr_cargo_item[key]['OrderCost'] + "^" +
            arr_cargo_item[key]['Remark'] + "^";

    });


    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/SaveOrder",
        data: "{ " +
            "'order_ID':'" + $("#tb_id").val() + "' " +
            ",'order_no':'" + $("#tb_order_no").val() + "' " +
            ",'order_date':'" + order_date + "' " +
            ",'customer_id':'" + customer_id + "' " +
            ",'order_status':'" + status_id + "' " +
            ",'order_amount':'" + $("#tb_order_amount").val() + "' " +
            ",'order_note':'" + $("#tb_order_remark").val() + "' " +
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
                $("#tb_order_no").val(data.d.toString().split('~')[2]);
                ShowSuccessMessage("Saved.");
                var url = "";
                if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
                else {
                    GetRecord(data.d.toString().split('~')[1]);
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
    $("#tab_detail_header").html('Create  Order');
    $("#tb_order_no").val("");
    $("#dtp_orderdate").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
    });
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', "New");
    $("#hf_customer_id").val("");
    $("#lookup_customer").dxLookup('instance').option('value', "");
    $("#tb_order_amount").val("");
    $("#tb_order_remark").val("");
    var rowindex = 0;
    $('.itemCount').html(rowindex);
    arr_cargo_item = [];
    localStorage.clear();
    var data = "";
    rebuild_cargo_item_table(data);
    $('#btn_view_invoice').attr("disabled", "disabled");
    $("#btn_create_invoice").attr("disabled", "disabled");
    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "order_detail");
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
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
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
                            $("#tb_price").val("");

                        }
                        else {
                            item_id = $("#lookup_item").dxLookup("instance").option('value');
                            item_name = $("#lookup_item").dxLookup("instance").option('displayValue');
                            $('#hf_item_id').val(item_id);
                            $('#the_form_customer .parsley-errors-list li').hide();
                            GetPriceByItemID(item_id);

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

function add_order_item() {
    var total_order_cost = 0;
    var rowindex = 0;
    if ($('#hf_item_id').val() != "" && $('#hf_item_id').val() != "") {
        if (current_cargoitem_id == '') {
            current_cargoitem_id = generateQuickGuid();

            var obj = {
                "OrderItemID": current_cargoitem_id,
                "ItemID": item_id,
                "OrderQty": $("#tb_qty").val(),
                "OrderPrice": $("#tb_price").val(),
                "OrderCost": $("#tb_cost").val(),
                "Remark": $("#tb_item_remark").val(),
                "Name": item_name
            };
            var old_item = [];
            old_item = localStorage.getItem("OrderItem");
            if (old_item == null) {
                arr_cargo_item = [];
                arr_cargo_item.push(obj);
            }
            else {
                old_item = JSON.parse(localStorage.getItem("OrderItem"));
                arr_cargo_item = [];
                $.each(old_item, function (key, value) {

                    arr_cargo_item.push({ 'OrderItemID': old_item[key]["OrderItemID"], 'ItemID': old_item[key]["ItemID"], 'OrderQty': old_item[key]["OrderQty"], 'OrderPrice': old_item[key]["OrderPrice"], 'OrderCost': old_item[key]["OrderCost"], 'Remark': old_item[key]["Remark"], 'Name': old_item[key]["Name"] });
                });
                arr_cargo_item.push(obj);
            }
        }
        else {

            $.each(arr_cargo_item, function (key, val) {
                if (arr_cargo_item[key]['OrderItemID'] == current_cargoitem_id) {
                    arr_cargo_item[key]['ItemID'] = item_id;
                    arr_cargo_item[key]['OrderQty'] = $('#tb_qty').val();
                  arr_cargo_item[key]['OrderPrice']= $('#tb_price').val();
                    arr_cargo_item[key]['OrderCost'] = $('#tb_cost').val();
                    arr_cargo_item[key]['Remark'] = $('#tb_item_remark').val();
                    arr_cargo_item[key]['Name'] = item_name;
                    return;
                }
            });
        }
        $.each(arr_cargo_item, function (key, value) {
            rowindex++;
            total_order_cost += Number(arr_cargo_item[key]["OrderCost"]);
        });
        $('#tb_order_amount').val(NumberWithCommas(total_order_cost));

        localStorage.setItem('OrderItem', JSON.stringify(arr_cargo_item));
        rebuild_cargo_item_table(localStorage.getItem("OrderItem"));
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
            dataField: "OrderQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "OrderPrice",
            caption: "Price",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            allowHeaderFiltering: false
        },
        {
            dataField: "OrderCost",
            caption: "Order Cost",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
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

    var dataGrid = $("#gvorderitem").dxDataGrid({
        dataSource: result,
        height: 700,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        keyExpr: "OrderItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Order",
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
                GoOrderItemDetail(data.OrderItemID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
function GoOrderItemDetail(OrderItemID) {
    current_cargoitem_id = OrderItemID;
    $.each(arr_cargo_item, function (key, val) {
        if (arr_cargo_item[key]['OrderItemID'] == OrderItemID) {
            $('#hf_item_id').val(arr_cargo_item[key]['ItemID']);
            $("#lookup_item").dxLookup('instance').option('value', arr_cargo_item[key]['ItemID']);
            $('#tb_qty').val(arr_cargo_item[key]['OrderQty']);
            $('#tb_price').val(arr_cargo_item[key]['OrderPrice']);
            $('#tb_cost').val(arr_cargo_item[key]['OrderCost']);
            $('#tb_item_remark').val(arr_cargo_item[key]['Remark']);
            $('#dialogBox_Detail_Form').modal('show');
            $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
                $(this).find('#tb_qty').focus();
            });

            return;
        }
    });
}
function add_new_order_item() {
    current_cargoitem_id = '';
    $("#hf_item_id").val("");
    $("#lookup_item").dxLookup('instance').option('value', "");
    $('#tb_price').val('');
    $('#tb_qty').val('');
    $('#tb_cost').val('');
    $('#tb_item_remark').val('');
    $('#tb_qty').focus();

    $('#dialogBox_Detail_Form').modal('show');
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_qty').focus();
    });
}
function DeleteItemRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "delete_order_item");
}
function delete_order_item() {
    var total_order_cost = 0;
    var rowindex = 0;
    if (current_cargoitem_id == "") {
        add_new_order_item();
    } else {
        $.each(arr_cargo_item, function (key, val) {
            if (arr_cargo_item[key]['OrderItemID'] == current_cargoitem_id) {
                arr_cargo_item.splice(key, 1);
                localStorage.setItem('OrderItem', JSON.stringify(arr_cargo_item));
                rebuild_cargo_item_table(localStorage.getItem("OrderItem"));

                $.each(arr_cargo_item, function (key, value) {
                    rowindex++;
                    total_order_cost += Number(arr_cargo_item[key]["OrderCost"]);

                });
                $('.itemCount').html(rowindex);
                $('#tb_order_amount').val(NumberWithCommas(total_order_cost));
                add_new_order_item();
                return false;
            }
        });
    }

}


function GetPriceByItemID(item_id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/GetPriceByItemID",
        data: "{ " +
            "'ItemID':'" + item_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_price").val(data.d["Price"]);
                calculate_item_cost();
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


    var final_cost = cost;
    $('#tb_cost').val(final_cost);

}


//#endregion



function GotoInvice() {
    var OrderID = $("#tb_id").val();
    if (OrderID !== null && OrderID !== "undefined" && OrderID !== "") {

        if (CurrentorderStatus == "Order") {
            $.ajax({
                url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/ConvertOrderToInvoice",
                data: "{ " +
                    "'OrderID':'" + OrderID + "' " +
                    ",'RequestID':'" + get_current_user_id() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d.toString().split('~')[0] == "Success") {
                        ShowSuccessMessage("Invoice Saved.");

                        $('#btn_view_invoice').removeAttr('disabled');
                        $("#btn_create_invoice").attr("disabled", "disabled");
                        GetRecord(OrderID);
                    }
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

                }
            });


        }
        else {
            ShowErrorBoxMessage("Order Status must be Order. ");
        }

    }
    else {
        ShowErrorBoxMessage("Pleae First Order Save. ");
    }

}


function GotoInvoiceByOrderID() {
    var OrderID = $("#tb_id").val();
    if (OrderID !== null && OrderID !== "undefined" && OrderID !== "") {

        if (CurrentorderStatus == "Invoiced") {
            $.ajax({
                url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/GetInvoiceDetailByOrderID",
                data: "{ " +
                    "'OrderID':'" + OrderID + "' " +
                    ",'RequestID':'" + get_current_user_id() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d.toString().split('~')[0] == "Success") {
                        var invoice_id = data.d.toString().split('~')[1];
                    }
                    window.open('invoice_detail?id=' + invoice_id);
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

                }
            });


        }
        else {
            ShowErrorBoxMessage("Order Status must be Order. ");
        }

    }
    else {
        ShowErrorBoxMessage("Pleae First Order Save. ");
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/do_single_search",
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

