$('title').html(get_current_organization_title() + "Monthly Income Detail");

$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_monthlyIncome').addClass('active-link');
AutoScrollToGroupMenu('menu_monthlyIncome');

$("#tab-main").tabs();
var isSaveEvtDisable = false;
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var start_date = ConvertDate(new Date());
$("#dtp_start_day").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        start_date = ConvertDate($("#dtp_start_day").dxDateBox('instance').option('value'));
    }
});

var end_date = ConvertDate(new Date());
$("#dtp_end_day").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        end_date = ConvertDate($("#dtp_end_day").dxDateBox('instance').option('value'));
    }
});

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetMonthlyIncome(GetURLData('id'));
}
else {
    LoadNew();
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

$("#tb_adjustSaleIncome").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_adustCreditReceive").focus();
    }
});
$("#tb_adustCreditReceive").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_adjustOtherIncome").focus();
    }
});
$("#tb_adjustOtherIncome").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_adjustTotal").focus();
    }
});
var Real_SaleIncome = 0, Real_CreditReceive = 0, Real_OtherIncome = 0, Real_total = 0;
//For Calculate Total Adjust Value
function calculate_adjustTotal() {
    Real_SaleIncome = $("#tb_adjustSaleIncome").val().split(',').join('');
    Real_SaleIncome == "" || Real_SaleIncome == null || isNaN(Real_SaleIncome) ? Real_SaleIncome = 0 : Real_SaleIncome = Real_SaleIncome;

    Real_CreditReceive = $("#tb_adustCreditReceive").val().split(',').join('');
    Real_CreditReceive == "" || Real_CreditReceive == null || isNaN(Real_CreditReceive) ? Real_CreditReceive = 0 : Real_CreditReceive = Real_CreditReceive;

    Real_OtherIncome = $("#tb_adjustOtherIncome").val().split(',').join('');
    Real_OtherIncome == "" || Real_OtherIncome == null || isNaN(Real_OtherIncome) ? Real_OtherIncome = 0 : Real_OtherIncome = Real_OtherIncome;
    Real_total = (parseFloat(Real_SaleIncome) + parseFloat(Real_CreditReceive) + parseFloat(Real_OtherIncome));
}
$("#tb_adjustSaleIncome").keyup(function () {
    calculate_adjustTotal();
    $("#tb_adjustTotal").val(Real_total.toString());
});
$("#tb_adustCreditReceive").keyup(function () {
    calculate_adjustTotal();
    $("#tb_adjustTotal").val(Real_total.toString());
});
$("#tb_adjustOtherIncome").keyup(function () {
    calculate_adjustTotal();
    $("#tb_adjustTotal").val(Real_total.toString());
});

function GetActualBalance() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinActualIncomeWeek.asmx/GetActualBalance",
            data: "{ " +
                "'start_day':'" + start_date + "' " +
                ",'end_day':'" + end_date + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Get Income Completed.");
                    //$("#tb_id").val(data.d.toString().split('~')[1]);
                    //$("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_actualSaleIncome").val(NumberWithCommas(data.d.toString().split('~')[1]));
                    $("#tb_actualCreditReceive").val(NumberWithCommas(data.d.toString().split('~')[2]));
                    $("#tb_actualOtherIncome").val(NumberWithCommas(data.d.toString().split('~')[3]));
                    $("#tb_actualTotal").val(NumberWithCommas(data.d.toString().split('~')[4]));
                    $("#tb_adjustSaleIncome").attr('readonly', false);
                    $("#tb_adustCreditReceive").attr('readonly', false);
                    $("#tb_adjustOtherIncome").attr('readonly', false);
                    $("#tb_adjustTotal").attr('readonly', false);
                    $("#tb_adjustSaleIncome").focus();
                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background").loading('stop');
    }
}

function SaveMonthlyIncome() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinActualIncomeWeek.asmx/SaveIncomeWeek",
            data: "{ " +
                "'incomeWeek_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'income_id':'" + "" + "' " +
                ",'week_name':'" + "" + "' " +
                ",'start_day':'" + start_date + "' " +
                ",'end_day':'" + end_date + "' " +
                ",'sale_income':'" + $("#tb_actualSaleIncome").val() + "' " +
                ",'credit_receive':'" + $("#tb_actualCreditReceive").val() + "' " +
                ",'other_income':'" + $("#tb_actualOtherIncome").val() + "' " +
                ",'total':'" + $("#tb_actualTotal").val() + "' " +
                ",'real_saleIncome':'" + $("#tb_adjustSaleIncome").val() + "' " +
                ",'real_creditReceive':'" + $("#tb_adustCreditReceive").val() + "' " +
                ",'real_otherIncome':'" + $("#tb_adjustOtherIncome").val() + "' " +
                ",'real_total':'" + Real_total + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    //$("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_weekName").html(data.d.toString().split('~')[2]);
                    $("#tb_weekName_bredcrud").css("display", "block");
                    scrollToDiv('#tab-main');
                    var url = "";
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

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region New Record
function LoadNew() {

    Pace.start();
    $('title').html(get_current_organization_title() + "Monthly Income Detail");

    $("#tab_detail_header").html('Create New Monthly Income');
    $("#tb_id").val("");
    $("#tb_weekName").html("");
    $("#tb_weekName_bredcrud").css("display", "none");
    $("#dtp_start_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    $("#dtp_end_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    isSaveEvtDisable = false;
    $("#tb_actualSaleIncome").val("");
    $("#tb_actualCreditReceive").val("");
    $("#tb_actualOtherIncome").val("");
    $("#tb_actualTotal").val("");
    $("#tb_adjustSaleIncome").val("");
    $("#tb_adustCreditReceive").val("");
    $("#tb_adjustOtherIncome").val("");
    $("#tb_adjustTotal").val("");
    $("#tb_adjustSaleIncome").attr('readonly', true);
    $("#tb_adustCreditReceive").attr('readonly', true);
    $("#tb_adjustOtherIncome").attr('readonly', true);
    $("#tb_adjustTotal").attr('readonly', true);
    $(".disableclss").removeAttr('disabled');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    $("#tb_adjustSaleIncome").focus();
    window.history.replaceState({}, document.title, "monthly_income");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteIncomeWeek");
}
function DeleteIncomeWeek() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinActualIncomeWeek.asmx/DeleteIncomeWeek",
            data: "{ " +
                "'incomeWeek_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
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
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region Load Record
function GetMonthlyIncome(id) {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinActualIncomeWeek.asmx/GetIncomeWeek",
        data: "{ " +
            "'incomeWeek_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_id").val(data.d["IncomeWeekID"]);
                $("#tab_detail_header").html(data.d["WeekName"]);
                $("#tb_weekName").html(data.d["WeekName"]);
                $("#tb_weekName_bredcrud").css("display", "block");
                $("#tb_code").val(data.d["RefNO"]);
                $("#tb_remark").val(data.d["Remark"]);
                var start_date = new Date(JsonDateToFormat(data.d["StartDay"]));
                if (data.d["StartDay"] == null) {
                    $("#dtp_start_day").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_start_day").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: start_date
                    });
                }

                var end_date = new Date(JsonDateToFormat(data.d["EndDay"]));
                if (data.d["EndDay"] == null) {
                    $("#dtp_end_day").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_end_day").dxDateBox({
                        type: "date",
                        showClearButton: true,
                        value: end_date
                    });
                }
                $("#tb_adjustSaleIncome").css('disabled', false);
                $("#tb_adustCreditReceive").css('disabled', false);
                $("#tb_adjustOtherIncome").css('disabled', false);
                $("#tb_adjustTotal").css('disabled', false);
                $("#tb_adjustSaleIncome").focus();
                var sale_income = 0;
                sale_income = data.d["SaleIncome"];
                $("#tb_actualSaleIncome").val(NumberWithCommas(sale_income)); 

                var credit_receive = 0;
                credit_receive = data.d["CreditReceive"];
                $("#tb_actualCreditReceive").val(NumberWithCommas(credit_receive));

                var other_income = 0;
                other_income = data.d["OtherIncome"];
                $("#tb_actualOtherIncome").val(NumberWithCommas(other_income));

                var total = 0;
                total = data.d["Total"];
                $("#tb_actualTotal").val(NumberWithCommas(total));
                //For Adjust Value
                var adjust_sale_income = 0;
                adjust_sale_income = data.d["Real_SaleIncome"];
                $("#tb_adjustSaleIncome").val(NumberWithCommas(adjust_sale_income));

                var adjust_credit_receive = 0;
                adjust_credit_receive = data.d["Real_CreditReceive"];
                $("#tb_adustCreditReceive").val(NumberWithCommas(adjust_credit_receive));

                var adjust_other_income = 0;
                adjust_other_income = data.d["Real_OtherIncome"];
                $("#tb_adjustOtherIncome").val(NumberWithCommas(adjust_other_income));

                var adjust_total = 0;
                adjust_total = data.d["Real_Total"];
                $("#tb_adjustTotal").val(NumberWithCommas(adjust_total));
  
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
    $("#panel_list_background").loading('stop');
}
//#endregion


function GoMonthlyIncomeDetail() {
    window.open('monthly_income?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/monthly_incomes');
    }
    else {
        GotoPage('Portal/monthly_incomes');
    }

}

//#region Single Search
function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinActualIncomeWeek.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetMonthlyIncome(data.d.toString().split('~')[1]);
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
    SaveMonthlyIncome();
}

function KeyBoardRefreshEvent() {
    GetMonthlyIncome($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

function KeyForItemForm() {
    GetActualBalance();
}
//end
