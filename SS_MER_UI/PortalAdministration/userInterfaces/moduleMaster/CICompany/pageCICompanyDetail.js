$('title').html("Company Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_cmpany').addClass('active-link');
AutoScrollToGroupMenu('menu_cmpany');

$("#tab-main").tabs();
$("#hf_status_id").hide();

$('.user').html($.cookie('staffname'));
$('.usercompany').html($.cookie('companyname'));
$.niftyAside('bind');
$.niftyAside('show');
var login_company_id = "";
if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
    login_company_id = $.cookie('LoginCompanyID');
    GetCompany(login_company_id);

}
else {
    login_company_id = "";
    $.removeCookie('LoginCompanyID', { path: '/' });
}
var user_id = "";
if ($.cookie('userid') != null && $.cookie('userid') != "") {
    user_id = $.cookie('userid');

}
if ($.cookie('staffname') != null && $.cookie('staffname') != "") {
    $('#com_name').css("display", "none");
}
else {
    $.removeCookie('LoginCompanyID', { path: '/' });
    $('#com_name').css("display", "block");
}


if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Status();
    GetCompany(GetURLData('id'));
}
else {
    Load_Status();
    LoadNew();
}
var status_id = "";
function Load_Status() {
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
                status_id = "Active";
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

function SaveCompany() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/SaveCompany",
        data: "{ " +
            "'company_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + user_id + "' " +
            ",'com_no':'" + $("#tb_company_no").val() + "' " +
            ",'com_name':'" + esc_quot($('#tb_com_name').val()) + "' " +
            ",'com_email':'" + $("#tb_email").val() + "' " +
            ",'status':'" + status_id + "' " +
            ",'notify_email':'" + $("#tb_notify_email").val() + "' " +
            ",'phon_no':'" + $("#tb_phno").val() + "' " +
            ",'address':'" + esc_quot($('#tb_address').val()) + "' " +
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
    $("#tab_detail_header").html('Create New Company');
    $("#tb_id").val("");
    $("#tb_company_no").val("");
    $("#tb_com_name").val("");

    $("#tb_email").val("");
    $("#tb_notify_email").val("");
    $("#tb_phno").val("");
    $("#tb_address").val("");
    $("#tb_remark").val("");
    $("#hf_status_id").val("Active");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    if ($.cookie('staffname') != null && $.cookie('staffname') != "") {
        $('#com_name').css("display", "none");
    }
    else {
        $.removeCookie('LoginCompanyID', { path: '/' });
        $('#com_name').css("display", "block");
    }
    $('.parsley-errors-list').hide();
    $("#tb_com_name").focus();
    window.history.replaceState({}, document.title, "company_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCompany");
}
function DeleteCompany() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/DeleteCompany",
        data: "{ " +
            "'company_id':'" + $("#tb_id").val() + "' " +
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
function GetCompany(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/GetCompany",
        data: "{ " +
            "'company_id':'" + id + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CompanyID"]);

                $("#tab_detail_header").html(data.d["tb_company_no"]);

                $("#tb_company_no").val(data.d["CompanyNo"]);
                $("#tb_com_name").val(data.d["CompanyName"]);
                $("#hf_status_id").val(data.d["CompanyStatus"]);
                Load_Status();
                $("#tb_email").val(data.d["CompanyEmail"]);
                $("#tb_notify_email").val(data.d["NotifyEmail"]);
                $("#tb_phno").val(data.d["PhoneNo"]);
                $("#tb_address").val(data.d["Address"]);
                $("#tb_remark").val(data.d["Remark"]);
               
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

               // $.cookie("LoginCompanyID", data.d["CompanyID"], { expires: 1, path: '/' });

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


//function GoMstCarDetail() {
//    window.open('mstCar_detail?id=' + $("#tb_id").val(), '_blank');
//}
//checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/company');
    }
    else {
        window.close();
    }

}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + user_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCompany(data.d.toString().split('~')[1]);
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

function GotoExcelUpload() {
    GotoPage('Portal/staffexcel?cid=' + $("#tb_id").val());
}
function GotoProductExcelUpload() {
    GotoPage('Portal/productexcel?cid=' + $("#tb_id").val());
}

//#region keyboard shortcut
function KeyBoardSaveEvent() {
    SaveCompany();
}

function KeyBoardRefreshEvent() {
    GetCompany($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

//#endregion

