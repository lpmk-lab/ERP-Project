$.cookie('userid', '', { expires: 1, path: '/' });
$.cookie('usercode', '', { expires: 1, path: '/' });
$.cookie('username', '', { expires: 1, path: '/' });
$.cookie('refid', '', { expires: 1, path: '/' });
$.cookie('reftype', '', { expires: 1, path: '/' });
$.cookie('roleid', "", { expires: 1, path: '/' });
$.cookie('rolename', "", { expires: 1, path: '/' });
$.cookie('rolemenu', "", { expires: 1, path: '/' });

if (GetURLData('status') == "pass") {  //login success
    do_login(GetURLData('id'), GetURLData('code'));
}

$('title').html("Login");
$('#usercode').focus();

//Declaration
var organziation = '';
var organization_id = '';
var provider = 'sbs';


// if user is logged in this browser
//if ($.cookie('userid') != '' && $.cookie('userid') !=null && $.cookie('userid') != undefined){  
//    GotoPage("portal/modules");
//}
function loginVerification() {
    error_message = "";
    if (($.cookie('userid') != '' && $.cookie('userid') != undefined) && ($.cookie('usercode') != '' && $.cookie('usercode') != undefined)) {
        //if ($('#usercode').val() != $.cookie('usercode')) {
        //    error_message += "Another user is already login.";
        //}
        //else {
        //    return true;
        //}
        return true;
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
            return;
        }
       
        id = $('#usercode').val();
        code = $('#password').val();
    }

    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Staff.asmx/do_login",
        data: "{ " +
            "'usercode':'" + id + "' " +
            ",'password':'" + code + "' " +
            " }",
        dataType: 'json',
        crossDomain: true,
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                var result = JSON.parse(data.d.toString().split('~')[1]);
                ShowSuccessMessage("စနစ် အတွင်းသို့ ဝင်ရောက်ပါမည်။");
                if (result.staffadmin_data.StaffID != null || result.staffadmin_data.StaffID != "") {
                    $.cookie('userid', result.staffadmin_data.StaffID, { expires: 1, path: '/' });
                    $.cookie('usercode', result.staffadmin_data.LoginCode, { expires: 1, path: '/' });
                    $.cookie('username', result.staffadmin_data.StaffName, { expires: 1, path: '/' });
                    $.cookie('chk_check', true, { expires: 1, path: '/' });
                    GotoPage("portal/platform");


                }

                else {

                    $.cookie('ClientContactID', result.ClientInfo.ContactID, { expires: 1, path: '/' });
                    $.cookie('ClientCompanyID', result.ClientInfo.CompanyID, { expires: 1, path: '/' });
                    GotoPage("portal/platform");
                }



            }
            else {
                $.cookie('userid', "", { expires: 1, path: '/' });
                $.cookie('usercode', "", { expires: 1, path: '/' });
                $.cookie('username', "", { expires: 1, path: '/' });
                ShowErrorMessage("အချက်အလက် မှားယွင်းနေပါသည်။ ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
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


function hide_orgmodal() {
    $('#org-modal').modal('hide');
}

function show_orgmodal() {
    $('#org-modal').modal('show');
}


