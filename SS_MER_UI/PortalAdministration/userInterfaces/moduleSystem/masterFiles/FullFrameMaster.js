
//#region Confirmation, Question, Error , Success Message
$("#year").html(new Date().getFullYear());
$('.user').html($.cookie('username'));
$(document).ajaxStart(function () { Pace.restart(); });
$(document).ready(function () {
    //alert
    toastr.options = {
        "debug": false,
        "newestOnTop": true,
        "timeOut": 30,
        "positionClass": "toast-bottom-right",
        "closeButton": true,
        "progressBar": true
    };
    $('#div_confirmation').modal({ show: false })
    $('#div_error_message').modal({ show: false })
    $('#div_message').modal({ show: false })
    $('#lang').val('english');
    $('#lbl_user_name').html(get_current_user_nmae());
});


function ShowConfirmation(Message, ContinueFunction) {
    ShowConfirmation(Message, ContinueFunction, null);
}

function ShowConfirmation(Message, ContinueFunction, Paramenter1) {
    $('#confirmation_messages').html(Message);
    $('#div_confirmations').modal('show');
    $('#btn_confirmation_yess').on("click", function () {
        if (Paramenter1 == null || Paramenter1 == undefined)
            window[ContinueFunction]();
        else if (Paramenter1 != null || Paramenter1 != undefined)
            window[ContinueFunction](Paramenter1);
        $('#div_confirmations').modal('hide');
    });
}

function ShowConfirmation_New(Message, ContinueFunction, Paramenter1) {
    $('#confirmation_messages').html(Message);
    $('#div_confirmations').modal('show');
    $('#btn_confirmation_yess').on("click", function () {
        if (Paramenter1 == null || Paramenter1 == undefined)
            window[ContinueFunction]();
        else if (Paramenter1 != null || Paramenter1 != undefined)
            window[ContinueFunction](Paramenter1);
        $('#div_confirmations').modal('hide');
    });
}

function ShowQuestionBox(Message, YesFunction, Paramenter1, NoFunction, NoParamenter1) {
    $('#confirmation_message').html(Message);
    $('#div_confirmation').modal('show');

    $(document).off('click', '#btn_confirmation_yes').on('click', '#btn_confirmation_yes', function (e) {
        if (Paramenter1 == null || Paramenter1 == "")
            window[YesFunction]();
        else
            window[YesFunction](Paramenter1);
        $('#div_confirmation').modal('hide');
    });
    $(document).off('click', '#btn_confirmation_no').on('click', '#btn_confirmation_no', function (e) {
        if (NoParamenter1 == null || NoParamenter1 == "")
            window[NoFunction]();
        else
            window[NoFunction](NoParamenter1);
        $('#div_confirmation').modal('hide');
    });

}


function ShowBoxMessage(Message) {
    $('#message_box_message').html(Message);
    $('#div_message').modal('show');
}

function ShowErrorBoxMessage(Message) {
    $('#error_box_message').val(Message);
    $('#dialogBox_Error').modal('show');
}
//#endregion

//#region Cookie User Information
$.cookie('lan', 'mm', { expires: 1, path: '/' });
function get_current_user_id() {
    return $.cookie('userid');
}

function get_current_user_nmae() {
    return $.cookie('username');
}

function get_current_Customer_id() {
    return $.cookie('CustomerID');
}

function get_current_Customer_Name() {
    return $.cookie('CustomerNameEng');
}

function get_current_store_id() {
    return $.cookie('refid');
}
function get_current_user_org_id() {
    return $.cookie('orgID');
}

function get_current_user_org_Type() {
    return $.cookie('orgType');
}

function get_current_organization_title() {
    return "STD" + " | ";
}

function get_current_user_DepartmentID() {
    return $.cookie('DepartmentID');
}
function get_current_user_DepartmentName() {
    return $.cookie('DepartmentName');
}
function get_current_user_roleName() {
    return $.cookie('roleName');
}
//#endregion 

//#region User login & logout
//if ($.cookie('userid') == null || $.cookie('userid') == "") {
//    GotoPage("portal/login");
//}
//else {
//    $('.lbl_shopname').html($.cookie('StoreName'));
//    $('.username').html($.cookie('username'));
//    $('.useremail').html($.cookie('DepartmentName'));
//    $('.usertype').html($.cookie('reftype'));
//    $('.user').html($.cookie('username'));
//    $('.userposition').html($.cookie('PositionName'));
//}

//$("#logoutHref").on('click', function () {
//    var loginUrl = $.cookie("ProjectName");
//    event.preventDefault();

//    $.cookie("LoginCompanyID", "", { expires: 1, path: '/' });
//    $.cookie('staffname', "", { expires: 1, path: '/' });
//    $.cookie("companyname", "", { expires: 1, path: '/' });
//    $.removeCookie('LoginCompanyID', { path: '/' });
//    $.removeCookie('ProjectName', { path: '/' });
//    $.removeCookie('deviceID');
//    //GotoPage('portal/login');
  

//    $.ajax({
//        url: baseUrl() + "WebServices/WebService_System.asmx/do_logout",
//        data: "{ " +
//            "'isclicklogout':'" + true + "' " +
//            ",'userid':'" + get_current_user_id() + "' " +
//            " }",
//        dataType: 'json',
//        crossDomain: true,
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d.toString().split('~')[0] != "Success") {
//                //LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
//            }
//        }

//    }
        
//    );  
//    $.cookie('userid', "", { expires: 1, path: '/' });
//    window.location.replace(loginUrl);
//}
//);

function logout() {
    var loginUrl = $.cookie("ProjectName");
    event.preventDefault();

    $.cookie("LoginCompanyID", "", { expires: 1, path: '/' });
    $.cookie('staffname', "", { expires: 1, path: '/' });
    $.cookie("companyname", "", { expires: 1, path: '/' });
    $.removeCookie('LoginCompanyID', { path: '/' });
    $.removeCookie('ProjectName', { path: '/' });
    $.removeCookie('deviceID');
    //GotoPage('portal/login');


    $.ajax({
        url: baseUrl() + "WebServices/WebService_System.asmx/do_logout",
        data: "{ " +
            "'isclicklogout':'" + true + "' " +
            ",'userid':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        crossDomain: true,
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $.cookie('userid', "", { expires: 1, path: '/' });
                window.location.replace(loginUrl);            
            }
        }

    }

    );
  
}

function GetUserProfile() {

    Pace.start();
    $.ajax({
        url: baseUrl() + "WebServices/WebService_User.asmx/GetProfile",
        data: "{ " +
            "'userID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["UserID"]);
                $("#tb_name").text(data.d["UserName"]);
                $("#tb_code").text(data.d["UserCode"]);
                $("#tb_user_role").text(data.d["RoleName"]);
                //  $("#tb_user_email").text(data.d["Email"]);
                $("#tb_user_type").text(data.d["Ref_Type"]);
                $("#tb_org_name").text(data.d["OrgName"]);
                $("#tb_contact_info").text(data.d["ContactInfo"]);
                $("#tb_note").text(data.d["Note"]);
                $('.user').html($.cookie('username'));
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

//#region checkbox single page

$("#chk_single_page").change(function () {
    if ($("#chk_single_page").is(":checked")) {
        $.cookie('chk_check', true, { expires: 1, path: '/' });
    }
    else {
        $.cookie('chk_check', false, { expires: 1, path: '/' });
    }
});


function checkedSinglePage() {
    if ($.cookie('chk_check') == "true") {
        $("#chk_single_page").attr("checked", true);
    }
    else {
        $("#chk_single_page").attr("checked", false);
    }

}

//#endregion

//#region short cut key
$(document).keydown(function (event) {
    //Ctrl+S
    if ((event.ctrlKey || event.metaKey) && event.which == 83) {
        KeyBoardSaveEvent();
        event.preventDefault();
        return false;
    };
    //Ctrl+F (refresh)
    if ((event.ctrlKey || event.metaKey) && event.which == 70) {
        KeyBoardRefreshEvent();
        event.preventDefault();
        return false;
    };
    //Ctrl+D (New)
    if ((event.ctrlKey || event.metaKey) && event.which == 68) {
        KeyBoardNewEvent();
        event.preventDefault();
        return false;
    };    //Ctrl+B (Back)
    if ((event.ctrlKey || event.metaKey) && event.which == 66) {
        KeyBoardBackEvent();
        event.preventDefault();
        return false;
    };
    if ((event.ctrlKey || event.metaKey) && event.which == 81) {
        KeyForItemForm();
        event.preventDefault();
        return false;
    };//Ctrl+Q (Item Form)
}
);

function KeyBoardBackEvent() {
    window.history.back();
}


//#endregion

//#region slide hide or show

var niftyContainer = $('#container');
if ($.cookie('hide_menu') == "true") {
    niftyContainer.removeClass('mainnav-lg');
    niftyContainer.addClass('mainnav-sm');
    $('body').trigger('toggle.sidebar');
}
else {
    niftyContainer.removeClass('mainnav-sm');
    niftyContainer.addClass('mainnav-lg');
}
//#endregion

function AddQuickViewToList(container, detail_page, id, maximized, add_quick_view, add_full_view) {
    if (add_quick_view) {
        $('<i class="ion-flash" style="margin-right:10px;font-size:20px;" title="Quick View"/> ').addClass('dx-link')
            .on('dxclick', function () {
                OpenQuickView(detail_page, id, maximized);
            })
            .appendTo(container);
    }

    if (add_full_view) {
        $('<i class="ion-arrow-expand" style="font-size:20px;"  title="Open"/> ').addClass('dx-link')
            .on('dxclick', function () {

                GotoPage('portal/' + detail_page + '?id=' + id);
            })
            .appendTo(container);
    }
}


