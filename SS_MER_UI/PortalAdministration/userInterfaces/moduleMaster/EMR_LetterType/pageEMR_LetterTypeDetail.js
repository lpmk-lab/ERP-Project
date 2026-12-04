$('title').html(get_current_organization_title() + "Supplier Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#lettertype').addClass('active-link');
AutoScrollToGroupMenu('lettertype');



$("#tab-main").tabs();




tinymce.init({
    selector: '#tb_body',
    //plugins: "autoresize",
    statusbar: false,
    menubar: false,
    autoresize_on_init: false,
    min_height: 200,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});





if (GetURLData('id') != null && GetURLData('id') != "") {
    GetLetterType(GetURLData('id'));
    // request_attachment_type = "Project";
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

function SaveLetterType() {
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/SaveLetterType",
        data: "{ " +
            "'letter_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'name':'" + $("#tb_type").val() + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'body':'" + esc_quot(tinyMCE.get('tb_body').getContent()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetLetterType(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "mstSupplier_detail?id=" + data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#tb_type").val("");
    $("#tb_title").val("");


    if (tinymce.get('tb_body') != null)
        tinymce.get('tb_body').setContent('');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

   

    $('.parsley-errors-list').hide();

    $("#tb_type").focus();

    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_type').focus();
    });
    window.history.replaceState({}, document.title, "lettertype_detail");



}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteLetterType");
}
function DeleteLetterType() {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/DeleteLetterType",
        data: "{ " +
            "'letter_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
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
function GetLetterType(id) {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/GetLetterType",
        data: "{ " +
            "'letter_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["LetterTypeID"]);

                $("#tab_detail_header").html(data.d["tb_code"]);
                $("#tb_type").val(data.d["LetterTypeName"]);
                $("#tb_title").val(data.d["LetterTitle"]);
        

                $("#tb_body").val(data.d["LetterBody"]);

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));



                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion




checkedSinglePage();



function UrlClose() {
    tinymce.remove('#tb_des');


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/lettertype');
    }
    else {
        window.close();
    }

}


//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_ControllerEMR_LetterType.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetLetterType(data.d.toString().split('~')[1]);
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
    SaveLetterType();
}

function KeyBoardRefreshEvent() {
    GetLetterType($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end