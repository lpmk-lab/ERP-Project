$('title').html(get_current_organization_title() + "Invoice List");
$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_invoice').addClass('active-link');


$("#tab-main").tabs();



$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#dp_calendar').datepicker({
    format: "dd MM, yyyy",
    todayBtn: "linked",
    autoclose: true,
    todayHighlight: true
}).datepicker("setDate", new Date())
    .change(dateChanged)
    .on('changeDate', dateChanged);

$("#dtp_to_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        Load_List();
    }
});

function dateChanged(ev) {
    Load_List();
}

function btn_previous_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

function btn_next_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}

$('#period_search').click(function () {
    Load_List();
});
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var township_id = "";
Load_Township_Name_List();
function Load_Township_Name_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstTownship.asmx/GetAllTownshipJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_township").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'TownshipID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.TownshipName;
                    },
                    placeholder: "Choose Township Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            township_id = "";

                            Load_List();
                            if ($("#lookup_township").dxLookup("instance").option('value') == "" || $("#lookup_township").dxLookup("instance").option('value') == null) {
                                $('#lookup_customer').css("display", "none");
                                $('#hf_customer_name').val("");
                                $("#lookup_customer").dxLookup('instance').option('value', "");

                            }
                            else {
                                $('#lookup_customer').css("display", "block");
                            }
                        }
                        else {

                            township_id = $("#lookup_township").dxLookup("instance").option('value');
                            $('#hf_township_name').val(township_id);

                            Load_Cust_Name_Listselected();
                            Load_List('search');
                            if ($("#lookup_township").dxLookup("instance").option('value') == "" || $("#lookup_township").dxLookup("instance").option('value') == null) {
                                $('#lookup_customer').css("display", "none");
                            }
                            else {
                                $('#lookup_customer').css("display", "block");
                            }
                        }

                        $('#hf_township_name').val(township_id);
                    }


                });
                if ($("#hf_township_name").val() != null || $("#hf_township_name").val() != "") {
                    $("#lookup_township").dxLookup('instance').option('value', $("#hf_township_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var cut_idselected = "";
function Load_Cust_Name_Listselected() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/GetAllCustomerJSONselected",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            township_id: $("#hf_township_name").val()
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
                            cut_idselected = "";

                            Load_List('search');
                        }
                        else {
                            cut_idselected = $("#lookup_customer").dxLookup("instance").option('value');
                            $('#hf_customer_name').val(cut_idselected);

                            Load_List('search');
                        }

                        $('#hf_customer_name').val(cut_idselected);
                    }


                });
                if ($("#hf_customer_name").val() != null || $("#hf_customer_name").val() != "") {
                    $("#lookup_customer").dxLookup('instance').option('value', $("#hf_customer_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var customer_id = "";
Load_Customer_Name_List();
function Load_Customer_Name_List() {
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

                            Load_List();
                        }
                        else {
                            customer_id = $("#lookup_customer").dxLookup("instance").option('value');
                            $('#hf_customer_name').val(customer_id);

                            Load_List('search');
                        }

                        $('#hf_customer_name').val(customer_id);
                    }


                });
                if ($("#hf_customer_name").val() != null || $("#hf_customer_name").val() != "") {
                    $("#lookup_customer").dxLookup('instance').option('value', $("#hf_customer_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


//#region Search History  #3
skip_loading = false;
reload_current_search();
//#endregion

function Load_List(status) {
    $('#panel_list_background').loading();
    //#region Search History  #2
    if (skip_loading) return;
    save_current_search();
    //#endregion

    var town_list = "";
    var customer_list = "";
    if (status == "search") {

        town_list = township_id;
        customer_list = cut_idselected;
    }

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_SaleInvoice.asmx/GetAllInvoiceJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'from_date':'" + moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "' " +
            ",'to_date':'" + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "' " +
            ",'search_date':'" + $('#date_search').is(":checked") + "' " +
            ",'search_period':'" + $('#period_search').is(":checked") + "' " +
            ",'Township_ID':'" + town_list + "' " +
            ",'Customer_ID':'" + cut_idselected + "' " +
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "InvoiceDate",
            caption: "ဘောက်ချာ ရက်စွဲ",
            dataType: "date",
            format: "MM/dd/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },
        {
            dataField: "PrintDate",
            caption: "Print Date",
            dataType: "date",
            format: "MM/dd/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },
        {
            dataField: "PrintCount",
            caption: "Print Count",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },

        {
            dataField: "InvoiceNo",
            caption: "ဘောက်ချာ နံပါတ်",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "CustomerName",
            caption: "Customer",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "TownshipName",
            caption: "Township",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "InvoiceType",
            caption: "Type",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "TotalCost",
            caption: "Total",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            cssClass: 'cls',
        }
    ];
}
function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "InvoiceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "WayInvoice List",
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

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        columns: Columns,
        summary: {
            totalItems: [{
                column: "Total",
                valueFormat: 'fixedPoint',
                precision: 0,
                summaryType: "sum",
                customizeText: function (data) {
                    return generate_list_Total(data);
                }
            },
            {
                column: "Total",
                valueFormat: 'fixedPoint',
                precision: 0,
                summaryType: "sum",
                displayFormat: "Sum :{0}",
                showInGroupFooter: true,
            }
            ]

        },
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoSaleInvoiceDetail(data.InvoiceID);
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
function generate_list_Total(records) {
    $('.list_total_amount').html(" : " + NumberWithCommas(records.value) + " MMK");




}
function GoSaleInvoiceDetail(id) {
    GotoPage('portal/invoice_detail?id=' + id);

}

function NewSaleInvoice() {
    GotoPage('portal/invoice_detail');
}

function Refresh() {
    Load_List();
}
checkedSinglePage();

$('#date_search').click(function () {
    Load_List();
});

//#region Search History  #1
function save_current_search() {
    search_history_invoice = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $('#period_search').is(":checked") + "~";
    $.cookie('advanced_list_search_invoice', search_history_invoice, { expires: 1, path: '/' });
}

function reload_current_search() {
    skip_loading = true;
    search_history_invoice = $.cookie('advanced_list_search_invoice');

    if (search_history_invoice != "" && search_history_invoice != null) {
        var from_date = moment(search_history_invoice.split('~')[0]).format('YYYY-MM-DD');
        $('#dp_calendar').datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history_invoice.split('~')[1]).format('YYYY-MM-DD');
        $("#dtp_to_date").dxDateBox({ type: "date", value: to_date });

        if (search_history_invoice.split('~')[2] == "true")
            $("#date_search").prop("checked", true);

        if (search_history_invoice.split('~')[3] == "true")
            $("#period_search").prop("checked", true);
    }

    skip_loading = false;
    Load_List();
}
//#endregion



