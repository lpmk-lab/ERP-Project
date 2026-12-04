$('title').html(get_current_organization_title() + "Visit Detail");
$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_visit').addClass('active-link');
AutoScrollToGroupMenu('menu_visit');
$("#tab-main").tabs();

//regoin Hiding All id of look up combo box
$("#hf_status_id").hide();
$("#hf_lettertype").val();
$("#hf_doctor_id").hide();
$("#hf_speciality_id").hide();
$("#hf_patient_name_id").hide();
//endregion
var $invNo = $("#tb_invNo");
var $invNoBredcrud = $("#tb_invNo_bredcrud");
/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date Time box Selected DateTime Value To Date String Format(eg-2020/08/01 23:06 AM)
   Parameters :DateTime Fromat From devexpress DateTime box
    Return     : Date Time String Format(eg-2020/08/01 23:06 AM)
  */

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
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + 
        (month < 10 ? '0' : '') + month + (dd < 10 ? '0' : '') + dd;
    return output;
}

function convertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

// region Creating Devexpress Date Time Box 
var DOB_Date = convertDate(new Date());
var $dobDateBox = $("#dtp_dob_on");
function delcDxForMRDate() {

    DOB_DxDateBox = $dobDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        max: new Date(),
        onValueChanged: function (data) {
            DOB_Date = convertDate(DOB_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}
delcDxForMRDate();

approved_on = ConvertDateTime(new Date());
$("#dtp_approved_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        approved_on = ConvertDateTime($("#dtp_approved_on").dxDateBox('instance').option('value'));
    }
});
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
//end Region

var visit = "";
var Patient = "";
var Vital = "";
var Medical = "";
var Order = "";
var Invoice = "";

//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

    //Load_location_List();
    GetVisitDetail(GetURLData('id'));
    lookup_patient();
  //  lookup_speciality();
    lookup_doctor();
    lookup_location();
    Load_Status();
   // Load_visit_type();
}
else {
    Load_Status();
  //  Load_visit_type();
    //Load_location_List();

    LoadNew();
}
//endregion
//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status :: Start");
    var result = [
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
        },
        {
            "StatusID": "Cancelled",
            "StatusName": "Cancelled"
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
                status_id = "New";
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
$('#hf_letterstatus').val("New");
Load_Letter_Status();

function Load_Letter_Status() {
    DoLog("<-- Load Letter Status :: Start");
    var result = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "Cancel",
            "StatusName": "Cancel"
        },
        {
            "StatusID": "Approved",
            "StatusName": "Approved"
        }
    ];

    $("#lookup_letter_status").dxLookup({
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
                $('#hf_letterstatus').val("New");
            }
            else {

                $('#hf_letterstatus').val($("#lookup_letter_status").dxLookup("instance").option('value'));
            }
            $('#hf_letterstatus').val("New");
        }

    });
    if ($("#hf_letterstatus").val() != null || $("#hf_letterstatus").val() != "") {
        $("#lookup_letter_status").dxLookup('instance').option('value', $("#hf_letterstatus").val());
    }
    DoLog("--> Load Letter Status :: End");
}
var visit_type_id = "";
function Load_visit_type() {
    DoLog("<-- Load visit type :: Start");
      var result = [
      
        {
            "StatusID": "PPE/RES Room",
            "StatusName": "PPE/RES Room"
        },
        {
            "StatusID": "Rapid Antigen Test(+)",
            "StatusName": "Rapid Antigen Test(+)"
          }
          ,
          {
              "StatusID": "Rapid Antigen Test(-)",
              "StatusName": "Rapid Antigen Test(-)"
          }
        ,
        {
            "StatusID": "Risk Factor(+)",
            "StatusName": "Risk Factor(+)"
        },
        {
            "StatusID": "Risk Factor(-)",
            "StatusName": "Risk Factor(-)"
        },
        {
            "StatusID": "Admit to PPE/ICU",
            "StatusName": "Admit to PPE/ICU"
        },
        {
            "StatusID": "PUI Ward",
            "StatusName": "PUI Ward"
        },
        {
            "StatusID": "PCR Test",
            "StatusName": "PCR Test"
        },
        {
            "StatusID": "PCR (optimal)",
            "StatusName": "PCR (optimal)"
        },
        {
            "StatusID": "Admit to Monitor Ward",
            "StatusName": "Admit to Monitor Ward"
        },
        {
            "StatusID": "Refer to Non Covid Hospital",
            "StatusName": "Refer to Non Covid Hospital"
        }
        ,
        {
            "StatusID": "Admit to Monitor Ward/ICU",
            "StatusName": "Admit to Monitor Ward/ICU",
        }
    ];

    $("#lookup_visit_type").dxLookup({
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
        placeholder: "Select Visit Type",
        //fieldTemplate: function (selectedItem, fieldElement) {
        //    if (selectedItem !== "null" && selectedItem != null) {
        //        return $("<div  />").append(
        //            $("<span id='lperror'/>").text(selectedItem.StatusName).css("background-color ", "red")
        //        );
        //    }
        //    else {
        //        fieldElement.placeholder = "Select Visit Type";
        //    }
        //},

        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                visit_type_id = "New";
            }
            else {
                visit_type_id = $("#lookup_visit_type").dxLookup("instance").option('value');
                $('#tb_visit_type').val(visit_type_id);
            }
            $('#tb_visit_type').val(visit_type_id);
        }

    });
    if ($("#tb_visit_type").val() != null || $("#tb_visit_type").val() != "") {
        $("#lookup_visit_type").dxLookup('instance').option('value', $("#tb_visit_type").val());
    }
    DoLog("--> Load visit type :: End");
}


$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


//#region Save 
/* function Name -SaveRecordVerification ()
  Description- this function is used to check parsley check in form item
  return-if at least one need form items is forgetted to fill is return Warnning label in under this from item
  Call from -SaveVisit
  */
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
            ",'patient_id':'" + $("#hf_patient_name_id").val() + "' " +
            ",'visit_on':'" + visit_date + "' " +
            ",'visit_no':'" + esc_quot($('#tb_no').val()) + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'status':'" + $("#hf_status_id").val() + "' " +
            ",'location_id':'" + $("#hf_location_name_id").val() + "' " +
            ",'doctor_id':'" + $("#hf_doctor_id").val() + "' " +
            ",'special_id':'" + "" + "' " +
            ",'visit_type':'" + "" + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_no").val(data.d.toString().split('~')[2]);
                window.history.replaceState({}, document.title, "visit_detail?id=" + data.d.toString().split('~')[1]);
                GetVisitDetail(data.d.toString().split('~')[1]);

                //scrollToDiv('#tab-main');
                //var url = "";
                //if (GetURLData('id') !== null && GetURLData('id') !== "") {
                //    url = document.location.href;
                //    var urlSplit = url.split("#");
                //    document.location = urlSplit[0];
                //}

                //else {
                //    url = document.location.href;
                //    var urlSplit2 = url.split("#");
                //    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                //    document.location = link;
                //}

            }



            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            $("#panel_list_background").loading('stop');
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
   Call from : DeleteVisit
    */
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();
    visit = "";
    Patient = "";
    Vital = "";
    Medical = "";
    Order = "";
    Invoice = "";

    $("#tab_detail_header").html('Create New Visit');
    $("#tb_id").val("");

    $("#dtp_visit_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });

    $("#tb_remark").val("");
    $("#tb_no").val("");
    LoadNewPatient();
    //$("#hf_location_id").val("");
    //$("#lookup_location").dxLookup('instance').option('value', $("#hf_location_id").val());
    //Load_location_List();

  //  $("#tb_visit_type").val("New");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $invNo.html("");
    $invNoBredcrud.css("display", "none");
    $('.parsley-errors-list').hide();
    lookup_patient();
    //lookup_speciality();
    lookup_doctor();
    lookup_location();
    $("#hf_patient_name_id").val("");
    $("#hf_speciality_id").val("");
    $("#hf_doctor_id").val("");
    $("#hf_vital_sign_id").val("");
    $("#hf_order_id").val("");
    $("#lbl_visitNo").html("");
    $('#lookup_patient_name').dxTextBox("instance").option('value', "");
    $('#lookup_patient_no').dxTextBox("instance").option('value', "");
    $("#tb_name").focus();
    $("#hf_location_name_id").val("");
    $('#lookup_location').dxTextBox("instance").option('value', "");
    $("#hf_status_id").val("New");
    Load_Status();
    $("#save_visit").prop("disabled", false);
    $("#delete_visit").prop("disabled", false);
  //  Load_visit_type();
    //$("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    window.history.replaceState({}, document.title, "visit_detail");
    DoLog("--> Load New :: End");
}
//#endregion
function LoadNewPatient() {
    $("#tb_patient_name").val("");
    $dobDateBox.dxDateBox({
        value: new Date()
    });
    $("#tb_person").val("");
    $("#tb_mail").val("");
    $("#tb_nrc").val("");
    $("#tb_occupation").val("");
    $('input[name="rdo"]').prop('checked', false);
    $("#tb_info").val("");
    $("#tb_des").val("");
}

//#region Delete

/* function Name -DeleteRecordConfirmation ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Delete visit Record through DeleteVisit API
     Parameters :visit_id,user_id,Request_id
    Return     :Delete Message and Clean All Form Data (By Calling Load New)  */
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
                $("#panel_list_background").loading('stop');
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
var status = '';
function AddNewOrder(sign) {
    DoLog("<-- Add New Order :: Start");
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/SaveOrderFromVisitForm",
        data: "{ " +
            "'visit_id':'" + $("#tb_id").val() + "' " +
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
            DoLog("--> Add New Order :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#region Load Record
/* function Name -GetVisitDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Visit record From GetVisitDetail Web API and Show in All Form Items
     Parameters :id (visit_id) and RequestID
     call from : if URL link carry Id , this function will call at form load.
  */
var visitNo = "",patientNo="";
function GetVisitDetail(id) {
    DoLog("<-- Get Visit Detail :: Start");
    $("#panel_list_background").loading();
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
                $("#tab_detail_header").html(data.d["VisitNo"]);
                $invNo.html(data.d["VisitNo"]);
                $invNoBredcrud.css("display", "block");
                $("#tb_no").val(data.d["VisitNo"]);
                //$("#hf_patient_name_id").val(data.d["PatientID"]);
                $("#hf_vital_sign_id").val(data.d["VitalSignID"]);
                $("#hf_patient_no_id").val(data.d["PatientID"]);
                $("#hf_order_id").val(data.d["OrderID"]);
                status = data.d["Status"];
                visit = data.d["VisitID"];
                Patient = data.d["PatientID"];

                Order = data.d["OrderID"];
                Invoice = data.d["InvoiceID"];
                $("#hf_status_id").val(data.d["Status"]);
                Load_Status();
                //$("#hf_location_id").val(data.d["LocationID"]);
                //Load_location_List();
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
               // $("#tb_visit_type").val(data.d["VisitType"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#lbl_visitNo").html("( " + data.d["VisitNo"] + " )");

                lookup_patient();
               $("#hf_patient_name_id").val(data.d["PatientID"]);
               $('#lookup_patient_name').dxTextBox("instance").option('value', data.d["CustomerName"]);
               $('#lookup_patient_no').dxTextBox("instance").option('value', data.d["CustomerCode"]);

                visitNo = "Visit No: " + data.d["VisitNo"];
                patientNo ="Patient No: "+ data.d["PatientNo"];

                lookup_location();
                $("#hf_location_name_id").val(data.d["LocationID"]);
                $('#lookup_location').dxTextBox("instance").option('value', data.d["LocationName"]);

                //lookup_speciality();
                //$("#hf_speciality_id").val(data.d["SpecialityID"]);
                //$('#lookup_speciality').dxTextBox("instance").option('value', data.d["SpecialityTitle"]);

                lookup_doctor();
                $("#hf_doctor_id").val(data.d["DoctorID"]);             
                $('#lookup_doctor').dxTextBox("instance").option('value', data.d["DoctorName"]);
                               
               // Load_visit_type();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");
                GetVital();
                if (status == 'FinancialDischange') {                   
                    $("#save_visit").prop("disabled", true);
                    $("#delete_visit").prop("disabled", true);
                }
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


function GoVisitDetail() {
    //window.open('visit_detail?id=', '_blank');
}
checkedSinglePage();
/* function UrlClose()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the visit list page when Click Close

  */
function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/visit_list');
    }
    else {
        window.close();
    }

}




/* function GolocationDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the location Detail  page when Click pop up form of Location Look up

  */
function GolocationDetail() {
    GotoPage('Portal/location_detail?id=' + $("#hf_location_id").val());
    //window.open('location_detail');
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

//START:: Search Location Panel

//Creating  look up box 
function lookup_location() {
    $("#lookup_location").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Room",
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
                    search_location();
                    $('#location_grid').css('display', 'block');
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
                    search_location_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_location() {
    current_search_location_text_control = "lookup_location_no"; //Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.show();
}
//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location_no") {

        $("#hf_location_name_id").val("");
        $('#lookup_location').dxTextBox("instance").option('value', "");

        BindTable_location_SearchList("[]");
    }
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.hide();
}
//New Patient
function search_location_new() {
    GotoPageNewTab("portal/location_detail");
}


var tb_location_search_text;
var popup_location_search;
var current_search_location_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_location_search_text = $("#tb_location_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Room .",
        onEnterKey: function (data) {
            Load_search_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_location_search = $("#popup_location_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_location_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();
                Load_search_location_List();

            }
        })
});

/* function Load_search_location_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Patient List fromSearchAllPatientDetailJSON web API and bind advence search list table calling BindTable_location_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_location_List() {
    DoLog("<-- Search Location :: Start");
    $("#panel_list_background3").dxLoadPanel({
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


    $("#panel_list_background3").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchPatientLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_location_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_location_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background3").dxLoadPanel("hide");
            DoLog("--> Search Location :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns = [];
function Build_ColumnHeader_location_search() {
    Columns = [

        {
            dataField: "LocationCode",
            caption: "Room Code",
            cssClass: 'cls',
            allowHeaderFiltering: false,
        },
        {
            dataField: "LocationName",
            caption: "Room Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationType",
            caption: "Room Type",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }, {
            dataField: "Description",
            caption: "Description ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
    ];
}
/* function BindTable_location_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Patient   List to Devexpress Table /This function is call from Load_search_location_List function
    Parameters : Patient List Json Format String
    Return     : Table of patient List
  */
function BindTable_location_SearchList(data) {
    Build_ColumnHeader_location_search();

    var dataGrid = $("#gridContainer_LocationSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Room Name List",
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
                column: "LocationCode",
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
                var popup_location_search = $("#popup_location_search").dxPopup("instance");
                popup_location_search.hide();
                if (current_search_location_text_control == "lookup_location_no") {
                    $("#hf_location_name_id").val(data.LocationID);
                    $('#lookup_location').dxTextBox("instance").option('value', data.LocationName);


                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}


//END:: Search Location Panel

//shortcut

function KeyBoardSaveEvent() {
    SaveVisit();
}

function KeyBoardRefreshEvent() {
    GetVisitDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

function GetVital() {
    DoLog("<-- Get Vital :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRVitalSign.asmx/GetVitalJSONByVisitNo",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            Vital = data.d["VitalSignID"];
            DoLog("--> Get Vital :: End");
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
/* function GoPatientDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the patient Detail  page when Click pop up form of Location Look up

  */
function GoPatientDetail() {
   // GotoPage('Portal/mst_patient?id=' + $("#hf_patient_name_id").val());
    
}

function GoPage(page) {
    switch (page) {
        case 'Visit':

            break;
        case 'Patient':
            if (Patient == "") {
                window.open("mst_patients");
            } else {
                window.open('mst_patient?id=' + Patient, '_blank');
            }
            break;
        case 'Vital':
            if (status != 'Processing') {
                ShowErrorBoxMessage("Please Change the Status to Processing and save Again! ");

            }
            else
               // window.open('eyeTest_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html());
                GotoPage('portal/eyeTest_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html());
                break;
        case 'Medical':
            if (status != "Processing") {
                ShowErrorBoxMessage("Please Change the Status to Processing and save Again! ");
            }
            else
                //window.open('visitRecord_detail?id=' + $('#tb_id').val());
                GotoPage('portal/visitRecord_detail?id=' + $('#tb_id').val());
            break;
        case 'Order':
            if (Order == "" || Order == null) {
                ShowConfirmation("Are you sure you want to create new Order?", "AddNewOrder", "yes");
            }
            else
                // window.open('order_detail?id=' + Order);
                GotoPage('portal/order_detail?id=' + Order);
            break;
        case 'Invoice':
            if (status != 'Processing') {
                //  ShowConfirmation("Are you sure you want to create new Invoice?", "NewInvoice", "");
                ShowErrorBoxMessage("Please Change the Status to Processing and save Again! ");
            }
            else
                // window.open('clinic_invoice?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html());
                //window.open('clinic_invoice?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html() + '&patientID=' + $("#hf_patient_name_id").val() + '&patientName=' + $("#lookup_patient_name").dxTextBox("instance").option('value'));
                GotoPage('portal/clinic_invoice?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html() + '&patientID=' + $("#hf_patient_name_id").val() + '&patientName=' + $("#lookup_patient_name").dxTextBox("instance").option('value'));
            break;    
        case 'ToNo':
            if (status != 'Processing') {
                ShowErrorBoxMessage("Please Change the Status to Processing and save Again! ");
            }
            else
               // window.open('tonodata_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html());
                GotoPage('portal/tonodata_detail?visitID=' + $("#tb_id").val() + '&visitNo=' + $("#tb_invNo").html());
            break;
        case 'Certificate':
            if (status != 'Processing') {
                ShowErrorBoxMessage("Please Change the Status to Processing and save Again! ");
            }
            else
                //  window.open('report_certificate?id=' + $('#tb_id').val());
                GotoPage('portal/report_certificate?id=' + $('#tb_id').val());
            break;
        default:
            // code block
            break;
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
                    class: "add-button"
                },
                onClick: function (e) {
                    console.log("Add button clicked.");
                 //   search_patient_new();
                    ShowCustomCreate();
                    LoadNewPatient();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_patient() {
    current_search_partient_text_control = "lookup_patient_no"; //Search engine change
    var popup_patient_search = $("#popup_patient_search").dxPopup().dxPopup("instance");
    popup_patient_search.show();
}
//Clear Value
function search_patient_clear_value() {
    if (current_search_partient_text_control == "lookup_patient_no") {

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
    // GotoPageNewTab("portal/mst_patient");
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
                Load_search_patient_List();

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
                if (current_search_partient_text_control == "lookup_patient_no") {
                    $("#hf_patient_name_id").val(data.CustomerID);
                    $('#lookup_patient_name').dxTextBox("instance").option('value', data.CustomerName);
                    $('#lookup_patient_no').dxTextBox("instance").option('value', data.CustomerCode);

                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}


//END:: Search Patient Panel


$(document).ready(function () {
    console.log("Initializing popup...");
    // Ensure popup is initialized only once
    $("#custom_patient_create").dxPopup({
        showTitle: true,
        height: 420, // Adjust height as needed
        width: 1200,  // Adjust width as needed
        title: "Create New Patient", // Add a title for clarity
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false, // Popup starts as hidden
    });
    console.log("Popup initialized.");
});

function ShowCustomCreate() {
    console.log("ShowCustomCreate() called.");
    // Retrieve the initialized popup instance
    const popupInstance = $("#custom_patient_create").dxPopup().dxPopup("instance");
    if (popupInstance) {
        console.log("Popup instance found.");
        popupInstance.show();
    } else {
        console.error("Popup instance not found.");
    }

    // Disable the button (if necessary)
   // $("#custom_btn").prop("disabled", true);
}

function SaveAutoNewPatient() {
    DoLog("<-- Save Auto New Patient :: Start"); 
    var male = "Male";
    $("#Form").loading(); 
    Pace.start();
    // Get the patient name from the input field
    var customerName = $("#tb_patient_name").val();
    var contactInfo = $("#tb_person").val();
    var emailAddress = $("#tb_mail").val();
    var nrcNo = $("#tb_nrc").val();
    var occupdationTitle = $("#tb_occupation").val();
    var male = "Male";
    var radioValue = $("input[name='rdo']:checked").val();
    if (radioValue == "male") male = "Male";
    else if (radioValue == "female") male = "Female";
    var customerDesc = $("#tb_des").val();
    var customerPerson = $("#tb_person").val();
    console.log(DOB_Date);
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SaveCustomer",
        data: JSON.stringify({
            Customer_id: $("#hf_patient_name_id").val(),
            user_id: get_current_user_id(),
            Customer_code: "",
           // Customer_name: $("#tb_patient_name").val(),
            Customer_name: customerName,
            email: emailAddress,
            contact_info: contactInfo,
            contact_person: customerPerson,
            source: "",
            description: customerDesc,
            dob: DOB_Date,
            nrc_no: nrcNo,
            occuption: occupdationTitle,
            gender: male,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#Form").loading('stop');
                $("#hf_patient_name_id").val(data.d.toString().split('~')[1]);
                $("#custom_patient_create").dxPopup("instance").hide();
                // Bind the patient name to the lookup_patient_name text box
                $('#lookup_patient_name').dxTextBox("instance").option('value', customerName);
                $('#lookup_patient_no').dxTextBox("instance").option('value', data.d.toString().split('~')[2]);
                // Refresh the patient list
                Load_search_patient_List();
                window.history.replaceState({}, document.title, "visit_detail?id=" + GetURLData('id'));
                ShowSuccessMessage("Saved.");

            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            DoLog("--> Save Auto New Patient:: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}



function NewPatient() {
    GotoPage('Portal/mst_patient');
}
function NewVitalSign() {
    GotoPage('Portal/vitalSign_detail');
}

function NewOrder() {
    GotoPage('Portal/order_detail');
}

//function NewInvoice() {
//    GotoPage('Portal/clinic_invoice');
//}


//START:: Search Speciality Panel

//Creating  look up box 
function lookup_speciality() {
    $(".speciality_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the speiciality",
        onEnterKey: function (data) {
            search_speciality();
            $('#speciality_grid').css('display', 'block');
        },
        onValueChanged: function (data) {
            //search_speciality();
            //$('#speciality_grid').css('display', 'block');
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
                    search_speciality();
                    $('#speciality_grid').css('display', 'block');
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
                    search_speciality_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_speciality() {
    current_search_speciality_text_control = "lookup_speciality"; //Search engine change
    var popup_speciality_search = $("#popup_speciality_search").dxPopup().dxPopup("instance");
    $("#hf_doctor_id").val("");
    $('#lookup_doctor').dxTextBox("instance").option('value', "");
    popup_speciality_search.show();
}
//Clear Value
function search_speciality_clear_value() {
    if (current_search_speciality_text_control == "lookup_speciality") {
        $("#hf_speciality_id").val("");
        $('#lookup_speciality').dxTextBox("instance").option('value', "");
        BindTable_Speciality_SearchList("[]");
    }
    var popup_speciality_search = $("#popup_speciality_search").dxPopup("instance");
    popup_speciality_search.hide();
    search_doctor_clear_value();
}
//New Patient
function search_speciality_new() {
    GotoPageNewTab("portal/speciality_detail");
}

var tb_speciality_search_text;
var popup_speciality_search;
var current_search_speciality_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_speciality_search_text = $("#tb_speciality_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type speciality title.",
        onEnterKey: function (data) {
            Load_search_speciality_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_speciality_search = $("#popup_speciality_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the speciality",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Speciality_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_speciality_search_text.option('value', '');
                tb_speciality_search_text.focus();
                Load_search_speciality_List();
            }
        })
});

function Load_search_speciality_List() {
    DoLog("<-- Search Speciality :: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/SearchAllSpecialityDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_speciality_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Speciality_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background4").dxLoadPanel("hide");
            DoLog("--> Search Speciality :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_Speciality = [];
function Build_ColumnHeader_Speciality_search() {
    Columns_Speciality = [
        {
            dataField: "SpecialityTitle",
            caption: "Speciality Title",

            cssClass: 'cls',


        }, {
            dataField: "SpecialityGroupName",
            caption: "Speciality Group",
            cssClass: 'cls'

        },
        //{
        //    dataField: "ShowSeq",
        //    caption: "Sequence",

        //    cssClass: 'cls'
        //},
        {
            dataField: "Status",
            caption: "Status",

            cssClass: 'cls'
        },
        {
            dataField: "Description",
            caption: "Description",

            cssClass: 'cls'
        }
    ];
}

function BindTable_Speciality_SearchList(data) {
    Build_ColumnHeader_Speciality_search();

    var dataGrid = $("#gridContainer_specialitySearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "SpecialityID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Patient Speciality List",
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
                column: "SpecialityTitle",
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
        columns: Columns_Speciality,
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
                var popup_speciality_search = $("#popup_speciality_search").dxPopup("instance");
                popup_speciality_search.hide();
                if (current_search_speciality_text_control == "lookup_speciality") {
                    $("#hf_speciality_id").val(data.SpecialityID);
                    $('#lookup_speciality').dxTextBox("instance").option('value', data.SpecialityTitle);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance")

}


//END:: Search Speciality Panel



//START:: Search Doctor Panel

//Creating  look up box 
function lookup_doctor() {
    $(".doctor_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the doctor",
        onEnterKey: function (data) {
            Load_search_service_persons();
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
                    search_doctor();
                    $('#doctor_grid').css('display', 'block');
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
                    search_doctor_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_doctor() {
    //if ($("#hf_speciality_id").val() != '') {
    //    current_search_doctor_text_control = "lookup_doctor"; //Search engine change
    //    var popup_doctor_search = $("#popup_doctor_search").dxPopup().dxPopup("instance");
    //    popup_doctor_search.show();
    //} else {
    //    ShowErrorMessage("Please select the speciality first");
    //}
    current_search_doctor_text_control = "lookup_doctor"; //Search engine change
    var popup_doctor_search = $("#popup_doctor_search").dxPopup().dxPopup("instance");
    $("#hf_doctor_id").val("");
    $('#lookup_doctor').dxTextBox("instance").option('value', "");
    popup_doctor_search.show();

}
//Clear Value
function search_doctor_clear_value() {

    if (current_search_doctor_text_control == "lookup_doctor") {
        $("#hf_doctor_id").val("");
        $('#lookup_doctor').dxTextBox("instance").option('value', "");
        BindTable_Doctor_SearchList("[]");
    }
    var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
    popup_doctor_search.hide();
}
//New Patient
function search_doctor_new() {
    GotoPageNewTab("portal/service_person");
}

var tb_doctor_search_text;
var popup_doctor_search;
var current_search_doctor_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_doctor_search_text = $("#tb_doctor_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type doctor name.",
        onEnterKey: function (data) {
            Load_search_service_persons();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_speciality_search = $("#popup_doctor_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the doctor",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Doctor_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_doctor_search_text.option('value', '');
                tb_doctor_search_text.focus();
                Load_search_service_persons();
            }
        })
});

function Load_search_service_persons() {
    DoLog("<-- Search Doctor :: Start");
    $("#panel_list_background5").dxLoadPanel({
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


    $("#panel_list_background5").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/SearchAllDoctorDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_doctor_search_text.option('value') + "' " +
          //  ",'speciality_id':'" + $("#hf_speciality_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Doctor_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background5").dxLoadPanel("hide");
            DoLog("--> Search Doctor :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_Doctor = [];
function Build_ColumnHeader_Doctor_search() {
    Columns_Doctor = [
        {
            dataField: "DoctorNo",
            caption: "Doctor No",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "Doctor Name",
            cssClass: 'cls'
        },
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "Contact Info",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        }
    ];
}

function BindTable_Doctor_SearchList(data) {
    Build_ColumnHeader_Doctor_search();

    var dataGrid = $("#gridContainer_doctorSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "DoctorID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Patient Doctor List",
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
                column: "DoctorName",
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
        columns: Columns_Doctor,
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
                var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
                popup_doctor_search.hide();
                if (current_search_doctor_text_control == "lookup_doctor") {
                    $("#hf_doctor_id").val(data.DoctorID);
                    $('#lookup_doctor').dxTextBox("instance").option('value', data.DoctorName);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance")

}


//END:: Search Doctor Panel
//end
function add_letter() {
    DoLog("<-- add letter :: Start");
    if (SaveRecordVerification() == false)
        return;
    var popup_Letter_search = $("#popup_Letter_search").dxPopup().dxPopup("instance");
    popup_Letter_search.show();

    $("#hf_lettertype").val("");
    $("#hf_approvedby_id").val("");
    Load_LetterType_List();
    Load_ApprovedBy_List();
    DoLog("--> add letter :: End");
}
$(document).ready(function () {

    popup_speciality_search = $("#popup_Letter_search").dxPopup(
        {
            showTitle: true,
            height: 350,

            title: "Letter",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {

            }
        })
});

function GenerateLetterVerification() {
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

function GenerateVisit() {
    DoLog("<-- Generate Visit :: Start");
    if (GenerateLetterVerification() == false) 
        return;
   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/GenerateLetterType",
        data: "{ " +
            "'letter_id':'" + "" + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'visit_id':'" + $("#tb_id").val() + "' " +
            ",'letter_type':'" + $("#hf_lettertype").val() + "' " +
            ",'status':'" + $('#hf_letterstatus').val() + "' " +
            ",'aprroved_id':'" + $("#hf_approvedby_id").val() + "' " +
            ",'aprroved_on':'" + approved_on + "' " +
            ",'aprroved_Remark':'" + $("#tb_letter_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                //$("#tb_id").val(data.d.toString().split('~')[1]);
                //$("#tb_no").val(data.d.toString().split('~')[2]);
                //window.history.replaceState({}, document.title, "visit_detail?id=" + data.d.toString().split('~')[1]);
                //GetVisitDetail(data.d.toString().split('~')[1]);
                GotoPage('portal/letterReport?id=' + data.d.toString().split('~')[1]);


            }



            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            $("#panel_list_background").loading('stop');
            DoLog("--> Generate Visit :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function printForm() {
    if ($("#tb_id").val() == "") {

    }
    else {
        //OpenNewURLInNewTab("deposit_mould_report?id=" + $depositID.val()); 
        OpenDialogWindow("portal/Product_sticker?id=" + $("#tb_id").val());
    }


}

var letter_id = "";

function Load_LetterType_List() {
    DoLog("<-- Load Letter Type List :: Start");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/GetAllLetterTypeJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_lettertype").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'LetterTypeID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.LetterTypeName;
                    },
                    placeholder: "Choose User Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            letter_id = "";
                        }
                        else {
                            level_id = $("#lookup_lettertype").dxLookup("instance").option('value');
                            $('#hf_lettertype').val($("#lookup_lettertype").dxLookup("instance").option('value'));
                        }
                        $('#hf_lettertype').val($("#lookup_lettertype").dxLookup("instance").option('value'));
                    }

                });
                if ($("#hf_lettertype").val() != null || $("#hf_lettertype").val() != "") {
                    $("#lookup_lettertype").dxLookup('instance').option('value', $("#hf_lettertype").val());
                }
            }
            DoLog("--> Load Letter Type List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var aprove = "";
function Load_ApprovedBy_List() {
    //$("#div_approvedby_control_popup").dxPopover({
    //    target: "#lbl_approvedby",
    //    showEvent: "dxclick",
    //    position: "top",
    //    showTitle: true,
    //    title: "Tools",
    //    shading: true,
    //    shadingColor: "rgba(0, 0, 0, 0.2)"
    //});
    DoLog("<-- Load Approved By List :: Start");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_approvedby").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'UserID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UserName;
                    },
                    placeholder: "Choose User Name",

                    onValueChanged: function (e) {


                        if (e.value === "null" || e.value == null) {
                            aprove = "";
                        }
                        else {
                            level_id = $("#lookup_approvedby").dxLookup("instance").option('value');
                            $('#hf_approvedby_id').val($("#lookup_approvedby").dxLookup("instance").option('value'));
                        }
                        $('#hf_approvedby_id').val($("#lookup_approvedby").dxLookup("instance").option('value'));

                    }

                });
                if ($("#hf_approvedby_id").val() != null || $("#hf_approvedby_id").val() != "") {
                    $("#lookup_approvedby").dxLookup('instance').option('value', $("#hf_approvedby_id").val());
                }
            }
            DoLog("--> Load Approved By List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GenerateBarcode() {
    if (SaveRecordVerification() == false)
        return;
    $.ajax({
        url: "http://43.228.125.24:1017/SmartStickerAPi.asmx/RequestToPrint",
        data: "{ " +
            "'requestBy':'" + get_current_user_id() + "' " +
            ",'requestOn':'" + ConvertDate(new Date()) + "' " +
            ",'printerNo':'" + "11" + "' " +
            ",'stickerInfos':'" + "HMS*" + "visitNo " + "*" + "patientNo " + "*This is the Test*" + visitNo+"*"+ visitNo.split('S')[1]+  "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {          
                ShowSuccessMessage("Sticker printerd successfully.");                                        
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
/* "~HMS*" + "visitNo " + "*" + "patientNo " + "*This is the Test*" + visitNo + "*" + visitNo.split('S')[1] +*/