$('title').html( "Place Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_place').addClass('active-link');
AutoScrollToGroupMenu('menu_place');


$("#tab-main").tabs();
$("#hf_com_id").hide();
$("#hf_staff_id").hide();
$('.user').html($.cookie('staffname'));
$('.usercompany').html($.cookie('companyname'));
var user_id = "";
if ($.cookie('userid') != null && $.cookie('userid') != "") {
    user_id = $.cookie('userid');

}
var login_company_id = "";
if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
    login_company_id = $.cookie('LoginCompanyID');

}


if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Company_Name_List();
    Load_Staff_Name_List();
    GetPlace(GetURLData('id'));
}
else {
    Load_Company_Name_List();
    Load_Staff_Name_List();
    LoadNew();
}

var staff_id = "";
function Load_Staff_Name_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Staff.asmx/GetAllStaffJSON",
        data: JSON.stringify({
            RequestID: user_id,
            CompanyID: login_company_id
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_staff").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'StaffID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.StaffName;
                    },
                    placeholder: "Choose Staff",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            staff_id = "";
                        }
                        else {
                            staff_id = $("#lookup_staff").dxLookup("instance").option('value');
                            $('#hf_staff_id').val(staff_id);
                            $('#the_staff_form .parsley-errors-list li').hide();
                        }
                        $('#hf_staff_id').val(staff_id);
                    }
                });
                if ($("#hf_staff_id").val() != null || $("#hf_staff_id").val() != "") {
                    $("#lookup_staff").dxLookup('instance').option('value', $("#hf_staff_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var company_id = "";
function Load_Company_Name_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/GetAllCompanyJSON",
        data: "{ " +
            "'RequestID':'" + user_id + "' " +
            ",'CompanyID':'" + login_company_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_company").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'CompanyID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.CompanyName;
                    },
                    placeholder: "Choose Company",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            company_id = "";
                        }
                        else {
                            company_id = $("#lookup_company").dxLookup("instance").option('value');
                            $('#hf_com_id').val(company_id);
                            $('#the_company_form .parsley-errors-list li').hide();
                        }
                        $('#hf_com_id').val(company_id);
                    }
                });
                if ($("#hf_com_id").val() != null || $("#hf_com_id").val() != "") {
                    $("#lookup_company").dxLookup('instance').option('value', $("#hf_com_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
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


function SaveSchedule() {
    if (SaveRecordVerification() == false)
        return;
    var lat = esc_quot($('#tb_lat').val());
    var long = esc_quot($('#tb_long').val());
    if (lat > 180) {
        ShowErrorBoxMessage("Oops. Latitude must be from -180.0 to 180.0");
    }
    if (long > 180) { ShowErrorBoxMessage("Oops. Longitude must be from -180.0 to 180.0");}
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Place.asmx/SavePlace",
        data: "{ " +
            "'place_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + user_id + "' " +
            ",'company_id':'" + company_id + "' " +
            ",'staff_id':'" + staff_id + "' " +
            ",'title':'" + esc_quot($('#tb_title').val())+ "' " +
            ",'lat':'" + esc_quot($('#tb_lat').val()) + "' " +
            ",'lng':'" + esc_quot($('#tb_long').val()) + "' " +
            ",'remark':'" + esc_quot($('#tb_remark').val()) + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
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
              
            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

//#region New Record
function LoadNew() {
   
    Pace.start();
    $("#tab_detail_header").html('Create New Place');
    $("#tb_id").val("");
    $("#tb_title").val("");
    $("#tb_lat").val("");
    $("#tb_long").val("");
    $("#tb_remark").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('.parsley-errors-list').hide();
    $("#lookup_company").focus();
    $("#hf_staff_id").val("");
    $("#lookup_staff").dxLookup('instance').option('value', "");
    $("#hf_com_id").val("");
    $("#lookup_company").dxLookup('instance').option('value', "");
    window.history.replaceState({}, document.title, "place_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeletePlace");
}
function DeletePlace() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Place.asmx/DeletePlace",
        data: "{ " +
            "'place_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + user_id + "' " +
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

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

//#region Load Record
function GetPlace(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Place.asmx/GetPlace",
        data: "{ " +
            "'place_id':'" + id + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["PlaceID"]);
                $("#tab_detail_header").html(data.d["tb_title"]);
              
                $("#hf_com_id").val(data.d["CompanyID"]);
                Load_Company_Name_List();
                $("#hf_staff_id").val(data.d["StaffID"]);
                Load_Staff_Name_List();
                $("#tb_title").val(data.d["Title"]);
                $("#tb_lat").val(data.d["Lat"]);
                $("#tb_long").val(data.d["Long"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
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
}
//#endregion


//checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/places');
    }
    else {
        window.close();
    }
}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Place.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetPlace(data.d.toString().split('~')[1]);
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

//#region keyboard shortcut
function KeyBoardSaveEvent() {
    SaveSchedule();
}

function KeyBoardRefreshEvent() {
    GetPlace($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

//#endregion