$('title').html(get_current_organization_title() + "System Running Code Detail");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_runningNo').addClass('active-link');


$("#tab-main").tabs();



if (GetURLData('id') != null && GetURLData('id') != "") {
    GetRunningNo(GetURLData('id'));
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


function SaveRunningCode() {

    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysRunningNo.asmx/Save_RunNo",
        data: "{ " +
            "'run_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'run_code':'" + $("#tb_runningNo_code").val() + "' " +
            ",'seq':'" + $("#tb_running_sequence").val() + "' " +
            ",'seq_length':'" + $("#tb_running_sequence_length").val() + "' " +
            ",'prefix':'" + $("#tb_running_prefix").val() + "' " +
            ",'seq_word':'" + $("#tb_running_seqword").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                window.history.replaceState({}, document.title, "runningcodedetail?id=" + data.d.toString().split('~')[1]);
            }

            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage(data.d.toString().split('~')[1]);

            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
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
    $("#tab_detail_header").html('Create New System Code');
    $("#tb_id").val("");

    $("#tb_runningNo_code").val("");
    $("#tb_running_sequence").val("");
    $("#tb_running_sequence_length").val("");
    $("#tb_running_prefix").val("");
    $("#tb_running_seqword").val("");

  
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('.parsley-errors-list').hide();

    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "sysrunningNo");

    

}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteRunningNo");
}
function DeleteRunningNo() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysRunningNo.asmx/Delete_RunNo",
        data: "{ " +
            "'run_id':'" + $("#tb_id").val() + "' " +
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
                LoadList();
            }
            else{
                ShowErrorBoxMessage("Oops," + data.d.toString());
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#region Load Running No
function GetRunningNo(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysRunningNo.asmx/getRunningNo",
        data: "{ " +
            "'run_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["RunningNoID"]);
                
                $("#tb_runningNo_code").val(data.d["RunningNoCode"]);
                $("#tb_running_sequence").val(data.d["RunningSequence"]);
                $("#tb_running_sequence_length").val(data.d["RunningSequneceLength"]);
                $("#tb_running_prefix").val(data.d["RunningPrefix"]);
                $("#tb_running_seqword").val(data.d["RunningSequenceWord"]);
               
                $("#lbl_created").text("Created By : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("Modified By : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");

                $('#dialogBox_Detail_Form').modal('show');
            }
            else {
                ShowErrorBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

checkedSinglePage();


function UrlClose() {

   
        if ($("#chk_single_page").is(":checked")) {
            GotoPage('Portal/sysrunningNos');
        }
        else {
            window.close();
        }
   
}
//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysRunningNo.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetRunningNo(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Found.");
            }
            else {
                ShowErrorMessage(data.d.toString());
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
