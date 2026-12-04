$('title').html(get_current_organization_title() + "Stock Request Balance List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_request_balance').addClass('active-link');
AutoScrollToGroupMenu('menu_request_balance');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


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


var selected_item_id = "";
Load_location_List();
Load_station_List();

//#region Location Group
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
                Load_StockRequestBalanceSummaryList();
                Load_Stock_DetailList("");
            }
            else {
                $('#hf_locationgroup').val($("#lookup_locationgroup").dxLookup("instance").option('value'));
                Load_StockRequestBalanceSummaryList();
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

//#region Location 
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
                    placeholder: "Choose Location",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_location_id").val("");
                            location_id = "";
                            Load_StockRequestBalanceSummaryList();
                            Load_Stock_DetailList("");
                        }
                        else {
                            location_id = $("#lookup_location").dxLookup("instance").option('value');
                            $('#hf_location_id').val(location_id);
                            $('#hf_location_id').hide();
                            Load_StockRequestBalanceSummaryList();
                            Load_Stock_DetailList("");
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
//#endregion

var station_id = "644f38d6-dc1d-42c1-b220-39e6f14b63af";
$('#hf_station_id').val(station_id);
function Load_station_List() {
    DoLog("<-- Load_station_List :: Start");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/GetAllStationJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_station").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'StationID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.StationName;
                    },
                    placeholder: "Choose Station",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_station_id").val("");
                            station_id = "";
                            Load_StockRequestBalanceSummaryList();
                            Load_Stock_DetailList("");      
                        }
                        else {
                            station_id = $("#lookup_station").dxLookup("instance").option('value');
                            $('#hf_station_id').val(station_id);
                            $('#hf_station_id').hide();
                            Load_StockRequestBalanceSummaryList();
                            Load_Stock_DetailList("");
                        }
                    }
                });
                if ($("#hf_station_id").val() != null || $("#hf_station_id").val() != "") {
                    $("#lookup_station").dxLookup('instance').option('value', $("#hf_station_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_station_List :: End ");
}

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
            fileName: "Stock Request Summary List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },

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
                    displayFormat: " {0} Records"
                },
                {
                    column: "TotalRequest",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0}"
                },
                {
                    column: "RemainQty",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0}"
                },
                {
                    column: "ClosingQty",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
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
                Load_StockRequestBalanceSummaryByItem(data.ItemID);
            }
        },

        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.EstimateRemain < 0) {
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
            caption: "Grouping",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "ItemName",
            caption: "Product Name",
            cssClass: 'cls',
            width: 170
        },
        {
            dataField: "ShortCode",
            caption: "Search Keyword",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "TotalRequest",
            caption: "Request Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.TotalRequestQty.split(' ')[0];
                var unit = options.data.TotalRequestQty.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }

                container.append("<div>" + x1 + x2 + " " + unit + "</div>");

            }
        },
        {
            dataField: "RemainQty",
            caption: "Remain Qty",

            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.Remain.split(' ')[0];
                var unit = options.data.Remain.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }
                container.append("<div>" + x1 + x2 + " " + unit + "</div>");
            }
        },
        {
            dataField: "ClosingQty",
            caption: "Closing",
            cssClass: 'cls',
        
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.Closing.split(' ')[0];
                var unit = options.data.Closing.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }

                container.append("<div>" + x1 + x2 + " " + unit + "</div>");                

            }
        },
        {
            dataField: "EstimateRemain",
            caption: "Estimate Remain",
            cssClass: 'cls',           

           cellTemplate: function (container, options) {
                status_color = "";
               var nStr = options.data.EstimateRemain;                
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }
                container.append("<div>" + x1 + x2 + "</div>");
            }
        }
    ];
}


function Load_StockRequestBalanceSummaryList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        
        DoLog("<-- Load_StockRequestBalanceSummaryList :: Start");
        $('#panel_stock_summary_list_background').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockRequestBalance.asmx/GetStockRequestBalanceSummary",
            data: "{ " +
                "'from_date':'" + from_date + "' " +
                ",'to_date':'" + to_date + "' " +
                ",'selected_item_id':'" + "" + "' " +
                ",'selected_station_id':'" + station_id + "' " +
                ",'selected_location_id':'" + location_id + "' " +
                ",'locationgroup':'" + $("#hf_locationgroup").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    if (data.d.indexOf("Error") != -1) {
                        ShowErrorBoxMessage("Oops. " + data.d.toString());
                        $('#panel_stock_summary_list_background').loading('stop');
                    } else {
                        BindStockSummaryTable(data.d);
                        $('#panel_stock_summary_list_background').loading('stop');
                    }
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("-->Load_StockRequestBalanceSummaryList :: End ");
    }
}
//#endregion

//#region Summary By Item
function Load_StockRequestBalanceSummaryByItem(item_id) {
    DoLog("<-- Load_StockRequestBalanceSummaryByItem :: Start");
    selected_item_id = item_id;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockRequestBalance.asmx/GetStockRequestBalanceSummary",
        data: "{ " +
            "'from_date':'" + from_date + "' " +
            ",'to_date':'" + to_date + "' " +
            ",'selected_item_id':'" + item_id + "' " +
            ",'selected_station_id':'" + station_id + "' " +
            ",'selected_location_id':'" + location_id + "' " +
            ",'locationgroup':'" + $("#hf_locationgroup").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $('#panel_stock_summary_list_background').loading('stop');
                } else {
                    Load_Stock_DetailList(selected_item_id);
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_StockRequestBalanceSummaryByItem :: End ");
}
//#endregion

//#region Stock Detail 
function Load_Stock_DetailList(selected_item_id) {
    DoLog("<-- Load_Stock_DetailList :: Start");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockRequestBalance.asmx/GetStockRequestBalanceDetail",
        data: "{ " +
            "'from_date':'" + from_date + "' " +
            ",'to_date':'" + to_date + "' " +
            ",'selected_item_id':'" + selected_item_id + "' " +
            ",'selected_station_id':'" + station_id + "' " +
            ",'selected_location_id':'" + "" + "' " +
            ",'locationgroup':'" + $("#hf_locationgroup").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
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
    DoLog("-->Load_Stock_DetailList :: End ");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "GenericName",
            caption: "Grouping",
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
            caption: "Product Name",
            cssClass: 'cls',
            width: 150
        },
        {
            dataField: "ItemNo",
            caption: "Code",
            cssClass: 'cls',
        },
        {
            dataField: "ShortCode",
            caption: "Search Keyword",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "StationName",
            caption: "Station",
            cssClass: 'cls',
               groupIndex: 1
        },
        {
            dataField: "RefType",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "RefNo",
            caption: "RefNo",
            cssClass: 'cls'
        },
        {
            dataField: "RequestQty",
            caption: "Request Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.RequestQty.split(' ')[0];
                var unit = options.data.RequestQty.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }
                container.append("<div>" + x1 + x2 + " " + unit + "</div>");
            }
        },
        {
            dataField: "IssueQty",
            caption: "Issue Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.IssueQty.split(' ')[0];
                var unit = options.data.IssueQty.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }
                container.append("<div>" + x1 + x2 + " " + unit + "</div>");
            }
        },
        {
            dataField: "RemainQty",
            caption: "Remain Qty",
            cssClass: 'cls',
            cellTemplate: function (container, options) {
                status_color = "";
                var nStr = options.data.RemainQty.split(' ')[0];
                var unit = options.data.RemainQty.split(' ')[1];
                nStr += '';
                var x = nStr.split('.');
                var x1 = x[0];
                var x2 = x.length > 1 ? '.' + x[1] : '';
                var rgx = /(\d+)(\d{3})/;
                while (rgx.test(x1)) {
                    x1 = x1.replace(rgx, '$1' + ',' + '$2');
                }
                container.append("<div>" + x1 + x2 + " " + unit + "</div>");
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
            fileName: "Stock Reqeust Detail List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "TotalRequestQty",
                    summaryType: "sum",
                    valueFormat: " #,###,##0",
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
                var ref_type = data.SubRefType;
                Load_RefDetailPage(ref_type, refID);
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");
}
//#endregion

Load_StockRequestBalanceSummaryList();
Load_Stock_DetailList("");


function Load_RefDetailPage(ref_type, id) {
    if (ref_type == "Manual Request") {
        GotoPageNewTab('Portal/mr_detail?id=' + id);
    }
}

function GolocationDetail() {
    GotoPage('Portal/location_detail?id=' + $("#hf_location_id").val());
}
function GoStationDetail() {
    GotoPage('Portal/station');
}

function Refresh() {
    Load_StockRequestBalanceSummaryList();
    Load_Stock_DetailList("");
}
checkedSinglePage();


//#region keyboard shortcut
function KeyBoardRefreshEvent() {
    Load_StockRequestBalanceSummaryList();
    Load_Stock_DetailList("");
}

//#endregion



