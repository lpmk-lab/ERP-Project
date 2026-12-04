$('title').html(get_current_organization_title() + "Position");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_position').addClass('active-link');


$("#tab-main").tabs();



if (GetURLData('id') != null && GetURLData('id') != "") {

    GetPosition(GetURLData('id'));

}
else {
    LoadNew();
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");





//#region Save
function SaveRecordVerification() {

    var parsleyForm = $('#form').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}

function SavePosition() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysPosition.asmx/SavePosition",
        data: "{ " +
            "'position_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'position_name':'" + $("#tb_name").val() + "' " +
            ",'position_code':'" + $("#tb_code").val() + "' " +
            ",'description':'" + $("#tb_description").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                var url = "";
                if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }

                //window.history.replaceState({}, document.title, "emailtemplatedetail?id=" + data.d.toString().split('~')[1]);
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage(data.d.toString().split('~')[1]);

            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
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
    $("#tb_id").val("");

    $("#tab_detail_header").html('Create New Position');
    $("#tb_name").val("");
    $("#tb_code").val("");
    $("#tb_description").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");


    $('.parsley-errors-list').hide();
    $("#tb_name").focus();

    window.history.replaceState({}, document.title, "position_detail");
}

//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeletePosition");
}
function DeletePosition() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysPosition.asmx/DeletePosition",
        data: "{ " +
            "'position_id':'" + $("#tb_id").val() + "' " +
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
function GetPosition(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysPosition.asmx/GetPosition",
        data: "{ " +
            "'position_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {


                $("#tb_id").val(data.d["PositionID"]);


                $("#tab_detail_header").html(data.d["PositionName"]);

                $("#tb_name").val(data.d["PositionName"]);
                $("#tb_code").val(data.d["PositionCode"]);

                $("#tb_description").val(data.d["Description"]);

                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + moment(data.d["CreatedOn"]).format('DD / MM / YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + moment(data.d["ModifiedOn"]).format('DD / MM / YYYY HH:mm'));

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

//#region User Role Drop Down


function RefreshItem() {
    if ($("#tb_id").val() != "") {
        GetPosition($("#tb_id").val());
    }
    else {
        GetPosition(GetURLData('id'));
    }

}

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/position');
    }
    else {
        window.close();
    }

}

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysPosition.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetPosition(data.d.toString().split('~')[1]);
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
