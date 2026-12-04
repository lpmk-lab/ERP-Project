$('title').html(get_current_organization_title() + "Patient Detail");

$('#menu_emr_data').addClass('active-sub');
$('#menu_emr_data_group').addClass('in');
$('#menu_patient').addClass('active-link');
AutoScrollToGroupMenu('menu_patient');

$("#tab-main").tabs();

//regoin Hiding All id of look up combo box
$("#hf_insurance_id").hide();
$("#hf_type_mrd_id").hide();
$("#hf_gender_id").hide();
$("#hf_v_patient_type_id").hide();
$("#hf_title_id").hide();
$("#hf_blood_gp_id").hide();
$("#hf_nationality_id").hide();
$("#hf_pre_lan_id").hide();
$("#hf_patient_type_id").hide();
$("#hf_religion_id").hide();
$("#hf_occupation_id").hide();
$("#hf_rec_new_id").hide();
$("#hf_status_id").hide();
$("#hf_reg_by_id").val(get_current_user_id());
$("#hf_reg_by_id").hide();
//end region 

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

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
// region Creating Devexpress Date  and Date Time Box 
//var dob_date = ConvertDate(new Date());
//$("#dtp_dateOfBirth").dxDateBox({
//    displayFormat: "dd/MM/yyyy",
//    type: "date",
//    value: new Date(),
//    min: new Date(1900, 0, 1),
//    onValueChanged: function (data) {
//        dob_date = ConvertDate($("#dtp_dateOfBirth").dxDateBox('instance').option('value'));
//    }
//});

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

var to_date = ConvertDateTime(new Date());
$("#dtp_active_to").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        to_date = ConvertDateTime($("#dtp_active_to").dxDateBox('instance').option('value'));
    }
});

var reg_date = ConvertDateTime(new Date());
$("#dtp_reg_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        reg_date = ConvertDateTime($("#dtp_reg_on").dxDateBox('instance').option('value'));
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
    Load_MRDType();
    Load_Gender();
    Load_VipPatientType();
    Load_Title();
    Load_BloodGP();
    Load_Nationality();
    Load_PreferLanguage();
    Load_PatientType();
    Load_Religion();
    Load_Occupation();
    Load_RecHopNews();
    Load_Status();
    Load_User_List();
    GetPatientDetail(GetURLData('id'));
    lookup_insurance();
    lookup_location();
}
else {
    Load_MRDType();
    Load_Gender();
    Load_VipPatientType();
    Load_Title();
    Load_BloodGP();
    Load_Nationality();
    Load_PreferLanguage();
    Load_PatientType();
    Load_Religion();
    Load_Occupation();
    Load_RecHopNews();
    Load_Status();
    lookup_location();
    Load_User_List();
    LoadNew();
}
//endRegion 

//regon Creating  Comboboxes (Devexpress Look up) Using Web API Data
var type_mrd_id = "";
function Load_MRDType() {
    DoLog("<-- Load MRD Type :: Start");
    var result = [
        {
            "MRDTypeID": "InPatient",
            "MRDTypeName": "InPatient"
        },
        {
            "MRDTypeID": "OutPatient",
            "MRDTypeName": "OutPatient"
        }
    ];

    $("#lookup_mrd_type").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'MRDTypeID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.MRDTypeName;
        },
        placeholder: "Select MRD Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                type_mrd_id = "";
            }
            else {
                type_mrd_id = $("#lookup_mrd_type").dxLookup("instance").option('value');
                $('#hf_type_mrd_id').val(type_mrd_id);
            }
            $('#hf_type_mrd_id').val(type_mrd_id);

        }

    });
    if ($("#hf_type_mrd_id").val() != null || $("#hf_type_mrd_id").val() != "") {
        $("#lookup_mrd_type").dxLookup('instance').option('value', $("#hf_type_mrd_id").val());
    }
    DoLog("-->Load MRD Type :: End ");
}

var gender_id = "";
function Load_Gender() {
    DoLog("<-- Load Gender :: Start");
    var result = [
        {
            "GenderID": "Male",
            "Gender": "Male"
        },
        {
            "GenderID": "Female",
            "Gender": "Female"
        }
    ];

    $("#lookup_gender").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'GenderID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Gender;
        },
        placeholder: "Select Gender",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                gender_id = "";
            }
            else {
                gender_id = $("#lookup_gender").dxLookup("instance").option('value');
                $('#hf_gender_id').val(gender_id);
            }
            $('#hf_gender_id').val(gender_id);
        }

    });
    if ($("#hf_gender_id").val() != null || $("#hf_gender_id").val() != "") {
        $("#lookup_gender").dxLookup('instance').option('value', $("#hf_gender_id").val());
    }
    DoLog("--> Load Gender :: End");
}

var vip_patient_type_id = "";
function Load_VipPatientType() {
    DoLog("<-- Load VIP patient type :: Start");
    var result = [
        {
            "VPatientTypeID": "VIP",
            "VPatientTypeName": "VIP"
        },
        {
            "VPatientTypeID": "VVIP",
            "VPatientTypeName": "VVIP"
        }
    ];

    $("#lookup_v_patient_type").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'VPatientTypeID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.VPatientTypeName;
        },
        placeholder: "Select VIP Patient Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                vip_patient_type_id = "";
            }
            else {
                vip_patient_type_id = $("#lookup_v_patient_type").dxLookup("instance").option('value');
                $('#hf_v_patient_type_id').val(vip_patient_type_id);
            }
            $('#hf_v_patient_type_id').val(vip_patient_type_id);
        }

    });
    if ($("#hf_v_patient_type_id").val() != null || $("#hf_v_patient_type_id").val() != "") {
        $("#lookup_v_patient_type").dxLookup('instance').option('value', $("#hf_v_patient_type_id").val());
    }
    DoLog("--> Load VIP patient type :: End");
}

var title_id = "";
function Load_Title() {
    DoLog("<-- Load Title :: Start");
    var result = [
        {
            "TitleID": "Mr.",
            "Title": "Mr."
        },
        {
            "TitleID": "Ms.",
            "Title": "Ms."
        },
        {
            "TitleID": "Mrs.",
            "Title": "Mrs."
        }
    ];

    $("#lookup_title").dxLookup({
        items: result,
        showClearButton: false,
        showCancelButton: false,
        closeOnOutsideClick: true,
        showPopupTitle: false,

        valueExpr: 'TitleID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Title;
        },
        placeholder: "Title",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                title_id = "";
            }
            else {
                title_id = $("#lookup_title").dxLookup("instance").option('value');
                $('#hf_title_id').val(title_id);
            }
            $('#hf_title_id').val(title_id);
        }

    });
    if ($("#hf_title_id").val() != null || $("#hf_title_id").val() != "") {
        $("#lookup_title").dxLookup('instance').option('value', $("#hf_title_id").val());
    }
    DoLog("--> Load Title :: End");
}

var blood_gp_id = "";
function Load_BloodGP() {
    DoLog("<-- Load Blood Group :: Start");
    var result = [
        {
            "BloodGPID": "A-",
            "BloodGPName": "A-"
        },
        {
            "BloodGPID": "A+",
            "BloodGPName": "A+"
        },
        {
            "BloodGPID": "B-",
            "BloodGPName": "B-"
        },
        {
            "BloodGPID": "B+",
            "BloodGPName": "B+"
        },
        {
            "BloodGPID": "AB-",
            "BloodGPName": "AB-"

        },
        {
            "BloodGPID": "AB+",
            "BloodGPName": "AB+"
        },
        {
            "BloodGPID": "O",
            "BloodGPName": "O"
        }
    ];

    $("#lookup_blood_gp").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'BloodGPID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.BloodGPName;
        },
        placeholder: "Select Blood Group",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                blood_gp_id = "";
            }
            else {
                blood_gp_id = $("#lookup_blood_gp").dxLookup("instance").option('value');
                $('#hf_blood_gp_id').val(blood_gp_id);
            }
            $('#hf_blood_gp_id').val(blood_gp_id);
        }

    });
    if ($("#hf_blood_gp_id").val() != null || $("#hf_blood_gp_id").val() != "") {
        $("#lookup_blood_gp").dxLookup('instance').option('value', $("#hf_blood_gp_id").val());
    }
    DoLog("--> Load Blood Group :: End");
}

var nationality_id = "";
function Load_Nationality() {
    DoLog("<-- Load Nationality :: Start");
    var result = [
        {
            "NationalityID": "MYANMAR",
            "NationalityName": "MYANMAR"
        },
        {
            "NationalityID": "ENGLISH",
            "NationalityName": "ENGLISH"
        }
    ];

    $("#lookup_nationality").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'NationalityID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.NationalityName;
        },
        placeholder: "Select Nationality",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                nationality_id = "";
            }
            else {
                nationality_id = $("#lookup_nationality").dxLookup("instance").option('value');
                $('#hf_nationality_id').val(nationality_id);
            }
            $('#hf_nationality_id').val(nationality_id);
        }

    });
    if ($("#hf_nationality_id").val() != null || $("#hf_nationality_id").val() != "") {
        $("#lookup_nationality").dxLookup('instance').option('value', $("#hf_nationality_id").val());
    }
    DoLog("--> Load Nationality :: End");
}

var pre_lan_id = "";
function Load_PreferLanguage() {
    DoLog("<-- Load Prefer Language :: Start");
    var result = [
        {
            "PreferLanID": "MYANMAR",
            "PreferLanguage": "MYANMAR"
        },
        {
            "PreferLanID": "ENGLISH",
            "PreferLanguage": "ENGLISH"
        }
    ];

    $("#lookup_pre_lan").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'PreferLanID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.PreferLanguage;
        },
        placeholder: "Select Prefer Language",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                pre_lan_id = "";
            }
            else {
                pre_lan_id = $("#lookup_pre_lan").dxLookup("instance").option('value');
                $('#hf_pre_lan_id').val(pre_lan_id);
            }
            $('#hf_pre_lan_id').val(pre_lan_id);
        }

    });
    if ($("#hf_pre_lan_id").val() != null || $("#hf_pre_lan_id").val() != "") {
        $("#lookup_pre_lan").dxLookup('instance').option('value', $("#hf_pre_lan_id").val());
    }
    DoLog("--> Load Prefer Language :: End");
}

var patient_type_id = "";
function Load_PatientType() {
    DoLog("<-- Load Patient Type :: Start");
    var result = [
        {
            "PatientTypeID": "Local Self - Pay",
            "PatientType": "Local Self - Pay"
        },
        {
            "PatientTypeID": "Local Insurance",
            "PatientType": "Local Insurance"
        },
        {
            "PatientTypeID": " Foreigner Self Pay",
            "PatientType": " Foreigner Self Pay"
        },
        {
            "PatientTypeID": " Foreigner Insurance",
            "PatientType": "Foreigner Insurance"
        }
    ];

    $("#lookup_patient_type").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'PatientTypeID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.PatientType;
        },
        placeholder: "Select Patient Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                patient_type_id = "";
            }
            else {
                patient_type_id = $("#lookup_patient_type").dxLookup("instance").option('value');
                $('#hf_patient_type_id').val(patient_type_id);
            }
            $('#hf_patient_type_id').val(patient_type_id);
        }

    });
    if ($("#hf_patient_type_id").val() != null || $("#hf_patient_type_id").val() != "") {
        $("#lookup_patient_type").dxLookup('instance').option('value', $("#hf_patient_type_id").val());
    }
    DoLog("--> Load Patient Type :: End");
}

var religion_id = "";
function Load_Religion() {
    DoLog("<-- Load Religion :: Start");
    var result = [
        {
            "ReligionID": "Buddihism",
            "Religion": "Buddihism"
        },
        {
            "ReligionID": "Chirstian",
            "Religion": "Chirstian"
        }
    ];

    $("#lookup_religion").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'ReligionID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Religion;
        },
        placeholder: "Select Religion",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                religion_id = "";
            }
            else {
                religion_id = $("#lookup_religion").dxLookup("instance").option('value');
                $('#hf_religion_id').val(religion_id);
            }
            $('#hf_religion_id').val(religion_id);
        }

    });
    if ($("#hf_religion_id").val() != null || $("#hf_religion_id").val() != "") {
        $("#lookup_religion").dxLookup('instance').option('value', $("#hf_religion_id").val());
    }
    DoLog("--> Load Religion :: End");
}

var occupation_id = "";
function Load_Occupation() {
    DoLog("<-- Load Occupation :: Start");
    var result = [
        {
            "OccupationID": "Web Developer",
            "Occupation": "Web Developer"
        },
        {
            "OccupationID": "Mobile Developer",
            "Occupation": "Mobile Developer"
        }
    ];

    $("#lookup_occupation").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'OccupationID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Occupation;
        },
        placeholder: "Select Occupation",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                occupation_id = "";
            }
            else {
                occupation_id = $("#lookup_occupation").dxLookup("instance").option('value');
                $('#hf_occupation_id').val(occupation_id);
            }
            $('#hf_occupation_id').val(occupation_id);
        }

    });
    if ($("#hf_occupation_id").val() != null || $("#hf_occupation_id").val() != "") {
        $("#lookup_occupation").dxLookup('instance').option('value', $("#hf_occupation_id").val());
    }
    DoLog("--> Load Occupation :: End");
}

var rec_new_id = "";
function Load_RecHopNews() {
    DoLog("<-- Load Receive New :: Start");
    var result = [
        {
            "NewsID": "Email",
            "New": "Email"
        },
        {
            "NewsID": "SMS",
            "New": "SMS"
        },
        {
            "NewsID": "Both Email & SMS",
            "New": "Both Email & SMS"
        }
    ];

    $("#lookup_rec_new").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'NewsID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.New;
        },
        placeholder: "Select New",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                rec_new_id = "";
            }
            else {
                rec_new_id = $("#lookup_rec_new").dxLookup("instance").option('value');
                $('#hf_rec_new_id').val(rec_new_id);
            }
            $('#hf_rec_new_id').val(rec_new_id);
        }

    });
    if ($("#hf_rec_new_id").val() != null || $("#hf_rec_new_id").val() != "") {
        $("#lookup_rec_new").dxLookup('instance').option('value', $("#hf_rec_new_id").val());
    }
    DoLog("--> Load Receive New :: End");
}

var status_id = "";
function Load_Status() {
    DoLog("<-- Load status :: Start");
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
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
    DoLog("--> Load status :: End");
}

var reg_by_id = "";
function Load_User_List() {
    DoLog("<-- Load User List :: Start");
    //$("#div_reg_by_control_popup").dxPopover({
    //    target: "#lbl_reg_by",
    //    showEvent: "dxclick",
    //    position: "top",
    //    showTitle: true,
    //    title: "Tools",
    //    shading: true,
    //    shadingColor: "rgba(0, 0, 0, 0.2)"
    //});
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
                $("#lookup_reg_by").dxLookup({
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
                            reg_by_id = get_current_user_id();
                        }
                        else {
                            reg_by_id = $("#lookup_reg_by").dxLookup("instance").option('value');
                            $('#hf_reg_by_id').val(reg_by_id);
                        }
                        $('#hf_reg_by_id').val(reg_by_id);
                    }

                });
                if ($("#hf_reg_by_id").val() != null || $("#hf_reg_by_id").val() != "") {
                    $("#lookup_reg_by").dxLookup('instance').option('value', $("#hf_reg_by_id").val());
                }

            }
            DoLog("--> Load User List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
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
//End regon Creating  Comboboxes (Devexpress Look up) Using Web API Data

/* function Name -SavePatientDetail ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Save Pateint record when Click Save Button 
   Parameters :patient Data
    Return     :Sussess Message and Patient ID  */
function SavePatientDetail() {
    DoLog("<-- Save Patient :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/SavePatientDetail",
        data: "{ " +
            "'patient_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'patient_no':'" + $("#tb_no").val() + "' " +
            ",'mrd_type':'" + $("#hf_type_mrd_id").val() + "' " +
            ",'f_name':'" + esc_quot($('#tb_f_name').val()) + "' " +
            ",'m_name':'" + esc_quot($("#tb_m_name").val()) + "' " +
            ",'l_name':'" + esc_quot($("#tb_l_name").val()) + "' " +
            ",'guardian':'" + esc_quot($("#tb_guardian").val()) + "' " +
            ",'gender':'" + gender_id + "' " +
            ",'DOB':'" + $("#chk_dob_approxi").is(":checked") + "' " +
            ",'IsDOBapproxi':'" + $("#chk_dob_approxi").is(":checked") + "' " +
            ",'buddish_date':'" + $("#chk_bud_date").is(":checked") + "' " +
            ",'dob_dd':'" + $("#tb_day").val() + "' " +
            ",'dob_mm':'" + $("#tb_month").val() + "' " +
            ",'dob_yyyy':'" + $("#tb_year").val() + "' " +
            ",'IsVip':'" + $("#chk_vip").is(":checked") + "' " +
            ",'vip_patient_type':'" + vip_patient_type_id + "' " +
            ",'IsAnony':'" + $("#chk_anonymous").is(":checked") + "' " +
            ",'title':'" + title_id + "' " +
            ",'blood':'" + blood_gp_id + "' " +
            ",'nation':'" + nationality_id + "' " +
            ",'language':'" + pre_lan_id + "' " +
            ",'IsInter_req':'" + $("#chk_inrerpreter_req").is(":checked") + "' " +
            ",'occupation':'" + occupation_id + "' " +
            ",'patientType':'" + patient_type_id + "' " +
            ",'religion':'" + religion_id + "' " +
            ",'addressNo':'" + $("#tb_address_no").val() + "' " +
            ",'building':'" + $("#tb_building").val() + "' " +
            ",'lane':'" + $("#tb_lane").val() + "' " +
            ",'road':'" + $("#tb_road").val() + "' " +
            ",'area':'" + $("#tb_area").val() + "' " +
            ",'township':'" + $("#tb_town").val() + "' " +
            ",'district':'" + $("#tb_district").val() + "' " +
            ",'district_edit':'" + $("#chk_distirct").is(":checked") + "' " +
            ",'state':'" + $("#tb_state").val() + "' " +
            ",'country':'" + $("#tb_country").val() + "' " +
            ",'c_code':'" + $("#tb_c_code").val() + "' " +
            ",'residential_ph':'" + $("#tb_residential_ph").val() + "' " +
            ",'phone':'" + $("#tb_phone").val() + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +
            ",'receive_new':'" + rec_new_id + "' " +
            ",'national_id':'" + $("#tb_nationalID").val() + "' " +
            ",'active_from':'" + from_date + "' " +
            ",'active_to':'" + to_date + "' " +
            ",'reg_on':'" + reg_date + "' " +
            ",'reg_by':'" + reg_by_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val()  + "' " +
            ",'reg_status':'" + status_id + "' " +
            ",'insurance_id':'" + $("#hf_insurance_id").val() + "' " +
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
                // GetPatientDetail(data.d.toString().split('~')[1]);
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
            }
            DoLog("--> Save Patient :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    $("#panel_list_background").loading('stop');
}

//#endregion

/* function Name -LoadNew ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:All text box ,Date box,Commbo box clean 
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

    $("#tab_detail_header").html('Create New Patient');
    $("#tb_id").val("");

    $("#hf_type_mrd_id").val("OutPatient");
    $("#hf_v_patient_type_id").val("");
    $('#chk_vip').prop('checked', false);
    $("#hf_title_id").val("");
    $('#chk_anonymous').prop('checked', false);
    $("#tb_f_name").val("");
    $("#tb_m_name").val("");
    $("#tb_l_name").val("");
    $("#tb_guardian").val("");
    $("#tb_no").val("");
    $("#hf_gender_id").val("Male");;
    $("#hf_occupation_id").val("");
    $(".btn_go").css("display","none");

    $("#dtp_dateOfBirth").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#dtp_active_from").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#dtp_active_to").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });

    lookup_insurance();
    $("#hf_insurance_id").val("");
    $('#lookup_insurance').dxTextBox("instance").option('value', "");


    $('#chk_bud_date').prop('checked', false);
    $('#chk_dob_approxi').prop('checked', false);
    $('#chk_inrerpreter_req').prop('checked', false);
    $('#chk_distirct').prop('checked', false);
    BindPaientID($("#tb_id").val());
    BindPaientOtherName($("#tb_id").val());
    $("#tb_year").val("");
    $("#tb_month").val("");
    $("#tb_day").val("");

    $("#hf_blood_gp_id").val("");

    $("#hf_nationality_id").val("");

    $("#hf_pre_lan_id").val("");

    $("#hf_patient_type_id").val("Local Self - Pay");
    $("#hf_type_mrd_id").val("OutPatient");
    $("#hf_religion_id").val("");

    $("#hf_rec_new_id").val("");
    Load_MRDType();

    $("#hf_location_id").val("");
    $('#lookup_location').dxTextBox("instance").option('value', "");
    Load_PatientType();
   
    $("#hf_reg_by_id").val(get_current_user_id());

    $("#hf_status_id").val("New");


    $("#tb_building").val("");
    $("#tb_address_no").val("");
    $("#tb_lane").val("");
    $("#tb_road").val("");
    $("#tb_area").val("");
    $("#tb_town").val("");
    $("#tb_district").val("");
    $("#tb_state").val("");
    $("#tb_country").val("");
    $("#tb_c_code").val("");
    $("#tb_residential_ph").val("");
    $("#tb_phone").val("");
    $("#tb_email").val("");
    $("#tb_nationalID").val("");

    $("#tb_reg_by").val("");
    $("#dtp_reg_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });



    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_name").focus();

    //new_Attachment();
    //AttachmentRefresh();
    window.history.replaceState({}, document.title, "patient_detail");
    DoLog("-->Load New :: End");
}
//#endregion

function SelectVIPType() {
    if ($('#chk_vip').is(":checked"))
        $("#lookup_v_patient_type").css('display', 'block');
    else
        $("#lookup_v_patient_type").css('display', 'none');
}

//#region Delete
/* function Name -DeleteRecordConfirmation ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Delete Patient Record 
     Parameters :patient_id,user_id,Request_id
    Return     :Delete Message and Clean All Form Data (By Calling Load New)  */
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeletePatientDetail");
}
function DeletePatientDetail() {
    DoLog("<-- Delete Patient :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/DeletePatientDetail",
        data: "{ " +
            "'patient_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
            
                LoadNew();
                ShowSuccessMessage("Deleted.");

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Patient :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    $("#panel_list_background").loading('stop');

}

//#endregion

//#region Load Record
/* function Name -GetPatientDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Patient record Form Web API and Show in All Form Items 
     Parameters :id (patient_id)
  */
var src = "";
function GetPatientDetail(id) {
    DoLog("<-- Get Patient Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/GetPatientDetail",
        data: "{ " +
            "'patient_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $(".btn_go").css("display", "block");
                $("#tb_id").val(data.d["PatientID"]);
                Patient = data.d["PatientID"];
                $("#tab_detail_header").html(data.d["tb_f_name"]);

                $("#hf_type_mrd_id").val(data.d["MRDType"]);
                Load_MRDType();
                $("#hf_v_patient_type_id").val(data.d["VIPPatientType"]);
                Load_VipPatientType();

                if (data.d['IsVIP'] == true)
                    $("#chk_vip").prop("checked", true);
                else
                    $("#chk_vip").prop("checked", false);

                if (data.d['IsAnonymous'] == true)
                    $("#chk_anonymous").prop("checked", true);
                else
                    $("#chk_anonymous").prop("checked", false);

                if (data.d['IsDOBApproximate'] == true)
                    $("#chk_dob_approxi").prop("checked", true);
                else
                    $("#chk_dob_approxi").prop("checked", false);

                $("#hf_title_id").val(data.d["Tilte"]);
                Load_Title();

                if (data.d['BuddhistDate'] == true)
                    $("#chk_bud_date").prop("checked", true);
                else
                    $("#chk_bud_date").prop("checked", false);

                if (data.d['InterpreterRequired'] == true)
                    $("#chk_inrerpreter_req").prop("checked", true);
                else
                    $("#chk_inrerpreter_req").prop("checked", false);

                if (data.d['DistrictEdit'] == true)
                    $("#chk_distirct").prop("checked", true);
                else
                    $("#chk_distirct").prop("checked", false);


                $("#tb_f_name").val(data.d["FirstName"]);
                $("#tb_no").val(data.d["PatientNo"]);
                $("#tb_m_name").val(data.d["MiddleName"]);
                $("#tb_l_name").val(data.d["LastName"]);
                $("#tb_guardian").val(data.d["Guardian"]);
                $("#hf_gender_id").val(data.d["Gender"]);
                Load_Gender();
                $("#hf_blood_gp_id").val(data.d["BloodGroup"]);
                Load_BloodGP();

                $("#hf_nationality_id").val(data.d["Nationality"]);
                Load_Nationality();

                $("#hf_rec_new_id").val(data.d["ReceivedHostpitalNews"]);
                Load_RecHopNews();

                $("#hf_pre_lan_id").val(data.d["PreferredLanguage"]);
                Load_PreferLanguage();

                $("#hf_occupation_id").val(data.d["Occupation"]);
                Load_Occupation();

                $("#hf_patient_type_id").val(data.d["PatientType"]);
                Load_PatientType();

                $("#hf_religion_id").val(data.d["Religion"]);
                Load_Religion();

                //var dob_date = new Date(JsonDateToFormat(data.d["DateOfBirth"]));
                //if (data.d["DateOfBirth"] == null) {
                //    $("#dtp_dateOfBirth").dxDateBox({
                //        type: "date",
                //        showClearButton: true,
                //        value: new Date()
                //    });
                //}
                //else {
                //    $("#dtp_dateOfBirth").dxDateBox({
                //        type: "date",
                //        showClearButton: true,
                //        value: dob_date
                //    });
                //}

                var from_date = new Date(JsonDateToFormat(data.d["AciveFrom"]));
                if (data.d["AciveFrom"] == null) {
                    $("#dtp_active_from").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_active_from").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: from_date
                    });
                }

                var to_date = new Date(JsonDateToFormat(data.d["ActiveTo"]));
                if (data.d["ActiveTo"] == null) {
                    $("#dtp_active_to").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_active_to").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: to_date
                    });
                }

                var reg_date = new Date(JsonDateToFormat(data.d["RegistrationOn"]));
                if (data.d["RegistrationOn"] == null) {
                    $("#dtp_reg_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_reg_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: reg_date
                    });
                }

                lookup_insurance();
                $("#hf_insurance_id").val(data.d["InsuranceID"]);
                $('#lookup_insurance').dxTextBox("instance").option('value', data.d["InsuranceName"]);

                $("#tb_day").val(data.d["DOB_DD"]);
                $("#tb_month").val(data.d["DOB_MM"]);
                $("#tb_year").val(data.d["DOB_YYYY"]);
                $("#tb_address_no").val(data.d["AddressNo"]);
                $("#tb_building").val(data.d["Building"]);
                $("#tb_lane").val(data.d["Lane"]);
                $("#tb_road").val(data.d["Road"]);
                $("#tb_area").val(data.d["Area"]);
                $("#tb_town").val(data.d["City"]);
                $("#tb_district").val(data.d["District"]);
                $("#tb_state").val(data.d["State"]);
                $("#tb_country").val(data.d["Country"]);
                $("#tb_c_code").val(data.d["ZipCode"]);
                $("#tb_residential_ph").val(data.d["ResidentailPhone"]);
                $("#tb_phone").val(data.d["MobileNo"]);
                $("#tb_email").val(data.d["Email"]);
                $("#tb_nationalID").val(data.d["NationalID"]);
                BindPaientID($("#tb_id").val());
                BindPaientOtherName($("#tb_id").val());
                $("#hf_reg_by_id").val(data.d["RegisterBy"]);
                Load_User_List();

                $("#hf_status_id").val(data.d["RegisterationStatus"]);
                Load_Status();

                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxTextBox("instance").option('value', data.d["LocationName"]);

                visit = data.d["VisitID"];
                Patient = data.d["PatientID"];
                Vital = data.d["VitalSignID"];
                Order = data.d["OrderID"];
                Invoice = data.d["InvoiceID"];
                if (data.d["ProfileURL"] == null || data.d["ProfileURL"] == "") {
                    src = '/PortalAdministration/img/free patient.jpg';
                    $("#results").attr("src", src);
                }
                else {
                    src = baseUrl() + "Modules/EMR/img/" + data.d["ProfileURL"];
                    $("#results").attr("src", src + ".jpg");
                    $('#remove_photo').css('display', 'block');
                }


                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                request_attachment_id = data.d["PatientID"];
                request_attachment_type = "erm_patient";
                Load_Attachment();
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $("#panel_list_background").loading('stop');
            DoLog("--> Get Patient Detail :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

/* function GoPatientDetail(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the Patient Detail page 
  */
function GoPatientDetail() {
    window.open('patient_detail?id=', '_blank');
}
checkedSinglePage();
/* function UrlClose()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the patient list page when Click Close
 
  */
function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/patient_list');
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

    window.open('location_detail');
}
/* function GoUserDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the User Detail  page when Click pop up form of User Look up

  */
function GoUserDetail() {

    window.open('userdetail');
}
//#region Single Search
/* function do_single_search()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To search the Patient Detail when Click Search Button right Slider Bar
   Parameters :Search Text (from Silder Bar Text Box ) and Request ID
  */
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_PatientDetail.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetPatientDetail(data.d.toString().split('~')[1]);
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
//endregion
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

//Region PaientID
/* Description When This is the PatientID Child Page of Patient 
  */
/* function BindPaientID(paient_id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get the List of Patient ID According to Selected Patient  from Web API
    Parameters : Patient id 
    Return     : List of PatientID record and Call Binding Function  
  */
function BindPaientID(paient_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_ID.asmx/GetAllPatientIDDataJSONbyPatientID",
        data: "{ " +
            "'visit_id':'" + paient_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_patientID_table(data.d);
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

/* regon Creating  ID_Type Comboboxes (Devexpress Look up) Using Web API Data
  */
var result_IDType = [
    {
        "IDtype": "Passport No",
        "IDtypeName": "Passport No"
    },
    {
        "IDtype": "Student ID",
        "IDtypeName": "Student ID"
    },
    {
        "IDtype": "Driver licence",
        "IDtypeName": "Driver licence"
    },
    {
        "IDtype": "Others",
        "IDtypeName": "Others"
    }
];
/* Choosing PatientID columns in Table 
  */
var Columns_Patient = [];
function Build_PatientColumnHeader() {
    Columns_Patient = [

        {
            dataField: "IDNo",
            caption: "ID No",
            allowHeaderFiltering: false,
            validationRules: [{ type: "required" }],
        },

        {
            dataField: "IDtype",
            caption: "ID type",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: result_IDType,
                displayExpr: "IDtypeName",
                valueExpr: "IDtype"
            },
            validationRules: [{ type: "required" }],
        },
        {
            dataField: "ActiveFrom",
            caption: "Active From",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',


        },

        {
            dataField: "ActiveTo",
            caption: "Active To",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',

        },
    ];
}
/*function AddPatient()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Open The Edit From of PatientID Table when add new icon Click
  */
function AddPatient() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Patient First. ");
    }
    else {
        var detailGrid = $("#gv_patient_ID").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
/* function rebuild_patientID_table(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the PatientID List to Devexpress Table
    Parameters : PatientID List Json Format String
    Return     : Table of patientID  List
  */
function rebuild_patientID_table(data) {
    Build_PatientColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.patient_ID_Count').html(result.length);
    var dataGrid = $("#gv_patient_ID").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "PatientIdentifierID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Patient Identifier List",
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
        columns: Columns_Patient,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.ActiveFrom = new Date();
            e.data.ActiveTo = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SavePatientID('', e.data["IDNo"], e.data["IDtype"], e.data["ActiveFrom"], e.data["ActiveTo"]);
        },
        onRowUpdating: function (e) {

            var IDNo = e.oldData["IDNo"]; if (e.newData["IDNo"] != null) IDNo = e.newData["IDNo"];
            var ActiveFrom = e.oldData["ActiveFrom"]; if (e.newData["ActiveFrom"] != null) ActiveFrom = e.newData["ActiveFrom"];
            var IDtype = e.oldData["IDtype"]; if (e.newData["IDtype"] != null) IDtype = e.newData["IDtype"];
            var ActiveTo = e.oldData["ActiveTo"]; if (e.newData["ActiveTo"] != null) ActiveTo = e.newData["ActiveTo"];
            SavePatientID(e.oldData["PatientIdentifierID"], IDNo, IDtype, ActiveFrom, ActiveTo);
        },
        onRowRemoved: function (e) {
            DeletePatientID(e.data.PatientIdentifierID);
        },
        onEditorPreparing: function (e) {
            if (e.parentType == "dataRow" && e.dataField === 'IDNo') {
                e.editorOptions.maxLength = 30;
            }
            else if (e.parentType == "dataRow" && e.dataField === 'IDNo') {
                e.editorOptions.maxLength = 30;
            }
        }, 

    }).dxDataGrid("instance");

}
/* function SavePatientID(patientID_id, no, type, from, to)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: Save PatientID record  when Save Button in PatientID Edit From  is Clicked
    Parameters : parent Patient ID,PatientID_No and Type ,Active From and To Date
    Return     : Success Message and PatientID_id
  */
function SavePatientID(patientID_id, no, type, from, to) {
    DoLog("<-- Save Patient ID :: Start");

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_ID.asmx/SavePatientID",
        data: "{ " +
            "'patient_ID_id':'" + patientID_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'patient_id':'" + $("#tb_id").val() + "' " +
            ",'id_no':'" + no + "' " +
            ",'id_type':'" + type + "' " +
            ",'active_from':'" + ConvertDateTime(from).split(' ')[0] + "' " +
            ",'active_to':'" + ConvertDateTime(to).split(' ')[0] + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                BindPaientID($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Patient ID :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/* function DeletePatientID(patientID_id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: Delete selected PatientID record  when Delete Button in PatientID Edit From  is Clicked
    Parameters : patientID_id,user_id and request_id
    Return     : Delete Message 
  */
function DeletePatientID(patientID_id) {
    DoLog("<-- Delete Patient ID :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_ID.asmx/DeletePatientID",
        data: "{ " +
            "'patient_id':'" + patientID_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Patient ID.");

                BindPaientID($("#tb_id").val(), ($("#tb_id").val()));


            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Patient ID :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion



//Region PaientOtherName
/* Description When This is the PaientOtherName Child Page of Patient
  */
/* function BindPaientOtherName(paient_id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To get the List of Patient OtherName According to Selected Patient  from Web API
    Parameters : Patient id
    Return     : List of PatientID record and Call Binding Function
  */
function BindPaientOtherName(paient_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_OtherName.asmx/GetAllPatientOtherNameDataJSONbyPatientID",
        data: "{ " +
            "'patient_id':'" + paient_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_patient_OtherName_table(data.d);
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
//region to Create Look up for Other Name Title
var result_Title = [
    {
        "Title": "Mr.",
        "TitleName": "Mr."
    },
    {
        "Title": "Ms.",
        "TitleName": "Ms."
    },
    {
        "Title": "Mrs.",
        "TitleName": "Mrs."
    }   
];
//end region
//region To Choose Patient Other Name Columns to show in table
var Columns_Patient_Name = [];
function Build_PatientOtherNameColumnHeader() {
    Columns_Patient_Name = [

        {
            dataField: "AliasType",
            caption: "AliasType",
            allowHeaderFiltering: false,
            validationRules: [{ type: "required" }],


        },
        {
            dataField: "Title",
            caption: "Title",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: result_Title,
                displayExpr: "TitleName",
                valueExpr: "Title"
            },
            validationRules: [{ type: "required" }],
        },
        {
            dataField: "FirstName",
            caption: "FirstName",
            allowHeaderFiltering: false,
            validationRules: [{ type: "required" }],
        },
        {
            dataField: "MiddleName",
            caption: "MiddleName",
            allowHeaderFiltering: false,


        },

        {
            dataField: "LastName",
            caption: "LastName",
            allowHeaderFiltering: false,

        },
    ];
}
//end region 
/*function AddPatient()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Open The Edit From of Patient Other Name Table when add new icon Click
  */
function AddPatientOtherName() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Patient First. ");
    }
    else {
        var detailGrid = $("#gv_patientOtherName").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
/* function rebuild_patient_OtherName_table(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Patient Other Name List to Devexpress Table /This function is call from BindPaientOtherName function
    Parameters : PatientOther Name List Json Format String
    Return     : Table of patientOther Name  List
  */
function rebuild_patient_OtherName_table(data) {
    Build_PatientOtherNameColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.patientOtherNameCount').html(result.length);
    var dataGrid = $("#gv_patientOtherName").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "PatientOtherNameID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Patient Other Name List",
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
        columns: Columns_Patient_Name,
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
            SavePatientOtherName('', e.data["AliasType"], e.data["FirstName"], e.data["MiddleName"], e.data["LastName"], e.data["Title"]);
        },
        onRowUpdating: function (e) {

            var AliasType = e.oldData["AliasType"]; if (e.newData["AliasType"] != null) AliasType = e.newData["AliasType"];
            var FirstName = e.oldData["FirstName"]; if (e.newData["FirstName"] != null) FirstName = e.newData["FirstName"];
            var MiddleName = e.oldData["MiddleName"]; if (e.newData["MiddleName"] != null) MiddleName = e.newData["MiddleName"];
            var LastName = e.oldData["LastName"]; if (e.newData["LastName"] != null) LastName = e.newData["LastName"];
            var Title = e.oldData["Title"]; if (e.newData["Title"] != null) Title = e.newData["Title"];
            SavePatientOtherName(e.oldData["PatientOtherNameID"], AliasType, FirstName, MiddleName, LastName, Title);
        },
        onRowRemoved: function (e) {
            DeleteOtherName(e.data.PatientOtherNameID);
        },
        onEditorPreparing: function (e) {
            if (e.parentType == "dataRow" && e.dataField === 'AliasType') {
                e.editorOptions.maxLength = 20;
            }
            else if (e.parentType == "dataRow" && e.dataField === 'FirstName') {
                e.editorOptions.maxLength = 10;
            }
            else if (e.parentType == "dataRow" && e.dataField === 'MiddleName') {
                e.editorOptions.maxLength = 10;
            }
            else if (e.parentType == "dataRow" && e.dataField === 'LastName') {
                e.editorOptions.maxLength = 10;
            }
        }, 

    }).dxDataGrid("instance");

}
/* function SavePatientOtherName(patientID_id, no, type, from, to)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: Save PatientOther Name record  when Save Button in PatientOther Name Edit From  is Clicked
    Parameters : parent Patient ID,Patient  Alias type ,first Name,Middle Name,Last Name and Title of 
    Return     : Success Message and PatientOtherName_id
  */
function SavePatientOtherName(patientOtherName_id, aliastype, f_name, m_name, l_name, title) {
    DoLog("<-- Save Patient Other Name :: Start");

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_OtherName.asmx/SavePatientOtherName",
        data: "{ " +
            "'patient_otherName_id':'" + patientOtherName_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'patient_id':'" + $("#tb_id").val() + "' " +
            ",'aliastype':'" + aliastype + "' " +
            ",'f_name':'" + f_name + "' " +
            ",'m_name':'" + m_name + "' " +
            ",'l_name':'" + l_name + "' " +
            ",'title':'" + title + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                BindPaientOtherName($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Patient Other Name :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/* function DeleteOtherName(patientOtherName_id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: Delete selected PatientOtherName record  when Delete Button in PatientOtherName Edit From  is Clicked 
    Parameters : patientOtherName_id,user_id and request_id
    Return     : Delete Message
  */
function DeleteOtherName(patientOtherName_id) {
    DoLog("<-- Delete Patient Other Name :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Patient_OtherName.asmx/DeletePatientOtherName",
        data: "{ " +
            "'patient_id':'" + patientOtherName_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());
                ShowSuccessMessage("Deleted Patient Other Name.");

                BindPaientOtherName($("#tb_id").val(), ($("#tb_id").val()));


            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Patient Other Name :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion
function UploadAttachment() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please firstly , click Save buttom.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "erm_patient";
        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=erm_patient');
    }

}
//shortcut
function KeyBoardSaveEvent() {
    SavePatientDetail();
}

function KeyBoardRefreshEvent() {
    GetPatientDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

//#START:: Search Insurance Panel

//Creating  look up box 
function lookup_insurance() {
    $("#lookup_insurance").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Insurance",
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
                    search_insurance();
                    $('#insurance_grid').css('display', 'block');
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
                    search_insurance_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_insurance() {
    current_search_insurance_text_control = "lookup_insurance"; //Search engine change
    var popup_insurance_search = $("#popup_insurance_search").dxPopup("instance");
    popup_insurance_search.show();
}
//Clear Value
function search_insurance_clear_value() {
    if (current_search_insurance_text_control == "lookup_insurance") {

        $("#hf_insurance_id").val("");
        $('#lookup_insurance').dxTextBox("instance").option('value', "");

        BindTable_Insurance_SearchList("[]");
    }
    var popup_insurance_search = $("#popup_insurance_search").dxPopup("instance");
    popup_insurance_search.hide();
}
//New Insurance
function search_insurance_new() {
    GotoPageNewTab("portal/insurance_detail");
}


var tb_insurance_search_text;
var popup_insurance_search;
var current_search_insurance_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_insurance_search_text = $("#tb_insurance_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type insurance .",
        onEnterKey: function (data) {
            Load_search_Insurance_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_insurance_search = $("#popup_insurance_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the Insurance",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Insurance_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_insurance_search_text.option('value', '');
                tb_insurance_search_text.focus();
                Load_search_Insurance_List();

            },
        })
});

/* function Load_search_Insurance_List()
   Author1: Systematic
   Author2: Lwin Ko Ko Htun
   Date:    9/9 /2020
   Description: get Patient List fromSearchAllPatientDetailJSON web API and bind advence search list table calling BindTable_insurance_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_Insurance_List() {
    DoLog("<-- Search Insurance :: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Insurance.asmx/SearchAllInsuranceDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_insurance_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Insurance_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background3").dxLoadPanel("hide");
            DoLog("--> Search Insurance :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Insurance Data
  */
var Columns_Insurance = [];
function Build_ColumnHeader_insurance_search() {
    Columns_Insurance = [

        {
            dataField: "InsuranceCode",
            caption: "Insurance Code",
            cssClass: 'cls',
            allowHeaderFiltering: false,
        },
        {
            dataField: "InsuranceName",
            caption: "Insurance Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ContactPerson",
            caption: "Contact Person ",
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
/* function BindTable_Insurance_SearchList(data)
   Author1: Systematic
   Author2: Lwin Ko Ko Htun
   Date:    9/9 /2020
   Description: To bind the Insurance List to Devexpress Table /This function is call from Load_search_insurance_List function
    Parameters : Patient List Json Format String
    Return     : Table of patient List
  */
function BindTable_Insurance_SearchList(data) {
    Build_ColumnHeader_insurance_search();

    var dataGrid = $("#gridContainer_InsuranceSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "InsuranceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Insurance Name List",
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
                column: "InsuranceName",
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
        columns: Columns_Insurance,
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
                var popup_insurance_search = $("#popup_insurance_search").dxPopup("instance");
                popup_insurance_search.hide();
                if (current_search_insurance_text_control == "lookup_insurance") {
                    $("#hf_insurance_id").val(data.InsuranceID);
                    $('#lookup_insurance').dxTextBox("instance").option('value', data.InsuranceName);


                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}


//#END:: Search Insurance Panel


function GoPage(page) {
    switch (page) {
        case 'Visit':
            if (visit == "") {
                ShowConfirmation("Please create new visit first?", "GoVisitDetail");
            }
            else {
                window.open('visit_detail?id=' + visit);
            }
            break;
        case 'Patient':

            break;
        case 'Vital':
            if (Vital == "") {
                ShowConfirmation("Are you sure you want to create new Vital Sign?", "NewVitalSign", "");
            }
            else
                window.open('vitalSign_detail?id=' + Vital);
            break;
        case 'Medical':
            if (visit == "") {
                ShowConfirmation("Please create new visit first?", "GoVisitDetail");
            }
            else
                window.open('visitRecord_detail?id=' + $('#tb_id').val());
            break;
        case 'Order':
            if (Order == "") {
                ShowConfirmation("Are you sure you want to create new Order?", "NewOrder", "");
            }
            else
                window.open('order_detail?id=' + Order);
            break;
        case 'Invoice':
            if (Invoice == "" || Invoice == null) {
                ShowConfirmation("Are you sure you want to create new Invoice?", "NewInvoice", "");
            }
            else
                window.open('invoice_detail?id=' + Invoice);
            break;
        case 'historyReport':
            if (Patient == "" || Patient == null) {
                window.open('report_patienthistory=', '_blank');
            }
            else
                window.open('report_patienthistory?id=' + Patient);
            break;
        default:
            // code block
            break;
    }
}

function GoVisitDetail() {
    window.open('visit_detail?id=', '_blank');
}

function NewVitalSign() {
    GotoPage('Portal/vitalSign_detail');
}
function NewOrder() {
    GotoPage('Portal/order_detail');
}


function Capture() {
    DoLog("<-- Save Image :: Start");
    Webcam.snap(function (data_uri) {
        var pageUrl = '<%=ResolveUrl("pagePatientDetail.aspx")%>';
        $("#results").css("visibility", "visible");
        $("#results").attr("src", data_uri);
        $.ajax({
            url: baseUrl() + "WebServices/WebService_Image.asmx/SaveCapturedImage",
            data: "{ " +
                "'data':'" + data_uri + "' " +
                ",'patient_id':'" + $("#tb_id").val() + "' " +
                ",'RequestId':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    var popup_webcam = $("#popup_webcam").dxPopup("instance");
                    popup_webcam.hide();
                    src = data_uri;
                    $('#remove_photo').css('display', 'block');
                }
                DoLog("--> Save Image :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    });
}



var popup_webcam;
function open_webcam() {
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Patient information First ");
    else {
        var popup_webcam = $("#popup_webcam").dxPopup({
            showTitle: true,
            height: 400,
            width: 400,
            title: "Take Photo",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false

        }).dxPopup("instance");


        popup_webcam.show();
        $(function () {
            Webcam.set({
                width: 320,
                height: 240,
                mode: "save",
                swffile: '<%=ResolveUrl("../../../js/webcam.swf")%>',
                debug: function (type, status) {

                },

                onCapture: function () {
                    webcam.save(pageUrl);

                }
            });
        });
        Webcam.attach("#my_camera");
    }
}

function RemovePhotoConfirmation() {
    if (src == '/PortalAdministration/img/free patient.jpg') {
        return;
    }
    else
        ShowConfirmation("Are you sure you want to delete?", "RemoveCapturedImage");
}
function RemoveCapturedImage() {
    DoLog("<-- Remove Image :: Start");
    //Pace.start();
    $.ajax({
        url: baseUrl() + "WebServices/WebService_Image.asmx/RemoveCapturedImage",
        data: "{ " +
            "'patient_id':'" + $("#tb_id").val() + "' " +
            ",'RequestId':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                src = '/PortalAdministration/img/free patient.jpg';
                $("#results").attr("src", src);
                ShowSuccessMessage("Deleted.");
            }
            else {
                //ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Remove Image :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}


//START:: Search Location Panel
var tb_location_search_text = "";
function lookup_location() {
    $("#lookup_location").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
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
                    seach_location();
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
$(document).ready(function () {
    tb_location_search_text = $("#tb_location_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_location_search = $("#popup_location_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Location_SearchList("[]");
                Load_search_location_List();
                //$("#gridContainer_patientSearch").html('');
                //var grid = $('#gridContainer_patientSearch').dxDataGrid('instance');
                //grid.option('dataSource', []);  
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();


            },
        })
});
var current_search_location_text_control = '';
function seach_location() {
    current_search_location_text_control = "lookup_location";//Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");

    popup_location_search.show();

}
//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location") {
        $("#hf_location_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_location').dxTextBox("instance").option('value', "");
        BindTable_Location_SearchList("[]");
    }
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_location_List() {
    DoLog("<-- Search Location :: Start");
    $("#panel_list_background6").dxLoadPanel({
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


    $("#panel_list_background6").dxLoadPanel("show");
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
                BindTable_Location_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background6").dxLoadPanel("hide");
            DoLog("--> Search Location :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var ColumnLocation = [];
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [

        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "LocationCode",
            caption: "Location Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationType",
            caption: "Location Type ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];

}
var Location_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Location_SearchList(data) {
    Build_ColumnHeader_Location_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_LocationSearch").dxDataGrid({
        dataSource: result,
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
            fileName: "Location List",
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
                column: "LocationName",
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
        columns: ColumnLocation,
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
                //GoPatientDetail(data.PatientID);

                if (current_search_location_text_control == "lookup_location") {

                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxTextBox("instance").option('value', data.LocationName);

                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance");

}
function search_location_new() {
    GotoPageNewTab("portal/location_detail");
}

//END:: Search Location Panel