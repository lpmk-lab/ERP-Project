$('title').html(get_current_organization_title() + "Service Person Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_doctor').addClass('active-link');
AutoScrollToGroupMenu('menu_doctor');

$("#hf_gender_id").hide();

$("#tab-main").tabs();

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
var Speciality = "";
Load_Speciality_List();
function Load_Speciality_List() {
    DoLog("<-- Load Speciality List  :: Start");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_doctorSpeciality.asmx/GetAllSpeciality",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                Speciality = data.d;
              

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Load Speciality List  :: End");
}
var dob_date = ConvertDate(new Date());
$("#dtp_dateOfBirth").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        dob_date = ConvertDate($("#dtp_dateOfBirth").dxDateBox('instance').option('value'));
    }
});

if (GetURLData('id') != null && GetURLData('id') != "") {   
    //Load_Gender();
    GetDoctor(GetURLData('id'));   
}
else {
    Load_Gender();
    LoadNew();
}

var gender_id = "";
function Load_Gender() {
    DoLog("<-- Load Gender lookup  :: Start");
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
    DoLog("<-- Load Gender lookup  :: End");
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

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

function SaveDoctor() {
    DoLog("<--  Save Doctor  :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/SaveDoctor",
        data: "{ " +
            "'doctor_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +             
            ",'doctor_name':'" + esc_quot($('#tb_name').val()) + "' " + 
            ",'doctor_eng':'" + esc_quot($("#tb_nameEng").val()) + "' " +   
            ",'doctor_no':'" + esc_quot($("#tb_doctor_no").val()) + "' " +     
            ",'DOB':'" + dob_date+ "' " +     
            ",'contact':'" + esc_quot($("#tb_contact").val()) + "' " +     
            ",'emer_contact':'" + esc_quot($("#tb_emer_contact").val()) + "' " +     
            ",'address':'" + esc_quot($("#tb_address").val()) + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +           
            ",'title':'" + esc_quot($("#tb_title").val()) + "' " +         
            ",'speciality':'" + $("#tb_speciality").val() + "' " +
            ",'qualification':'" + $("#tb_qualifiication").val() + "' " +
            ",'gender':'" + gender_id + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
               
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_doctor_no").val(data.d.toString().split('~')[2]);
                //GetDoctor(data.d.toString().split('~')[1]);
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
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Save Doctor  :: End");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<--  Load New  :: Start");
    Pace.start();
    
    $("#tab_detail_header").html('Create New Doctor');
    $("#tb_id").val("");
    $("#tb_name").val("");
    $("#tb_doctor_no").val("");
    $("#tb_email").val("");
    $("#tb_address").val("");
    $("#tb_remark").val("");
    $("#tb_nameEng").val("");
    $("#tb_contact").val("");   
    $("#tb_emer_contact").val("");
    $("#tb_title").val("");
    $("#tb_speciality").val("");
    $("#tb_qualifiication").val("");
    $("#hf_gender_id").val("Male");
    $("#lookup_gender").dxLookup('instance').option('value', $("#hf_gender_id").val());
    $("#dtp_dateOfBirth").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    var data = "";
    rebuild_speciality_table(data);
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_name").focus();


    window.history.replaceState({}, document.title, "service_person");
    DoLog("<--  Load New  :: End");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteDoctor");
}
function DeleteDoctor() {
    DoLog("<--  Delete Doctor  :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/DeleteDoctor",
        data: "{ " +
            "'doctor_id':'" + $("#tb_id").val() + "' " +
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

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Delete Doctor  :: End");

}

//#endregion

//#region Load Record
function GetDoctor(id) {
    DoLog("<--  Get Doctor  :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/GetDoctor",
        data: "{ " +
            "'doctor_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["DoctorID"]);

                $("#tab_detail_header").html(data.d["tb_name"]);
                $("#tb_name").val(data.d["DoctorName"]);
                $("#tb_doctor_no").val(data.d["DoctorNo"]);
                $("#tb_nameEng").val(data.d["DoctorNameEnglish"]);

                var dob_date = new Date(JsonDateToFormat(data.d["DateOfBirth"]));
                if (data.d["DateOfBirth"] == null) {
                    $("#dtp_dateOfBirth").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_dateOfBirth").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: dob_date
                    });
                }
                BindSpeciality(data.d["DoctorID"]);
                $("#tb_contact").val(data.d["ContactInfo"]);            
                $("#tb_emer_contact").val(data.d["EmergencyContact"]);
                $("#tb_address").val(data.d["Address"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#tb_email").val(data.d["Email"]);
                $("#tb_title").val(data.d["Title"]);
                $("#tb_speciality").val(data.d["Speciality"]);
                $("#tb_qualifiication").val(data.d["Qualification"]);
                $("#hf_gender_id").val(data.d["Gender"]);
                Load_Gender();

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");
              
                
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Get Doctor  :: End");
}
//#endregion


function GoDoctorDetail() {
    window.open('service_person?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/service_persons');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();
    DoLog("<--  Single Search  :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetDoctor(data.d.toString().split('~')[1]);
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
    DoLog("<--  Single Search  :: End");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion
//shortcut
function KeyBoardSaveEvent() {
    SaveDoctor();
}

function KeyBoardRefreshEvent() {
    GetDoctor($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

//#region Speciality
function BindSpeciality(doctorID) {
    DoLog("<--  Speciality List  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_doctorSpeciality.asmx/GetAlldoctorSpecialityDataJSONbyUOMID",
        data: "{ " +
            "'doc_id':'" + doctorID + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_speciality_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Speciality List  :: End");
}
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
   
        {
            caption: "Speciality",
            dataField: "SpecialityID",
            allowHeaderFiltering: false,
            formItem: {
                colSpan: 2

            },
            lookup: {
                dataSource: Speciality,

                displayExpr: "SpecialityTitle",
                valueExpr: "SpecialityID"
            },
            validationRules: [{ type: "required" }],
        }
    ];
}
//function AddSpeciality() {
//    if ($("#tb_id").val() == '') {
//        ShowErrorBoxMessage("Please Save The Service Person First. ");
//    } else {
//        var detailGrid = $("#gv_Speciality").dxDataGrid("instance");
//        detailGrid.addRow();

//    }
//}
function rebuild_speciality_table(data) {
    DoLog("<--  Bind Speciality Table  :: Start");
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptCount').html(result.length);
    var dataGrid = $("#gv_Speciality").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "DoctorSpecialityID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Doctor Speciality List",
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
            SaveSpeciality('', e.data["SpecialityID"]);
        },
        onRowUpdating: function (e) {

            var SpecialityID = e.oldData["SpecialityID"]; if (e.newData["SpecialityID"] != null) SpecialityID = e.newData["SpecialityID"];
          
            SaveSpeciality(e.oldData["DoctorSpecialityID"], SpecialityID);
        },
        onRowRemoved: function (e) {
            DeleteSpeciality(e.data.DoctorSpecialityID);
        }

    }).dxDataGrid("instance");
    DoLog("<--  Bind Speciality Table  :: End");
}
function SaveSpeciality(doc_spe_id, SpecialityID) {
    DoLog("<--  Save Speciality   :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_doctorSpeciality.asmx/SavedoctorSpeciality",
        data: "{ " +
            "'doc_spe_id':'" + doc_spe_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'doc_id':'" + $("#tb_id").val() + "' " +
            ",'spe_id':'" + SpecialityID + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindSpeciality($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Save Speciality   :: End");
}
function DeleteSpeciality(doc_spe_id) {
    DoLog("<--  Delete Speciality   :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_doctorSpeciality.asmx/DeletedoctorSpeciality",
        data: "{ " +
            "'doc_spe_id':'" + doc_spe_id + "' " +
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
                BindSpeciality($("#tb_id").val(), ($("#tb_id").val()));

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--  Delete Speciality   :: End");

}
//#endregion