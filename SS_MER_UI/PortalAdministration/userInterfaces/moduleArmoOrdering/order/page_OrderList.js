$('title').html(get_current_organization_title() + "Order List");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_order').addClass('active-link');

$("#tab-main").tabs();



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

//#region Search History  #3
skip_loading = false;
reload_current_search();
//#endregion
function Load_List() {
    $('#panel_list_background').loading();
    //#region Search History  #2
    if (skip_loading) return;
    save_current_search();
    //#endregion
   
    Pace.start();
    
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Order.asmx/GetAllOrderJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'from_date':'" + moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "' " +
            ",'to_date':'" + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "' " +
            ",'search_date':'" + $('#date_search').is(":checked") + "' " +
            ",'search_period':'" + $('#period_search').is(":checked") + "' " +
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
            dataField: "OrderOn",
            caption: "Order Date",
            dataType: "date",
            format: 'dd-MM-yyyy',
            cssClass: 'cls',
            allowHeaderFiltering: false,
        },
        {
            dataField: "OrderNo",
            caption: "Order No",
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
            dataField: "OrdeStatus",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "OrderAmount",
            caption: "Amount",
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
        //height: 500,
        focusedRowEnabled: true,
        keyExpr: "OrderID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Order List",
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
            pageSize: 20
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
            visible: true
        },
        groupPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoOrderDetail(data.OrderID);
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

function GoOrderDetail(id) {
    GotoPage('portal/order_detail?id=' + id);

}

function NewOrder() {
    GotoPage('portal/order_detail');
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
    search_history_order = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $('#period_search').is(":checked") + "~";
    $.cookie('advanced_list_search_order', search_history_order, { expires: 1, path: '/' });
}

function reload_current_search() {
    skip_loading = true;
    search_history_order = $.cookie('advanced_list_search_order');

    if (search_history_order != "" && search_history_order != null) {
        var from_date = moment(search_history_order.split('~')[0]).format('YYYY-MM-DD');
        $('#dp_calendar').datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history_order.split('~')[1]).format('YYYY-MM-DD');
        $("#dtp_to_date").dxDateBox({ type: "date", value: to_date });

        if (search_history_order.split('~')[2] == "true")
            $("#date_search").prop("checked", true);

        if (search_history_order.split('~')[3] == "true")
            $("#period_search").prop("checked", true);
    }

    skip_loading = false;
    Load_List();
}
//#endregion


//#region keyboard shortcut

function KeyBoardRefreshEvent() {
    Load_List($("#tb_id").val());
}
function KeyBoardNewEvent() {
    NewRequest();
}

//#endregion

