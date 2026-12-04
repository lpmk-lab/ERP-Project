$('title').html(get_current_organization_title() + "Medical Record Detail");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_visitRecord').addClass('active-link');
AutoScrollToGroupMenu('menu_visitRecord');

$("#tab-main").tabs();
//regoin Hiding All id of look up combo box
$("#hf_status_id").hide();
//endregion
$('#hf_addtype_id').val("EMR");
Load_AllergyType_List();
//For Service Type Grid to connect EMR
var service_type_list;
loadServiceTypeList();
lookup_item();
/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date Time box Selected DateTime Value To Date String Format(eg-2020/08/01 23:06 AM)
   Parameters :DateTime Fromat From devexpress DateTime box
    Return     : Date Time String Format(eg-2020/08/01 23:06 AM)
  */
var order_id="";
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
/* function Name -ConvertDate (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date box Selected Date Value To Date String Format(eg-2020/08/01)
   Parameters :Date Fromat From devexpress Date box
    Return     : Date String Format(eg-2020/08/01)
  */
var from_date = ConvertDateTime(new Date());
$("#dtp_active_from").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        from_date = ConvertDateTime($("#dtp_active_from").dxDateBox('instance').option('value'));
    }
});
// region Creating Devexpress Date Time Box 
var visit_date = ConvertDateTime(new Date());
$("#dtp_visit_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        visit_date = ConvertDateTime($("#dtp_visit_on").dxDateBox('instance').option('value'));
    }
});
var visit = "";
var Patient = "";
var Vital = "";
var Tono = "";
var Medical = "";
var Order = "";
var Invoice = "";
//endregion
function Refresh() {
    if ($("#tb_id").val() != '')
        GetVisitDetail($("#tb_id").val());
}
//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

    GetVisitDetail(GetURLData('id'));
}
else {
    LoadNew();


}

function Load_ItemGroupType() {
    DoLog("<-- Load ItemGroup Type :: Start");
    var result = [{
        "ItemGroupID": "Medical Treatment",
        "ItemGroupName": "Medical Treatment"
    }
    //    , {
    //    "ItemGroupID": "Doctor Procedure",
    //    "ItemGroupName": "Doctor Procedure"
    //},
    //{
    //    "ItemGroupID": "Nursing Procedures",
    //    "ItemGroupName": "Nursing Procedures"
    //},
    //{
    //    "ItemGroupID": "Equipment and medicines",
    //    "ItemGroupName": "Equipment and medicines"
    //},
    //{
    //    "ItemGroupID": "Reception and Cashier",
    //    "ItemGroupName": "Reception and Cashier"
    //},
    //{
    //    "ItemGroupID": " Ambulance",
    //    "ItemGroupName": " Ambulance"
    //}
    ];

    $("#lookup_itemgrouptype").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'ItemGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.ItemGroupName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_itemgrouptype').val("Active");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_itemgrouptype").val() != null || $("#hf_itemgrouptype").val() != "") {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }
    DoLog("--> Load ItemGroup Type :: End");
}
//endregion
//#region Save 
/* function Name -SaveRecordVerification ()
  Description- this function is used to check parsley check in form item
  return-if at least one need form items is forgetted to fill is return Warnning label in under this from item
  Call from -SaveVisit
  */
function SaveRecordVerification() {
    var parsleyForm = $('#Form_detail2').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {

        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}
/* function Name -SaveVisit ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Save Visit record through SaveVisit Api when Click Save Button
   Parameters :Visit form Item Data
    Return     :Sussess Message and Visit ID  */
function SaveVisit() {
    DoLog("<-- Save Visit :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/SaveVisit",
        data: "{ " +
            "'visit_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'patient_id':'" + patient_name_id + "' " +
            ",'visit_on':'" + visit_date + "' " +
            ",'visit_no':'" + esc_quot($('#tb_no').val()) + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'status':'" + status_id + "' " +
            ",'location_id':'" + location_id + "' " +
            ",'visit_type':'" + $("#tb_visit_type").val() + "' " +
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
                $("#tb_no").val(data.d.toString().split('~')[2]);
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
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }



            //GetVisitDetail(data.d.toString().split('~')[1]);

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Visit :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

//#region New Record
/* function Name -LoadNew ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:All text box ,Date box,Commbo box clean by Clicking New button
    */
//#region New Record
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();
    $("#tab_detail_header").html('Create New Visit');
    $("#tb_id").val("");

    $("#hf_patient_name_id").val("");
    Load_PatientName();
    $("#hf_patient_no_id").val("");
    Load_PatientNo();

    $("#dtp_visit_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#tb_remark").val("");
    $("#tb_no").val("");

    $("#hf_status_id").val("Arrived");
    $("#hf_location_id").val("");

    $("#tb_visit_type").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    Load_location_List();

    var data = "";
    rebuild_coplaint_table(data);
    rebuild_physical_exam_table(data);
    rebuild_doc_comment_table(data);
    rebuild_progress_note_table(data);
    rebuild_family_history_table(data);
    rebuild_social_history_table(data);
    rebuild_diagnosis_table(data);
    rebuild_allergie_table(data);
    rebuild_past_medical_history_table(data);
    rebuild_medicine_list_table(data);

    new_Attachment();
    RefreshGallery();
    $('.parsley-errors-list').hide();

    $("#tb_name").focus();

    window.history.replaceState({}, document.title, "visitRecord_detail");
    DoLog("--> Load New :: End");
}
//#endregion
//#endregion

//#region Delete
//unused
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteVisit");
}
function DeleteVisit() {
    DoLog("<-- Delete Visit :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/DeleteVisit",
        data: "{ " +
            "'visit_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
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
            DoLog("--> Delete Visit :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

//#region Load Record
/* function Name -GetVisitDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Visit record From GetVisitDetail Web API and Show in All Form Items
     Parameters :id (visit_id) and RequestID
     call from : if URL link carry Id , this function will call at form load. 
                   do_single_search, on Click function of  BindTable_Visit_SearchList 
  */
var vital_sign_id;
var patient_id;
var visit_id;
function GetVisitDetail(id) {
    DoLog("<-- Get Visit Detail :: Start");
    $("#panel_list_background").loading();
    visit_id = id;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetVisitDetail",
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

                $("#tb_id").val(data.d["VisitID"]);
                $("#VisitNoTitle").text(" ( Visit No-" + data.d["VisitNo"] + " )");
                request_attachment_id = data.d["VisitID"];
                request_attachment_type = "erm_visitRecord";
                LoadGallery();
                Load_List();

                patient_id = data.d["PatientID"];
                var visit_date = new Date(JsonDateToFormat(data.d["VisitOn"]));
                if (data.d["VisitOn"] == null) {
                    $("#dtp_visit_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_visit_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: visit_date
                    });
                }

                $("#lbl_patient_info").html("Patient Name :"+data.d["CustomerName"] + " (" + data.d["CustomerCode"] + ")");
                $("#lbl_visitor_info").html("Visit No : <span id='visitno'>" + data.d["VisitNo"]);
                $("#lbl_address_info").html("Address : " + data.d["Address"]);
                $("#lbl_contact_info").html("Contact : " + data.d["ContactPerson"]);


                //$("#lbl_diag").html("Pulse : " + data.d["Diastolic"]);
                var visitNo_qr = data.d["VisitNo"];
                $('#qr').ClassyQR({
                    // signals the library to create the image tag inside the container div.
                    type: 'text', // text/url/sms/email/call/locatithe text to encode in the QR. on/wifi/contact, default is TEXT
                    text: "Visit No=" + visitNo_qr + " and Patient No=" + data.d["PatientNo"]  // the text to encode in the QR. 
                });
                BindComplaint($("#tb_id").val());
                BindPhysicalExam($("#tb_id").val());
                BindDocComment($("#tb_id").val());
                BindProgressNote($("#tb_id").val());
                BindFamilyHistory($("#tb_id").val());
                BindSocialHistory($("#tb_id").val());
                BindDiagnosis($("#tb_id").val());
                BindAllergie($("#tb_id").val());
                BindPastMedicalHistory($("#tb_id").val());
                BindMedicineItem($("#tb_id").val());
                Load_item_Lists();
                BindServiceType($("#tb_id").val());
                visit = data.d["VisitID"];
                Patient = data.d["PatientID"];
                $("#lbl_doctor_name").html("Doctor: " + data.d["DoctorName"]);


                Order = data.d["OrderID"];
                Invoice = data.d["InvoiceID"];
                //var Invoice = "";
                GetVital();
                GetTonodata();
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Visit Detail :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion
function GetVital() {
    DoLog("<-- Get Vital :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMREyeTest.asmx/GetVitalJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != "not found") {

                vital_sign_id = data.d.toString().split('~')[1];

                Vital = data.d.toString().split('~')[1];
                var object = JSON.parse(data.d.toString().split('~')[2]);
                if (object != null)
                {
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
function GetTonodata() {
    DoLog("<-- Get Vital :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_TONOTest.asmx/GetTONOJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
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

function UploadGallery() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please firstly , click Save button.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "erm_visitRecord";
        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=erm_visitRecord');
    }
}
/* function GoVisitDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Visit Detail  page when Click pop up form of Location Look up

  */
function GoVitalRecordDetail() {
    window.open('visitRecord_detail?id=', '_blank');
}
checkedSinglePage();
/* function UrlClose()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the visit Record list page when Click Close

  */
function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/visitRecord_list');
    }
    else {
        window.close();
    }

}
/* function GoPatientDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the patient Detail  page when Click Patient data

  */
function GoPatientDetail() {
    window.open('mst_patient?id=' + patient_id);
}


/* function GoPatientDetail()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    15/9 /2020
   Description: To redirect the Vital Sign Detail  page when Click Vital Sign data

  */
function GoVitalSignDetail() {
    window.open('eyetest_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $('#lookup_visit_no').dxTextBox("instance").option('value'));
}

/* function GolocationDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the location Detail  page when Click pop up form of Location Look up

  */
function GolocationDetail() {

    window.open('location_detail');
}

//#region Single Search
/* function do_single_search()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To search the Visit  Detail when Click Search Button right Slider Bar calling do_single_search  API
   Parameters :Search Text (from Silder Bar Text Box ) and Request ID
  */

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetVisitDetail(data.d.toString().split('~')[1]);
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
//region Log

/* function GoToLog()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: redirect List Page that show  Some change in Selected record
  */
function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

//#region Complaint
function BindComplaint(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRComplaint.asmx/GetAllComplaintDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_coplaint_table(data.d);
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
var Columns = [];
function Build_ComplaintColumnHeader() {
    Columns = [
        {
            dataField: "ComplaintOn",
            caption: "Complaint On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            width: 115,
            allowEditing: false,
            formItem: {
                colSpan: 2

            }
        },
        {
            dataField: "ComplaintDescription",
            caption: "Description",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddComplaint() {
    var detailGrid = $("#gv_complaint").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_coplaint_table(data) {
    Build_ComplaintColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptCount').html(result.length);
    var dataGrid = $("#gv_complaint").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ComplaintID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Complaint List",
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
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        showColumnLines: false,

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        columns: Columns,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.ComplaintOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveComplaint('', e.data["ComplaintOn"], e.data["ComplaintDescription"]);
        },
        onRowUpdating: function (e) {

            var complain_date = e.oldData["ComplaintOn"]; if (e.newData["ComplaintOn"] != null) complain_date = e.newData["ComplaintOn"];
            var description = e.oldData["ComplaintDescription"]; if (e.newData["ComplaintDescription"] != null) description = e.newData["ComplaintDescription"];
            SaveComplaint(e.oldData["ComplaintID"], complain_date, description);
        },
        onRowRemoved: function (e) {
            DeleteComplaint(e.data.ComplaintID);
        }

    }).dxDataGrid("instance");

}
function SaveComplaint(complaint_id, complain_on, desc) {
    DoLog("<-- Save Complaint :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRComplaint.asmx/SaveComplaint",
        data: "{ " +
            "'complaint_id':'" + complaint_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'complaint_on':'" + ConvertDateTime(complain_on) + "' " +
            ",'desc':'" + esc_quot(desc) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindComplaint($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Complaint :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteComplaint(complaintID) {
    DoLog("<-- Delete Complaint :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRComplaint.asmx/DeleteComplaint",
        data: "{ " +
            "'complaint_id':'" + complaintID + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Complaint.");

                $("#panel_list_background2").loading('stop');
                BindComplaint($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Complaint :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
//#endregion

//#region Physical Exam
function BindPhysicalExam(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPhysicalExam.asmx/GetAllPhysicalExamDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_physical_exam_table(data.d);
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
var Columns_Phy = [];
function Build_PhysicalExamColumnHeader() {
    Columns_Phy = [
        {
            dataField: "ExamOn",
            caption: "Exam On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            width: 115,
            allowEditing: false,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "ExamDescription",
            caption: "Description",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddExam() {
    var detailGrid = $("#gv_physical_exam").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_physical_exam_table(data) {
    Build_PhysicalExamColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptExamCount').html(result.length);
    var dataGrid = $("#gv_physical_exam").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "PhysicalExamID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Physical Exam List",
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
        columns: Columns_Phy,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.ExamOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SavePhysicalExam('', e.data["ExamOn"], e.data["ExamDescription"]);
        },
        onRowUpdating: function (e) {
            var exam_date = e.oldData["ExamOn"]; if (e.newData["ExamOn"] != null) exam_date = e.newData["ExamOn"];
            var description = e.oldData["ExamDescription"]; if (e.newData["ExamDescription"] != null) description = e.newData["ExamDescription"];
            SavePhysicalExam(e.oldData["PhysicalExamID"], exam_date, description);
        },
        onRowRemoved: function (e) {
            DeletePhysicalExam(e.data.PhysicalExamID);
        }

    }).dxDataGrid("instance");

}
function SavePhysicalExam(phy_id, phy_exam_on, desc) {
    DoLog("<-- Save PhysicalExam :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPhysicalExam.asmx/SavePhysicalExam",
        data: "{ " +
            "'phy_id':'" + phy_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'phy_exam_on':'" + ConvertDateTime(phy_exam_on) + "' " +
            ",'desc':'" + esc_quot(desc) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindPhysicalExam($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save PhysicalExam :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeletePhysicalExam(phy_id) {
    DoLog("<-- Delete PhysicalExam :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPhysicalExam.asmx/DeletePhysicalExam",
        data: "{ " +
            "'phy_id':'" + phy_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Physical Exam.");

                $("#panel_list_background2").loading('stop');
                BindPhysicalExam($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete PhysicalExam :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion
//region All Child Ativities of Vist Record
/* Bind function get data from Api 
 * Add function open each edit form
 * rebulid function is used to bind Bind function data to devexpress data grid
 * Save function is used to save each form Item
 *  Delete function is used to delete each form Item
  */
//#region Doctor Comment
function BindDocComment(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDocComment.asmx/GetAllDocCommentDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_doc_comment_table(data.d);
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
var Columns_Comm = [];
function Build_DocCommentColumnHeader() {
    Columns_Comm = [
        {
            dataField: "CommentOn",
            caption: "Comment On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            width: 115,
            allowEditing: false,
            formItem: {
                colSpan: 2,
                editorOptions: {

                }
            }

        },
        {
            dataField: "Commnet",
            caption: "Comment",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            },
            validationRules: [{ type: "required" }],
        }
    ];
}
function AddComment() {
    var detailGrid = $("#gv_doc_comment").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_doc_comment_table(data) {
    Build_DocCommentColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptComCount').html(result.length);
    var dataGrid = $("#gv_doc_comment").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "CommentID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Comment List",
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
        columns: Columns_Comm,
        editing: {
            mode: "form",

            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
            useIcons: true
        },
        onInitNewRow: function (e) {
            e.data.CommentOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveDocComment('', e.data["CommentOn"], e.data["Commnet"]);
        },
        onRowUpdating: function (e) {

            var com_date = e.oldData["CommentOn"]; if (e.newData["CommentOn"] != null) com_date = e.newData["CommentOn"];
            var comment = e.oldData["Commnet"]; if (e.newData["Commnet"] != null) comment = e.newData["Commnet"];
            SaveDocComment(e.oldData["CommentID"], com_date, comment);
        },
        onRowRemoved: function (e) {
            DeleteDocComment(e.data.CommentID);
        }

    }).dxDataGrid("instance");

}
function SaveDocComment(com_id, com_on, desc) {
    DoLog("<-- Save Doc Comment :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDocComment.asmx/SaveDocComment",
        data: "{ " +
            "'com_id':'" + com_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'com_on':'" + ConvertDateTime(com_on) + "' " +
            ",'desc':'" + esc_quot(desc) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindDocComment($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("-->Save Doc Comment :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteDocComment(com_id) {
    DoLog("<-- Delete Doc Comment :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDocComment.asmx/DeleteDocComment",
        data: "{ " +
            "'com_id':'" + com_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Physical Exam.");

                $("#panel_list_background2").loading('stop');
                BindDocComment($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Doc Comment :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Progress Note
function BindProgressNote(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ProgressNote.asmx/GetAllProgressNoteDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_progress_note_table(data.d);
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
var Columns_Prog = [];
function Build_ProgressColumnHeader() {
    Columns_Prog = [
        {
            dataField: "ProgressOn",
            caption: "Progress On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "Progress",
            caption: "Progress",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddProgress() {
    var detailGrid = $("#gv_progress_note").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_progress_note_table(data) {
    Build_ProgressColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptProgCount').html(result.length);
    var dataGrid = $("#gv_progress_note").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ProgressID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Progress List",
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
        columns: Columns_Prog,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.ProgressOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveProgressNote('', e.data["ProgressOn"], e.data["Progress"]);
        },
        onRowUpdating: function (e) {

            var prog_date = e.oldData["ProgressOn"]; if (e.newData["ProgressOn"] != null) prog_date = e.newData["ProgressOn"];
            var progress = e.oldData["Progress"]; if (e.newData["Progress"] != null) progress = e.newData["Progress"];
            SaveProgressNote(e.oldData["ProgressID"], prog_date, progress);
        },
        onRowRemoved: function (e) {
            DeleteProgressNote(e.data.ProgressID);
        }

    }).dxDataGrid("instance");

}
function SaveProgressNote(prog_id, prog_on, progress) {
    DoLog("<-- Save Progress Note :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ProgressNote.asmx/SaveProgressNote",
        data: "{ " +
            "'prog_id':'" + prog_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'prog_on':'" + ConvertDateTime(prog_on) + "' " +
            ",'progress':'" + esc_quot(progress) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindProgressNote($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Progress Note :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteProgressNote(prog_id) {
    DoLog("<-- Delete Progress Note :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ProgressNote.asmx/DeleteProgressNote",
        data: "{ " +
            "'prog_id':'" + prog_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Physical Exam.");

                $("#panel_list_background2").loading('stop');
                BindProgressNote($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Progress Note :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Family History
function BindFamilyHistory(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRFamilyHistory.asmx/GetAllFamilyHistoryDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_family_history_table(data.d);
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
var Columns_Fam_History = [];
function Build_FamilyHistoryColumnHeader() {
    Columns_Fam_History = [
        {
            dataField: "NoteOn",
            caption: "Note On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "FamilyHistory",
            caption: "Family History",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddFamilyHistory() {
    var detailGrid = $("#gv_family_history").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_family_history_table(data) {
    Build_FamilyHistoryColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptFamHistoryCount').html(result.length);
    var dataGrid = $("#gv_family_history").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "FamilyHistoryID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Family History List",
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
        columns: Columns_Fam_History,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveFamilyHistory('', e.data["NoteOn"], e.data["FamilyHistory"]);
        },
        onRowUpdating: function (e) {

            var note_date = e.oldData["NoteOn"]; if (e.newData["NoteOn"] != null) note_date = e.newData["NoteOn"];
            var fam_history = e.oldData["FamilyHistory"]; if (e.newData["FamilyHistory"] != null) fam_history = e.newData["FamilyHistory"];
            SaveFamilyHistory(e.oldData["FamilyHistoryID"], note_date, fam_history);
        },
        onRowRemoved: function (e) {
            DeleteFamilyHistory(e.data.FamilyHistoryID);
        }

    }).dxDataGrid("instance");

}
function SaveFamilyHistory(fam_history_id, note_on, fam_history) {
    DoLog("<-- Save Family History :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRFamilyHistory.asmx/SaveFamilyHistory",
        data: "{ " +
            "'fam_history_id':'" + fam_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'note_on':'" + ConvertDateTime(note_on) + "' " +
            ",'fam_history':'" + esc_quot(fam_history) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindFamilyHistory($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Family History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteFamilyHistory(fam_history_id) {
    DoLog("<-- Delete Family History :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRFamilyHistory.asmx/DeleteFamilyHistory",
        data: "{ " +
            "'fam_history_id':'" + fam_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Family History.");

                $("#panel_list_background2").loading('stop');
                BindProgressNote($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Family History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Social History
function BindSocialHistory(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRSocialHistory.asmx/GetAllSocialHistoryDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_social_history_table(data.d);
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
var Columns_Social_History = [];
function Build_SocialHistoryColumnHeader() {
    Columns_Social_History = [
        {
            dataField: "NoteOn",
            caption: "Note On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "SocialHistory",
            caption: "Social History",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddSocialHistory() {
    var detailGrid = $("#gv_social_history").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_social_history_table(data) {
    Build_SocialHistoryColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptSocialHistoryCount').html(result.length);
    var dataGrid = $("#gv_social_history").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "SocialHistoryID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Social History List",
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
        columns: Columns_Social_History,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveSocialHistory('', e.data["NoteOn"], e.data["SocialHistory"]);
        },
        onRowUpdating: function (e) {

            var note_date = e.oldData["NoteOn"]; if (e.newData["NoteOn"] != null) note_date = e.newData["NoteOn"];
            var social_history = e.oldData["SocialHistory"]; if (e.newData["SocialHistory"] != null) social_history = e.newData["SocialHistory"];
            SaveSocialHistory(e.oldData["SocialHistoryID"], note_date, social_history);
        },
        onRowRemoved: function (e) {
            DeleteSocialHistory(e.data.SocialHistoryID);
        }

    }).dxDataGrid("instance");

}
function SaveSocialHistory(social_history_id, note_on, social_history) {
    DoLog("<-- Save Social History :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRSocialHistory.asmx/SaveSocialHistory",
        data: "{ " +
            "'social_history_id':'" + social_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'note_on':'" + ConvertDateTime(note_on) + "' " +
            ",'social_history':'" + esc_quot(social_history) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindSocialHistory($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Social History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function DeleteSocialHistory(social_history_id) {
    DoLog("<-- Delete Social History :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRSocialHistory.asmx/DeleteSocialHistory",
        data: "{ " +
            "'social_history_id':'" + social_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Social History.");

                $("#panel_list_background2").loading('stop');
                BindProgressNote($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Social History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Diagnosis
function BindDiagnosis(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDiagnosis.asmx/GetAllDiagnosisDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_diagnosis_table(data.d);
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
var Columns_Diagnosis = [];
function Build_DiagnosisColumnHeader() {
    Columns_Diagnosis = [
        {
            dataField: "NoteOn",
            caption: "Note On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "DiagnosisNote",
            caption: "Diagnosis Note",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddDiagnosis() {
    var detailGrid = $("#gv_diagnosis").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_diagnosis_table(data) {
    Build_DiagnosisColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptDiagnosisCount').html(result.length);
    var dataGrid = $("#gv_diagnosis").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "DiagnosisID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Social Diagnosis List",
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
        columns: Columns_Diagnosis,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveDiagnosis('', e.data["NoteOn"], e.data["DiagnosisNote"]);
        },
        onRowUpdating: function (e) {

            var note_date = e.oldData["NoteOn"]; if (e.newData["NoteOn"] != null) note_date = e.newData["NoteOn"];
            var note = e.oldData["DiagnosisNote"]; if (e.newData["DiagnosisNote"] != null) note = e.newData["DiagnosisNote"];
            SaveDiagnosis(e.oldData["DiagnosisID"], note_date, note);
        },
        onRowRemoved: function (e) {
            DeleteDiagnosis(e.data.DiagnosisID);
        }

    }).dxDataGrid("instance");

}
function SaveDiagnosis(diagnosis_id, note_on, note) {
    DoLog("<-- Save Diagnosis :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDiagnosis.asmx/SaveDiagnosis",
        data: "{ " +
            "'diagnosis_id':'" + diagnosis_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'note_on':'" + ConvertDateTime(note_on) + "' " +
            ",'note':'" + esc_quot(note) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindDiagnosis($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Diagnosis :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteDiagnosis(diagnosis_id) {
    DoLog("<-- Delete Diagnosis :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRDiagnosis.asmx/DeleteDiagnosis",
        data: "{ " +
            "'diagnosis_id':'" + diagnosis_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Diagnosis.");

                $("#panel_list_background2").loading('stop');
                BindDiagnosis($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Diagnosis :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Allergies

function BindAllergie(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRAllergies.asmx/GetAllAllergiesDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_allergie_table(data.d);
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
var Columns_Allergie = [];

var allergytype;
Load_AllergyType_List();
function Load_AllergyType_List() {
    DoLog("<-- Load Allergy Type List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyType.asmx/GetAllAllergyTypeJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                allergytype = JSON.parse(data.d);
            }
            DoLog("--> Load Allergy Type List :: End");
        }
    });
}

function Build_AllergieColumnHeader() {
    Load_AllergyType_List();
   
    Columns_Allergie = [
        {
            dataField: "NoteOn",
            caption: "Note On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2
            }
        },
        {
            dataField: "AllergyTypeID",
            caption: "Allergy Type",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: 115,
            formItem: {
                colSpan: 2
            },
            lookup: {
                dataSource: allergytype,
                displayExpr: "AllergyTypeName",
                valueExpr: "AllergyTypeID"

            }
        },
        {
            dataField: "Allergies",
            caption: "Allergies",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddAllergies() {
    var detailGrid = $("#gv_allergies").dxDataGrid("instance");
    detailGrid.addRow();
}
var AllerGies;
function rebuild_allergie_table(data) {
    AllerGies = JSON.parse(data);
    Build_AllergieColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptAllergiesCount').html(result.length);
    var dataGrid = $("#gv_allergies").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "AllegriesID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Social Allergie List",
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
        columns: Columns_Allergie,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveAllergie('', e.data["NoteOn"], e.data["AllergyTypeID"], e.data["Allergies"]);
        },
        onRowUpdating: function (e) {

            var note_date = e.oldData["NoteOn"]; if (e.newData["NoteOn"] != null) note_date = e.newData["NoteOn"];
            var allergie = e.oldData["Allergies"]; if (e.newData["Allergies"] != null) allergie = e.newData["Allergies"];
            var allergy_type = e.oldData["AllergyTypeID"]; if (e.newData["AllergyTypeID"] != null) allergy_type = e.newData["AllergyTypeID"];
            SaveAllergie(e.oldData["AllegriesID"], note_date, allergy_type, allergie);
        },
        onRowRemoved: function (e) {
            DeleteAllergie(e.data.AllegriesID);
        }

    }).dxDataGrid("instance");

}
function SaveAllergie(allergie_id, note_on, allergy_type, allergie) {
    DoLog("<-- Save Allergie :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRAllergies.asmx/SaveAllergie",
        data: "{ " +
            "'allergie_id':'" + allergie_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'note_on':'" + ConvertDateTime(note_on) + "' " +
            ",'allergy_type_id':'" + allergy_type + "' " +
            ",'allergie':'" + esc_quot(allergie) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindAllergie($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Allergie :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteAllergie(allergie_id) {
    DoLog("<-- Delete Allergie :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRAllergies.asmx/DeleteAllergie",
        data: "{ " +
            "'allergie_id':'" + allergie_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Allergie.");

                $("#panel_list_background2").loading('stop');
                BindAllergie($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Allergie :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Past Medical History
function BindPastMedicalHistory(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPastMedicalHistory.asmx/GetAllPastMedicalHistoryDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_past_medical_history_table(data.d);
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
            dataField: "NoteOn",
            caption: "Note On",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm",
            cssClass: 'cls',
            allowEditing: false,
            width: 115,
            formItem: {
                colSpan: 2
            }
        },
        {
            dataField: "MedicalHistory",
            caption: "Medical History",
            allowHeaderFiltering: true,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}
function AddMedicalHistory() {
    var detailGrid = $("#gv_medical_history").dxDataGrid("instance");
    detailGrid.addRow();
}
function rebuild_past_medical_history_table(data) {
    Build_MedicalHistoryColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptMedicalHistoryCount').html(result.length);
    var dataGrid = $("#gv_medical_history").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "MedicalHistoryID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Social Medical History List",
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
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.NoteOn = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SavePastMedicalHistory('', e.data["NoteOn"], e.data["MedicalHistory"]);
        },
        onRowUpdating: function (e) {

            var note_date = e.oldData["NoteOn"]; if (e.newData["NoteOn"] != null) note_date = e.newData["NoteOn"];
            var history = e.oldData["MedicalHistory"]; if (e.newData["MedicalHistory"] != null) history = e.newData["MedicalHistory"];
            SavePastMedicalHistory(e.oldData["MedicalHistoryID"], note_date, history);
        },
        onRowRemoved: function (e) {
   
            DeletePastMedicalHistory(e.data.MedicalHistoryID);
        }

    }).dxDataGrid("instance");

}
function SavePastMedicalHistory(past_history_id, note_on, history) {
    DoLog("<-- Save Past Medical History :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPastMedicalHistory.asmx/SavePastMedicalHistory",
        data: "{ " +
            "'past_history_id':'" + past_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'note_on':'" + ConvertDateTime(note_on) + "' " +
            ",'history':'" + esc_quot(history) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindPastMedicalHistory($("#tb_id").val(), ($("#tb_id").val()));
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
function DeletePastMedicalHistory(past_history_id) {
    DoLog("<-- Delete Past Medical History :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRPastMedicalHistory.asmx/DeletePastMedicalHistory",
        data: "{ " +
            "'past_history_id':'" + past_history_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Medical Record.");

                $("#panel_list_background2").loading('stop');
                BindPastMedicalHistory($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Past Medical History :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion


//#endregion
//START:: Search Visit Panel
lookup_visit_no = $("#lookup_visit_no").dxTextBox({
    value: "",
    showClearButton: true,

    placeholder: "Search with Visit No",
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
    //{
    //    name: "Add",
    //    location: "after",
    //    options: {
    //        icon: "add",
    //        //text: "Search",
    //        stylingMode: "text",
    //        width: 40,
    //        elementAttr: {
    //            class: "Search"
    //        },
    //        onClick: function (e) {
    //            search_visit_new();
    //        }
    //    }
    //},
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
            height: 650,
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
    DoLog("<-- search visit :: Start");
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
            DoLog("--> search visit :: End");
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
                    GetVisitDetail(data.VisitID);
                    //$('#lookup_visit_no').dxTextBox("instance").option('value', data.PatientName);
                    $('#lookup_visit_no').dxTextBox("instance").option('value', data.VisitNo);
                    window.history.replaceState({}, document.title, "visitRecord_detail?id=" + data.VisitID);

                }

                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}


//END:: Search Visit Panel
function search_visit_new() {
    GotoPageNewTab("portal/visit_detail");
}
//New Patient


//#region Order Item
var price = 0;


var Something;
Load_ItemUnit_Name_List("All");
lookup_item();
Load_item_Lists();
Load_uon_Lists('All');
//NewMedicineItem();
//Load_OrderNo_List(visit_id);
//Load_Add_type();
numberbox();
$('#hf_order').hide();
function numberbox() {

    $("#tb_Discount").dxNumberBox({
        format: "#,##0",
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_price_id").val('');
            $("#hf_price_id").val(data.value);
            if ($("#tb_cost").val().length > 3) {
                var cost = $("#tb_cost").val().split(",")[0] + $("#tb_cost").val().split(",")[1];
                var amount = parseInt(cost - (cost * data.value) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));
            }
            else {
                amount = parseInt($("#tb_cost").val() - ($("#tb_cost").val() * data.value) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));
            }
        }

    });

    $("#tb_qty").dxNumberBox({


        placeholder: "Enter Qty",

        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);
            var cost = parseInt($("#tb_price").val().split(",")[0] + $("#tb_price").val().split(",")[1]) * data.value;
            $("#tb_cost").val(NumberWithCommas(cost));
            var amount = parseInt(cost) - parseInt($("#hf_price_id").val() * data.value) / 100;
            $("#tb_amount").val(NumberWithCommas(amount));

        }
    });

}

function Load_Add_type() {
    DoLog("<-- Load Add type :: Start");
    var result = [{
        "StatusID": "EMR",
        "StatusName": "EMR"
    },
    {
        "StatusID": "Pharmarcy",
        "StatusName": "Pharmarcy"
    },
    {
        "StatusID": "Billing",
        "StatusName": "Billing"
    }
    ];

    $("#lookup_addtype").dxLookup({
        items: result,
        readOnly: true,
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
        placeholder: "Select Add Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                status_id = "EMR";
            }
            else {
                status_id = $("#lookup_addtype").dxLookup("instance").option('value');
                $('#hf_addtype_id').val(status_id);
            }
            $('#hf_addtype_id').val(status_id);
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_addtype").dxLookup('instance').option('value', $("#hf_addtype_id").val());
    }
    DoLog("--> Load Add type :: End");
}
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function NewMedicineItem() {
    DoLog("<--New Medicine Item :: Start");
    numberbox();
    $("#tb_item_id").val("");
   // $("#hf_qty_id").val('1');
    $("#hf_qty_id").val("0");
    $('#warning').css('display', 'none');
   
    $("#hf_item_id").val("");
    $('#lookup_item').dxTextBox("instance").option('value', "");

    $("#tb_qty").dxNumberBox('instance').option('value', "0");

    $("#tb_stock_remark").val("");
    $("#tb_dosage_remark").val("");

    $("#hf_itemunit_id").val("");
    Load_ItemUnit_Name_List("All");

    //$("#hf_order").val("");
    //Load_OrderNo_List(visit_id);
   
    //$("#lbl_addon").text("");
    //$("#tb_amount").val("");
    DoLog("-->New Medicine Item :: End");
}

//START:: Search Item Panel
var tb_Item_search_text = "";
function lookup_item() {
    $("#lookup_item").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Item",
        onEnterKey: function (data) {
            search_item();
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
                    seach_item();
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
                    search_item_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
$(document).ready(function () {
    tb_item_search_text = $("#tb_item_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item  no.",
        onEnterKey: function (data) {
            Load_search_item_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_item_search = $("#popup_item_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Item_SearchList("[]");
                tb_item_search_text.option('value', '');
                tb_item_search_text.focus();
            }
        })
});


function seach_item() {
    current_search_item_text_control = "lookup_item";//Search engine change
    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.show();
    $("#hf_itemgrouptype").val('');
   // Load_ItemGroupType();
}

//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item") {
        $("#hf_item_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_item').dxTextBox("instance").option('value', "");
        //$("#hf_itemgrouptype").val('');
        $("#hf_itemunit_id").val("");
        $("#lookup_itemunit").dxLookup("instance").option('value', "");
        BindTable_Item_SearchList("[]");
        $("#tb_qty").dxNumberBox('instance').option('value', "1");
      
    }


    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.hide();
}

function Load_search_item_List() {
    DoLog("<--Search Item :: Start");
    $("#panel_list_background4").dxLoadPanel({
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


    $("#panel_list_background4").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllMedicineItemDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_itemgrouptype").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background4").dxLoadPanel("hide");
            DoLog("-->Search Item :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [

        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "GenericName",
            caption: " Category",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Description",
            caption: " Description",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "UomLabel",
            caption: "Sale UOM",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false
        },
        {
            dataField: "DefaultItemPrice",
            caption: "Default Price Per Unit",
            allowHeaderFiltering: true,
            format: {
                type: "fixedPoint",
                precision: 0
            },
            cssClass: 'cls',
            visible: false
        }

    ];

}

function BindTable_Item_SearchList(data) {
    Build_ColumnHeader_Items_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_ItemSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Irem No List",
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
                column: "ItemNo",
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
        columns: ColumnItemss,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            if (!selectedItems.selectedRowsData || selectedItems.selectedRowsData.length === 0) {
                return; // Exit if no row is selected
            }
            var data = selectedItems.selectedRowsData[0];
            console.log("onSelectionChanged - selected item:", data); // Debugging

            if (data) {
                var popup_item_search = $("#popup_item_search").dxPopup("instance");
                popup_item_search.hide();
                //GoPatientDetail(data.PatientID);

                //if (current_search_item_text_control == "lookup_item") {
                    //$("#hf_itemgrouptype").val('');

                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item').dxTextBox("instance").option('value', data.ItemName);
                  //  $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    //window.history.replaceState({}, document.title, "visitRecord_detail?id=" + data.VisitID);
                    //if (data.AlertNote != null || data.AlertNote != "") {
                    //    var c = data.AlertNote.toString();
                    //    var a = c.toString().split(';"')[1];
                    //    var b = a.split('/b')[0];
                    //    var d = $.trim(b);
                    //    d = d.replace(/\s/g, '');
                    //    d = d.replace(/(\r\n|\n|\r)/gm, "");
                    //    if (d != "> <" && d != "><") {
                    //        $('#warning').css('display', 'block');
                    //        var val = $('#note').html(data.AlertNote);
                    //    }
                    //    else {
                    //        $('#warning').css('display', 'none');

                    //    }
                    //}
                    console.log("Calling CheckStockBalance with:", data.ItemID); // Debugging
                    CheckStockBalance(data.ItemID);
                    CheckAllergy();
               // }
                
               
            }
            dataGrid.clearSelection();

        }

    }).dxDataGrid("instance");

}
function search_item_new() {
    GotoPageNewTab("portal/item");
}

var quantity = 1;
function GetMedicineItemsDetail(id) {
    DoLog("<--Get Medicine Items Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetMedicineItem",
        data: "{ " +
            "'item_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_item_id").val(data.d["MedicineItemID"]);
                $("#hf_qty_id").val(data.d["Qty"]);
               // $("#hf_price_id").val(data.d["Discount"]);
                $("#tb_qty").dxNumberBox(('instance')).option('value', data.d["Qty"]);
               // $("#tb_Discount").dxNumberBox(('instance')).option('value', data.d["Discount"]);

                Load_ItemUnit_Name_List(data.d["ItemID"] + "~" + data.d["UnitID"]);
                $("#hf_itemunit_id").val(data.d["UnitID"]);

               // $("#tb_remark").val(data.d["Remarks"]);
                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item').dxTextBox("instance").option('value', data.d["ItemName"]);

                $("#tb_stock_remark").val(data.d["StockCheckRemark"]);
                $("#tb_dosage_remark").val(data.d["DosageRemark"]);

                CheckStockBalance(data.d["ItemID"]);
              //  $("#hf_order").val(data.d["OrderID"]);
                //Load_OrderNo_List(visit_id);
                //order_id = data.d["OrderID"];

                //$('#hf_addtype_id').val(data.d["AddedType"]);
                //Load_Add_type();
              //  quantity = data.d["Qty"];

                //var price = 0;
                //price = data.d["Price"];
                //$("#tb_price").val(NumberWithCommas(price));

                //var cost = 0;
                //cost = data.d["Cost"];
                //$("#tb_cost").val(NumberWithCommas(cost));

                //var amount = 0;
                //amount = data.d["TotalCost"];
                //$("#tb_amount").val(NumberWithCommas(amount));
                //$('#lookup_order').dxTextBox("instance").option('value', data.d["OrderNo"]);

                BindMedicineItem(visit_id);

               // $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["AddedByCode"] + " on " + JsonDateToFormat(data.d["AddedOn"], 'DD/MM/YYYY HH:mm'));
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("-->Get Medicine Items Detail :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
lookup_item();
var Item_List = '';
function Load_item_Lists() {
    DoLog("<--Load item Lists :: Start");
    $('#item-panel').css('display', 'block');
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                Item_List = JSON.parse(data.d);

            }
            DoLog("-->Load item Lists :: End");
        },

        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function Load_ItemUnit_Name_List(Newid) {
    DoLog("<--Load item unit Lists :: Start");
    var new_uom = '';
    if (Newid.split('~')[1] == null) {
        new_uom = Newid;
    }
    else {
        new_uom = Newid.split('~')[0];
    }

    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: new_uom
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var DefaultVal = "";
                if (Newid.split('~')[1] == null) {
                    if (Newid != 'All') {
                        DefaultVal = JSON.parse(data.d)[0].ItemUOMID;
                    }
                    else {
                        DefaultVal = '';
                    }
                }
                else {
                    DefaultVal = Newid.split('~')[1];
                }

                $("#lookup_itemunit").dxLookup({
                    items: JSON.parse(data.d),
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    value: DefaultVal,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item Unit  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemunit_id").val("");
                            numberbox();
                          //  getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            numberbox();
                         //   getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
                    $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
                }

            }
            DoLog("-->Load item unit Lists :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_OrderNo_List(visit_id) {
    DoLog("<--Load Order No Lists :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/GetAllOrderDataJSON",
        data: JSON.stringify({
            visit_id: visit_id
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var DefaultVal = "";
                if (visit_id != "" && JSON.parse(data.d)[0]) {
                    DefaultVal = JSON.parse(data.d)[0].OrderID;
                }
                else {
                    DefaultVal = '';
                }


                $("#lookup_order").dxLookup({
                    items: JSON.parse(data.d),
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'OrderID',
                    value: DefaultVal,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.OrderNo;
                    },
                    placeholder: "Choose Order No",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_order").val("");
                        }
                        else {
                            order_id = $("#lookup_order").dxLookup("instance").option('value');
                            $('#hf_order').val(order_id);
                            $('#hf_order').hide();
                        }
                    }
                });
                if ($("#hf_order").val() != null || $("#hf_order").val() != "") {
                    $("#lookup_order").dxLookup('instance').option('value', $("#hf_order").val());
                }

            }
            DoLog("-->Load Order No Lists :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function getPrice(uom_id) {
    DoLog("<--get Price :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var price = parseInt(data.d);
            $("#tb_price").val(data.d);
            if ($("#tb_price").val() != "" && $("#tb_cost").val() == "") {
                $("#tb_price").val(NumberWithCommas(price));
                $("#tb_qty").dxNumberBox('instance').option('value', "1");
                $("#tb_cost").val(NumberWithCommas(price));
                var amount = parseInt(price - (price * $("#hf_price_id").val()) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));

            }
            else if ($("#tb_price").val() == "" && data.d == "" && $("#hf_itemunit_id").val() == "") {
                $("#tb_qty").dxNumberBox('instance').option('value', "1");
                $("#tb_Discount").dxNumberBox('instance').option('value', "0");
                $("#tb_cost").val("");
                $("#tb_amount").val("");
                $('#hf_addtype_id').val("EMR");
              //  Load_Add_type();
                $("#tb_remark").val("");
            }
            else if (data.d) {
                $("#tb_price").val(NumberWithCommas(price));
                $("#tb_cost").val(NumberWithCommas(price * quantity));
                var amt = parseInt(price - (price * $("#hf_price_id").val()) / 100) * quantity;
                $("#tb_amount").val(NumberWithCommas(amt));
            }
            DoLog("-->get Price :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
var uom_list = '';
function Load_uon_Lists(id) {
    DoLog("<--Load uon Lists :: Start");
    var Newid = "";
    if (id.split("~")[1] = "1") {
        Newid = id.split("~")[0];
    } else {
        Newid = id;
    }
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: Newid
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                uom_list = JSON.parse(data.d);
                if (Something != '' && Something != undefined)
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);
                if (Something == 0 && id.split("~")[1] != "1")
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);

            }
            DoLog("-->Load uon Lists :: End");
            return uom_list;
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Save_button = $("#Save_button").dxButton({
    stylingMode: "contained",
    text: "Save",
    type: "normal",
    width: 120,
    onClick: function () {
        DevExpress.ui.notify("The Contained button was clicked");
    }
});

function BindMedicineItem(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllMedicineItemDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            console.log("API Response:", data);
            if (data.d != null) {

                rebuild_medicine_list_table(data.d);
                //Load_OrderNo_List(visit_id);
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
var Columns_Medicine_Item = [];
function Build_MedicineListColumnHeader() {
    Columns_Medicine_Item = [
        {
            caption: "ItemID",
            dataField: "ItemID",
            // width: 370,
            allowHeaderFiltering: false,
            visible: false

        },
        {
            caption: "Medicine",
            dataField: "ItemName",
           // width: 370,
            allowHeaderFiltering: false,

        },
        {
            dataField: "Qty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false

        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,

        },
        {
            caption: "Balance Remark",
            dataField: "StockCheckRemark",
            allowHeaderFiltering: false,
            

        },
        {
            caption: "Dosage Remark",
            dataField: "DosageRemark",
            allowHeaderFiltering: false,

        }
    ];
}

function AddNewOrder(sign) {
    if (order_id != "" )
    {
        ShowErrorBoxMessage("Oops. " + "You Have Been Created On Order");
        return false;

    }
    DoLog("<--Add New Order :: Start");
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/SaveOrderFromVisitForm",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                //ShowSuccessMessage("Saved.");
                Load_OrderNo_List(visit_id);
                NewMedicineItem();
                Refresh();
                if (sign == 'yes') {
                    GotoPage('Portal/order_detail?id=' + data.d.toString().split('~')[1]);
                }
            }

            //GetVisitDetail(data.d.toString().split('~')[1]);

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("-->Add New Order :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function rebuild_medicine_list_table(data) {
    Build_MedicineListColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptMedicineItemCount').html(result.length);
    var dataGrid = $("#gv_order_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        height: 550,
        rowAlternationEnabled: true,
        keyExpr: "MedicineItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Medicine Item List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        summary: {
            totalItems: [
                {
                    column: "ItemName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "Qty",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: " Total: {0}"
                }]
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true,
            visible: false
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title");
                        //.text("Medicine Item");
                }
            });
        },
        wordWrapEnabled: true,
        showColumnLines: true,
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
        columns: Columns_Medicine_Item,
        editing: {
            mode: "row",
            useIcons: true,
            allowDeleting: true,
            confirmDelete: true
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
            Load_uon_Lists(e.data["ItemID"]);
        },
        onRowInserted: function (e) {
            Save_Item('', Item_ID, e.data["ItemUOMID"], e.data["Qty"], e.data["StockCheckRemark"], e.data["DosageRemark"]);
            Load_uon_Lists('All~');
        },
        onRowUpdating: function (e) {

            var _ItemID = Item_ID;
           // var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            var _UOMLabel = e.oldData["ItemUOMID"]; if (e.newData["ItemUOMID"] != null) _UOMLabel = e.newData["ItemUOMID"];
            var _Qty = e.oldData["Qty"]; if (e.newData["Qty"] != null) _Qty = e.newData["Qty"];
            var _StockRemark = e.oldData["StockCheckRemark"]; if (e.newData["StockCheckRemark"] != null) _StockRemark = e.newData["StockCheckRemark"];
            var _dosage_remark = e.oldData["DosageRemark"]; if (e.newData["DosageRemark"] != null) _dosage_remark = e.newData["DosageRemark"];

            Save_Item(e.oldData["MedicineItemID"], _ItemID, _UOMLabel, _Qty, _StockRemark, _dosage_remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.MedicineItemID);
            BindMedicineItem($("#tb_id").val(), ($("#tb_id").val()));
        },
        onEditorPrepared: function (options) {
            //if (options.parentType == 'dataRow') {

            //    if (options.dataField == 'ItemID') {
            //        Something = options.row.rowIndex;
            //        options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
            //            Load_uon_Lists(e.value);
            //            Item_ID = e.value;
            //            $("#gv_item").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("value", '');

            //        }
            //        );
            //    }
            //    else if (options.dataField == 'UOMLabel') {
            //        options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
            //        }
            //        );

            //    }

            //}
        },
        onCellPrepared: function (e) {
           
        },
        onRowClick: function (selectedItems) {
            //var data = selectedItems.key;
            //if (data) {
            //    GetMedicineItemsDetail(data);
            //}
            var data = selectedItems.key;
            if (data) {
                isReload = false;
                Load_ItemUnit_Name_List(selectedItems.data["ItemID"]);

                $("#tb_item_id").val(selectedItems.data["MedicineItemID"]);


                $("#hf_qty_id").val(selectedItems.data["Qty"]);
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);
                
                $("#hf_item_id").val(selectedItems.data["ItemID"]);
                $('#lookup_item').dxTextBox("instance").option('value', selectedItems.data["ItemName"]);
               // $('#lookup_item_no').dxAutocomplete("instance").option('value', selectedItems.data["ItemName"]);
                //Load_ItemUnit_Name_List(selectedItems.data["ItemID"] + "~" + selectedItems.data["UnitID"]);
                
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);
                var uomName_list; var uomID_list;
                var uomObject_list = [];
                if (selectedItems.data["UOMCombineLabels"] != null) {
                    uomName_list = selectedItems.data["UOMCombineLabels"].split('/');
                    uomID_list = selectedItems.data["UOMCombineIDs"].split('/');
                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }

                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", selectedItems.data["UnitID"]);

                $("#tb_qty").dxNumberBox(('instance')).option('value', selectedItems.data["Qty"]);
                $("#tb_stock_remark").val(selectedItems.data["StockCheckRemark"]);
                $("#tb_dosage_remark").val(selectedItems.data["DosageRemark"]);

                isReload = true;

            }
        }

    }).dxDataGrid("instance");

}

function Save_medicine_item() {

    // Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseInt($("#hf_price_id").val()) * parseInt($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
    Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#hf_qty_id").val(), $("#tb_stock_remark").val(), $("#tb_dosage_remark").val());
}
//medicine_itemid,user_id, item_id, unit_id, visit_id,qty
//$("#tb_id").val()
function Save_Item(medicineItem, _ItemID, _UOMLabel, _Qty ,_StockRemark, _dosage_remark) {
    DoLog("<--Save_Medicine:: Start");
    if (SaveRecordVerification() == false)
        return;
    //$("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/SaveMedicineItem",
        data: "{ " +
            "'medicine_itemid':'" + medicineItem + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_id':'" + _ItemID + "' " +
            ",'unit_id':'" + _UOMLabel + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'qty':'" + _Qty + "' " +
            ",'stock_check_remark':'" + $("#tb_stock_remark").val() + "' " +
            ",'dosage_reamrk':'" + $("#tb_dosage_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

            //    $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindMedicineItem($("#tb_id").val(), $("#tb_id").val());
                NewMedicineItem();
                //numberbox();
                //GetMedicineItemsDetail(data.d.toString().split('~')[1]);

            }


            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("-->Save_Medicine:: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteMedicineItemConfirmation() {
    ShowConfirmation("Are you sure you want to Delete this items?", "Delete_item");

}
function Delete_item(medicine_item_id) {
    DoLog("<-- Delete_Medicine_item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/DeleteMedicineItem",
        data: "{ " +
            "'medicine_itemid':'" + medicine_item_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                $("#panel_list_background2").loading('stop');
                BindMedicineItem($("#tb_id").val(), $("#tb_id").val());
                Load_item_Lists();
                ShowSuccessMessage("Deleted.");
                NewMedicineItem();
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                BindMedicineItem($("#tb_id").val(), $("#tb_id").val());
                Load_item_Lists();
            }
            DoLog("--> Delete_Medicine_item :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

function KeyBoardSaveEvent() {
    SaveItemGroup();
}

function KeyBoardRefreshEvent() {
    seach_visit();
}
function KeyBoardNewEvent() {
    LoadNew();
}




//end
function GoPage(page) {
    switch (page) {
        case 'Visit':
            if (visit == "") {
                ShowConfirmation("Please create new visit first?", "GoVisitDetail");
            }
            else {
                // window.open('visit_detail?id=' + visit);
                GotoPage('portal/visit_detail?id=' + visit);
            }
            break;
        case 'Patient':
            if (Patient == "") {
                ShowConfirmation("Are you sure you want to create new Patient?", "NewPatient", "");
            }
            else
                // window.open('mst_patient?id=' + Patient);
                GotoPage('portal/mst_patient?id=' + Patient);
            break;
        case 'Vital':
            if (Vital == "") {
                ShowConfirmation("Are you sure you want to create new Vital Sign?", "NewVitalSign", "");
            }
            else
                // window.open('eyetest_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $('#lookup_visit_no').dxTextBox("instance").option('value'));
                GotoPage('portal/eyetest_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $('#lookup_visit_no').dxTextBox("instance").option('value'));
                break;
        case 'Medical':

            break;
        case 'Order':
            if (order_id == "" || order_id == null) {
                ShowConfirmation("Are you sure you want to create new Order?", "AddNewOrder", "yes");

            }
            else
                //window.open('order_detail?id=' + order_id);
                GotoPage('portal/order_detail?id=' + order_id);
            break;
        case 'ToNo':
            // window.open('tonodata_detail?visitID=' + visit + '&visitNo=' + $("#visitno").html());
            GotoPage('portal/tonodata_detail?visitID=' + visit + '&visitNo=' + $("#visitno").html());
            break;
        case 'Invoice': 
            //  window.open('clinic_invoice?visitID=' + $("#tb_id").val() + '&visitNo=' + $('#lookup_visit_no').dxTextBox("instance").option('value') + '&patientID=' + patient_id + '&patientName=' + $("#lbl_patient_info").html());
            GotoPage('portal/clinic_invoice?visitID=' + $("#tb_id").val() + '&visitNo=' + $('#lookup_visit_no').dxTextBox("instance").option('value') + '&patientID=' + patient_id + '&patientName=' + $("#lbl_patient_info").html());
            break;
        case 'Certificate':
            if (visit == "" || visit == null) {
                ShowConfirmation("Are you sure you want to create new Invoice?", "GoVisitDetail", "");

            }
            else
                // window.open('report_certificate?id=' + visit);
                GotoPage('portal/report_certificate?id=' + visit);
            break;
        default:
            // code block
            break;
    }
}

function GoVisitDetail() {
    window.open('visit_detail?id=', '_blank');
}
function NewPatient() {
    GotoPage('Portal/mst_patient');
}
function NewVitalSign() {
    GotoPage('Portal/eyetest_detail');
}

function NewOrder() {
    GotoPage('Portal/order_detail');
}
function NewInvoice(id) {
    GotoPage('Portal/invoice_detail?visit_id=' + id);
}

function Load_List() {
    DoLog("<-- Load_List :: Start");
    $('#panel_list_background').loading();
    //#region Search History  #2
    //if (skip_loading) return;

    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/GetAllVitalJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }
            DoLog("--> Load_List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GotoPage('Portal/vitalSign_detail?id=' + data.VitalSignID);
                //GetVitalDetail(data.VitalSignID);
                //lookup_patient();
                //lookup_visit();
                //Load_Status();
                //window.history.replaceState({}, document.title, "vitalSign_detail?id=" + data.VitalSignID);
            }
        }
    }).dxDataGrid("instance");

}

function CheckAllergy() {
    DoLog("<--Check Allergy :: Start");
    var check = false;
    for (var i = 0; i < AllerGies.length; i++) {
        if (check == false) {
            $.ajax({
                url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Recommendation.asmx/CheckAllergy",
                data: "{ " +
                    "'allergy_type_id':'" + AllerGies[i].AllergyTypeID + "' " +
                    ",'item_id':'" + $("#hf_item_id").val() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d != null && data.d != "[]") {
                        check = true;
                        var result = JSON.parse(data.d);
                        if (result[0].Level == "Black") {
                            Lobibox.alert("error", //AVAILABLE TYPES: "error", "info", "success", "warning"
                                {
                                    msg: "This person allergies with " + result[0].AllergyTypeName + "."
                                });
                        }
                        else if (result[0].Level == "Warning") {
                            Lobibox.alert("warning", //AVAILABLE TYPES: "error", "info", "success", "warning"
                                {
                                    msg: "This person allergies with " + result[0].AllergyTypeName + "."
                                });
                        }

                        //Warning("This person allergies with " + result[0].AllergyTypeName + ".", "Warning!");

                    }
                    else {
                        check = false;
                    }
                    DoLog("-->Check Allergy :: End");
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

                }
            });

        }
    }
}

function Warning(Message, WaringTitle) {
    $('#ComfirmAlert').html(WaringTitle);
    $('#confirmation_messages').html(Message);
    $('#btn_confirmation_yess').text("OK");
    $('#btn_confirmation_no').css("display", "none");
    $('#div_confirmations').modal('show');
    $('#btn_confirmation_yess').on("click", function () {
        $('#div_confirmations').modal('hide');
    });
}

//#region Service Type
function BindServiceType(visit_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_ServiceType.asmx/GetAllServiceTypeDataJSONbyVisitID",
        data: "{ " +
            "'visit_id':'" + visit_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_service_type_table(data.d);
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

var Columns_ServiceType = [];
function Build_ServiceTypeColumnHeader() {
    Columns_ServiceType = [
        {
            dataField: "ServiceTypeID",
            caption: "Service Type",
            lookup: {
                dataSource: service_type_list,
                displayExpr: "ServiceTypeName",
                valueExpr: "ServiceTypeID"
            },
            validationRules: [{ type: "required" }]
           // cssClass: 'cls'
        }
    ];
}

function AddServiceType() {
    var detailGrid = $("#gv_service_type").dxDataGrid("instance");
    detailGrid.addRow();

}
function rebuild_service_type_table(data) {
    Build_ServiceTypeColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.serviceTypeCount').html(result.length);
    var dataGrid = $("#gv_service_type").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "EMRServiceTypeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Service Type List",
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
        columns: Columns_ServiceType,
        editing: {
            mode: "form",

            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
            useIcons: true
        },
        onInitNewRow: function (e) {
          //  e.data.CommentOn = new Date();
        },
        onEditingStart: function (e) {
            if (e.data.ServiceTypeID == "undefined") {
                e.data.ServiceTypeID = "";
            }
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveServiceType('', e.data["ServiceTypeID"]);
        },
        onRowUpdating: function (e) {

            var _ServiceTypeID = e.oldData["ServiceTypeID"]; if (e.newData["ServiceTypeID"] != null) _ServiceTypeID = e.newData["ServiceTypeID"];

            SaveServiceType(e.oldData["EMRServiceTypeID"], _ServiceTypeID);
        },
        onRowRemoved: function (e) {
            DeleteServiceType(e.data.EMRServiceTypeID);
            BindServiceType($("#tb_id").val(), ($("#tb_id").val()));
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
        },
    }).dxDataGrid("instance");

}

function SaveServiceType(id, serviceType_id) {
    DoLog("<-- Save Service Type :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_ServiceType.asmx/SaveServiceType",
        data: "{ " +
            "'emr_serviceType_id':'" + id + "' " +
            ",'serviceType_id':'" + serviceType_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindServiceType($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                BindServiceType($("#tb_id").val(), ($("#tb_id").val()));
            }
            DoLog("-->Save Service Type :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function DeleteServiceType(id) {
    DoLog("<-- Delete Service Type :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_ServiceType.asmx/DeleteServiceType",
        data: "{ " +
            "'emr_serviceType_id':'" + id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted.");

                $("#panel_list_background2").loading('stop');
                BindServiceType($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Service Type :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function loadServiceTypeList() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/GetAllServiceType",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                service_type_list = data.d;
                // valueExpr: 'LocationName'
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
//#endregion

var item_bal = 0;
var IsCheckStock;
function CheckStockBalance(item_id) {
    console.log("CheckStockBalance called with item_id:", item_id); // Debugging
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stockBalance",
        data: JSON.stringify({
            date: "",
            item_id: item_id,
            location_id: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            console.log("Stock balance response:", data); // Debugging
            if (data.d) {
                var [bal, isCheckStock] = data.d.split('~');  // Split response
                IsCheckStock = isCheckStock.trim().toLowerCase();
                $("#panel_list_background2").loading('stop');
                if (IsCheckStock === "false") {
                  //  $("#lbl_balance").text(parseInt(bal));
                    item_bal = parseFloat(bal);
                    if (item_bal === 0) {
                        $("#tb_stock_remark").val("ဆေးမရှိသေးပါ။");
                    } else {
                        $("#tb_stock_remark").val(bal);
                    }

                }
            }

            else {
               // ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                ShowErrorBoxMessage("Oops. " + (data.d ? data.d.toString().split('~')[1] : "Unknown error"));
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}