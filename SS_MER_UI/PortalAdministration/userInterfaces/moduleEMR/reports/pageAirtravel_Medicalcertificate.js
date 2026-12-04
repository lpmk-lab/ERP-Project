$('title').html(get_current_organization_title() + "Visit Record Detail Print");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_visitRecord').addClass('active-link');
AutoScrollToGroupMenu('menu_visitRecord');


$('.selector').click(function (event) {
    var selectedhtmlelement=$.trim($(this).html());
    if (selectedhtmlelement == '') {
        $(this).html('<span class="body_text"><small style="margin-left :42px" > <b>&#10003;</b> </small></span>');
    }
    else {
        $(this).html('');
    }
});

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
        (month < 10 ? '0' : '') + month + '/' + date.getFullYear() + " " + strTime;
    return output;
}
var vitalsignId = '';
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
                $("#visit_no").html(result["VisitNo"]);
                $("#status").html(result["Status"]);
                $("#visit_date").html(result["VisitOn"]);
                $("#complaints").html(result["Complaints"]);
                $("#Diagnosis").html(result["Diagnosis"]);
                $("#Medication").html(result["Medication"]);
                $("#DoctorComt").html(result["DocComment"]);
                $("#Hospital").html(result["PaitentNo"]);
                $("#doctorname").html(result["DoctorName"]);
                $("#Progess").html(result["ProgressNote"]);
                $("#sex").html(result["Sex"]);
                $("#dob").html(result["dob"]);
                $("#allergy").html(result["Allergies"]);
                $("#height").html(result["height"]);
                $("#Weight").html(result["Weight"]);
                $("#Bp").html(result["Bp"]);
                $("#Pulse").html(result["Pulse"]);
                $("#Temperature").html(result["Temperature"]);
                $("#Respiratory").html(result["Respiratory"]);
                $("#PhysicalExam").html(result["PysicalExam"]);
                $("#Past").html(result["MedicalHistory"]);
                $("#Progess").html(result["ProgressNote"]);
                $("#treatment").html(result["Treatment"]);
                $("#PrintDate").html(ConvertDateTime(Date.now()));
                $("#Doctor").html(result["DoctorName"]);
                $("#Contact").html(result["Contact"]);
                $("#Medical_condition").html(result["MedicalHistory1"]);
                $("#reg_number").html(result["DoctorNo"]);
                $("#contact_number").html(result["DoctorContact"]);
                $("#Passport_no").html(result["PassportNo"]);
                vitalsignId = result["VitalsingID"];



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
    },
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
            width: 900,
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


            },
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
    DoLog("<-- Load search visit List :: Start");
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
            DoLog("--> Load search visit List :: End");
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
                    window.history.replaceState({}, document.title, "report_airtrival?id=" + data.VisitID);

                }

                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

function GotoEMRRecord() {
    GotoPageNewTab("portal/visitRecord_detail?id=" + GetURLData('id'));
}
function GotoCertificateRecord() {
    GotoPageNewTab("portal/report_certificate?id=" + GetURLData('id'));
}
function GotoVital() {
    GotoPageNewTab("portal/vitalSign_detail?id=" + vitalsignId);
}

//END:: Search Visit Panel
function search_visit_new() {
    GotoPageNewTab("portal/visit_detail");
}