/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Sale report by Service List");


$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_sale_report_byService').addClass('active-link');
AutoScrollToGroupMenu('menu_sale_report_byService');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
function NewPDFReport() {
    GotoPage('portal/saleservice_reporthtml');
}
/* function Name -ConvertDate (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date box Selected Date Value To Date String Format(eg-2020/08/01)
   Parameters :Date Fromat From devexpress Date box
    Return     : Date String Format(eg-2020/08/01)
  */
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
/*Creating Date Picker
  */
$('#dp_calendar').datepicker({
    format: "dd/ MM/yyyy",
    todayBtn: "linked",
    autoclose: true,
    todayHighlight: true
}).datepicker("setDate", new Date())
    .change(dateChanged)
    .on('changeDate', dateChanged);
function dateChanged(ev) {
    Load_List();
}
/*Creating Date box
  */
$("#dtp_to_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        Load_List();
    }
});
/* function Name -btn_previous_day ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get previous day in Date picker
  */
function btn_previous_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(-1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}
/* function Name -btn_next_day ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get next day in Date picker
  */
function btn_next_day() {
    selected_date = $('#dp_calendar').datepicker("getDate");
    selected_date = moment(selected_date).add(1, 'days');
    $('#dp_calendar').datepicker("setDate", moment(selected_date).format('DD/MM/YYYY'));
}
/* function Name -period_search-Click ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Show Customer List  When Click Period Search Check Box
  */
$('#period_search').click(function () {
    Load_List();
});
/*Creating Search text Box
  */
$('#tb_search_text').keyup(function (e) {
    //Load_List();
});


var tb_search_text = $("#tb_search_text").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Search.",

    onEnterKey: function (data) {
        Load_List();
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");;
$("#tb_visit_type").val("All");
Load_Letter_Status();
$("#lookup_counterType").dxLookup('instance').option('value', "All");
function Load_Letter_Status() {
    DoLog("<-- Load Letter Status :: Start");
    var result = [
        {
            "StatusID": "All",
            "StatusName": "All"
        },
        {
            "StatusID": "Sale",
            "StatusName": "Sale"
        },
        {
            "StatusID": "Clinic Sale",
            "StatusName": "Clinic Sale"
        }, {
            "StatusID": "OT Sale",
            "StatusName": "OT Sale"
        }, {
            "StatusID": "Inpatient Sale",
            "StatusName": "Inpatient Sale"
        },
        {
            "StatusID": "Lab",
            "StatusName": "Lab"
        }
    ];

    $("#lookup_counterType").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'StatusID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_counterType').val("All");
            }
            else {

                $('#hf_counterType').val($("#lookup_counterType").dxLookup("instance").option('value'));
                Load_List();
            }

        }

    });
    if ($("#hf_counterType").val() != null || $("#hf_counterType").val() != "") {
        $("#lookup_counterType").dxLookup('instance').option('value', $("#hf_counterType").val());
    }
    DoLog("--> Load Letter Status :: End");
}
tb_search_text.focus();
GetAllBrand();
function GetAllBrand() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
        //#region Search History  #2
        //if (skip_loading) return;
        save_current_search();
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/GetAllBranchAutoCompleteJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    var the_result = JSON.parse(data.d);
                    Load_Letter_Status(the_result);
                    $("#tb_visit_type").val("All");

                    $("#lookup_counterType").dxLookup('instance').option('value', "All");
                    //console.log("return_data", data.d);
                    $('#panel_list_background').loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

$("#tb_visit_type").val("All");

$("#lookup_counterType").dxLookup('instance').option('value', "All");
function Load_Letter_Status(result) {
    DoLog("<-- Load Letter Status :: Start");
    //var result = [
    //    {
    //        "StatusID": "All",
    //        "StatusName": "All"
    //    },
    //    {
    //        "StatusID": "Sale",
    //        "StatusName": "Sale"
    //    },
    //    {
    //        "StatusID": "Clinic Sale",
    //        "StatusName": "Medicine Sale"
    //    },
    //    //{
    //    //    "StatusID": "OT Sale",
    //    //    "StatusName": "OT Sale"
    //    //},
    //    {
    //        "StatusID": "Inpatient Sale",
    //        "StatusName": "Inpatient Sale"
    //    },
    //    {
    //        "StatusID": "Lab Sale",
    //        "StatusName": "Glasses Sale"
    //    },
    //    //{
    //    //    "StatusID": "Xray Sale",
    //    //    "StatusName": "Xray Sale"
    //    //},
    //    //{
    //    //    "StatusID": "UltraSound Sale",
    //    //    "StatusName": "UltraSound Sale"
    //    //}
    //];

    $("#lookup_counterType").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'BranchID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.BranchName;
        },
        placeholder: "Select Branch",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_counterType').val("All");
            }
            else {

                $('#hf_counterType').val($("#lookup_counterType").dxLookup("instance").option('value'));
                Load_List();
            }

        }

    });
    if ($("#hf_counterType").val() != null || $("#hf_counterType").val() != "") {
        $("#lookup_counterType").dxLookup('instance').option('value', $("#hf_counterType").val());
    }
    DoLog("--> Load Letter Status :: End");
}
//#region Search History  #3
skip_loading = false;
reload_current_search();
//#endregion

/* function Name Load_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get the list of Invoice form API(GetAllVisitJSON)
    Parameters :RequestID,searchText,from_date,to_date,search_date,search_period
    Return     : List of Invoice Json Data String  from API
  */
function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
        //#region Search History  #2
        //if (skip_loading) return;
        save_current_search();
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Sale_Report.asmx/GetReportServiceSummryByDaily",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'searchText':'" + tb_search_text.option('value') + "' " +
                ",'from_date':'" + moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "' " +
                ",'to_date':'" + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "' " +
                ",'search_date':'" + $('#date_search').is(":checked") + "' " +
                ",'search_period':'" + $('#period_search').is(":checked") + "' " +
                ",'BranchID':'" + $("#hf_counterType").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    BindTable(data.d);
                    //console.log("return_data", data.d);
                    $('#panel_list_background').loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
/*Build Column Show the Visit Data
  */

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "Date",
            caption: "Date",
            cssClass: 'cls',
            dataType: "date",
            format: "dd/MM/yyyy",
            sortOrder: "desc",

        },
        {
            dataField: "VoucherNo",
            caption: "Voucher No",
            cssClass: 'cls',

        },
        {
            dataField: "ServiceTypeName",
            caption: "Service",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "ServiceTypeSubName",
            caption: "Doctor",
            cssClass: 'cls',

        },
        {
            dataField: "Counter",
            caption: "Counter",
            cssClass: 'cls',

        },
        {
            dataField: "Price",
            caption: "Doctor Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "ServicePrice",
            caption: "Service Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "TotalPrice",
            caption: "Total Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        //{
        //    dataField: "Balance",
        //    caption: "Balance",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},


    ];
}
/* function BindTable(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Invoice List to Devexpress Table
    Parameters : Invoice List Json Format String
    Return     : Table of Invoice  List
    Call from:Load_List function
  */

function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        showRowLines: false,
        showColumnLines: false,
        focusedRowEnabled: true,
        height: GetHeightOfWindow(),
        keyExpr: "VoucherNo",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Sale Report By Item List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        rowAlternationEnabled: false,
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
        },
        scrolling: {
            mode: "virtual"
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
                //GoClinicDetail(data.ClinicVoucherID);
                dataGrid.clearSelection();
            }
        },
        filterRow: { visible: true },
        sortByGroupSummaryInfo: [{
            summaryItem: 'count',
        }],
        summary: {
            totalItems: [{
                column: "VoucherNo",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            {
                column: "ServicePrice",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " Total Cost: {0}"
            }],
            groupItems: [{
                column: 'VoucherNo',
                summaryType: 'count',
                displayFormat: '{0} Records',
            },//, {
            //    column: 'SaleAmount',
            //    summaryType: 'max',
            //    valueFormat: 'currency',
            //    showInGroupFooter: false,
            //    alignByColumn: true,
            //}, 
            {
                column: 'ServicePrice',
                summaryType: 'sum',
                showInGroupFooter: false,
                alignByColumn: true,
                displayFormat: "Total: {0} "
            },
                //{
                //column: 'TotalAmount',
                //summaryType: 'sum',
                //valueFormat: 'currency',
                //displayFormat: 'Total: {0}',
                //showInGroupFooter: true,
                //}
            ],
        },
        onContentReady: function (e) {
            var columnChooserView = e.component.getView("columnChooserView");
            if (!columnChooserView._popupContainer) {
                columnChooserView._initializePopupContainer();
                columnChooserView.render();
                columnChooserView._popupContainer.option("position", { of: e.element, my: "right top", at: "right top", offset: "0 50" });
            }
        },
        //onCellPrepared: function (e) {
        //    if (e.rowType === "group" && e.row.groupIndex === 0 && e.columnIndex > e.row.groupIndex + 1) {
        //        e.cellElement.text(" wsfas");
        //    }
        //},  
        onRowPrepared: function (e) {
            if (e.rowType == 'data' && e.data.Status == 'Pending') {
                e.rowElement.css('background', '#e4d45e');

            }
            else if (e.rowType == 'data' && e.data.Status == 'Completed') {
                e.rowElement.css('background', '#0AA344');
                e.rowElement.css('color', 'white');
            }
        }
    }).dxDataGrid("instance");


    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);

    //    }
    //});
}

/* function GoClinicDetail(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Invoice Detail page when Click Each Row in Dev Visit List Table
    Parameters : Invoice ID
    call from : Click function of Data table row
  */

function GoClinicDetail(id) {
    GotoPage('portal/clinic_invoice?id=' + id);

}
/* function NewRequest()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Invoice Detail page when Click Add New Button

  */
function NewRequest() {
    GotoPage('portal/clinic_invoice');
}
/* function Refresh()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: refresh the List of table when Click the Refresh Button
  */
function Refresh() {
    Load_List();
}
checkedSinglePage();


$('#date_search').click(function () {
    Load_List();
});


//#region Search History  #1
function save_current_search() {
    search_history = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $('#period_search').is(":checked") + "~";
    search_historyForPDF = moment($('#dp_calendar').datepicker("getDate")).format('YYYY-MM-DD') + "~" +
        moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD') + "~" +
        $('#date_search').is(":checked") + "'~" +
        $('#period_search').is(":checked") + "~" +
        $("#hf_counterType").val() + "~";
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });
    $.cookie('search_historyForPDF', search_historyForPDF, { expires: 1, path: '/' });
}

function reload_current_search() {
    skip_loading = true;
    search_history = $.cookie('advanced_list_search');

    if (search_history != "" && search_history != null) {
        var from_date = moment(search_history.split('~')[0]).format('YYYY-MM-DD');
        $('#dp_calendar').datepicker("setDate", moment(from_date).format('DD/MM/YYYY'));

        var to_date = moment(search_history.split('~')[1]).format('YYYY-MM-DD');
        $("#dtp_to_date").dxDateBox({ type: "date", value: to_date });

        if (search_history.split('~')[2] == "true")
            $("#date_search").prop("checked", true);

        if (search_history.split('~')[3] == "true")
            $("#period_search").prop("checked", true);
    }

    skip_loading = false;
    Load_List();
}
//#endregion

//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();
}

function KeyBoardNewEvent() {
    NewRequest();

}

//#endregion



