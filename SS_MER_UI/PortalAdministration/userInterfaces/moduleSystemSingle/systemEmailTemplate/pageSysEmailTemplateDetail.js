$('title').html(get_current_organization_title() + "Email Templates");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_emailTemp').addClass('active-link');
AutoScrollToGroupMenu('menu_emailTemp');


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
    selector: '#tb_body',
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
    LoadStatus();
    GetEmailTemp(GetURLData('id'));
    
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

function SaveEmailTemp() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_EmailTemplate.asmx/Save_EmailTemplate",
        data: "{ " +
            "'email_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'email_no':'" + $("#tb_no").val() + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'status':'" + $("#hf_status").val() + "' " +
            ",'email_body':'" + esc_quot(tinyMCE.get('tb_body').getContent()) + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                window.history.replaceState({}, document.title, "emailtemplatedetail?id=" + data.d.toString().split('~')[1]);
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
    $("#hf_status").val("Active");

    LoadStatus();
    if (tinymce.get('tb_body') != null)
        tinymce.get('tb_body').setContent('');


    $("#tab_detail_header").html('Create New Email Template');
    $("#tb_title").val("");
    $("#tb_remark").val("");
    $("#tb_no").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");


    $('.parsley-errors-list').hide();
    $("#tb_title").focus();

    window.history.replaceState({}, document.title, "sysrunningNo");
}

//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteEmailTemp");
}
function DeleteEmailTemp() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_EmailTemplate.asmx/Delete_EmailTemplate",
        data: "{ " +
            "'email_id':'" + $("#tb_id").val() + "' " +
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
function GetEmailTemp(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_EmailTemplate.asmx/getEmailTemplate",
        data: "{ " +
            "'email_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {


                $("#tb_id").val(data.d["EmailTemplateID"]);


                $("#tab_detail_header").html(data.d["Title"]);

                $("#tb_title").val(data.d["Title"]);
                $("#tb_no").val(data.d["EmailTemplateNo"]);
                $("#hf_status").val(data.d["Status"]);
                $("#tb_body").val(data.d["EmailBody"]);
                $("#tb_remark").val(data.d["Remark"]);

                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + moment(data.d["CreatedOn"]).format('DD / MM / YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + moment(data.d["ModifiedOn"]).format('DD / MM / YYYY HH:mm'));


                $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());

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

LoadStatus();

function LoadStatus() {
    var result = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Inactive",
        "StatusName": "Inactive"
    }
    ];

    $("#lookup_status").dxLookup({
        items: result,
        showClearButton: true,
        valueExpr: 'StatusID',
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Select Status",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $("#hf_status").val("");
            }
            else {
                $("#hf_status").val( $("#lookup_status").dxLookup("instance").option('value'));
            }
           
        }


    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }

}

function RefreshItem() {
    if ($("#tb_id").val() != "") {
        GetEmailTemp($("#tb_id").val());
    }
    else {
        GetEmailTemp(GetURLData('id'));
    }

}

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/email_templates');
    }
    else {
        window.close();
    }

}

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_EmailTemplate.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetEmailTemp(data.d.toString().split('~')[1]);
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

