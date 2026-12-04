$('title').html(get_current_organization_title() + "Expense Session Detail");

$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_expense_session').addClass('active-link');
AutoScrollToGroupMenu('menu_expense_session');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {  
    GetExpenseSession(GetURLData('id'));   
}
else { 
    LoadNew();
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
var isSaveEvtDisable = false;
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

function SaveExpenseSession() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinExpenseSession.asmx/SaveExpenseSession",
            data: "{ " +
                "'session_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'code':'" + esc_quot($('#tb_code').val()) + "' " +
                ",'title':'" + esc_quot($("#tb_title").val()) + "' " +
                ",'desc':'" + esc_quot($("#tb_desc").val()) + "' " +
                ",'acc_code':'" + esc_quot($("#tb_acc_code").val()) + "' " +
                ",'seq':'" + esc_quot($("#tb_seq").val()) + "' " +
                ",'search':'" + esc_quot($("#tb_search").val()) + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    //GetDoctor(data.d.toString().split('~')[1]);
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
    $('title').html(get_current_organization_title() + "Expense Session Detail");
    $("#tab_detail_header").html('Create New Expense Session');
    $("#tb_id").val("");
    $("#tb_title").val("");
    $("#tb_code").val("");
    $("#tb_search").val("");
    $("#tb_seq").val("");
    $("#tb_acc_code").val("");
    $("#tb_desc").val("");      

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('.parsley-errors-list').hide();
    $("#tb_name").focus();
    isSaveEvtDisable = false;

    window.history.replaceState({}, document.title, "expense_session_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteExpenseSession");
}
function DeleteExpenseSession() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinExpenseSession.asmx/DeleteExpenseSession",
            data: "{ " +
                "'session_id':'" + $("#tb_id").val() + "' " +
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
function GetExpenseSession(id) {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinExpenseSession.asmx/GetExpenseSession",
        data: "{ " +
            "'session_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ExpenseSessionID"]);
                $('title').html(data.d["ExpenseCode"]+ " | Expense Session Detail");
                $("#tab_detail_header").html(data.d["tb_title"]);
                $("#tb_code").val(data.d["ExpenseCode"]);
                $("#tb_title").val(data.d["SessionTitle"]);
                $("#tb_desc").val(data.d["Description"]);                             
                $("#tb_acc_code").val(data.d["AccountCode"]);            
                $("#tb_seq").val(data.d["Seq"]);
                $("#tb_search").val(data.d["SearchWords"]);
              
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


function GoExpenseSessionDetail() {
    window.open('expense_session_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/expense_session_list');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinExpenseSession.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetExpenseSession(data.d.toString().split('~')[1]);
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
    SaveExpenseSession();
}

function KeyBoardRefreshEvent() {
    GetExpenseSession($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

