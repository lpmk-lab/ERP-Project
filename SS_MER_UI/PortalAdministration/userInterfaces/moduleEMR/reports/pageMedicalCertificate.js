$('title').html(get_current_organization_title() + "Visit Record Detail Print");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_visitRecord').addClass('active-link');
AutoScrollToGroupMenu('menu_visitRecord');

if (GetURLData('id') != null && GetURLData('id') != "") {

    
    GetEMRDetail(GetURLData('id'));
   
}
else {
    GetEMRDetail(GetURLData('id'));
}
function ConvertDateTime(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    var ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    hh = hh ? hh : 12; // the hour '0' should be '12'
    mm = mm < 10 ? '0' + mm : mm;
    var strTime = (hh < 10 ? '0' : '') + hh + ':' + mm + ':00 ' + ampm;
    var output = (dd < 10 ? '0' : '') + dd + '/' +
        (month < 10 ? '0' : '') + month + '/' +  date.getFullYear() + " " + strTime;
    return output;
}
/* function GetEMRDetail(id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/30 /2020
   Description: get Visit EMR report Information by calling GetMedicalCertificate from visit web service 
   Parameters :visit_id
  */
function GetEMRDetail(id) {
    DoLog("<-- Get EMR Detail :: Start");
    visit_id = id;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetMedicalCertificate",
        data: "{ " +
            "'visitID':'" + visit_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#patient_name").html(result["PatientName"]);
                $("#age").html(result["Age"]);
                $("#addreS").html(result["Contact"]);
                $("#patientPhNo").html(result["PatientContactNo"]);
                $("#visit_no").html(result["VisitNo"]);
                $("#status").html(result["Status"]);
                $("#visit_date").html(result["VisitOn"]);
                $("#complaints").html(result["Complaints"]);
                $("#Diagnosis").html(result["Diagnosis"]);
                $("#Medication").html(result["Medication"]);
                $("#DoctorComt").html(result["DocComment"]);
                $("#Allergies").html(result["Allergies"]);
                $("#Patientno").html(result["PaitentNo"]);
                $("#doctorname").html(result["DoctorName"]);
                $("#Investiagation").html(result["ProgressNote"]);
                $("#PrintDate").html(ConvertDateTime(Date.now()));
                var visitNo_qr = result["VisitNo"];
                $('#qr').ClassyQR({
                     // signals the library to create the image tag inside the container div.
                    type: 'text', // text/url/sms/email/call/locatithe text to encode in the QR. on/wifi/contact, default is TEXT
                    text: "Visit No=" + visitNo_qr + " and Patient No=" + result["PaitentNo"]  // the text to encode in the QR. 
                });
                $("#Temperature").html(result["Temperature"]);
                $("#Bp").html(result["Bp"]);
                $("#Pulse").html(result["Pulse"]);
                $("#Respiratory").html(result["Respiratory"]);
                $("#Oxygen").html(result["Oxygen"]);
                $("#Weight").html(result["Weight"]);
                $("#Pain").html(result["Pain"]);     
                $("#Treatment").html(result["Treatment"]);
                GetTonodata(visit_id);
                GetVital(visit_id);
            
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get EMR Detail :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//START:: Search Visit Panel
lookup_visit_no = $("#lookup_visit_no").dxTextBox({
    value: "",
    showClearButton: true,

    placeholder: "Search With Visit No",
    onEnterKey: function (data) {

    },
    onValueChanged: function (data) {

    },
    buttons: [{
        name: "Search",
        location: "before",
        options: {
            icon: "search",
            //text: "Search",
            stylingMode: "text",
            width: 30,
            elementAttr: {
                class: "currency"
            },
            onClick: function (e) {
                seach_visit();
                $('#visit-panel').css('display', 'block');
            }
        }
    },
    {
        name: "Add",
        location: "after",
        options: {
            icon: "add",
            //text: "Search",
            stylingMode: "text",
            width: 40,
            elementAttr: {
                class: "Search"
            },
            onClick: function (e) {
                search_visit_new();
            }
        }
    }
    ]
}).dxTextBox("instance");
$(document).ready(function () {
    tb_visit_search_text = $("#tb_visit_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Visit  no.",
        onEnterKey: function (data) {
            Load_search_visit_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_visit_search = $("#popup_visit_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            width:900,
            title: "Search the Visit",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Visit_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                //var grid = $('#gridContainer_patientSearch').dxDataGrid('instance');
                //grid.option('dataSource', []);  
                tb_visit_search_text.option('value', '');
                tb_visit_search_text.focus();
            }
        })
});
var current_search_visit_text_control = '';

function seach_visit() {

    current_search_visit_text_control = "lookup_visit_no";//Search engine change
    var popup_visit_search = $("#popup_visit_search").dxPopup("instance");
    popup_visit_search.show();
}
//Clear Value
function search_visit_clear_value() {
    if (current_search_visit_text_control == "lookup_visit_no") {
        $("#hf_visit_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_visit_no').dxTextBox("instance").option('value', "");

        BindTable_Visit_SearchList("[]");
    }


    var popup_visit_search = $("#popup_visit_search").dxPopup("instance");
    popup_visit_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_visit_List() {
    DoLog("<-- Search Visit :: Start");
    $("#panel_list_background2").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        //position: { of: "#employee" },
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
            //setTimeout(function () {
            //    loadPanel.hide();
            //}, 3000);
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");

    $("#panel_list_background2").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetAllVisitDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_visit_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Visit_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Visit :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns_Visit = [];
function Build_ColumnHeader_Visit_search() {
    Columns_Visit = [
        {
            dataField: "VisitOn",
            caption: "Visit On",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "VisitNo",
            caption: "Visit No",
            cssClass: 'cls'
        },
        {
            dataField: "PatientName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls'
        },
        {
            dataField: "VisitType",
            caption: "Visit Type",
            cssClass: 'cls'
        }
    ];

}
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Visit_SearchList(data) {
    Build_ColumnHeader_Visit_search();

    var dataGrid = $("#gridContainer_visitSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "VisitID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Visit No List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 450,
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

        summary: {
            totalItems: [{
                column: "VisitNo",
                summaryType: "count"
            }]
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
        editing: {
            mode: 'row'
        },
        columns: Columns_Visit,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_visit_search = $("#popup_visit_search").dxPopup("instance");
                popup_visit_search.hide();
                //GoPatientDetail(data.PatientID);

                if (current_search_visit_text_control == "lookup_visit_no") {
                    $("#hf_visit_id").val(data.VisitID);
                    GetEMRDetail(data.VisitID);
                    //$('#lookup_visit_no').dxTextBox("instance").option('value', data.PatientName);
                    $('#lookup_visit_no').dxTextBox("instance").option('value', data.VisitNo);
                    window.history.replaceState({}, document.title, "visitRecord_detail?id=" + data.VisitID);

                }

                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}
function GetTonodata(id) {
    DoLog("<-- Get Vital :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_TONOTest.asmx/GetTONOJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            $("#1RTono").html(data.d["RFirstmmhg"]);
            $("#2RTono").html(data.d["RSecondmmhg"]);
            $("#RTonoAvg").html(data.d["RAvgmmhg"]);
            $("#RTonoResult").html(data.d["RResult"]);

            $("#1LTono").html(data.d["LFirstmmhg"]);
            $("#2LTono").html(data.d["LSecondmmhg"]);
            $("#LTonoAvg").html(data.d["LAvgmmhg"]);
            $("#LTonoResult").html(data.d["LResult"]);


            Tono = data.d["TONOTestID"];
            DoLog("--> Get Vital :: End");
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion
function GetVital(id) {
    DoLog("<-- Get Vital :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/GetVitalJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != "not found") {

                vital_sign_id = data.d.toString().split('~')[1];

                Vital = data.d.toString().split('~')[1];
                var object = JSON.parse(data.d.toString().split('~')[2]);
                if (object != null) {
                    $("#DL_STest").html(object["DL_STest"]);
                    $("#DL_CTest").html(object["DL_CTest"]);
                    $("#DL_ATest").html(object["DL_ATest"]);
                    $("#DR_STest").html(object["DR_STest"]);
                    $("#DR_CTest").html(object["DR_CTest"]);
                    $("#DR_ATest").html(object["DR_ATest"]);

                    $("#CL_STest").html(object["CL_STest"]);
                    $("#CL_CTest").html(object["CL_CTest"]);
                    $("#CL_ATest").html(object["CL_ATest"]);
                    $("#CR_STest").html(object["CR_STest"]);
                    $("#CR_CTest").html(object["CR_CTest"]);
                    $("#CR_ATest").html(object["CR_ATest"]);

                    $("#RL_STest").html(object["RL_STest"]);
                    $("#RL_CTest").html(object["RL_CTest"]);
                    $("#RL_ATest").html(object["RL_ATest"]);
                    $("#RR_STest").html(object["RR_STest"]);
                    $("#RR_CTest").html(object["RR_CTest"]);
                    $("#RR_ATest").html(object["RR_ATest"]);
                }
            }

            DoLog("--> Get Vital :: End");
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
function GotoEMRRecord() {
    GotoPageNewTab("portal/visitRecord_detail?id=" + GetURLData('id'));
}
function GotoInPatientReport() {
    GotoPageNewTab("portal/inPatientReport?id=" + GetURLData('id'));
}
//END:: Search Visit Panel
function search_visit_new() {
    GotoPageNewTab("portal/visit_detail");
}
function GotoODPecord() {
    GotoPageNewTab("portal/report_opdRecord?id=" + GetURLData('id'));
}
function GotoAIRCer() {
    GotoPageNewTab("portal/report_airtrival?id=" + GetURLData('id'));
}