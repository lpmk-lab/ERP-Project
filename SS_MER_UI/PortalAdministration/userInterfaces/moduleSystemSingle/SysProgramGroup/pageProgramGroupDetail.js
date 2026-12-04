$('title').html(get_current_organization_title() + "Program Groups");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_programGroup').addClass('active-link');
AutoScrollToGroupMenu('menu_programGroup');


$("#tab-main").tabs();
var user_Control = [];
user_Control = JSON.parse(localStorage.getItem('UserControl'));
if (user_Control != null) {
    if (user_Control.AllowCreate) {
        $(".usercontrol_create").css("display", "block");
    }
    if (user_Control.AllowDelete) {
        $(".usercontrol_delete").css("display", "block");
    }

};
tinymce.init({
    selector: '#tb_note',
    //plugins: "autoresize",
    statusbar: false,
    menubar: false,
    autoresize_on_init: false,
    min_height: 350,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});

if (GetURLData('id') != null && GetURLData('id') != "") {
   
    GetProgramGroup(GetURLData('id'));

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

function SaveProgramGroup() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/Save_SysProgramGroup",
        data: "{ " +
            "'progroup_id':'" + $("#tb_id").val() + "' " + 
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'progroup_code':'" + $("#tb_code").val() + "' " +
            ",'name':'" + $("#tb_name").val() + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'allow_use':'" + $("#chk_allowuse").is(":checked") + "' " +
            ",'note':'" + esc_quot(tinyMCE.get('tb_note').getContent()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                window.history.replaceState({}, document.title, "programgroupdetail?id=" + data.d.toString().split('~')[1]);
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
    
    if (tinymce.get('tb_note') != null)
        tinymce.get('tb_note').setContent('');

    $('#chk_allowuse').prop('checked', false);

    $("#tab_detail_header").html('Create New Program Group');
    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_seq").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");


    $('.parsley-errors-list').hide();
    $("#tb_title").focus();

    window.history.replaceState({}, document.title, "programGroup");
}

//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteProgramGroup");
}
function DeleteProgramGroup() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/Delete_SysProgramGroup",
        data: "{ " +
            "'progroup_id':'" + $("#tb_id").val() + "' " +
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
            else if (data.d.toString().split('~')[0] == "Error"){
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
function GetProgramGroup(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/getSysProgramGroup",
        data: "{ " +
            "'progroup_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {


                $("#tb_id").val(data.d["SystemGroupID"]);
                
                $("#tb_note").val(data.d["Note"]);
                tinymce.get('tb_note').setContent(data.d["Note"]);

                if (data.d['AllowUse'] == true)
                    $("#chk_allowuse").prop("checked", true);
                else
                    $("#chk_allowuse").prop("checked", false);

                $("#tb_code").val(data.d["GroupCode"]);
                $("#tb_name").val(data.d["GroupName"]);
                $("#tb_seq").val(data.d["GroupSeq"]);

                

                $("#lbl_created").text("Created By : " + data.d["CreatedByCode"] + " on " + moment(data.d["CreatedOn"]).format('DD / MM / YYYY HH:mm'));
                $("#lbl_modified").text("Modified By : " + data.d["ModifiedByCode"] + " on " + moment(data.d["ModifiedOn"]).format('DD / MM / YYYY HH:mm'));

                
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
        GetProgramGroup($("#tb_id").val());
    }
    else {
        GetProgramGroup(GetURLData('id'));
    }

}

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/programGroups');
    }
    else {
        window.close();
    }

}

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetProgramGroup(data.d.toString().split('~')[1]);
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

