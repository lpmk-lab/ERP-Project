$('title').html(get_current_organization_title() + "News Group Detail");

$('#menu_portal').addClass('active-sub');
$('#menu_portal_group').addClass('in');
$('#menu_newsgroup').addClass('active-link');
AutoScrollToGroupMenu('menu_newsgroup');


$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetNewsGroup(GetURLData('id'));
  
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

function SaveNewsGroup() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/SaveNewsGroup",
        data: "{ " +
            "'newsgroup_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'groupname':'" + $("#tb_groupname").val() + "' " +
            ",'groupcode':'" + $("#tb_groupcode").val() + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                //Load_List();
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                window.history.replaceState({}, document.title, "newsgroup_detail?id=" + data.d.toString().split('~')[1]);

            }

            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage(data.d.toString().split('~')[1]);
                //scrollToDiv('#tab-main');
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

    Pace.start();
    $("#tab_detail_header").html('Create News Group Project');
    $("#tb_id").val("");
    $("#tb_groupname").val("");
    $("#tb_groupcode").val("");
    $("#tb_seq").val("");
   

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();



    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "newsgroup_detail");

    $("#tb_groupname").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_groupname').focus();
    });


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteNewsGroup");
}
function DeleteNewsGroup() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/DeleteNewsGroup",
        data: "{ " +
            "'newsgroup_id':'" + $("#tb_id").val() + "' " +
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
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops, " + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

//#region Load Record
function GetNewsGroup(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/GetNewsGroup",
        data: "{ " +
            "'newsgroup_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["NewsGroupID"]);

                $("#tab_detail_header").html(data.d["NewsGroupName"]);
                

                $("#tb_groupname").val(data.d["NewsGroupName"]);
                $("#tb_groupcode").val(data.d["NewsGroupCode"]);
                $("#tb_seq").val(data.d["Seq"]);
                
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
               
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



checkedSinglePage();
function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/newsgroup');
    }
    else {
        window.close();
    }

}


//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetNewsGroup(data.d.toString().split('~')[1]);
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

