$.cookie('userid', '', { expires: 1, path: '/' });
$.cookie('usercode', '', { expires: 1, path: '/' });
$.cookie('username', '', { expires: 1, path: '/' });
$.cookie('refid', '', { expires: 1, path: '/' });
$.cookie('reftype', '', { expires: 1, path: '/' });
$.cookie('roleid', "", { expires: 1, path: '/' });
$.cookie('roleName', "", { expires: 1, path: '/' });
$.cookie('LoginCompanyID', "", { expires: 1, path: '/' });
$.cookie('staffemail', "", { expires: 1, path: '/' });
$.cookie('staffname', "", { expires: 1, path: '/' });
$.cookie('companyname', "", { expires: 1, path: '/' });
$.cookie('programCode', "", { expires: 1, path: '/' });

if (GetURLData('status') == "pass") {  //login success
    do_login(GetURLData('id'), GetURLData('code'));
}

$.cookie('ProjectName', 'login', { expires: 1, path: '/' });
$('title').html("Login");
$('#usercode').focus();

//Declaration
var organziation = '';
var organization_id = '';
var provider = 'sbs';
var fb_email = '';
var fb_fname = '';
var fb_lname = '';

// if user is logged in this browser
//if ($.cookie('userid') != '' && $.cookie('userid') !=null && $.cookie('userid') != undefined){  
//    GotoPage("portal/modules");
//}
function loginVerification() {
    error_message = "";
    if (($.cookie('userid') != '' && $.cookie('userid') != undefined) && ($.cookie('usercode') != '' && $.cookie('usercode') != undefined)) {
        if ($('#usercode').val() != $.cookie('usercode')) {
            error_message += "Another user is already login.";
        }
        else {
            return true;
        }
    }
    if (error_message == "") { return true; }
    else {
        ShowErrorMessage(error_message);
        return false;
    }

}

function do_login(id, code) {

    if (id === "" && code === "") {
        if (loginVerification() == false)
            return;

        if ($('#usercode').val() == '' || $('#usercode').val() == null) {
            $('#usercode').focus();
            ShowErrorMessage("User code ဖြည့်ပေးပါ။");
            return;
        }
        if ($('#password').val() == '' || $('#password').val() == null) {
            $('#password').focus();
            ShowErrorMessage("Password ဖြည့်ပေးပါ။");
            return;
        }
        //if ($('#password').val() == '' || $('#password').val() == null) {
        //    $('#password').focus();
        //    return;
        //}
        id = $('#usercode').val();
        code = $('#password').val();
    }

    $.ajax({
        url: baseUrl() + "WebServices/WebService_System.asmx/do_login",
        data: "{ " +
            "'usercode':'" + id + "' " +
            ",'password':'" + code + "' " +
            ",'device_id':'" + $.cookie('deviceID') + "' " +
            " }",
        dataType: 'json',
        crossDomain: true,
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result_array = data.d.toString().split('~');
            if (result_array[0] == "Success") {

                var result = JSON.parse(result_array[1]);
                var programResult = JSON.parse(result_array[2]);
                var Program_code = "";
                $.each(programResult, function (key, value) {
                    Program_code = Program_code + value.ProgramCode + "~";
                });
                $.cookie('programCode', Program_code, { expires: 1, path: '/' });

                if (result_array.length >= 4) {
                    var allowedMenu = result_array[3];
                    localStorage.setItem('allowedMiniERPMenu', allowedMenu, { expires: 1, path: '/' });
                }
                if (result_array.length >= 5) {
                    var allowedMenuMM = result_array[4];
                    localStorage.setItem('allowedMiniERPMenuMM', allowedMenuMM, { expires: 1, path: '/' });
                }

                ShowSuccessMessage("Login Successfully");
                if (result.user_data.CustomerContactID == null || result.user_data.CustomerContactID == "") {
                    $.cookie('userid', result.user_data.UserID, { expires: 1, path: '/' });
                    $.cookie('usercode', result.user_data.UserCode, { expires: 1, path: '/' });
                    $.cookie('username', result.user_data.UserName, { expires: 1, path: '/' });
                    $.cookie('useremail', result.user_data.Email, { expires: 1, path: '/' });
                    $.cookie('refid', result.user_data.Ref_ID, { expires: 1, path: '/' });
                    $.cookie('reftype', result.user_data.Ref_Type, { expires: 1, path: '/' });
                    $.cookie('roleid', result.user_data.RoleID, { expires: 1, path: '/' });
                    $.cookie('roleName', result.user_data.RoleName, { expires: 1, path: '/' });
                    $.cookie('DepartmentID', result.user_data.DepartmentID, { expires: 1, path: '/' });
                    $.cookie('DepartmentName', result.user_data.DepartmentName, { expires: 1, path: '/' });
                    $.cookie('PositionName', result.user_data.PositionName, { expires: 1, path: '/' });
                    $.cookie('PositionName', result.user_data.PositionName, { expires: 1, path: '/' });
                    $.cookie('deviceID', result.user_data.DeviceName, { expires: 5, path: '/' });
                    // $.cookie('LoginCompanyID', "0", { expires: 1, path: '/' });
                    //deleteCookie("LoginCompanyID");
                    // localStorage.setItem('usercode', result.user_data.UserCode); 
                    $.removeCookie('LoginCompanyID', { path: '/' });
                    $.removeCookie('staffemail', { path: '/' });
                    $.removeCookie('staffname', { path: '/' });
                    $.removeCookie('companyname', { path: '/' });
                    //$.cookie("LoginCompanyID", null);
                    //localStorage.setItem('MeetingAgenda', JSON.stringify(result.MeetingAgenda));
                    //localStorage.setItem('MeetingMinute', JSON.stringify(result.MeetingMinute));
                    //localStorage.setItem('SysConfig', JSON.stringify(result.SysConfig));
                    //localStorage.setItem('MeetingRequest', JSON.stringify(result.MeetingRequest));
                    //localStorage.setItem('UserControl', JSON.stringify(result.UserControl));
                    $.cookie('chk_check', true, { expires: 1, path: '/' });
                    GotoPage("portal/purchase_orders");
                }

                else {
                    $.cookie('ClientContactID', result.ClientInfo.ContactID, { expires: 1, path: '/' });
                    $.cookie('ClientCompanyID', result.ClientInfo.CompanyID, { expires: 1, path: '/' });
                    GotoPage("portal/service_persons");
                }
            }
            else {
                $.cookie('userid', "", { expires: 1, path: '/' });
                $.cookie('usercode', "", { expires: 1, path: '/' });
                $.cookie('username', "", { expires: 1, path: '/' });
                $.cookie('refid', "", { expires: 1, path: '/' });
                $.cookie('reftype', "", { expires: 1, path: '/' });
                $.cookie('roleid', "", { expires: 1, path: '/' });
                $.cookie('roleName', "", { expires: 1, path: '/' });
                $.cookie('rolemenu', "", { expires: 1, path: '/' });
                $.cookie('StoreName', "", { expires: 1, path: '/' });
                $.cookie('orgName', "", { expires: 1, path: '/' });
                $.cookie('orgType', "", { expires: 1, path: '/' });
                $.cookie('orgID', "", { expires: 1, path: '/' });
                $.cookie('DepartmentID', "", { expires: 1, path: '/' });
                $.cookie('DepartmentName', "", { expires: 1, path: '/' });
                $.cookie('PositionName', "", { expires: 1, path: '/' });
                ShowErrorMessage("Invalid Username or Password ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function CreateMenu() {
    //$('#panel_list_background').loading();

    $.ajax({

        url: baseUrl() + "WebServices/WebService_UserRole.asmx/GetUserRoleMenuResult",
        data: "{ " +
            "'RoleID':'" + $.cookie('roleid') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                localStorage.setItem('module_menu', JSON.stringify(data.d.ModuleMenu));
                localStorage.setItem('main_menu', JSON.stringify(data.d.MainMenu));
                GotoPage("portal/requests");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            //$('#panel_list_background').loading('stop');
        }
    });

}

function ForgotPassword() {

    if ($('#forgot_mail').val() === '') {
        ShowErrorMessage("Please enter email address!"); return false;
    }
    else {
        $.ajax({
            url: baseUrl() + "WebServices/WebService_System.asmx/ForgotPassword",
            data: "{ " +
                "'to_mail':'" + $('#forgot_mail').val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Not Register") {
                    ShowErrorMessage("This email address is not registerd. Please Sign Up");

                }
                else if (data.d.toString().split('~')[0] == "success") {
                    $.cookie('usercode', "", { expires: 1, path: '/' });
                    ShowSuccessMessage("We are already sent new password to your mail. Please link to your mail and get password.");

                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}


// Signup

$('#tb_org').click(function () {
    show_orgmodal();
});

$('#tb_org').keypress(function () {
    show_orgmodal();
});

$('#tb_org').focus(function () {
    show_orgmodal();
});


$("#btn_register").click(function () {
    if (validation_signup()) {
        do_signup();
    }
});

function validation_signup() {
    if ($('#tb_fname').val() == '' || $('#tb_fname').val() == null) {
        ShowErrorMessage("Please enter the first name!");
        return false;
    }
    if ($('#tb_org').val() == '' || $('#tb_org').val() == null) {
        ShowErrorMessage("Please add the organization!");
        return false;
    }

    if ($('#tb_password').val() == '' || $('#tb_password').val() == null) {
        ShowErrorMessage("Please enter the password!");
        return false;
    }

    if ($('#tb_password').val() != $('#tb_ps_confirm').val()) {
        ShowErrorMessage("Password doesn't match!");
        return false;
    }

    if (!$('#ch_terms').is(":checked")) {
        $('#ch_terms').focus();
        return false;
    }

    if (!isValidEmailAddress($('#tb_email').val())) {
        ShowErrorMessage("Invalid email address!");
        return false;
    }
    return true;
}


function save_org() {

    if ($('#tb_orgname_save').val() == '' || $('#tb_orgname_save').val() == null) {
        $('#tb_orgname_save').focus();
        return;
    }
    if ($('#tb_orgcode_save').val() == '' || $('#tb_orgcode_save').val() == null) {
        $('#tb_orgcode_save').focus();
        return;
    }
    do_saveorganization();
}

function do_saveorganization() {
    $.ajax({
        url: baseUrl() + "WebServices/WebService_SYS_Organization.asmx/do_saveorganization",
        data: JSON.stringify({
            org_id: $('#hd_orgid').val(),
            org_name: $('#tb_orgname_save').val(),
            org_code: $('#tb_orgcode_save').val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $('#tb_org').val($('#tb_orgname_save').val());
                    $('#hd_orgid').val(data.d.toString().split('~')[1]);
                    organization_id = data.d.toString().split('~')[1];

                    if (provider == 'sbs') {
                        hide_orgmodal();
                    } else if (provider == 'facebook') {
                        do_signup();
                        // checkFBLoginState();
                    }
                    else if (provider == 'twitter') {

                    }
                    else {

                    }
                }
            }
            else {
                LogJSError("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}


function do_signup() {

    var aa = organization_id;

    var fname = fb_fname;
    var lname = fb_lname;
    var email = fb_email;
    var password = '';

    if (provider == 'sbs') {
        organization_id = $('#hd_orgid').val();
        fname = $('#tb_fname').val();
        lname = $('#tb_lname').val();
        email = $('#tb_email').val();
        password = $('#tb_password').val();
    }

    $.ajax({
        url: baseUrl() + "WebServices/WebService_System.asmx/do_signup",
        data: JSON.stringify({
            fname: fname,
            lname: lname,
            orgid: organization_id,
            email: email,
            password: password,
            provider: provider
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#hd_orgid').val('');
                // redirect to login page 
                if (provider == 'sbs') {
                    bootbox.alert({
                        title: "INFORMATION",
                        message: "Successfully Account Register. Please Login.",
                        closeButton: false,
                        callback: function () {
                            GotoPage('portal/login');
                        }
                    });
                }
                else// with other provider
                {
                    $.cookie('userid', data.d.toString().split('~')[1], { expires: 1, path: '/' });
                    GotoPage("portal/modules");
                }
            }
            else {
                LogJSError("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError("Oops. " + data.d.toString().split('~')[1]);
        }
    });
}

//facebook authentication
// This is called with the results from from FB.getLoginStatus().
function statusChangeCallback(response) {
    console.log(response);
    // The response object is returned with a status field that lets the
    // app know the current login status of the person.
    // Full docs on the response object can be found in the documentation
    // for FB.getLoginStatus().
    if (response.status === 'connected') {
        testAPI();
    } else {
        // The person is not logged into your app or we are unable to tell.
        //document.getElementById('status').innerHTML = 'Please log ' +
        //    'into this app.';
    }

}

function get_orgbycurrentuser(email) {
    $.ajax({
        url: baseUrl() + "WebServices/WebService_System.asmx/do_getorganization",
        data: JSON.stringify({
            email: email
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                organization_id = data.d.toString().split('~')[1];

            }
            else {
                LogJSError("Oops. " + data.d.toString().split('~')[1]);
            }


            if (organization_id == '' || organization_id == null || organization_id == undefined) {
                show_orgmodal();
            }
            else { // already register in  SBSPortal
                do_loginwithfacebookuser();
            }
        },
        error: function (xhr, msg) {
            LogJSError("Oops. " + data.d.toString().split('~')[1]);
        }
    });
}

function hide_orgmodal() {
    $('#org-modal').modal('hide');
}

function show_orgmodal() {
    $('#org-modal').modal('show');
}


