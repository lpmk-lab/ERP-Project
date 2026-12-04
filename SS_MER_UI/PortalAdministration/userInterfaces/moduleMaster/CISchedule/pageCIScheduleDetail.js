$('title').html("Schedule Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_schedule').addClass('active-link');
AutoScrollToGroupMenu('menu_schedule');


$("#tab-main").tabs();
$("#hf_com_id").hide();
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
var d = new Date();
var from_time = d.toTimeString().split(' ')[0];
$("#tb_from_time").dxDateBox({
    type: "time",
    showClearButton: true,
    value: new Date(),
    onValueChanged: function (data) {
        from_time = $("#tb_from_time").dxDateBox('instance').option('value').toTimeString().split(' ')[0];

    }
});

var to_time = d.toTimeString().split(' ')[0];

$("#tb_to_time").dxDateBox({
    type: "time",
    showClearButton: true,
    value: new Date(),
    onValueChanged: function (data) {
        to_time = $("#tb_to_time").dxDateBox('instance').option('value').toTimeString().split(' ')[0];
    }
});


if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Company_Name_List();
    GetSchedule(GetURLData('id'));
}
else {
    Load_Company_Name_List();
    LoadNew();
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
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Schedule.asmx/SaveSchedule",
        data: "{ " +
            "'schedule_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + user_id + "' " +
            ",'company_id':'" + company_id + "' " +
            ",'title':'" + esc_quot($('#tb_title').val()) + "' " +
            ",'detail':'" + esc_quot($('#tb_detail').val())+ "' " +
            ",'from_time':'" + from_time + "' " +
            ",'to_time':'" + to_time + "' " +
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
    $("#tab_detail_header").html('Create New Schedule');
    $("#tb_id").val("");
    
    $("#tb_title").val("");
    $("#tb_from_time").dxDateBox({
        type: "time",
        showClearButton: true,
        value: new Date()
    });
    $("#tb_to_time").dxDateBox({
        type: "time",
        showClearButton: true,
        value: new Date()
    });
    $("#tb_detail").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('.parsley-errors-list').hide();
    $("#lookup_company").focus();
    $("#hf_com_id").val("");
    $("#lookup_company").dxLookup('instance').option('value', "");
    window.history.replaceState({}, document.title, "schedule_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSchedule");
}
function DeleteSchedule() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Schedule.asmx/DeleteSchedule",
        data: "{ " +
            "'schedule_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + user_id + "' " +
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
function GetSchedule(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Schedule.asmx/GetSchedule",
        data: "{ " +
            "'schedule_id':'" + id + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ScheduleID"]);
                $("#tab_detail_header").html(data.d["tb_title"]);
                $("#tb_from_time").dxDateBox({
                    type: "time",
                    showClearButton: true,
                    value: new Date('', '', '', data.d["FromTime"].Hours, data.d["FromTime"].Minutes)
                });

                $("#tb_to_time").dxDateBox({
                    type: "time",
                    showClearButton: true,
                    value: new Date('', '', '', data.d["ToTime"].Hours, data.d["ToTime"].Minutes)
                });
                $("#hf_com_id").val(data.d["CompanyID"]);
                Load_Company_Name_List();
                $("#tb_title").val(data.d["Title"]);
                $("#tb_detail").val(data.d["Detail"]);
               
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


checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/schedule');
    }
    else {
        window.close();
    }
}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Schedule.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetSchedule(data.d.toString().split('~')[1]);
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
    GetSchedule($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

//#endregion