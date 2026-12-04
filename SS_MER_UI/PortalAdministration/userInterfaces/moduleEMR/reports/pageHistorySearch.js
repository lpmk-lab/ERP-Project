/* URL and Title of Visit Page Edit */
$('title').html(get_current_organization_title() + "Patient History List");
$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_history').addClass('active-link');
AutoScrollToGroupMenu('menu_history');

$("#hf_patient_name_id").val("");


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

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}


var patient_id;

var from_date = ConvertDate(new Date());
$("#dtp_from_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        from_date = ConvertDate($("#dtp_from_date").dxDateBox('instance').option('value'));
        GetPatientHistory(patient_id);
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
        GetPatientHistory(patient_id);

    }
});


if (GetURLData('id') != null && GetURLData('id') != "") {
    GetPatientHistory(GetURLData('id'));
    lookup_patient();
}
else {
    GetPatientHistory(GetURLData('id'));
    lookup_patient();
}


function GetPatientHistory(id) {
    DoLog("<-- Get Patient History :: Start");
    patient_id = id;

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/GetPatientHistory",
        data: "{ " +
            "'patientID':'" + id + "' " +
            ",'from_date':'" + from_date + "' " +
            ",'to_date':'" + to_date + "' " +
            ",'search_all':'" + $('#search_all').is(":checked") + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);
                if (result.length > 0) {
                    $("#patient_name").html(result[0].CustomerName);
                    $("#patient_no").html(result[0].CustomerCode);
                    $("#mrd_type").html(result[0].Description);
                    $("#address_no").html(result[0].ContactInfo);
                    $("#contact").html(result[0].ContactPerson);
                    $("#reg_date").html(result[0].RegistrationOn);

                    $("#printBy").html(result[0].CreatedByCode);
                    $("#PrintDate").html(ConvertDateTime(Date.now()));


                    
                }



                var allCardsCode = '';
                rowindex = 0;

                $.each(result, function (key, val) {
                    rowindex++;
                    //#region check data
                    if (result[key]['Complaints'].length > 10)
                        $('#cm').css('display', 'block');
                    else {
                        $('#cm').css('display', 'none');
                    }
                    if (result[key]['MedicationTreatment'].length > 10)
                        $('#medical').css('display', 'block');
                    else {
                        $('#medical').css('display', 'none');
                    }
                    if (result[key]['DoctorComments'].length > 10)
                        $('#dc').css('display', 'block');
                    else {
                        $('#dc').css('display', 'none');
                    }
                    if (result[key]['PhysicalExams'].length > 10)
                        $('#pex').css('display', 'block');
                    else {
                        $('#pex').css('display', 'none');
                    }
                    if (result[key]['ProgressNotes'].length > 10)
                        $('#prog').css('display', 'block');
                    else {
                        $('#prog').css('display', 'none');
                    }
                    if (result[key]['FamilyHistories'].length > 10)
                        $('#fh').css('display', 'block');
                    else {
                        $('#fh').css('display', 'none');
                    }
                    if (result[key]['SocialHistories'].length > 10)
                        $('#sh').css('display', 'block');
                    else {
                        $('#sh').css('display', 'none');
                    }
                    if (result[key]['Diagnosis'].length > 10)
                        $('#diag').css('display', 'block');
                    else {
                        $('#diag').css('display', 'none');
                    }
                    if (result[key]['Allergies'].length > 10)
                        $('#allergy').css('display', 'block');
                    else {
                        $('#allergy').css('display', 'none');
                    }
                    if (result[key]['MedicalHistories'].length > 10)
                        $('#mh').css('display', 'block');
                    else {
                        $('#mh').css('display', 'none');
                    }
                    if (result[key]['VitalSign'].length > 10)
                        $('#vs').css('display', 'block');
                    else {
                        $('#vs').css('display', 'none');
                    }
                    if (result[key]['TonoData'].length > 10)
                        $('#td').css('display', 'block');
                    else {
                        $('#td').css('display', 'none');
                    }
                    //#endregion
                    the_template = $('#template_row').html();
                    allCardsCode += the_template.replace()
                        .replace("[VisitNo]", result[key]['VisitNo'])
                        .replace("[Complaints]", NumberWithCommas(result[key]['Complaints']))
                        .replace("[MedicationTreatment]", NumberWithCommas(result[key]['MedicationTreatment']))
                        .replace("[DoctorComments]", NumberWithCommas(result[key]['DoctorComments']))
                        .replace("[PhysicalExams]", NumberWithCommas(result[key]['PhysicalExams']))
                        .replace("[ProgressNotes]", NumberWithCommas(result[key]['ProgressNotes']))
                        .replace("[FamilyHistories]", NumberWithCommas(result[key]['FamilyHistories']))
                        .replace("[SocialHistories]", NumberWithCommas(result[key]['SocialHistories']))
                        .replace("[Diagnosis]", NumberWithCommas(result[key]['Diagnosis']))
                        .replace("[Allergies]", NumberWithCommas(result[key]['Allergies']))
                        .replace("[MedicalHistories]", NumberWithCommas(result[key]['MedicalHistories']))
                        .replace("[VitalSign]", NumberWithCommas(result[key]['VitalSign']))
                        .replace("[TonoData]", NumberWithCommas(result[key]['TonoData']));
                });

                $('#history').empty();
                $('#history').append(allCardsCode);

                lookup_patient();
                $("#hf_patient_name_id").val(data.d["PatientID"]);
                $('#lookup_patient_name').dxTextBox("instance").option('value', data.d["CustomerName"]);
                $('#tb_patient_search').dxTextBox("instance").option('value', data.d["CustomerCode"]);

                //#region check
                var check_visit = $('#chk_visit').prop('checked');
                if (check_visit == true) {
                    $('.view_visit').show();
                }
                else {
                    $('.view_visit').hide();
                }

                var check_vital_sign = $('#chk_vital_sign').prop('checked');
                if (check_vital_sign == true) {
                    $('.view_vital_sign').show();
                }
                else {
                    $('.view_vital_sign').hide();
                }

                var check_tonodata = $('#chk_tonodata').prop('checked');
                if (check_tonodata == true) {
                    $('.view_tonodata').show();
                }
                else {
                    $('.view_tonodata').hide();
                }

                var check_complaint = $('#chk_complaint').prop('checked');
                if (check_complaint == true) {
                    $('.view_complaint').show();
                }
                else {
                    $('.view_complaint').hide();
                }

                var check_exam = $('#chk_phyexam').prop('checked');
                if (check_exam == true) {
                    $('.view_exam').show();
                }
                else {
                    $('.view_exam').hide();
                }

                var check_doccom = $('#chk_doc_comm').prop('checked');
                if (check_doccom == true) {
                    $('.view_doccom').show();
                }
                else {
                    $('.view_doccom').hide();
                }

                var check_dprogress = $('#chk_progress').prop('checked');
                if (check_dprogress == true) {
                    $('.view_progress').show();
                }
                else {
                    $('.view_progress').hide();
                }

                var check_famhis = $('#chk_fam_history').prop('checked');
                if (check_famhis == true) {
                    $('.view_famhis').show();
                }
                else {
                    $('.view_famhis').hide();
                }

                var check_diagnosis = $('#chk_diagnosis').prop('checked');
                if (check_diagnosis == true) {
                    $('.view_diagnosis').show();
                }
                else {
                    $('.view_diagnosis').hide();
                }

                var check_socialhis = $('#chk_social').prop('checked');
                if (check_socialhis == true) {
                    $('.view_socialhis').show();
                }
                else {
                    $('.view_socialhis').hide();
                }

                var check_allergie = $('#chk_allergie').prop('checked');
                if (check_allergie == true) {
                    $('.view_allergie').show();
                }
                else {
                    $('.view_allergie').hide();
                }

                var check_medical = $('#chk_medication').prop('checked');
                if (check_medical == true) {
                    $('.view_medical').show();
                }
                else {
                    $('.view_medical').hide();
                }

                var check_medicalhis = $('#chk_medicalhis').prop('checked');
                if (check_medicalhis == true) {
                    $('.view_medicalhis').show();
                }
                else {
                    $('.view_medicalhis').hide();
                }
                //#endregion

            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Patient History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }

    });
}

function Reload() {
    GetPatientHistory(patient_id);
}

function selectAll() {
    var check_all = $('#chk_all').prop('checked');
    if (check_all == false) {
        $('#chk_complaint').prop('checked', true);
        $('#chk_phyexam').prop('checked', true);
        $('#chk_doc_comm').prop('checked', true);
        $('#chk_progress').prop('checked', true);
        $('#chk_fam_history').prop('checked', true);
        $('#chk_diagnosis').prop('checked', true);
        $('#chk_social').prop('checked', true);
        $('#chk_allergie').prop('checked', true);
        $('#chk_visit').prop('checked', true);
        $('#chk_vital_sign').prop('checked', true);
        $('#chk_tonodata').prop('checked', true);
        $('#chk_medication').prop('checked', true);
        $('#chk_medicalhis').prop('checked', true);
        GetPatientHistory(patient_id);
    }
    else {
        $('#chk_complaint').prop('checked', false);
        $('#chk_phyexam').prop('checked', false);
        $('#chk_doc_comm').prop('checked', false);
        $('#chk_progress').prop('checked', false);
        $('#chk_fam_history').prop('checked', false);
        $('#chk_diagnosis').prop('checked', false);
        $('#chk_social').prop('checked', false);
        $('#chk_allergie').prop('checked', false);
        $('#chk_visit').prop('checked', false);
        $('#chk_vital_sign').prop('checked', false);
        $('#chk_tonodata').prop('checked', false);
        $('#chk_medication').prop('checked', false);
        $('#chk_medicalhis').prop('checked', false);
        GetPatientHistory(patient_id);
    }
}

//START:: Search Patient Panel

//Creating  look up box 
function lookup_patient() {
    $(".patient_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the patient",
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
                    search_patient();
                    $('#patient_grid').css('display', 'block');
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
                    search_patient_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_patient() {
    current_search_partient_text_control = "tb_patient_search"; //Search engine change
    var popup_patient_search = $("#popup_patient_search").dxPopup().dxPopup("instance");
    popup_patient_search.show();
}
//Clear Value
function search_patient_clear_value() {
    if (current_search_partient_text_control == "tb_patient_search") {

        $("#hf_patient_name_id").val("");
        $('#lookup_patient_name').dxTextBox("instance").option('value', "");
        $('#tb_patient_search').dxTextBox("instance").option('value', "");
        BindTable_Patient_SearchList("[]");
    }
    var popup_patient_search = $("#popup_patient_search").dxPopup("instance");
    popup_patient_search.hide();
}
//New Patient
function search_patient_new() {
    GotoPageNewTab("portal/mst_patient");
}


var tb_patient_search_text;
var popup_patient_search;
var current_search_partient_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_patient_search_text = $("#tb_patient_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type partient name or no.",
        onEnterKey: function (data) {
            Load_search_patient_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_patient_search = $("#popup_patient_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            width: 900,
            title: "Search the patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Patient_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_patient_search_text.option('value', '');
                tb_patient_search_text.focus();


            }
        })
});

/* function Load_search_patient_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Patient List fromSearchAllPatientDetailJSON web API and bind advence search list table calling BindTable_Patient_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_patient_List() {
    DoLog("<-- Search Patient :: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SearchAllCustomerDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_patient_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Patient_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Patient :: End");
        },
        error: function (xhr, msg) {
            $("#panel_list_background2").dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_Patient = [];
function Build_ColumnHeader_Patient_search() {
    Columns_Patient = [
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Patient Code",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "ContactInfo",
            cssClass: 'cls'
        }
    ];
}

/* function BindTable_Patient_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Patient   List to Devexpress Table /This function is call from Load_search_patient_List function
    Parameters : Patient List Json Format String
    Return     : Table of patient List
  */
function BindTable_Patient_SearchList(data) {
    Build_ColumnHeader_Patient_search();

    var dataGrid = $("#gridContainer_patientSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CustomerID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Patient Name List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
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
                column: "CustomerNo",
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
        columns: Columns_Patient,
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
                var popup_patient_search = $("#popup_patient_search").dxPopup("instance");
                popup_patient_search.hide();
                if (current_search_partient_text_control == "tb_patient_search") {
                    $("#hf_patient_name_id").val(data.CustomerID);
                    $('#lookup_patient_name').dxTextBox("instance").option('value', data.CustomerName);
                    $('#tb_patient_search').dxTextBox("instance").option('value', data.CustomerCode);
                    patient_id = data.CustomerID;
                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}
//END:: Search Patient Panel





