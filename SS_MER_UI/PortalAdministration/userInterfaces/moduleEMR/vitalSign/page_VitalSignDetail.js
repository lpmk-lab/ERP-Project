$('title').html(get_current_organization_title() + "Visit Detail");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_vitalSign').addClass('active-link');
AutoScrollToGroupMenu('menu_vitalSign');

$("#tab-main").tabs();

$("#hf_visit_id").hide();
$("#hf_status_id").hide();
var bmi = 0, bsa = 0, map = 0, si = 0, pp = 0;
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetVitalDetail(GetURLData('id'));
    lookup_patient();
    lookup_visit();
    Load_Status();
}
else {
    Load_Status();
    LoadNew();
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
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd + " " + strTime;
    return output;
}
// region Creating Devexpress Date Time Box 
var vital_date = ConvertDateTime(new Date());
$("#dtp_vitalsign_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        vital_date = ConvertDateTime($("#dtp_vitalsign_on").dxDateBox('instance').option('value'));
    }
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

var visit = "";
var Patient = "";
var Vital = "";
var Medical = "";
var Order = "";

var Invoice = "";
function SaveRecordVerification() {
    var parsleyForm = $('#Form_detail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {

        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}

//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status :: Start");
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
    }
    ];

    $("#lookup_status").dxLookup({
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
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }
            $('#hf_status_id').val(status_id);
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }
    DoLog("--> Load Status :: End");
}

function SaveVitalSign() {
    DoLog("<-- Save VitalSign :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/SaveVitalSign",
        data: "{ " +
            "'sign_id':'" + $("#tb_id").val() + "' " +
            ",'visit_id':'" + $("#hf_visit_id").val() + "' " +
            ",'weight':'" + esc_quot($('#tb_weight').val()) + "' " +
            ",'height':'" + esc_quot($('#tb_height').val()) + "' " +
            ",'bmi':'" +  esc_quot($('#tb_bmi').val()) + "' " +
            ",'bsa':'" + esc_quot($('#tb_bsa').val()) + "' " +
            ",'temperature':'" + esc_quot($('#tb_temperature').val()) + "' " +
            ",'pulse':'" + esc_quot($('#tb_pulse').val()) + "' " +
            ",'respiratory':'" + esc_quot($('#tb_respiratory').val()) + "' " +
            ",'systolic':'" + esc_quot($('#tb_systolic').val()) + "' " +
            ",'diastolic':'" + esc_quot($('#tb_diastolic').val()) + "' " +
            ",'waist':'" + esc_quot($('#tb_waist').val()) + "' " +
            ",'oxygen':'" + esc_quot($('#tb_oxygen').val()) + "' " +
            ",'pain':'" + esc_quot($('#tb_pain').val()) + "' " +
            ",'status':'" + status_id + "' " +
            ",'vital_date':'" + vital_date + "' " +
            ",'short_index':'" + esc_quot($('#tb_short_index').val()) + "' " +
            ",'map':'" + esc_quot($('#tb_map').val()) + "' " +
            ",'pulse_pressure':'" + esc_quot($('#tb_pulse_pressure').val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                scrollToDiv('#tab-main');
                var url = "";
                if (GetURLData('id') !== null && GetURLData('id') !== "") {
                    url = document.location.href;
                    var urlSplit = url.split("#");
                    document.location = urlSplit[0];
                  
                }

                else {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }

            }


            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                $("#panel_list_background").loading('stop');
            }

            DoLog("--> Save VitalSign :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion
function AddNewOrder(sign) {
    DoLog("<-- Add New Order :: Start");
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/SaveOrderFromVisitForm",
        data: "{ " +
            "'visit_id':'" + $("#hf_visit_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                //ShowSuccessMessage("Saved.");
                //Load_OrderNo_List(visit_id);
                //NewOrderItem();
                //Refresh();
                Order = data.d.toString().split('~')[1];
                if (sign == 'yes') {
                    GotoPage('Portal/order_detail?id=' + data.d.toString().split('~')[1]);
                }
            }

            //GetVisitDetail(data.d.toString().split('~')[1]);

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }

            DoLog("-->  Add New Order :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#region New Record
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();
    visit = "";
    Patient = "";
    Vital = "";
    Medical = "";
    Order = "";
    Invoice = "";
    $("#dtp_vitalsign_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    bmi = 0, bsa = 0, map = 0, si = 0, pp = 0;
    $("#tab_detail_header").html('Create New Visit');
    $("#tb_id").val("");
    $("#hf_visit_id").val("");
    $("#hf_status_id").val("New");
    lookup_patient();
    Load_Status();
    $("#tb_weight").val("");
    $("#tb_height").val("");
    $("#tb_bmi").val("");
    $("#tb_bsa").val("");
    $("#tb_temperature").val("");
    $("#tb_pulse").val("");
    $("#tb_systolic").val("");
    $("#tb_diastolic").val("");
    $("#tb_respiratory").val("");
    $("#tb_waist").val("");
    $("#tb_oxygen").val("");
    $("#tb_pain").val("");
    $("#tb_short_index").val("");
    $("#tb_map").val("");
    $("#tb_pulse_pressure").val("");
    $("#VisitNoTitle").text("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    CheckIsNormal();
    $('.parsley-errors-list').hide();

    lookup_visit();
    $('#lookup_visit').dxTextBox("instance").option('value', "");
    //$("#tb_name").focus();

    window.history.replaceState({}, document.title, "vitalSign_detail");
    Load_List();

    DoLog("-->Load New :: End ");
}
//#endregion

function LoadNewVital() {
    DoLog("<-- Load New Vital :: Start");
    Pace.start();

    $("#dtp_vitalsign_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });

    $("#tab_detail_header").html('Create New Visit');
    $("#tb_id").val("");

    $("#hf_status_id").val("New");
    bmi = 0, bsa = 0, map = 0, si = 0, pp = 0;
    $("#tb_weight").val("");
    $("#tb_height").val("");
    $("#tb_bmi").val("");
    $("#tb_bsa").val("");
    $("#tb_temperature").val("");
    $("#tb_pulse").val("");
    $("#tb_systolic").val("");
    $("#tb_diastolic").val("");
    $("#tb_respiratory").val("");
    $("#tb_waist").val("");
    $("#tb_oxygen").val("");
    $("#tb_pain").val("");
    $("#tb_short_index").val("");
    $("#tb_map").val("");
    $("#tb_pulse_pressure").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();


    //$("#tb_name").focus();

    window.history.replaceState({}, document.title, "vitalSign_detail");

    DoLog("--> Load New Vital :: End ");
}
//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteVitalSign");
}
function DeleteVitalSign() {
    DoLog("<-- Delete VitalSign :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/DeleteVitalSign",
        data: "{ " +
            "'sign_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                LoadNew();
                ShowSuccessMessage("Deleted.");

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

            DoLog("--> Delete VitalSign:: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
//#region Load Record
function GetVitalDetail(id) {
    DoLog("<-- Get Vital Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/GetVitalSign",
        data: "{ " +
            "'sign_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["VitalSignID"]);
                $("#tab_detail_header").html(data.d["VisitNo"]);

                $("#hf_visit_id").val(data.d["VisitID"]);

                $("#hf_status_id").val(data.d["Status"]);
                Load_Status();
                $("#tb_weight").val(data.d["Weight"]);
                $("#tb_height").val(data.d["Height"]);
                $("#tb_bmi").val(data.d["BMI"]);
                $("#tb_bsa").val(data.d["BSA"]);
                $("#tb_temperature").val(data.d["Temperature"]);
                $("#tb_pulse").val(data.d["Pulse"]);
                $("#tb_systolic").val(data.d["Systolic"]);
                $("#tb_diastolic").val(data.d["Diastolic"]);
                $("#tb_respiratory").val(data.d["Respiratory"]);
                $("#tb_short_index").val(data.d["ShortIndex"]);
                $("#tb_map").val(data.d["MeanArterialPressure"]);
                $("#tb_pulse_pressure").val(data.d["PulsePressure"]);
                $("#tb_waist").val(data.d["Waist"]);
                $("#VisitNoTitle").text(" ( Visit No-" + data.d["VisitNo"] + " )");
                $("#tb_oxygen").val(data.d["Oxygen"]);
                $("#tb_pain").val(data.d["Pain"]);
                var vital_sign_date = new Date(JsonDateToFormat(data.d["VitalSignOn"]));
                if (data.d["VitalSignOn"] == null) {
                    $("#dtp_vitalsign_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_vitalsign_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: vital_sign_date
                    });
                }
                visit = data.d["VisitID"];
                Patient = data.d["PatientID"];
                Vital = data.d["VitalSignID"];
                Order = data.d["OrderID"];
                Invoice = data.d["InvoiceID"];
                lookup_visit();
                $('#lookup_visit').dxTextBox("instance").option('value', data.d["VisitNo"]);

                lookup_patient();
                $("#hf_patient_name_id").val(data.d["PatientID"]);
                $('#lookup_patient_name').dxTextBox("instance").option('value', data.d["PatientName"]);

                var age = new Date(JsonDateToFormat(data.d["DateOfBirth"]));
                var current_year = new Date().toString().split(" ")[3];
                if (data.d["DateOfBirth"] == null) {
                    age = "";
                }
                else {
                    var year = age.toString().split(" ")[3];
                    age = (current_year - year) + " Year(s)";
                }

                Calculate();
                $('#lookup_patient_age').dxTextBox("instance").option('value', age);

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                Load_List();
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

            DoLog("-->Get Vital Detail  :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

skip_loading = false;
function GoVisitDetail() {
    window.open('visit_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/vitalSign_list');
    }
    else {
        window.close();
    }

}


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetVitalDetail(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Found.");
            }
            else {
                ShowErrorMessage(data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

//attachement news
//function UploadAttachment() {
//    if ($("#tb_id").val() == "")
//        ShowErrorBoxMessage("Please firstly , click Save buttom.");
//    else {
//        request_attachment_id = $("#tb_id").val();
//        request_attachment_type = "erm_itemgroup";
//        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=erm_itemgroup');
//    }

//}
//shortcut


//START:: Search Visit Panel


function lookup_visit() {
    $(".visit_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the visit",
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
                    search_visit();
                    $('#visit_grid').css('display', 'block');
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
}
//Search the information
function search_visit() {
    current_search_visit_text_control = "lookup_visit"; //Search engine change
    var popup_visit_search = $("#popup_visit_search").dxPopup("instance");
    popup_visit_search.show();
}
//Clear Value
function search_visit_clear_value() {
    if (current_search_visit_text_control == "lookup_visit") {

        $("#hf_visit_id").val("");
        $('#lookup_visit').dxTextBox("instance").option('value', "");
        $("#hf_patient_name_id").val("");
        $('#lookup_patient_name').dxTextBox("instance").option('value', "");
        $('#lookup_patient_no').dxTextBox("instance").option('value', "");
        BindTable_Visit_SearchList("[]");
    }
    var popup_visit_search = $("#popup_visit_search").dxPopup("instance");
    popup_visit_search.hide();
}
//New Visit
function search_visit_new() {
    GotoPageNewTab("portal/visit_detail");
}

var tb_visit_search_text;
var popup_visit_search;
var current_search_visit_text_control = "";


$(document).ready(function () {
    tb_visit_search_text = $("#tb_visit_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type viist no.",
        onEnterKey: function (data) {
            Load_search_visit_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_visit_search = $("#popup_visit_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the visit",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Visit_SearchList("[]");
                //$("#gridContainer_visitSearch").html('');
                tb_visit_search_text.option('value', '');
                tb_visit_search_text.focus();
            },
        })
});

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
                $('#panel_list_background').loading('stop');
            }
            $("#panel_list_background2").dxLoadPanel("hide");

            DoLog("--> Load search visit List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns = [];
function Build_ColumnHeader_Visit_search() {
    Columns = [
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
            dataField: "VisitType",
            caption: "Visit Type",
            cssClass: 'cls'
        }
    ];
}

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
        columns: Columns,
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
                //GoVisitDetail(data.VisitID);

                if (current_search_visit_text_control == "lookup_visit") {
                    $("#hf_visit_id").val(data.VisitID);
                    $('#lookup_visit').dxTextBox("instance").option('value', data.VisitNo);
                    $("#hf_patient_name_id").val(data.PatientID);
                    $('#lookup_patient_name').dxTextBox("instance").option('value', data.PatientName);
                    $('#lookup_patient_age').dxTextBox("instance").option('value', data.DateOfBirth);
                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}

//END:: Search Visit Panel

function KeyBoardSaveEvent() {
    SaveVitalSign();
}

function KeyBoardRefreshEvent() {
    GetVitalDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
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
    current_search_partient_text_control = "lookup_patient_age"; //Search engine change
    var popup_patient_search = $("#popup_patient_search").dxPopup().dxPopup("instance");
    popup_patient_search.show();
}
//Clear Value
function search_patient_clear_value() {
    if (current_search_partient_text_control == "lookup_patient_age") {

        $("#hf_patient_name_id").val("");
        $('#lookup_patient_name').dxTextBox("instance").option('value', "");
        $('#lookup_patient_no').dxTextBox("instance").option('value', "");
        BindTable_Patient_SearchList("[]");
    }
    var popup_patient_search = $("#popup_patient_search").dxPopup("instance");
    popup_patient_search.hide();
}
//New Patient
function search_patient_new() {
    GotoPageNewTab("portal/patient_detail");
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
            height: 700,
            title: "Search the patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Patient_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_patient_search_text.option('value', '');
                tb_patient_search_text.focus();


            },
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
    DoLog("<-- search patient:: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/SearchAllPatientDetailJSON",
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

            DoLog("--> arch patient :: End ");
        },
        error: function (xhr, msg) {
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
            dataField: "PatientNo",
            caption: "Patient No",
            cssClass: 'cls'
        },
        {
            dataField: "PatientName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "Gender",
            caption: "Gender",
            cssClass: 'cls'
        },
        {
            dataField: "NationalID",
            caption: "National ID",
            cssClass: 'cls'
        },
        {
            dataField: "MobileNo",
            caption: "Phone",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },
        {
            dataField: "DateOfBirth",
            caption: "DOB",
            dataType: "date",
            format: "dd/MM/yyyy ",
            cssClass: 'cls'
        }, {
            dataField: "City",
            caption: "TownShip",
            cssClass: 'cls'
        },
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
        keyExpr: "PatientID",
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
                column: "PatientNo",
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
                if (current_search_partient_text_control == "lookup_patient_age") {
                    $("#hf_patient_name_id").val(data.PatientID);
                    $('#lookup_patient_name').dxTextBox("instance").option('value', data.PatientName);
                    $('#lookup_patient_age').dxTextBox("instance").option('value', data.DateOfBirth);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance")

}

//END:: Search Patient Panel

function GoPage(page) {
    switch (page) {
        case 'Visit':
            if (visit == "") {
                ShowConfirmation("Are you sure you want to create new visit?", "NewVisit", "");
            }
            else {
                //  window.open('visit_detail?id=' + visit);
                GotoPage('portal/visit_detail?id=' + visit);
            }
            break;
        case 'Patient':
            if (Patient == "") {
                ShowConfirmation("Are you sure you want to create new Patient?", "NewPatient", "");
            }
            else
                // window.open('patient_detail?id=' + Patient);
                GotoPage('portal/patient_detail?id=' + Patient);
            break;
        case 'Vital':

            break;
        case 'Medical':
            if (visit == "") {
                ShowConfirmation("Please create new visit first?", "GoVisitDetail");
            }
            else
                //  window.open('visitRecord_detail?id=' + visit);
                GotoPage('portal/visitRecord_detail?id=' + visit);
            break;
        case 'Order':
            if (Order == "" || Order == null) {
                ShowConfirmation("Are you sure you want to create new Order?", "AddNewOrder", "yes");
            }
            else
                //window.open('order_detail?id=' + Order);
                GotoPage('portal/order_detail?id=' + Order);
            break;
        case 'Invoice':
            if (Invoice == "" || Invoice == null) {
                ShowConfirmation("Are you sure you want to create new Invoice?", "NewInvoice", "");
            }
            else
                //window.open('invoice_detail?id=' + Invoice);
                GotoPage('portal/invoice_detail?id=' + Invoice);
            break;
        default:
            // code block
            break;
    }
}

function NewVisit() {
    GotoPage('Portal/visit_detail');
}
function NewPatient() {
    GotoPage('Portal/patient_detail');
}

function NewOrder() {
    GotoPage('Portal/order_detail');
}
function NewInvoice() {
    GotoPage('Portal/invoice_detail');
}
//end

//region Calculation and check normal



function Calculate() {   
    var weight = parseFloat($('#tb_weight').val());
    if ($('#tb_weight').val() == "" )       
       weight = 0;
    var height = parseFloat($('#tb_height').val());
    if ($('#tb_height').val() == "")
        height = 0;
    var systolic = parseFloat($('#tb_systolic').val());
    if ($('#tb_systolic').val() == "")
        systolic = 0;
    var diastolic = parseFloat($('#tb_diastolic').val());
    if ($('#tb_diastolic').val() == "")
        diastolic = 0;
    var pulse = parseFloat($('#tb_pulse').val());
    if ($('#tb_pulse').val() == "")
        pulse = 0;
  
    if (weight >= 0 && height >= 0) {   
        bmi = weight / (height / 100 * height / 100);
        if (height == 0)
            bmi = 0;       
        bsa =height * weight / 3600;
    }
     if (systolic >= 0 && diastolic >= 0) {              
         map = (1/3*systolic) + (2/3* diastolic);
         pp = systolic - diastolic;
    }
    if (pulse >= 0 && systolic >= 0) {            
        si = pulse / systolic;      
        if (systolic == 0)
            si = 0;
    }
    $('#tb_bmi').val(bmi.toFixed(1));
    $('#tb_bsa').val(bsa.toFixed(0));
    $('#tb_map').val(map.toFixed(0));
    $('#tb_short_index').val(si.toFixed(1));
    $('#tb_pulse_pressure').val(pp.toFixed(0));
    CheckIsNormal();        
}

function CheckIsNormal() {   
    var systolic = parseFloat($('#tb_systolic').val());
    var diastolic = parseFloat($('#tb_diastolic').val());
    var respiratory = parseFloat($('#tb_respiratory').val());
    var pulse = parseFloat($('#tb_pulse').val());
    var temp = parseFloat($('#tb_temperature').val());
    var bmi = parseFloat($('#tb_bmi').val());  
    var map = parseFloat($('#tb_map').val());
    var si = parseFloat($('#tb_short_index').val());
    var pp = parseFloat($('#tb_pulse_pressure').val());
    
    $('#tb_pulse').css("color", "#555");
    if (pulse < 60)
        $('#tb_pulse').css("color", "blue");
        
    else if (pulse > 100) {      
        $('#tb_pulse').css("color", "rgb(226 48 48)");
    }

    $('#tb_respiratory').css("color", "#555");
    if (respiratory < 12)   
    $('#tb_respiratory').css("color", "blue");

    else if (respiratory > 18 ){
        $('#tb_respiratory').css("color", "rgb(226 48 48)");
    }

    $('#tb_systolic').css("color", "#555");
    if (systolic < 96)
        $('#tb_systolic').css("color", "blue");

    else if (systolic > 140 ){      
        $('#tb_systolic').css("color", "rgb(226 48 48)");
    }

    $('#tb_diastolic').css("color", "#555");
    if (diastolic < 60)
        $('#tb_diastolic').css("color", "blue");

    else if (diastolic > 90 ){    
        $('#tb_diastolic').css("color", "rgb(226 48 48)");
    }
   
    $('#tb_temperature').css("color", "#555");
    if (temp < 36.3)
        $('#tb_temperature').css("color", "blue");       

    else if (temp > 37.2 ){     
        $('#tb_temperature').css("color", "rgb(226 48 48)");
    }
   
    $('#tb_short_index').css("color", "#555");
    if (si < 0.5)
        $('#tb_short_index').css("color", "blue");     

    else if (si >0.7){
        $('#tb_short_index').css("color", "rgb(226 48 48)");     
    }

    $('#tb_bmi').css("color", "#555");
    if (bmi < 18.5) {
        $('#tb_bmi').css("color", "blue");     
        $("#lbl_bmi").html("Under Weight");
    }  
    else if (bmi >= 18.5 && bmi<=24.9) {
        $("#lbl_bmi").html("Normal Weight");
    }
    else if (bmi >= 25.0 && bmi <= 29.9) {
        $('#tb_bmi').css("color", "rgb(226 48 48)");     
        $("#lbl_bmi").html("Over Weight");      
    }
    else if (bmi >= 30.0 && bmi <= 34.9) {
        $('#tb_bmi').css("color", "rgb(226 48 48)");     
        $("#lbl_bmi").html("Obese Class 1");     
    }
    else if (bmi >= 35.0 && bmi <= 39.9) {
        $('#tb_bmi').css("color", "rgb(226 48 48)");     
        $("#lbl_bmi").html("Obese Class 2");   
    }   
    else if (bmi >= 40) {
        $('#tb_bmi').css("color", "rgb(226 48 48)");     
        $("#lbl_bmi").html("Obese Class 3");       
    }
    
    $('#tb_pulse_pressure').css("color", "#555");
    if (pp < 40)
        $('#tb_pulse_pressure').css("color", "blue");     

    else if (pp >60){
        $('#tb_pulse_pressure').css("color", "rgb(226 48 48)");  
    }

    $('#tb_map').css("color", "#555");
    if (map < 65)
        $('#tb_map').css("color", "blue");   
     
}
//endregion Calculation

function Load_List() {
    DoLog("<--Load List :: Start");
    $('#panel_list_background').loading();
    //#region Search History  #2
    //if (skip_loading) return;

    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/GetAllVitalJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + visit + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }

            DoLog("-->Load List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns_Vital = [];
function Build_ColumnHeader() {
    Columns_Vital = [
        {
            dataField: "VitalSignOn",
            caption: "Vital Sign On",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls'
        },
        {
            dataField: "Weight",
            caption: "Weight",
            cssClass: 'cls'
        },
        {
            dataField: "Height",
            caption: "Height",
            cssClass: 'cls'
        },

        {
            dataField: "BMI",
            caption: "BMI",
            cssClass: 'cls'
        },

        {
            dataField: "BSA",
            caption: "BSA",
            cssClass: 'cls'
        }
    ];
}

function BindTable(data) {
    Build_ColumnHeader();

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "VitalSignID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Vital Sign List",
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
            //showPageSizeSelector: true,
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
        columns: Columns_Vital,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {

                GetVitalDetail(data.VitalSignID);
                lookup_patient();
                lookup_visit();
                Load_Status();
                window.history.replaceState({}, document.title, "vitalSign_detail?id=" + data.VitalSignID);
            }
        }
    }).dxDataGrid("instance");

}
