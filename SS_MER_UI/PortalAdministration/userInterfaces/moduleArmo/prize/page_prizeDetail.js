$('title').html(get_current_organization_title() + "Prize Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_prize').addClass('active-link');


$("#tab-main").tabs();


if (GetURLData('id') != null && GetURLData('id') != "") {
    //load_prize_list();
    GetPrize(GetURLData('id'));

}
else {
    LoadNew();
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var dtp_date = ConvertDate(new Date());
$("#dtp_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        dtp_date = ConvertDate($("#dtp_date").dxDateBox('instance').option('value'));
    }
});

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
//load_prize_list();




function SavePrize() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Prize.asmx/SavePrize",
        data: "{ " +
            "'prize_id':'" + $("#tb_id").val() + "' " +
            ",'entry_date_time':'" + dtp_date + "' " +
            ",'coupon_no':'" + $("#tb_coupon").val() + "' " +
            ",'mobile_id':'" + $("#tb_mobile_id").val() + "' " +
            ",'name':'" + $("#tb_name").val() + "' " +
            ",'phone':'" + $("#tb_phone").val() + "' " +
            ",'prize':'" + $("#tb_prize").val() + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#tb_id').val(data.d.toString().split('~')[1]);
                $('#tb_coupon').val(data.d.toString().split('~')[2]);
                GetPrize(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "prize_detail?id=" + data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");

            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops." + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }


            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Prize');
    $("#tb_id").val("");
    $("#tb_coupon").val("");
    $("#tb_mobile_id").val("");
    $("#tb_name").val("");
    $("#tb_phone").val("");
    $("#tb_prize").val("");
    $("#tb_remark").val("");
    
    $("#dtp_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "prize_detail");




}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeletePrize");
}
function DeletePrize() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Prize.asmx/DeletePrize",
        data: "{ " +
            "'prize_id':'" + $("#tb_id").val() + "' " +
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
function GetPrize(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Prize.asmx/GetPrize",
        data: "{ " +
            "'prize_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["PrizeID"]);

                $("#tab_detail_header").html(data.d["Name"]);
                $("#tb_coupon").val(data.d["CouponNumber"]);
                $("#tb_mobile_id").val(data.d["MobileID"]);
                $("#tb_name").val(data.d["Name"]);
                $("#tb_phone").val(data.d["Phone"]);
                $("#tb_prize").val(data.d["Prize"]);
                $("#tb_remark").val(data.d["Remark"]);
                var dtp_date = new Date(JsonDateToFormat(data.d["EntryDateTime"]));
                if (data.d["EntryDateTime"] == null) {
                    $("#dtp_date").dxDateBox({
                        type: "date",
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_date").dxDateBox({
                        type: "date",
                        value: dtp_date
                    });
                }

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
}
//#endregion



//function GoPrizeDetail() {
//    GotoPage('Portal/prize_detail?id=', '_blank');
//}
//checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/prize_list');
    }
    else {
        window.close();
    }

}

//#region Single Search
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Prize.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetPrize(data.d.toString().split('~')[1]);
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


//shortcut
function KeyBoardSaveEvent() {
    SavePrize();
}

function KeyBoardRefreshEvent() {
    GetPrize($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end