function LoginValidation() {
   
    var parsleyForm = $('#Login_form').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {

        $('.parsley-errors-list').show();
        return false;
    }
    return true;
}
function Login() {
    if (!LoginValidation())
        return;
    $.LoadingOverlay("show");
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Staff.asmx/Login_StaffAdmin",
        data: "{ " +
            "'email':'" + $('#login_email').val() + "' " +
            ",'password':'" + $('#login_password').val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $.LoadingOverlay("hide");
            if (data.d.toString().split('~')[0] == "Success") {
                var userId= data.d.toString().split('~')[1];
                var company_id = data.d.toString().split('~')[2];
                $.cookie('userid', userId, { expires: 1, path: '/' });
                $.cookie("LoginCompanyID", company_id, { expires: 1, path: '/' });
                localStorage.setItem('companyID', company_id);
                var company = $.cookie("LoginCompanyID");
                swal_alert("", "success", "Success!  Your account login successfully.");
                window.location.replace('/portal/company_detail?id=' + company_id);
            }
            else {


                swal_alert("", "error", "Your account does not exist.<br/>");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}




function ForgetPasswordValidation() {
    var parsleyForm = $('#ForgetPassword_form').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {

        return true;
    }
}
function ForgetPassword() {
    //if ($('#tb_email').val() === '') {
    //    ShowErrorMessage("Please enter email address!"); return false;
    //}
    if (!ForgetPasswordValidation())
        return;
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Staff.asmx/ForgetPassword",
        data: "{ " +
            "'email':'" + $('#tb_email').val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                swal_alert("", "success", "Success! Your new password changed successfuly.");
                window.location.replace('/portal/userlogin');
            }
            else {

                swal_alert("", "error", "Unsuccessful! " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
