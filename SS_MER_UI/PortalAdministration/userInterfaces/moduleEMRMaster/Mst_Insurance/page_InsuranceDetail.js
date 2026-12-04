$('title').html(get_current_organization_title() + "Insurance Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_insurance').addClass('active-link');
AutoScrollToGroupMenu('menu_insurance');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetInsuranceDetail(GetURLData('id'));
    //Load_Status();
}
else {
    //Load_Status();
    LoadNew();
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


function Load_Status() {
    DoLog("<-- Load Status :: Start");
    var result = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Inactive",
        "StatusName": "Inactive"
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
                $('#hf_status').val("Active");
            }
            else {
                $('#hf_status').val($("#lookup_status").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }
    DoLog("<-- Load Status :: End");
}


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

function SaveInsurance() {
    DoLog("<-- Save Insurance :: Start");
    if (SaveRecordVerification() == false)
        return;

    Pace.start();
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Insurance.asmx/SaveInsurance",
        data: "{ " +
            "'insurance_id':'" + $("#tb_id").val() + "' " +
            ",'insurance_code':'" + $("#tb_code").val() + "' " +
            ",'insurance_name':'" + $("#tb_name").val() + "' " +
            ",'dis_medicine':'" + $("#tb_dismedicine").val() + "' " +
            ",'person':'" + $("#tb_person").val() + "' " +
            ",'info':'" + $("#tb_info").val() + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +
            ",'status':'" + $("#hf_status").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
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

                window.history.replaceState({}, document.title, "insurance_detail?id=" + data.d.toString().split('~')[1]);

            }


            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Save Insurance :: End");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();

    $("#tab_detail_header").html('Create New Insurance');
    $("#tb_id").val("");


    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_dismedicine").val("");
    $("#tb_email").val("");
    $("#tb_person").val("");
    $("#tb_info").val("");
    $("#hf_status").val("Active");
    Load_Status();
    $("#tb_remark").val("");
   

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    //$("#tb_name").focus();

    window.history.replaceState({}, document.title, "insurance_detail");
    DoLog("<-- Load New :: End");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteInsurance");
}
function DeleteInsurance() {
    DoLog("<-- Delete Insurance :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Insurance.asmx/DeleteInsurance",
        data: "{ " +
            "'insurance_id':'" + $("#tb_id").val() + "' " +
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
    DoLog("<-- Delete Insurance :: End");

}

//#endregion

//#region Load Record
function GetInsuranceDetail(id) {
    DoLog("<-- Get Insurance :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Insurance.asmx/GetInsurance",
        data: "{ " +
            "'insurance_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["InsuranceID"]);

                $("#hf_status").val(data.d["Status"]);
                Load_Status();

                $("#tab_detail_header").html(data.d["InsuranceCode"]);
                $("#tb_code").val(data.d["InsuranceCode"]);
                $("#tb_name").val(data.d["InsuranceName"]);
                $("#tb_dismedicine").val(data.d["DiscountMedicine"]);
                $("#tb_person").val(data.d["ContactPerson"]);
                $("#tb_info").val(data.d["ContactInfo"]);
                $("#tb_email").val(data.d["ContactEmail"]);
                
                $("#tb_remark").val(data.d["Remark"]);
              
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Get Insurance :: End");
}
//#endregion


function GoInsuranceDetail() {
    window.open('insurance_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/insurance');
    }
    else {
        window.close();
    }

}


function do_single_search() {
    Pace.start();
    DoLog("<--Single Search :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Insurance.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetInsuranceDetail(data.d.toString().split('~')[1]);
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
    DoLog("<--Single Search :: End");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}


function KeyBoardSaveEvent() {
    SaveInsurance();
}

function KeyBoardRefreshEvent() {
    GetInsuranceDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end


