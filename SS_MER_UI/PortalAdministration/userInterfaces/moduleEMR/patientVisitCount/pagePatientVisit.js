$('title').html(get_current_organization_title() + "Patient Visit Count");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_patient_visit').addClass('active-link');
AutoScrollToGroupMenu('menu_patient_visit');

$('#hf_visit_id').hide();
$("#hf_visit_id").val("All");

 var startdate = ConvertDate(new Date());
var enddate = ConvertDate(new Date());
var Visit_Status = "All";
const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];
Load_DateBox();
Load_Status();
Load_Monthly_Data();
GetVisitDailyData(startdate, enddate, Visit_Status);
/* function Name -ConvertDate (sdate)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: To Change the devexpress Date box Selected Date Value To Date String Format(eg-2020/08/01)
   Parameters :Date Fromat From devexpress Date box
    Return     : Date String Format(eg-2020/08/01)
  */



const d = new Date();
var yyyy = d.getFullYear();
var today = yyyy + "," + monthNames[d.getMonth()];

/* function Name -Load_DateBox()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: To show date box with current date vlaue(eg; 2020,Sept)  in form start
  */
function Load_DateBox() {
    $("#escape").dxDateBox({       
        placeholder: today,
        showClearButton: false,
        //useMaskBehavior: true,
        displayFormat: "yyyy , MMM",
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
            $('#gridContainer').css('display', 'none');
            $('#grid_row').css('display', 'none');
            enddate = dd.getFullYear() + "-" + month + "-" + res[2];         
            GetVisitDailyData(startdate, enddate, Visit_Status);
            
        }
    });
}

/* function Name -Load_Monthly_Data()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: When form start show current month data value in chart
  */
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
    $('#gridContainer').css('display', 'none');
    $('#grid_row').css('display', 'none');
    enddate = dd.getFullYear() + "-" + month + "-" + res[2];    
    GetVisitDailyData(startdate, enddate, Visit_Status); 
    //$('#BtomGrid').css('display', 'none');
  
}

//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status :: Start");
    var result = [
        {
            "StatusID": "All",
            "StatusName": "All"
        },
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "Processing",
            "StatusName": "Processing"
        },
        {
            "StatusID": "ConsultationStarted",
            "StatusName": "Consultation Started"
        },
        {
            "StatusID": "BillingInprogress",
            "StatusName": "Billing Inprogress"
        },
        {
            "StatusID": "FinancialDischange",
            "StatusName": "Financial Dischange"
        }
    ];

    $("#lookup_visit").dxLookup({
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
                status_id = "";


            }
            else {
                status_id = $("#lookup_visit").dxLookup("instance").option('value');
                $('#hf_visit_id').val(status_id);
                $('#the_form_visit .parsley-errors-list li').hide();
            }

            if ($("#lookup_visit").dxLookup("instance").option('value') == null) {
                status_id = 'All';
            }
            $('#gridContainer').css('display', 'none');
            $('#grid_row').css('display', 'none');
            $("#hf_visit_id").val(status_id);
            GetVisitDailyData(startdate, enddate, status_id);
            Visit_Status = status_id;       
           
        }
    });
    if ($("#hf_visit_id").val() != null || $("#hf_visit_id").val() != "") {
        $("#lookup_visit").dxLookup('instance').option('value', $("#hf_visit_id").val());

    }

    DoLog("-->  Load Status :: End");
}


/* function Name -GetVisitDailyData (startdate, enddate, visit_status)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   15/9 /2020
   Description:Get Daily Visit record From GetVisitDailyData Web API 
     Parameters :startdate, enddate, visit_status and RequestID
   show : show all record in chart
  */
function GetVisitDailyData(startdate, enddate, visit_status) {
    DoLog("<-- Get Visit Daily Data :: Start");
    $('#panel_daily_sale').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetVisitDailyDataJSON",
        data: "{ " +
            "'startdate':'" + startdate + "' " +
            ",'enddate':'" + enddate + "' " +
            ",'visit_status':'" + visit_status + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Visit_Status = visit_status;
                BindVisitCountToMonthlyChart(data.d);

            }
            $('#panel_daily_sale').loading('stop');
            DoLog("--> Get Visit Daily Data :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            $('#panel_daily_sale').loading('stop');
        }
    });
}

var current_date = ConvertDate(new Date());
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '-' +
        (month < 10 ? '0' : '') + month + '-' + (dd < 10 ? '0' : '') + dd;
    return output;
}

/* function Name -BindVisitCountToMonthlyChart (data)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   15/9 /2020
   Description:Declare color for each status and create chart design   
  */
var spline_color = '';
function BindVisitCountToMonthlyChart(data) {

    var result = JSON.parse(data);
    if (Visit_Status == "Rejected")
        spline_color = "#FF3333";
    else if (Visit_Status == "New")
        spline_color = "#1d4287";
    else if (Visit_Status == "Requested")
        spline_color = "#FFC300";
    else if (Visit_Status == "Completed")
        spline_color = "#0f964a";
    else if (Visit_Status == "Review" || Visit_Status == "On Progress")
        spline_color = "grey";
    else if (Visit_Status == "All")
        spline_color = "#1976d2";
    var chart = $("#chart").dxChart({

        dataSource: result,
        //palette: "violet",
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
                text: "Counts",
                font: {
                    color: "#e48cba"
                }
            },
            label: {
                font: {
                    color: "#679ec5"
                }
            },
            position: "left"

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
            position: "bottom",

        },
        series: {
            argumentField: "day",
            valueField: "val",
            name: "Visit Count (" + Visit_Status + ")",
            type: "spline",
            color: spline_color
        },
        commonSeriesSettings: {
            argumentField: "day",
            //type: "bar",
            // hoverMode: "allArgumentPoints",
            // selectionMode: "allArgumentPoints",
            label: {
                visible: true,
                format: {
                    type: "fixedPoint",
                    precision: 0
                }

            }
        },
        title: "Daily Visit Count",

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
            dragToZoom: true,
            allowMouseWheel: false,
            panKey: "shift"
        },
        onPointClick: function (e) {
            current_date = startdate.slice(0, 8) + e.target.originalArgument;

            Load_List(current_date, Visit_Status);
            //$('#BtomGrid').visible = true;
            $('#gridContainer').css('display', 'block');
            $('#grid_row').css('display', 'block');
        }
    }).dxChart("instance");
}

/* function Name Load_List()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: To get the list of Visit form API(GetAllVisitDailyJSON)
    Parameters :visit_date,visit_status,RequestID
    Return     : List of Vist  from API
  */
function Load_List(current_date, visit_status) {
    DoLog("<-- Load  List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetAllVisitDailyJSON",
        data: "{ " +
            "'visit_date':'" + current_date + "' " +
            ",'visit_status':'" + visit_status + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTableVisitDate(data.d);
                $('#TitleGrid').text('Total Visit Count  (' + current_date + ')');
            }
            DoLog("--> Load  List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//Show count of visit in grid view
function generate_list_count(records) {

    $('.list_total_count').html(" : " + NumberWithCommas(records.value) + " Records");

}


/* function BindTable(data)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: To bind the Visit List to Devexpress Table
    Parameters : Visit List Json Format String
    Return     : Table of Visit  List
    Call from:Load_List function
  */
function BindTableVisitDate(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "VisitID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Visit List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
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
        //columnChooser: {
        //    enabled: true,
        //    mode: "select"
        //},



        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
        //groupPanel: {
        //    visible: true
        //},
        editing: {
            mode: 'row'
        },
        columns: Columns,

        summary: {
            totalItems: [{
                column: "VisitOn",
                valueFormat: 'fixedPoint',
                precision: 0,
                summaryType: "count",
                displayFormat: "Count :{0}",
                customizeText: function (data) {
                    return generate_list_count(data);
                }
            },
            {
                column: "VisitOn",
                valueFormat: 'fixedPoint',
                precision: 0,
                summaryType: "count",
                displayFormat: "Count :{0}",
                showInGroupFooter: true,
            }
            ],

        },
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoVisitDetail(data.VisitID);
                dataGrid.clearSelection();
            }
        },
        onRowPrepared: function (info) {
            if (info.rowType === 'data') {
                if (info.data.Status == "Arrived") {
                    // info.rowElement.addClass('show_hightlight');
                   // info.rowElement.css('background', '#FF3333  ');
                    info.rowElement.css('color', 'black');

                }
                else if (info.data.Status == "ConsultationStarted") {

                    // info.rowElement.addClass('show_hightlight');
                    info.rowElement.css('background', 'yellow');
                    info.rowElement.css('color', 'black');

                }
                else if (info.data.Status == "BillingInprogress") {

                    // info.rowElement.addClass('show_hightlight');
                    info.rowElement.css('background', '#0f964a');
                    info.rowElement.css('color', 'black');

                }
                else if (info.data.Status == "FinancialDischange") {

                    // info.rowElement.addClass('show_hightlight');
                    info.rowElement.css('background', 'grey');
                    info.rowElement.css('color', 'black');
                }

            }
        }
    }).dxDataGrid("instance");

}

/*Build Column Show the Visit Data
  */
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "VisitOn",
            caption: "Visit Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false
        },
        {
            dataField: "VisitNo",
            caption: "Visit No",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "PatientName",
            caption: "Patient Name",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "PatientNo",
            caption: "Patient No",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },

        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "VisitType",
            caption: "Visit Type",
            allowHeaderFiltering: false,
            cssClass: 'cls',
            groupIndex: 0
        }
    ];
}


/* function GoVisitDetail()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    9/9 /2020
   Description: To redirect the Visit Detail  page when Click grid cell

  */
function GoVisitDetail(id) {

    window.open('visit_detail?id=' + id);
}

