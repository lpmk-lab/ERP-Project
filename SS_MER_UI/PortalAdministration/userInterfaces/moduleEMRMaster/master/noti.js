ShowNoti();
Permission();
IsAnotherUserLogin();
checkLanset();
function checkLanset(){
    if ($.cookie('lanset') != "mm") {
        $('#minierp_menus_permission').replaceWith(localStorage.getItem('allowedMiniERPMenu'));
      
    } else {
        $('#minierp_menus_permission').replaceWith(localStorage.getItem('allowedMiniERPMenuMM'));
       
    }
}

var checkMMLanguage = new Switchery(document.querySelector('#cb_lang_mm'));
var showLabelsCheckbox = document.querySelector('#cb_lang_mm');
showLabelsCheckbox.onchange = function () {

    if (showLabelsCheckbox.checked && $.cookie('lanset') != "mm") {
        $.cookie('lanset', 'mm', { expires: 1, path: '/' });
        location.reload(true);
      
    }
    else if (showLabelsCheckbox.checked == false && $.cookie('lanset') != "en") {
        $.cookie('lanset', 'en', { expires: 1, path: '/' });

        location.reload(true);

    }
};


if ($.cookie('lanset') == "mm") {
    $('#cb_lang_mm').trigger('click');
}

function ShowNoti() {
    DoLog("<-- Show Noti :: Start");
    //if (validate_noti_time() == false) {
    //    $("#noti_mr").html($.cookie('noti_time'));
    //    $("#noti_receive").html($.cookie('noti_receive'));
    //    $("#noti_customer").html($.cookie('noti_customer'));
    //    var i = $.cookie('inventory_notification');
    //    $("#inventory_notification").html(i);
    //    return;
    //}
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_Notification.asmx/ShowNotification",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            $.each(result, function (key, value) {
                //if (value["Type"] == "MrNoti")
                //    $("#noti_mr").html(value["Noti"]);

                //else if (value["Type"] == "CustomerNoti")
                //    $("#noti_customer").html(value["Noti"]);

                //else if (value["Type"] == "ReceiveNoti")
                //    $("#noti_receive").html(value["Noti"]);

                 if (value["Type"] == "ReceiveNoti")
                    $("#inventory_notification").html(value["Noti"]);
            });
            save_current_noti_time();
            DoLog("<-- Show Noti :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#region Search History  #1
function save_current_noti_time() {
    var date = new Date();
    date.setTime(date.getTime() + (300 * 1000));
    $.cookie('noti_time', $("#noti_mr").html(), { expires: date, path: '/' });
    $.cookie('noti_receive', $("#noti_receive").html(), { expires: date, path: '/' });
    $.cookie('noti_customer', $("#noti_customer").html(), { expires: date, path: '/' });
    $.cookie('inventory_notification', $("#inventory_notification").html(), { expires: date, path: '/' });

}
function validate_noti_time() {
    noti_history = $.cookie('inventory_notification');
    if (noti_history != "" && noti_history != null) {
        return false;

    } else {
        return true;
    }
}
//#endregion

//#region permission  #1
function Permission() {
    var allow_PermitPage = $.cookie('programCode');
    var result = allow_PermitPage.toString().split('~');
    for (i = 0; i < result.length; i++) {
        switch (result[i]) {
            case "STOCK-IN":
                $("#menu_stockIn").css('display', 'block');
                $("#first_divider").css('display', 'block');
                break;
            case "STOCK-MOVE":
                $("#menu_stockMove").css('display', 'block');
                $("#first_divider").css('display', 'block');
                break;
            case "MR":
                $("#menu_mr").css('display', 'block');
                break;
            case "ISSUE":
                $("#menu_issue").css('display', 'block');
                $("#second_divider").css('display', 'block');
                break;
            case "REQUEST-BALANCE":
                $("#menu_request_balance").css('display', 'block');
                $("#second_divider").css('display', 'block');
                break;
            case "STOCK-RECEIVE":
                $("#menu_receipt").css('display', 'block');
                break;
            case "ADUSTMENT":
                $("#menu_adjustment").css('display', 'block');
                break;
            case "EXCEPTION":
                $("#menu_exception").css('display', 'block');
                break;
            case "STOCK-BALANCE":
                $("#menu_balance").css('display', 'block');
                $("#third_divider").css('display', 'block');
                break;
            case "MASTER-SPECIAL":
                $("#menu_emr").css('display', 'block');
                break;
            case "FINANCE":
                $("#menu_finance_data").css('display', 'block');
                $("#fourth_divider").css('display', 'block');
                break;

        }
    }

}

//#endregion