/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Pharmacy Invoice List");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_invoice').addClass('active-link');
AutoScrollToGroupMenu('menu_invoice');
$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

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
    Load_List();
});


var tb_search_text = $("#tb_search_text").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type partient name or no.",

    onEnterKey: function (data) {
        Load_List();
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");;

tb_search_text.focus();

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
        if (skip_loading) return;
        save_current_search();
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetAllPharmacyInvoiceJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'searchText':'" + tb_search_text.option('value') + "' " +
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
            dataField: "InvoiceDate",
            caption: "Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        }, {
            dataField: "BranchName",
            caption: "Branch",
            cssClass: 'cls'
        },
        {
            dataField: "InvoiceNo",
            caption: "Invoice No",
            cssClass: 'cls'
        },
        {
            dataField: "PatientSubName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Patient Code",
            cssClass: 'cls',
            alignment: "left",
            cellTemplate: function (container, options) {
                const span = $("<span>")
                    .text(options.value)
                    .css({
                        cursor: "pointer"
                    })
                    .attr("title", "Click to copy")
                    .on("click", function () {
                        const tempInput = $("<textarea>");
                        $("body").append(tempInput);
                        tempInput.val(options.value).select();
                        try {
                            const success = document.execCommand("copy");
                            if (success) {
                                ShowSuccessMessage("Copied: " + options.value + ".");
                            } else {
                                ShowErrorMessage("Copy command failed.");
                            }
                        } catch (err) {
                            ShowErrorMessage("Copy failed: " + err);
                        }
                        tempInput.remove();
                    });

                span.css({
                    display: "inline-block",
                    padding: "0px 3px",
                    borderRadius: "4px"
                }).hover(
                    function () {
                        $(this).css({
                            "background-color": "#FFEB3B",
                            "box-shadow": "0 0 10px rgba(255, 235, 59, 0.8)",
                            "color": "#000",
                            "border": "2px solid #FF9800"
                        });
                    },
                    function () {
                        $(this).css({
                            "background-color": "",
                            "box-shadow": "",
                            "color": "",
                            "border": ""
                        });
                    }
                );

                container.append(span);
            }
        },


        {
            dataField: "TotalCost",
            caption: "Total Cost	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "TotalDiscount",
            caption: "Discount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,

        },
        
        //{
        //    dataField: "SaleReturn",
        //    caption: "Sale Return	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        //{
        //    dataField: "TotalCostAfterSaleReturn",
        //    caption: "Total Cost After Sale Return",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        {
            dataField: "Prepaid",
            caption: "Prepaid",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            visible: false
        },
        {
            dataField: "InvoicePayment",
            caption: "Cash Received",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "CreditReceivedAmount",
            caption: "Credit Received",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        //{
        //    dataField: "DiscountPercent",
        //    caption: "Disc(%)	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

        //},
        {
            dataField: "Balance",
            caption: "Remain",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "CreatedByCode",
            caption: "Sale Person",
            cssClass: 'cls'
          
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
        },
        //Quick View Feature Button
        {
            alignment: 'center',
            fixed: true,
            fixedPosition: 'right',
            cellTemplate: function (container, options) {
                AddQuickViewToList(container, "pharmacy_invoice", options.data.InvoiceID, false, false, true);

            },

            width: 60,
        }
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
        showRowLines: true,
        focusedRowEnabled: true,
        height: GetHeightOfWindow(),
        keyExpr: "InvoiceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Invoice List",
            allowExportSelectedData: false
        },
        filterRow: { visible: true },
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
        summary: {
            totalItems: [{
                column: "InvoiceDate",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            {
                column: "TotalCost",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " Total Cost: {0}"
                },
                {
                column: "TotalDiscount",
                summaryType: "sum",
                valueFormat: " #,###,##0.##",
                displayFormat: " {0}"
                },
                 {
                     column: "InvoicePayment",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: " {0}"
                },
                {
                    column: "TotalCostAfterSaleReturn",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: " Total Cost: {0}"
                }]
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
                //GoInvoiceDetail(data.InvoiceID);
                //dataGrid.clearSelection();
            }
        },       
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

/* function GoInvoiceDetail(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Invoice Detail page when Click Each Row in Dev Visit List Table
    Parameters : Invoice ID
    call from : Click function of Data table row
  */

function GoInvoiceDetail(id) {
   // GotoPage('portal/pharmacy_invoice?id=' + id);

}
/* function NewRequest()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Invoice Detail page when Click Add New Button

  */
function NewRequest() {
    GotoPage('portal/pharmacy_invoice');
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
    $.cookie('advanced_list_search', search_history, { expires: 1, path: '/' });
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



