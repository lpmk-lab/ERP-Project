$('title').html(get_current_organization_title() + "Cash Flow DashBoard");
$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_cashflowdb').addClass('active-link');
AutoScrollToGroupMenu('menu_cashflowdb');

$("#tab-main").tabs();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
//$('#BtomGrid').css('display', 'none');
var DateFrom = '';
var DateTo = '';
var startdate = "";
var enddate = " ";

const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
Load_Monthly_Data();
Load_DateBox();
$("#cb_cash").change(function () {
    $('#cb_credit').prop('checked', false);


    GetInvoiceListByMonthlyDashBoard(startdate, enddate);
    GetSessionList(startdate, enddate);
    Load_List(startdate, enddate,'All');
    GetExpenseSessionList(startdate, enddate);
    Load_List_expense(startdate, enddate, 'All');
    $('#income').css('display', 'block');
    $('#Expense').css('display', 'block');

});
$("#cb_credit").change(function () {
    $('#cb_cash').prop('checked', false);


    GetInvoiceListByMonthlyDashBoard(startdate, enddate);
    GetSessionList(startdate, enddate);
    Load_List(startdate, enddate, 'All');
    GetExpenseSessionList(startdate, enddate);
    Load_List_expense(startdate, enddate, 'All');
    $('#income').css('display', 'block');
    $('#Expense').css('display', 'block');
});
const d = new Date();
var yyyy = d.getFullYear();
var today = yyyy + "," + monthNames[d.getMonth()];
var Status_code = 'Income';
function Load_DateBox() {
    $("#escape").dxDateBox({
        placeholder: today,
        showClearButton: false,
        //useMaskBehavior: true,
        displayFormat: "yyyy , MMM",
        maxZoomLevel: 'year',
        minZoomLevel: 'century', 
        type: "date",
        value: new Date(),
        onValueChanged: function (data) {
            const dd = new Date(data.value);
            var month = dd.getMonth() + 1;

            startdate = dd.getFullYear() + '-' +
                (month < 10 ? '0' : '') + month + '-' + '01';
            var lastdate = new Date(dd.getFullYear(), dd.getMonth() + 1, 0);

            var n = lastdate.toString();
            var res = n.split(" ");
            if (month < 10) {
                month = '0' + month;
            }
            enddate = dd.getFullYear() + "-" + month + "-" + res[2];
            Load_Daily_Flow(startdate, enddate);
            //$('#BtomGrid').css('display', 'none');
            GetInvoiceListByMonthlyDashBoard(startdate, enddate, Status_code);
            GetSessionList(startdate, enddate);
            Load_List(startdate, enddate, 'All');
            GetExpenseSessionList(startdate, enddate);
            Load_List_expense(startdate, enddate, 'All');
        }
    });
}

function Load_Monthly_Data() {

    const dd = new Date();
    var month = dd.getMonth() + 1;

    startdate = dd.getFullYear() + '-' +
        (month < 10 ? '0' : '') + month + '-' + '01';
    var lastdate = new Date(dd.getFullYear(), dd.getMonth() + 1, 0);
    var n = lastdate.toString();
    var res = n.split(" ");
    if (month < 10) {
        month = '0' + month;
    }
    enddate = dd.getFullYear() + "-" + month + "-" + res[2];

    Load_Daily_Flow(startdate, enddate);
    GetInvoiceListByMonthlyDashBoard(startdate, enddate, Status_code);
    GetSessionList(startdate, enddate);
    Load_List(startdate, enddate, 'All');
    GetExpenseSessionList(startdate, enddate);
    Load_List_expense(startdate, enddate, 'All');
    //$('#BtomGrid').css('display', 'none');
}
function btn_previous_day() {
    selected_date = moment($("#escape").dxDateBox('instance').option('value')).format('YYYY-MM-DD');
    var nextDay = new Date(selected_date);
    nextDay.setMonth(nextDay.getMonth() - 1);
    var date = ConvertDate(nextDay);
    $("#escape").dxDateBox({
        type: "date",
        value: date
    });
}

function btn_next_day() {
    selected_date = moment($("#escape").dxDateBox('instance').option('value')).format('YYYY-MM-DD');
    var nextDay = new Date(selected_date);
    nextDay.setMonth(nextDay.getMonth() + 1);
    var date = ConvertDate(nextDay);
    $("#escape").dxDateBox({
        type: "date",
        value: date
    });
}
var current_date = ConvertDate(new Date());
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
var palette = '';
function GetInvoiceListByMonthlyDashBoard(startdate, enddate, status_code) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (status_code == undefined) {
            status_code = 'Income';
        }
        $('#panel_daily_sale').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_CashFlow_DashBoard.asmx/GetCashFlowListByMonthlyDashBoard",
            data: "{ " +
                "'startdate':'" + startdate + "' " +
                ",'enddate':'" + enddate + "' " +
                ",'status':'" + status_code + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {

                    Status_code = status_code;


                    BindSaleCountToMonthlyChart(data.d);

                }
                $('#panel_daily_sale').loading('stop');
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                $('#panel_daily_sale').loading('stop');
            }
        });
    }
}
var invoice_date = "";
function BindSaleCountToMonthlyChart(data) {

    var result = JSON.parse(data);
    if (Status_code == "Expense")
        palette = "#ca0016";
    else if (Status_code == "Income")
        palette = "#006200";

    var chart = $("#chart").dxChart({

        dataSource: result,
        palette: "violet",
        commonPaneSettings: {
            border: {
                visible: true,
                width: 2,
                top: false,
                right: false,
                color: "#000000"
            }
        },

        valueAxis: {
            title: {
                text: "Amount",
                font: {
                    format: "fixedPoint",
                    color: "#e48cba"
                }
            },
            label: {
                format: "fixedPoint",
                font: {
                    color: "#679ec5"
                }
            },
            position: "left",
            format: {
                type: "fixedPoint"
            }

        },
        argumentAxis: {

            title: {
                text: "Days",
                font: {
                    color: "#e48cba"
                }
            },
            label: {
                font: {
                    color: "#679ec5"
                }
            },
            position: "bottom"

        },
        series: {
            argumentField: "day",
            valueField: "val",
            name: Status_code + " Appoint Color",
            type: "spline",
            color: palette
        },
        commonSeriesSettings: {
            argumentField: "day",
            //type: "bar",
            // hoverMode: "allArgumentPoints",
            // selectionMode: "allArgumentPoints",
            label: {
                visible: false,
                format: {
                    type: "fixedPoint",
                    precision: 0
                }

            },

        },
        title: "Monthly Cash Flow",

        legend: {
            verticalAlignment: "top",
            horizontalAlignment: "center",
            border: {
                visible: false
            }
        },
        "export": {
            enabled: true
        },
        tooltip: {
            enabled: true
        },
        scrollBar: {
            visible: false
        },
        zoomAndPan: {
            valueAxis: "both",
            argumentAxis: "both",
            dragToZoom: false,
            allowMouseWheel: false,
            panKey: "shift"
        },
        onPointClick: function (e) {
            //var date = monthAndYear +"-"+ e.target.originalArgument
            invoice_date = startdate.slice(0, 8) + e.target.originalArgument;
            //Load_List_Amount_By_Daily(invoice_date, Status_code);
            GetSessionList(invoice_date, invoice_date);
            Load_List(invoice_date, invoice_date,'All');
            GetExpenseSessionList(invoice_date, invoice_date);
            Load_List_expense(invoice_date, invoice_date, 'All');
            //$('#BtomGrid').css('display', 'block');
        }




    }).dxChart("instance");
}



//#region Dashboard Daily
function Load_Daily_Flow(startdate, enddate) {

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_CashFlow_DashBoard.asmx/GetAllMonthlyCashFlow",
        data: "{ " +
            "'from_date':'" + startdate + "' " +
            ",'to_date':'" + enddate + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                generate_list_daily_summary(data.d);
                $('#panel_list4_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });



}

function generate_list_daily_summary(records) {
    var varDaily = [];
    total_income = 0;
    total_expense = 0;
    var totalprofict = 0;

    $("#div_chart_daily_flow").empty();
    var chart = Morris.Area({
        element: 'div_chart_daily_flow',
        data: varDaily,
        gridEnabled: true,
        gridLineColor: 'rgba(0,0,0,.1)',
        behaveLikeLine: true,
        smooth: false,
        axes: true,
        xkey: 'period',
        ykeys: ['dl', 'up'],
        labels: ['Income', 'Expense'],
        lineColors: ['#006200', '#ca0016'],
        pointSize: 0,
        pointStrokeColors: ['#045d97'],
        lineWidth: 0,
        resize: true,
        hideHover: 'auto',
        fillOpacity: 0.9,
        parseTime: false
    });
    $('#demo-morris-area-legend-full').html("");
    chart.options.labels.forEach(function (label, i) {
        var legendItem = $('<div class=\'morris-legend-items\'></div>').text(label);
        $('<span></span>').css('background-color', chart.options.lineColors[i]).prependTo(legendItem);
        $('#demo-morris-area-legend-full').append(legendItem)
    })

    $("#div_chart_InOUT").empty();
    $.each(records, function (key, val) {
        varDaily.push({
            dl: records[key]['Income'],
            up: records[key]['Expense']
        });
        
        total_income = total_income + records[key]['Income'];
        total_expense = total_expense + records[key]['Expense'];
        totalprofict = total_income - total_expense;
        if (totalprofict<0)
            $('.totalProfit').text('Total Loss-' + -1*totalprofict);
        else
            $('.totalProfit').text('Total Profit-' + totalprofict);
    });
    //$('#profit_amount').html(NumberWithCommas(total_income - total_expense));
    Morris.Donut({
        element: 'div_chart_InOUT',
        data: [
            { label: 'Income', value: total_income },
            { label: 'Expense', value: total_expense }
        ],
        colors: [
            '#006200',
            '#ca0016'
        ],
        resize: true,
        select: 'Income'

    }).on('click', function (i, row) {
        var status_code = row.label;
        GetInvoiceListByMonthlyDashBoard(startdate, enddate, status_code);
       
            GetSessionList(startdate, enddate);
            Load_List(startdate, enddate,"All");
        //    $('#Expense').css('display', 'none');
        //    $('#income').css('display', 'block');
          
        //}
        //else {
            GetExpenseSessionList(startdate, enddate);
            Load_List_expense(startdate, enddate, "All");
        //    $('#income').css('display', 'none');
        //    $('#Expense').css('display', 'block');
        //}
        ////Load_DateBox();
        if (status_code == 'Income') {

            $("#income").append($('#upper'));
            $("#Expense").append($('#lower'));
        }
        else {
            $("#Expense").append($('#upper'));
            $("#income").append($('#lower'));
        } 

    });

}

//Load_List_Amount_By_Daily(invoice_date, Status_code);
//function Load_List_Amount_By_Daily(invoice_date, Status_code) {
//    Pace.start();
//    $.ajax({
//        url: baseUrl() + "Modules/WaySale/WebServices/WebService_WayInvoiceDashBoard.asmx/GetAllInvoiceByDailyJSON",
//        data: "{ " +
//            "'invoice_date':'" + invoice_date + "' " +
//            ",'status_code':'" + Status_code + "' " +
//            ",'RequestID':'" + get_current_user_id() + "' " +
//            " }",
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {
//                BindTable(data.d);

//                $('#TitleGrid').text('The Invoices  (' + invoice_date + ')');
//                $('#panel_list_background').loading('stop');
//            }
//        },
//        error: function (xhr, msg) {
//            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

//        }
//    });
//}
//function generate_list_Total(records) {
//    $('.list_total_amount').html(" : " + NumberWithCommas(records.value) + " MMK");


//}
//var Columns = [];
//function Build_ColumnHeader() {
//    Columns = [
//        {
//            dataField: "InvoiceDate",
//            caption: "Invoice Date",
//            dataType: "date",
//            format: 'dd-MM-yyyy',
//            cssClass: 'cls',
//            allowHeaderFiltering: false,
//        },
//        {
//            dataField: "InvoiceNo",
//            caption: "Invoice No",
//            allowHeaderFiltering: true,
//            cssClass: 'cls'
//        },

//        {
//            dataField: "CustomerName",
//            caption: "Customer",
//            allowHeaderFiltering: true,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "TownshipName",
//            caption: "Township",
//            allowHeaderFiltering: true,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "InvoiceType",
//            caption: "Type",
//            allowHeaderFiltering: true,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "TotalCost",
//            caption: "Total",
//            format: {
//                type: "fixedPoint",
//                precision: 0
//            },
//            cssClass: 'cls',
//        }
//    ];
//}
//function BindTable(data) {
//    Build_ColumnHeader();
//    var result = JSON.parse(data);
//    var dataGrid = $("#gridContainer").dxDataGrid({
//        dataSource: result,
//        showBorders: true,
//        rowAlternationEnabled: true,
//        showRowLines: true,
//        height: 500,
//        focusedRowEnabled: true,
//        keyExpr: "InvoiceID",
//        selection: {
//            mode: "single"
//        },
//        "export": {
//            enabled: true,
//            fileName: "WayInvoice List",
//            allowExportSelectedData: false
//        },
//        headerFilter: {
//            visible: true
//        },
//        hoverStateEnabled: true,
//        allowColumnReordering: true,
//        allowColumnResizing: true,
//        columnResizingMode: "nextColumn",
//        columnMinWidth: 50,
//        columnAutoWidth: true,

//        pager: {
//            allowedPageSizes: [20, 30, 40, 50],
//            showInfo: true,
//            showNavigationButtons: true,
//            showPageSizeSelector: true,
//            visible: true
//        },
//        paging: {
//            pageSize: 20
//        },
//        columnChooser: {
//            enabled: true,
//            mode: "select"
//        },

//        grouping: {
//            autoExpandAll: true,
//            contextMenuEnabled: true,
//            expandMode: "rowClick"
//        },

//        searchPanel: {
//            visible: true
//        },
//        groupPanel: {
//            visible: false
//        },
//        editing: {
//            mode: 'row'
//        },
//        columns: Columns,
//        summary: {
//            totalItems: [{
//                column: "Total",
//                valueFormat: 'fixedPoint',
//                precision: 0,
//                summaryType: "sum",
//                customizeText: function (data) {
//                    return generate_list_Total(data);
//                }
//            },
//            {
//                column: "Total",
//                valueFormat: 'fixedPoint',
//                precision: 0,
//                summaryType: "sum",
//                displayFormat: "Sum :{0}",
//                showInGroupFooter: true,
//            }
//            ],

//        },
//        onContentReady: function (options) {
//            var $dataGridElement = options.element,
//                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

//            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
//        },
//        onSelectionChanged: function (selectedItems) {
//            var data = selectedItems.selectedRowsData[0];
//            if (data) {
//                GoWayInvoiceDetail(data.InvoiceID);
//                dataGrid.clearSelection();
//            }
//        }
//    }).dxDataGrid("instance");


//    $("#autoExpand").dxCheckBox({
//        value: true,
//        text: "Expand All Groups",
//        onValueChanged: function (data) {
//            dataGrid.option("grouping.autoExpandAll", data.value);

//        }
//    });
//}
//function GoWayInvoiceDetail(id) {
//    window.open('wayinvoice_detail?id=' + id);
//}

//#endregion
function GetSessionList(startdate, enddate) {

$('#panel_daily_sale').loading();
Pace.start();
$.ajax({
    url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_CashFlow_DashBoard.asmx/GetCashFlowSessionListByMonthlyDashBoard",
    data: "{ " +
        "'startdate':'" + startdate + "' " +
        ",'enddate':'" + enddate + "' " +
        ",'RequestID':'" + get_current_user_id() + "' " +
        " }",
    dataType: 'json',
    type: "POST",
    contentType: "application/json; charset=utf-8",
    success: function (data) {
        if (data.d != null) {
            BindSessionListToMonthlyChart(data.d);
        }
        $('#panel_daily_sale').loading('stop');
    },
    error: function (xhr, msg) {
        LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        $('#panel_daily_sale').loading('stop');
    }
});
}
function BindSessionListToMonthlyChart(data) {

    var result = JSON.parse(data);
    var totalexpense = 0;
   
    for (i = 0; i < result.length; i++) {
        totalexpense = totalexpense + result[i]["per"];
    }
    $('.totalincome').html(totalexpense);
    $("#chart2").dxPieChart({
        palette: "bright",
        dataSource: result,
        title: "",
        legend: {
            orientation: "horizontal",
            itemTextPosition: "right",
            horizontalAlignment: "center",
            verticalAlignment: "bottom",
            columnCount: 4
        },
        resolveLabelOverlapping: "shift",
        "export": {
            enabled: false
        },
        series: [{
            argumentField: "sessiones",
            valueField: "per",
            label: {
                visible: true,
                font: {
                    size: 16
                },
                connector: {
                    visible: true,
                    width: 0.5
                },
                position: "columns",
                customizeText: function (arg) {
                    return arg.valueText + " (" + arg.percentText + ")";
                }
            }
        }],
        onLegendClick: function (e) {
            var points = e.target;
            Load_List(DateFrom, DateTo, points);
        },
        onPointClick: function (e) {
            var point = e.target;

            Load_List(DateFrom, DateTo, point.argument);
        }
    });
}

function Load_List(fromdate, todate, session) {
    DateFrom = fromdate;
    DateTo = todate;
    if (fromdate == todate)
        $('.DateIncome').html(fromdate);
    else
        $('.DateIncome').html(fromdate +"----"+ todate);
    $('#panel_list_background').loading();
    //#region Search History  #2
    
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncome.asmx/GetAllIncomeBySessionJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'from_date':'" + fromdate + "' " +
            ",'to_date':'" + todate + "' " +
            ",'session':'" + session + "' " +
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


function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "IncomeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Income List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [5, 10, 15, 20],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
        },
        paging: {
            pageSize: 5
        },
        columnChooser: {
            enabled: false,
            mode: "select"
        },

        scrolling: {
            mode: "virtual"
        },

        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: false,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        summary: {
            totalItems: [
                {
                    column: "IncomeOn",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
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
                GoIncomeDetail(data.IncomeID);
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "IncomeOn",
            caption: "Income On",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "SessionTitle",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "IncomeCode",
            caption: "Code",
            cssClass: 'cls'
        },
        {
            dataField: "IncomeNo",
            caption: "Income No",
            cssClass: 'cls'
        },
        {
            dataField: "Amount",
            caption: "Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        }
    ];
}

//region Expense summary
function GetExpenseSessionList(startdate, enddate) {

    $('#panel_daily_sale').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_CashFlow_DashBoard.asmx/GetCashFlowSessionListByMonthlyDashBoardExpense",
        data: "{ " +
            "'startdate':'" + startdate + "' " +
            ",'enddate':'" + enddate + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindExpenseSessionListToMonthlyChart(data.d);

            }
            $('#panel_daily_sale').loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            $('#panel_daily_sale').loading('stop');
        }
    });
}
function BindExpenseSessionListToMonthlyChart(data) {
    var totalexpense = 0;
    var result = JSON.parse(data);
    for (i = 0; i < result.length; i++) {
        totalexpense = totalexpense + result[i]["per"];
    }
    $('.totalexpense').html(totalexpense);
    
    $("#chart3").dxPieChart({
        palette: "bright",
        dataSource: result,
        title: "",
        legend: {
            orientation: "horizontal",
            itemTextPosition: "right",
            horizontalAlignment: "center",
            verticalAlignment: "bottom",
            columnCount: 4,
            rowCount: 4  
        },
        resolveLabelOverlapping: "shift",
        "export": {
            enabled: false
        },
        series: [{
            argumentField: "sessiones",
            valueField: "per",
            label: {
                visible: true,
                font: {
                    size: 16
                },
                connector: {
                    visible: true,
                    width: 0.5
                },
                position: "columns",
                customizeText: function (arg) {
                    return arg.valueText + " (" + arg.percentText + ")";
                }
            }
        }],
        onLegendClick: function (e) {
            var points = e.target;
            Load_List_expense(DateFrom, DateTo, points);
        },
        onPointClick: function (e) {
            var point = e.target;

            Load_List_expense(DateFrom, DateTo, point.argument);
        }
    });
}
function Load_List_expense(fromdate, todate, session) {
    DateFrom = fromdate;
    DateTo = todate;
    if (fromdate == todate)
        $('.DateExpense').html(fromdate);
    else
        $('.DateExpense').html(fromdate + "----" + todate);
    $('#panel_list_background2').loading();
    //#region Search History  #2
  
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinExpense.asmx/GetAllExpenseJSONBySession",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'from_date':'" + fromdate + "' " +
            ",'to_date':'" + todate + "' " +
            ",'session':'" + session + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindExpenseTable(data.d);
                $('#panel_list_background2').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindExpenseTable(data) {
    Build_ExpenseColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer2").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "ExpenseID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Expense List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [5, 10, 15, 20],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
        },
        paging: {
            pageSize: 5
        },
        columnChooser: {
            enabled: false,
            mode: "select"
        },
        scrolling: {
            mode: "virtual"
        },
        //height: 600,

        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        summary: {
            totalItems: [
                {
                    column: "ExpenseOn",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: ColumnExpense,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoExpenseDetail(data.ExpenseID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

var ColumnExpense = [];
function Build_ExpenseColumnHeader() {
    ColumnExpense = [
        {
            dataField: "ExpenseOn",
            caption: "Expense On",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "SessionTitle",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "ExpenseCode",
            caption: "Code",
            cssClass: 'cls'
        },
        {
            dataField: "ExpenseNo",
            caption: "ExpenseNo",
            cssClass: 'cls'
        },
        {
            dataField: "Amount",
            caption: "Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        }
    ];
}

//end region
function GoExpenseDetail(id) {
    window.open('daily_expense?id=' + id);
}
function GoIncomeDetail(id) {
    window.open('daily_income?id=' + id);
}
