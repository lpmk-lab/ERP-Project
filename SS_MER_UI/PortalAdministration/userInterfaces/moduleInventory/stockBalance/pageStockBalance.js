$('title').html(get_current_organization_title() + "Stock Balance List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_balance').addClass('active-link');
AutoScrollToGroupMenu('menu_balance');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
$(document).ready(function () {

    $('#no_stock').change(function () {
        Load_StockBalanceSummaryList();
        Load_Stock_DetailList("");
    });
    $('#all_item').change(function () {
        Load_StockBalanceSummaryList();
        Load_Stock_DetailList("");
    });
    $('#less_warning_item').change(function () {
        Load_StockBalanceSummaryList();
        Load_Stock_DetailList("");
    });
    
    $('#CS_item').change(function () {
        if ($('#CS_item').is(":checked") == true) {

           
            $("#supplier_Field").css("display", "block");
        }
        else {
            selected_supplier_id = "";
            Load_Stock_in_Supplier_List();
            $("#supplier_Field").css("display", "none");
        }

        Load_StockBalanceSummaryList();
        Load_Stock_DetailList("");
    });
});

$("#gridContainer").dxDataGrid({
    height: (($(window).height()) - 130) + "px"
});

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
var from_date = ConvertDate(new Date());
$("#dtp_from_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        from_date = ConvertDate($("#dtp_from_date").dxDateBox('instance').option('value'));
    }
});

var to_date = ConvertDate(new Date());
$("#dtp_to_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        to_date = ConvertDate($("#dtp_to_date").dxDateBox('instance').option('value'));
    }
});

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
var selected_supplier_id = "";
Load_Stock_in_Supplier_List();
//#region Load_Stock_in_Supplier_List
function Load_Stock_in_Supplier_List() {
    DoLog("<-- Load_Stock_in_Supplier_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSONOnlyConsigment",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_stock_in_supplier").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'SupplierID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.SupplierName;
                    },
                    placeholder: "Choose Supplier Name",
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_stock_in_supplier_id").val("");
                        }
                        else {
                            selected_supplier_id = $("#lookup_stock_in_supplier").dxLookup("instance").option('value');
                            $('#hf_stock_in_supplier_id').val(selected_supplier_id);
                            $('#hf_stock_in_supplier_id').hide();
                        }
                        Load_StockBalanceSummaryList();
                        Load_Stock_DetailList("");
                    }
                });
                if ($("#hf_stock_in_supplier_id").val() != null || $("#hf_stock_in_supplier_id").val() != "") {
                    $("#lookup_stock_in_supplier").dxLookup('instance').option('value', $("#hf_stock_in_supplier_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Stock_in_Supplier_List :: End ");
}
//#endregion
//#region location List
var selected_item_id = "";
Load_location_List();

//$("#hf_location_id").val("26553e2b-34a2-4afc-b2ae-c3a86162d962");
var location_id = "";

function Load_location_List() {
    DoLog("<-- Load_location_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocationDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_location").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'LocationID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.LocationName;
                    },
                    placeholder: "Show All Location",
                    calculateSortValue(data) {
                        var value = this.calculateCellValue(data);
                        return this.lookup.calculateCellValue(value);
                    },
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_location_id").val("");
                            location_id = "";
                            Load_StockBalanceSummaryList();
                            Load_Stock_DetailList("");
                        }
                        else {
                            location_id = $("#lookup_location").dxLookup("instance").option('value');
                            $('#hf_location_id').val(location_id);
                            $('#hf_location_id').hide();
                            if (location_id != "") {
                                Load_StockBalanceSummaryList();
                                Load_Stock_DetailList("");
                            }
                          
                        }
                    }
                });
                if ($("#hf_location_id").val() != null || $("#hf_location_id").val() != "") {
                    $("#lookup_location").dxLookup('instance').option('value', $("#hf_location_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_location_List :: End ");
}

$("#hf_locationgroup").val("");
Load_LocationGroup();
function Load_LocationGroup() {
    DoLog("<--LocationGroup Look up    :: Start");
    var result = [{
        "StatusLocationGroupID": "MainStore",
        "LocationGroupName": "Main Store"
    },
    {
        "StatusLocationGroupID": "SubStore",
        "LocationGroupName": "Sub Store"
        },
        {
            "StatusLocationGroupID": "HouseStore",
            "LocationGroupName": "House Store"
        }
    ];

    $("#lookup_locationgroup").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'StatusLocationGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.LocationGroupName;
        },
        placeholder: "Select Location Group",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_locationgroup').val("");
                Load_StockBalanceSummaryList();
                Load_Stock_DetailList("");
            }
            else {
                $('#hf_locationgroup').val($("#lookup_locationgroup").dxLookup("instance").option('value'));
              
                Load_StockBalanceSummaryList();
                Load_Stock_DetailList("");
            }
        }
    });
    if ($("#hf_locationgroup").val() != null || $("#hf_locationgroup").val() != "") {
        $("#lookup_locationgroup").dxLookup('instance').option('value', $("#hf_locationgroup").val());
    }
    DoLog("<--LocationGroup Look up    :: End");
}
//#endregion

//#region Summary List
function BindStockSummaryTable(data) {
    Build_StockSummaryColumnHeader();
    var dt = new Date();
    var result = JSON.parse(data);
    var dataGrid = $("#gridStockSummaryContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Stock Summary List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },
        height: (($(window).height()) - 270) + "px",
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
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
        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        groupPanel: {
            visible: true
        },
        columnAutoWidth: true,

        summary: {
            totalItems: [
                {
                    column: "ItemName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: 'Stock Summary List (' + from_date + '<->' + to_date + ') { ' + $("#lookup_location").dxLookup("instance").option('displayValue') +' }',
                },
                {
                    column: "Opening",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                },
                {
                    column: "inqty",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                },
                {
                    column: "outQty",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                }
                ,
                {
                    column: "Closing_label",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                }
            ]
        },
        searchPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        columns: StockColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                Load_StockBalanceSummaryByItem(data.ItemID);
            }

        },

        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Closing_label < e.data.WarningLevelQuantity) {
                e.rowElement.css('background', '#ffb6c1');

            }
        }

    }).dxDataGrid("instance");

}

var StockColumns = [];
function Build_StockSummaryColumnHeader() {
    StockColumns = [
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "ItemName",
            caption: "Item(Brand) Name",
            cssClass: 'cls',
            width: 170
        },
        {
            dataField: "ItemNo",
            caption: "Item(Brand) No",
            cssClass: 'cls',
            width: 100
        },
        {
            dataField: "smallest_UOM",
            caption: "Unit",
            allowHeaderFiltering: true,
            cssClass: 'cls'
           
        },
        {
            dataField: "Opening",
            caption: "Opening",
            dataType: "number",
            format: {
                type: 'fixedPoint',
                precision: 2
            },
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "inqty",
            caption: "In",
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.inqty;
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');


                }
                container.append("<div>" + x1 + x2 + "</div>")
                    .css("background-color", "	#90ee90")
                    .css("color", "black");

            },

            cssClass: 'cls'
        },
        {
            dataField: "outQty",
            caption: "Out",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.outQty;
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');


                }
                container.append("<div>" + x1 + x2 + "</div>")
                    .css("background-color", "	#ffb6c1")
                    .css("color", "black");


            }
        },
        {
            dataField: "Closing_label",
            caption: "Closing",
            cssClass: 'cls',
            dataType: "number",
            format: {
                type: 'fixedPoint',
                precision: 2
            },
            allowHeaderFiltering: false
        }
    ];
}

function NewPDFReport() {
    GotoPage('portal/reportStockbalance');
}
function save_current_search() {

    search_historyForStockBalalncePDF = moment($("#dtp_from_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $("#lookup_location").dxLookup("instance").option('displayValue') + "~" +
        $("#lookup_location").dxLookup("instance").option('value');

    $.cookie('search_historyForStockBalalncePDF', search_historyForStockBalalncePDF, { expires: 1, path: '/' });
}
function Load_StockBalanceSummaryList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent)
    {
        save_current_search();
        DoLog("<-- Load_StockBalanceSummaryList :: Start");
        $('#panel_stock_summary_list_background').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockBalance.asmx/GetStockBalanceSummary",
            data: "{ " +
                "'from_date':'" + from_date + "' " +
                ",'to_date':'" + to_date + "' " +
                ",'selected_item_id':'" + "" + "' " +
                ",'selected_location_id':'" + location_id + "' " +
                ",'selected_location_group':'" + $("#hf_locationgroup").val() + "' " +
                ",'show_all':'" + $('#all_item').is(":checked") + "' " +
                ",'show_no_stock':'" + $('#no_stock').is(":checked") + "' " +
                ",'less_warning_qty':'" + $('#less_warning_item').is(":checked") + "' " +
               // ",'show_all_location':'" + $('#all_location').is(":checked") + "' " +
                ",'isCS':'" + $('#CS_item').is(":checked") + "' " +
                ",'supplierID':'" + selected_supplier_id + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $('#panel_list_background').loading('stop');
                }
                else {
                    BindStockSummaryTable(data.d);
                    $('#panel_stock_summary_list_background').loading('stop');
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("-->Load_StockBalanceSummaryList :: End ");
    }
}

function Load_StockBalanceSummaryByItem(item_id) {
    selected_item_id = item_id;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockBalance.asmx/GetStockBalanceSummaryByItem",
        data: "{ " +
            "'from_date':'" + from_date + "' " +
            ",'to_date':'" + to_date + "' " +
            ",'selected_item_id':'" + item_id + "' " +
            ",'selected_location_id':'" + location_id + "' " +
            ",'selected_location_group':'" + $("#hf_locationgroup").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.indexOf("Error") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                $('#panel_list_background').loading('stop');
            }
            else {
                Load_Stock_DetailList(selected_item_id);
                $("#gridContainer").dxDataGrid({
                    height: (($(window).height()) -350) + "px"
                });
                $("#expire_title").css('display', 'block');
                $("#gridContainerExpire").css('display', 'block');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Detail List
function Load_Stock_DetailList(selected_item_id) {
    DoLog("<-- Load_Stock_DetailList :: Start");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockBalance.asmx/GetStockBalanceDetail",
        data: "{ " +
            "'from_date':'" + from_date + "' " +
            ",'to_date':'" + to_date + "' " +
            ",'selected_item_id':'" + selected_item_id + "' " +
            ",'selected_location_id':'" + location_id + "' " +
            ",'selected_location_group':'" + $("#hf_locationgroup").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.indexOf("Error") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                $('#panel_list_background').loading('stop');
            }
            else {
                BindTable(data.d);
                Load_StockExpireList();
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Load_Stock_DetailList :: End ");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "RefDate",
            caption: "Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            width: 100
        },
        {
            dataField: "ItemName",
            caption: "Item(Brand) Name",
            cssClass: 'cls',
            width: 150
        },
        {
            dataField: "ItemNo",
            caption: "Item(Brand) No",
            cssClass: 'cls',
            width: 100
        },
        {
            dataField: "smallest_UOM",
            caption: "Unit",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationName",
            caption: "Location",
            cssClass: 'cls',
            groupIndex: 1

        },
        {
            dataField: "RefType",
            caption: "Title",
            cssClass: 'cls',
            //width:120
        },
        {
            dataField: "RefNo",
            caption: "RefNo",
            cssClass: 'cls'
        },
        {
            dataField: "InQty",
            caption: "In Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.InQty;
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');


                }
                container.append("<div>" + x1 + x2 + "</div>")
                    .css("background-color", "	#90ee90")
                    .css("color", "black");


            }
        },
        {
            dataField: "OutQty",
            caption: "Out Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.OutQty;
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');


                }
                container.append("<div>" + x1 + x2 + "</div>")
                    .css("background-color", "	#ffb6c1")
                    .css("color", "black");


            }
        }
    ];
}

function BindTable(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Stock Balance Detail List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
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

        summary: {
            totalItems: [
                {
                    column: "RefDate",
                    summaryType: "count",
                     valueFormat: "#,##0.00",
                    displayFormat: " {0} Records"
                },
                {
                    column: "InQty",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                },
                {
                    column: "OutQty",
                    summaryType: "sum",
                    valueFormat: "#,##0.00",
                    displayFormat: " {0}"
                }
            ]
        },

        searchPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        groupPanel: {
            visible: true
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedRow) {
            var data = selectedRow.selectedRowsData[0];
            if (data) {
                var refID = data.SubRefID;
                var ref_type = data.RefType;
                Load_RefDetailPage(ref_type, refID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}
//#endregion

function Load_RefDetailPage(ref_type, id) {
    if (ref_type == "Location Move") {
        GotoPageNewTab('Portal/stockMove?id=' + id);
    }
    else if (ref_type == "Store Issued (Location Move)") {
        GotoPageNewTab('Portal/issue_detail?id=' + id);
    }
    else if (ref_type == "Manual In") {
        GotoPageNewTab('portal/stockIn?id=' + id);
    }
    else if (ref_type.indexOf("Manual In") != -1) {
        GotoPageNewTab('portal/stockIn?id=' + id);
    }
    else if (ref_type == "Store Received") {
        GotoPageNewTab('portal/store_receive?id=' + id);
    }
    else if (ref_type == "Medicine Sale") {
        GotoPageNewTab('portal/pharmacy_invoice?id=' + id);
    }
    else if (ref_type == "Glasses Sale") {
        GotoPageNewTab('portal/lab_invoice?id=' + id);
    }
    else if (ref_type == "Adjust") {
        GotoPageNewTab('portal/stock_adjustment?id=' + id);
    }
    else if (ref_type.indexOf("Sale Return") != -1) {
        GotoPageNewTab('portal/salereturn?id=' + id);
    }
    else if (ref_type.indexOf("Clinic Sale") != -1) {
        GotoPageNewTab('portal/clinic_invoice?id=' + id);
    }
    else if (ref_type.indexOf("OT Sale") != -1) {
        GotoPageNewTab('portal/operation_invoice?id=' + id);
    }
    else if (ref_type.indexOf("Inpatient Sale") != -1) {
        GotoPageNewTab('portal/inpatient_invoice?id=' + id);
    }
    else {
        GotoPageNewTab('portal/stock_exception?id=' + id);
    }
}

function GolocationDetail() {
    GotoPage('Portal/location_detail?id=' + $("#hf_location_id").val());
}
function GoIssueDetail(id) {
    GotoPage('portal/issue_detail?id=' + id);
}

function Refresh() {
    Load_StockBalanceSummaryList();
    Load_Stock_DetailList("");
}
checkedSinglePage();


//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    Load_StockBalanceSummaryList();
    Load_Stock_DetailList("");
}

//#endregion

//#region Expire Data List
function BindStockExpireTable(data) {
    Build_StockExpireColumnHeader();    
    var dataGrid = $("#gridContainerExpire").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ExpireInID",
        selection: {
            mode: 'single',
            deferred: true
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        //height: 520,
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
        editing: {
            mode: "row",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: true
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
        summary: {
            groupItems: [
                {
                    column: 'RemainQty',
                    summaryType: 'count',
                    displayFormat: '{0} Records'
                },
                {
                column: 'RemainQty',
                summaryType: 'sum',
                showInGroupFooter: false,
                alignByColumn: true,
                displayFormat: "Total: {0} "
            }]
       
        },
        columns: ExpireColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        }     

    }).dxDataGrid("instance");
}

var ExpireColumns = [];
function Build_StockExpireColumnHeader() {
    ExpireColumns = [     
        {
            dataField: "ItemName",
            caption: "Item(Brand) Name",
            cssClass: 'cls'
        },
        {
            dataField: "ExDate",
            caption: "In Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "ExpireDate",
            caption: "Expire Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            groupIndex:0
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            cssClass: 'cls'
        },  {
            dataField: "smallest_UOM",
            caption: "Unit",
            cssClass: 'cls'
        },
        {
            dataField: "RemainQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            cssClass: 'cls'
        }
    ];
}


function Load_StockExpireList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Load_StockExpireList :: Start");
        //$('#panel_list_background1').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/GetStockBalanceByExpire",
            data: "{ " +
                "'exp_date':'" + to_date + "' " +
                ",'selected_item_id':'" + selected_item_id + "' " +
                ",'selected_location_id':'" + location_id + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'Ref_ID':'" + "" + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    var result=data.d.toString().split('~')[0];
                    BindStockExpireTable(result);        
                    poitemListCount = JSON.parse(result);

                    if (poitemListCount.length > 0) {
                        innerText = "Item(Brand) Expire List - " + "(" + poitemListCount[0].ItemName + ")";
                    } else {
                        innerText = "Item (Brand)Expire List ";
                    }

                    $("#expire_title").html(innerText);
                }                
                DoLog("--> Load_StockExpireList  :: End");
                //$("#panel_list_background1").dxLoadPanel("hide");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });    
    }
}
//#endregion


