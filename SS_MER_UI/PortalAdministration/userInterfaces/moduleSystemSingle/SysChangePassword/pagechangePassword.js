$('title').html(get_current_organization_title() + "Change Password");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_changepassword').addClass('active-link');
AutoScrollToGroupMenu('menu_changepassword');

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
function ChangePassword() {

    if (SaveRecordVerification() == false)
        return;
    if ($("#tb_new_password").val() != $("#tb_confirm_password").val()) {
        ShowErrorBoxMessage("New password and Confirm Password are not match.");
    }

    else if ($("#tb_new_password").val() == $("#tb_confirm_password").val()) {
        $.ajax({
            url: baseUrl() + "WebServices/WebService_System.asmx/Do_Change_Password",
            data: "{ " +
                "'userid':'" + user_id + "' " +
                ",'companyid':'" + login_company_id + "' " +
                ",'oldpassword':'" + $('#tb_old_password').val() + "' " +
                ",'newpassword':'" + $('#tb_new_password').val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Successfully changed password");

                    var userId = data.d.toString().split('~')[1];
                    var company_id = data.d.toString().split('~')[2];
                    var staff_email = data.d.toString().split('~')[3];

                    $.cookie('userid', userId, { expires: 1, path: '/' });
                    $.cookie('staffemail', staff_email, { expires: 1, path: '/' });
                    $.cookie("LoginCompanyID", company_id, { expires: 1, path: '/' });

                    if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
                        GotoPage('Portal/userlogin');
                    }
                    else {
                        GotoPage('Portal/login');
                    }

                }
                else if (data.d.toString().split('~')[0] == "Error") {
                    ShowErrorBoxMessage("Fail!,Please try again.Old Password is not correct");

                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }

    else {
        ShowErrorBoxMessage("New password and Confirm Password are not match.");
    }
}