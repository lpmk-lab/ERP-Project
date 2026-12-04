$('title').html(get_current_organization_title() + "Eye Test Detail");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_eyetest').addClass('active-link');
AutoScrollToGroupMenu('menu_eyetest');

$("#tab-main").tabs();

$("#hf_visit_id").hide();
//var bmi = 0, bsa = 0, map = 0, si = 0, pp = 0;
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetEyeTestDetail(GetURLData('id'));
    lookup_patient();
    lookup_visit();
} else if (GetURLData('visitID') != null && GetURLData('visitID') != "") {
    GetEyeTestIDByVisitID(GetURLData('visitID'), GetURLData('visitNo'));
}
else {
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
var test_date = ConvertDateTime(new Date());
$("#dtp_test_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        test_date = ConvertDateTime($("#dtp_test_on").dxDateBox('instance').option('value'));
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
var TONO = "";
var EyeTest = "";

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

function SaveEyeTest() {
    var recom = "";
    var radioValue = $("input[name='rdo']:checked").val();
    if (radioValue == "distance") recom = "Distance Only";
    else if (radioValue == "reading") recom = "Reading Only";
    else if (radioValue == "Bifocals") recom = "Bifocals";
    else recom = "Mutifocal";
    DoLog("<-- Save Eye Test :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/SaveEyeTest",
        data: "{ " +
            "'eyetest_id':'" + $("#tb_id").val() + "' " +
            ",'visit_id':'" + $("#hf_visit_id").val() + "' " +
            ",'l_result':'" + $('#tb_LResult').val() + "' " +
            ",'r_result':'" + $('#tb_RResult').val() + "' " +
            ",'ud':'" + $('#tb_UD').val() + "' " +
            ",'cyl':'" + esc_quot($('#tb_CYL').val()) + "' " +
            ",'remark':'" + esc_quot($('#tb_remark').val()) + "' " +
            ",'teston':'" + test_date + "' " +
            ",'recom':'" + recom + "' " +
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

            DoLog("--> Save Eye Test :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#region Load Record
function GetEyeTestIDByVisitID(id, no) {
    DoLog("<-- Get TONO Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/GetEyeTestIDByVisitID",
        data: "{ " +
            "'visit_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                if (data.d == "") {
                    LoadNew();
                    $("#hf_visit_id").val(id);
                    $('#lookup_visit').dxTextBox("instance").option('value', no);
                } else {
                    GetEyeTestDetail(data.d);
                }
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

            DoLog("-->Get TONO Detail  :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion
//#endregion
function AddNewOrder(sign) {
    DoLog("<-- Add New Order :: Start");
    $("#panel_list_background").loading();
    Pace.start();
  
    if (SaveRecordVerification() == false)
        return;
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
    TONO = "";
    EyeTest = "";
    $("#dtp_test_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#tab_detail_header").html('Create New EyeTest');
    $("#tb_id").val("");
    $("#hf_visit_id").val("");
   
    lookup_patient();

    $("#tb_RResult").val(0);
    $("#tb_LResult").val(0);
    $("#tb_UD").val("");
    $("#tb_CYL").val("");
    
    $("#tb_remark").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    lookup_visit();
    
    rebuild_eye_test_list_table("[]");
    $('#lookup_visit').dxTextBox("instance").option('value', "");
    //$("#tb_name").focus();
    if (GetURLData('visitID') != null && GetURLData('visitID') != "") {

    }
    else {
        window.history.replaceState({}, document.title, "eyetest_detail");
    }
   
  //  Load_List();

    DoLog("-->Load New :: End ");
}
//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteEyeTest");
}
function DeleteEyeTest() {
    DoLog("<-- Delete Eye Test :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/DeleteEyeTest",
        data: "{ " +
            "'eyetest_id':'" + $("#tb_id").val() + "' " +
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

            DoLog("--> Delete Eye Test:: End ");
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
function GetEyeTestDetail(id) {
    DoLog("<-- Get Eye Test Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/GetEyeTest",
        data: "{ " +
            "'eyetest_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["EyeTestID"]);
                $("#tab_detail_header").html(data.d["VisitNo"]);

                $("#hf_visit_id").val(data.d["VisitID"]);

                $("#tb_LResult").val(data.d["LResult"]);
                $("#tb_RResult").val(data.d["RResult"]);
               
                $("#tb_UD").val(data.d["RefNo"]);
                $("#tb_CYL").val(data.d["PD"]);
               
                $("#tb_remark").val(data.d["Remark"]);
                
                var eyeTest_date = new Date(JsonDateToFormat(data.d["TestOn"]));
                if (data.d["TestOn"] == null) {
                    $("#dtp_test_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_test_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: eyeTest_date
                    });
                }

             
            
                if (data.d["Recommand"] == "Distance Only")
                    $("#distance").attr("checked", true);
                else if (data.d["Recommand"] == "Reading Only")
                    $("#reading").attr("checked", true);
                else if (data.d["Recommand"] == "Bifocals")
                    $("#Bifocals").attr("checked", true);
                else
                    $("#Mutifocal").attr("checked", true);

                visit = data.d["VisitID"];
                Patient = data.d["PatientID"];
                Vital = data.d["VitalSignID"];
                Order = data.d["OrderID"];
                Invoice = data.d["InvoiceID"];
                TONO = data.d["TONOTestID"];
                EyeTest = data.d["EyeTestID"];

                lookup_visit();
                $('#lookup_visit').dxTextBox("instance").option('value', data.d["VisitNo"]);

                lookup_patient();
                $("#hf_patient_name_id").val(data.d["PatientID"]);
                $('#lookup_patient_name').dxTextBox("instance").option('value', data.d["CustomerName"]);
                BindEyeTest(data.d["EyeTestID"]);

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
              //  Load_List();
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

            DoLog("-->Get Eye Test Detail  :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

skip_loading = false;
function GoEyeTestDetail() {
    window.open('eyetest_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/eyetest_list');
    }
    else {
        window.close();
    }

}


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetEyeTestDetail(data.d.toString().split('~')[1]);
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
       // $('#lookup_patient_no').dxTextBox("instance").option('value', "");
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
                  
                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}

//END:: Search Visit Panel

function KeyBoardSaveEvent() {
    SaveEyeTest();
}

function KeyBoardRefreshEvent() {
    GetEyeTestDetail($("#tb_id").val());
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
    current_search_partient_text_control = "lookup_patient_name"; //Search engine change
    var popup_patient_search = $("#popup_patient_search").dxPopup().dxPopup("instance");
    popup_patient_search.show();
}
//Clear Value
function search_patient_clear_value() {
    if (current_search_partient_text_control == "lookup_patient_name") {

        $("#hf_patient_name_id").val("");
        $('#lookup_patient_name').dxTextBox("instance").option('value', "");
       // $('#lookup_patient_no').dxTextBox("instance").option('value', "");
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
                if (current_search_partient_text_control == "lookup_patient_name") {
                    $("#hf_patient_name_id").val(data.PatientID);
                    $('#lookup_patient_name').dxTextBox("instance").option('value', data.PatientName);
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
                //window.location('visit_detail?id=' + visit);
                GotoPage('portal/visit_detail?id=' + visit);
            }
            break;
        case 'Patient':
            if (Patient == "") {
                ShowConfirmation("Are you sure you want to create new Patient?", "NewPatient", "");
            }
            else
                //window.open('mst_patient?id=' + Patient);
                GotoPage('portal/mst_patient?id=' + Patient);
            break;
        case 'Vital':

            break;
        case 'Medical':
            if (visit == "") {
                ShowConfirmation("Please create new visit first?", "NewVisit");
            }
            else
                //window.open('visitRecord_detail?id=' + visit);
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
            //if (Invoice == "" || Invoice == null) {
            //    ShowConfirmation("Are you sure you want to create new Invoice?", "NewInvoice", "");
            //}
            //else
            GotoPage('portal/clinic_invoice?visitID=' + visit + '&visitNo=' + $('#lookup_visit').dxTextBox("instance").option('value') + '&patientID=' + $("#hf_patient_name_id").val() + '&patientName=' + $("#lookup_patient_name").dxTextBox("instance").option('value'));
            //GotoPage('portal/clinic_invoice?visitID=' + visit);
            break;
        case 'TONO':
            //if (TONO == "" || TONO == null) {
            //    ShowConfirmation("Are you sure you want to create new TONO Test?", "NewTONO", "");
            //}
            //if (visit == "") {
            //    ShowConfirmation("Please create new TONO Test?", "GoTONODetail");
            //}
            //else
            //window.open('tonodata_detail?visitID=' + visit + '&visitNo=' + $('#lookup_visit').dxTextBox("instance").option('value'));
            GotoPage('portal/tonodata_detail?visitID=' + visit + '&visitNo=' + $('#lookup_visit').dxTextBox("instance").option('value'));
            
            break;
        case 'Eye Test':
            if (EyeTest == "" || EyeTest == null) {
                ShowConfirmation("Are you sure you want to create new Eye Test?", "GoEyeTestDetail", "");
            }
            else
                //window.open('eyetest_detail?id=' + EyeTest);
                GotoPage('portal/eyetest_detail?id=' + EyeTest);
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
    GotoPage('Portal/mst_patient');
}

function NewOrder() {
    GotoPage('Portal/order_detail');
}
function NewInvoice() {
    GotoPage('Portal/invoice_detail');
}
function NewTONO() {
    GotoPage('Portal/tonodata_detail');
}
function NewEyeTest() {
    GotoPage('Portal/eyetest_detail');
}

//end



//Eye Test List
function BindEyeTest(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTestLeft.asmx/GetAllEyeTestLeftJSONByTestNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id()  + "' " +
            ",'eyetest_id':'" + visit_id+ "' " + 
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_eye_test_list_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
var Columns_Medical_History = [];
function Build_MedicalHistoryColumnHeader() {
    Columns_Medical_History = [
        {
            dataField: "Side",
            caption: "Side",
            cssClass: 'cls',
            groupIndex: 1,
             allowEditing: false,
        },
        {
            dataField: "Type",
            caption: "Type",
            cssClass: 'cls',
            allowEditing: false,
            width : "40%"
        },
        {
            dataField: "STest",
            caption: "SPH",
            cssClass: 'cls',
            width: "15%"
        },
        {
            dataField: "CTest",
            caption: "CYL",
            cssClass: 'cls',
            width: "15%"
        } ,{
            dataField: "ATest",
            caption: "AXIS",
            cssClass: 'cls',
            width: "15%"
        }
    ];
}

function rebuild_eye_test_list_table(data) {
    Build_MedicalHistoryColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptEyeTestCount').html(result.length);
    var dataGrid = $("#gv_eye_test_history").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "EyeTestLID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Eye Test List List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },

        wordWrapEnabled: true,
        showColumnLines: false,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        columns: Columns_Medical_History,
        editing: {
            mode: "row",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: false,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            //SavePastMedicalHistory('', e.data["NoteOn"], e.data["MedicalHistory"]);
        },
        onRowUpdating: function (e) {

            var STest = e.oldData["STest"]; if (e.newData["STest"] != null) STest = e.newData["STest"];
            var CTest = e.oldData["CTest"]; if (e.newData["CTest"] != null) CTest = e.newData["CTest"];
            var ATest = e.oldData["ATest"]; if (e.newData["ATest"] != null) ATest = e.newData["ATest"];
            SavePastMedicalHistory(e.oldData["EyeTestLID"], STest, CTest, ATest);
        },
        onRowRemoved: function (e) {
        },
        onCellPrepared: function (e) {
            if (e.rowType === "data") {
                if (e.column.dataField === "STest") {
                    e.cellElement.css({ "color": "black", "background-color": "rgb(118 175 224)", "text-align": "center" });
                    // or
          
                }else if (e.column.dataField === "CTest") {
                    e.cellElement.css({ "color": "black", "background-color": "rgb(171 214 121)","text-align":"center" });
                    // or
          
                } else if (e.column.dataField === "ATest") {
                    e.cellElement.css({ "color": "black", "background-color": "rgb(255, 182, 193)", "text-align": "center"  });
                    // or
          
                }
            }
        }

    }).dxDataGrid("instance");

}
function SavePastMedicalHistory(id,s,c,a) {
    DoLog("<-- Save Past Medical History :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTestLeft.asmx/UpdateEyeTestLeft",
        data: "{ " +
            "'eyetestleft_id':'" + id + "' " +
            ",'s_test':'" + s + "' " +
            ",'c_test':'" + c + "' " +
            ",'a_test':'" + a + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindEyeTest($("#tb_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Past Medical History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//