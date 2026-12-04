/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Sale Report by Total Count List");


$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_sale_report_byTotalCount').addClass('active-link');
AutoScrollToGroupMenu('menu_sale_report_byTotalCount');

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
function ConvertDateTime(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    var ss = date.getSeconds();
    var ampm = date.toString().includes("PM") ? "PM" : "AM";
    if (ampm == "PM" && hh < 12) hh = hh + 12;
    //var ampm = hh >= 12 ? 'PM' : 'AM';
    //hh = hh % 12;
    //hh = hh ? hh : 12; // the hour '0' should be '12'
    //mm = mm < 10 ? '0' + mm : mm;
    var strTime = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    var output = date.getFullYear() + '-' +
        (month < 10 ? '0' : '') + month + '-' + (dd < 10 ? '0' : '') + dd + " " + strTime;
    return output;
}
//Load_Add_type();
// region Creating Devexpress Date Time Box 
var from_date = ConvertDateTime(new Date());
$("#dtp_from_date").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        from_date = ConvertDateTime($("#dtp_from_date").dxDateBox('instance').option('value'));
        //Load_List();
    }
});

var to_date = ConvertDateTime(new Date());
$("#dtp_to_date").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        to_date = ConvertDateTime($("#dtp_to_date").dxDateBox('instance').option('value'));
        //Load_List();
    }
});

$("#tb_visit_type").val("All");
Load_Letter_Status();

/* Variables for Sale Person*/
var SalePerson_DxLookup = "";
var $salePersonLookup = $("#lookup_sale_person_name");
var $salePersonID = $('#hf_sale_person_id');
var salePerson = "";
var totalAmount = 0;
var totalCount = 0;

delcDxForSalePerson();
loadUserListForSalePerson();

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
            "StatusID": "Lab Sale",
            "StatusName": "Lab Sale"
        },
        {
            "StatusID": "Xray Sale",
            "StatusName": "Xray Sale"
        },
        {
            "StatusID": "UltraSound Sale",
            "StatusName": "UltraSound Sale"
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

//#region Search History  #3
skip_loading = false;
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
        //#endregion
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Sale_Report.asmx/GetReportSummryByTotalCount",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'searchText':'" + "" + "' " +
                ",'from_date':'" + from_date + "' " +
                ",'to_date':'" + to_date + "' " +               
                ",'CounterType':'" + $("#hf_counterType").val()+ "' " +
                ",'sale_person':'" + salePerson+ "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    BindTable(data.d.split('~')[0]);

                    totalCount = data.d.split('~')[1];
                    totalAmount = data.d.split('~')[2];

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
            dataField: "TotalCount",
            caption: "No.",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 80,
            visible:false

        },
        {
            dataField: "SalePerson",
            caption: " Sale Person",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },
        {
            dataField: "InvoiceNo",
            caption: " Invoice No",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },
        {
            dataField: "InvoiceDate",
            caption: " Invoice Date",
            dataType: "date",
            format: "dd/MM/yyyy hh:mm:ss a",
            cssClass: 'cls',
            allowHeaderFiltering: false

        },   
        {
            dataField: "Time",
            caption: "Time",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            visible:false

        },
        {
            dataField: "totalCost",
            caption: "Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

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
        showRowLines: false,
        showColumnLines: false,
        focusedRowEnabled: true,
        height: GetHeightOfWindow(),
        keyExpr: "RefID",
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
        summary: {
            totalItems: [{
                column: "SalePerson",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            {
                column: "totalCost",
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
        filterRow: { visible: true },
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
        sortByGroupSummaryInfo: [{
            summaryItem: 'count',
        }],
      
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


}

//#region sale person Lookup/* Description : Declaration dev express functions for Approved By */
function delcDxForSalePerson() {
    SalePerson_DxLookup = $salePersonLookup.dxLookup({
        items: null,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,
        valueExpr: 'OperatorID',
        displayExpr: function (item) {
            if (!item) {
                return "";
            }
            salePerson = item.OperatorName;
            return item.OperatorName;
        },
        placeholder: "Choose Sale Person",
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $salePersonLookup.val("");
                salePerson = "";
            }
            else {
                $salePersonLookup.val(e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Getting user list for apprved by and super approved by */
function loadUserListForSalePerson() {
    DoLog("<-- Load user list for approved by and super approved by :: Start");
    Pace.start();
    $.ajax({
        //url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllStaffJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                loadApprovedByList(data.d);
            }
            DoLog("<-- Load user list for approved by and super approved by :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Binding data to the approve by lookup */
function loadApprovedByList(result) {
    SalePerson_DxLookup.option('items', JSON.parse(result));
    if ($salePersonID.val() != null || $salePersonID.val() != "") {
        SalePerson_DxLookup.option('value', $salePersonID.val());
    }
}

//#endregion

function GoPageResult() {   
    //window.open('sale_report_summary');
    window.open('sale_report_summary?fromDate=' + moment($("#dtp_from_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD hh:mm:ss a') + '&toDate=' + moment($("#dtp_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD hh:mm:ss a') + '&counterType=' + $("#hf_counterType").val() + '&totalAmount=' + totalAmount + '&totalPatient=' + totalCount+ '&salePerson=' + salePerson);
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


//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();
}

function KeyBoardNewEvent() {
    NewRequest();

}

//#endregion



