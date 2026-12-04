$('title').html(get_current_organization_title() + "Support Detail");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_support').addClass('active-link');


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
    selector: '#tb_description',
    //plugins: "autoresize",
    menubar: false,
    statusbar: false,
    autoresize_on_init: false,
    min_height: 350,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});


if (GetURLData('id') != null && GetURLData('id') != "") {

    Load_SupportBy_List();
    Load_Project_List();
    Load_Support_Type_List();
    Load_Support_Status_List();
    Load_ApprovedBy_List();

    GetSupport(GetURLData('id'));
}
else {

    LoadNew();
}

var support_Date = ConvertDate(new Date());

$("#dtp_supportDate").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "yyyy/MM/dd",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        support_Date = ConvertDate($("#dtp_supportDate").dxDateBox('instance').option('value'));
    }
});

var approve_date = ConvertDate(new Date());

$("#dtp_approvedDate").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "yyyy/MM/dd",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        approve_date = ConvertDate($("#dtp_approvedDate").dxDateBox('instance').option('value'));
    }
});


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


function SaveSupport() {

    var remote = false;
    var site = false;
    var radioValue = $("input[name='rdo']:checked").val();
    if (radioValue == "remote") remote = true;
    else if (radioValue == "site") site = true;

    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Supports.asmx/SaveTeamSupport",
        data: "{ " +
            "'support_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'support_no':'" + $("#tb_support_no").val() + "' " +
            ",'support_date':'" + support_Date + "' " +
            ",'project_id':'" + project_id + "' " +
            ",'request_by_info':'" + $("#tb_request_by").val() + "' " +
            ",'support_by_id':'" + supportBy_id + "' " +
            ",'module':'" + $("#tb_module").val() + "' " +
            ",'support_type':'" + supportType_id + "' " +
            ",'is_remote':'" + remote + "' " +
            ",'is_site_visit':'" + site + "' " +
            ",'duration':'" + $("#tb_duration").val() + "' " +
            ",'support_desc':'" + esc_quot(tinyMCE.get('tb_description').getContent()) + "' " +
            ",'support_status':'" + supportStatus_id + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'approved_by_id':'" + approvedBy_id + "' " +
            ",'approved_on':'" + approve_date + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_support_no").val(data.d.toString().split('~')[2]);
                ShowSuccessMessage("Saved.");

                window.history.replaceState({}, document.title, "supportdetail?id=" + data.d.toString().split('~')[1]);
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
    Pace.start();
    $("#tab_detail_header").html('Create New Finance Asset');
    $("#tb_id").val("");
    $("#tb_support_no").val("");

    var support_date = ConvertDate(new Date());
    $("#hf_support_status").val("New");
    Load_Support_Status_List();

    $("#dtp_supportDate").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "yyyy/MM/dd",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            support_date = ConvertDate($("#dtp_supportDate").dxDateBox('instance').option('value'));
        }
    });

    $("#hf_support_by").val("");

    Load_SupportBy_List();
    $("#hf_project").val("");
    Load_Project_List();
    $("#tb_module").val("");
    $("#tb_request_by").val("");

    $("#hf_support_type").val("");
    Load_Support_Type_List();



    $("#hf_approved_by").val("");
    Load_ApprovedBy_List();

    $("#tb_duration").val("");

    $("#tb_description").val("");


    if (tinymce.get('tb_description') != null)
        tinymce.get('tb_description').setContent('');

    var approve_date = ConvertDate(new Date());

    $("#dtp_approvedDate").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "yyyy/MM/dd",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            approve_date = ConvertDate($("#dtp_approvedDate").dxDateBox('instance').option('value'));
        }
    });

    $("#tb_remark").val("");


    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "support_detail");

}
//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSupport");
}
function DeleteSupport() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Supports.asmx/DeleteTeamSupport",
        data: "{ " +
            "'support_id':'" + $("#tb_id").val() + "' " +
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
function GetSupport(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Supports.asmx/GetTeamSupport",
        data: "{ " +
            "'support_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SupportID"]);

                $("#tab_detail_header").html(data.d["SupportID"]);

                $("#tb_support_no").val(data.d["SupportNo"]);

                var support_date = new Date(JsonDateToFormat(data.d["SupportDate"], 'YYYY-MM-DD'));
                $("#dtp_supportDate").dxDateBox({
                    type: "date",
                    value: support_date,
                });

                $("#hf_support_status").val(data.d["SupportStatus"]);



                $("#hf_support_by").val(data.d["SupportByID"]);

                $("#hf_project").val(data.d["ProjectID"]);

                $("#tb_request_by").val(data.d["RequestByInfo"]);

                $("#tb_module").val(data.d["Module"]);

                $("#hf_support_type").val(data.d["SupportType"]);

                $("#tb_duration").val(data.d["Duration"]);

                $("#tb_description").val(data.d["SupportDescription"]);
                tinymce.get('tb_description').setContent(data.d["SupportDescription"]);

                if (data.d["IsRemote"] == "1")
                    $("#remote").attr("checked", true);
                else if (data.d["IsSiteVisit"] == "1")
                    $("#site").attr("checked", true);

                $("#hf_approved_by").val(data.d["ApprovedBy"]);

                var approve_date = new Date(JsonDateToFormat(data.d["ApprovedOn"], 'YYYY-MM-DD'));
                $("#dtp_approvedDate").dxDateBox({
                    type: "date",
                    value: approve_date,
                });

                $("#tb_remark").val(data.d["Remark"]);

                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                $("#lookup_support_status").dxLookup('instance').option('value', $("#hf_support_status").val());

                $("#lookup_support_type").dxLookup('instance').option('value', $("#hf_support_type").val());
                

                $("#lookup_support_by").dxLookup('instance').option('value', $("#hf_support_by").val());

                $("#lookup_project").dxLookup('instance').option('value', $("#hf_project").val());

                $("#lookup_approved_by").dxLookup('instance').option('value', $("#hf_approved_by").val());

                ShowSuccessMessage("Loaded.");
                $('#dialogBox_Detail_Form').modal('show');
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



//take supportBy id
var supportBy_id = "";
Load_SupportBy_List();
function Load_SupportBy_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_support_by").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'UserID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UserName;
                    },
                    placeholder: "Select Suppporter",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            supportBy_id = "";
                        }
                        else {
                            supportBy_id = $("#lookup_support_by").dxLookup("instance").option('value');
                        }

                    }
                });
                if ($("#hf_support_by").val() != null || $("#hf_support_by").val() != "") {
                    $("#lookup_support_by").dxLookup('instance').option('value', $("#hf_support_by").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var project_id = "";
Load_Project_List();
function Load_Project_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Projects.asmx/GetAllProjectDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_project").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'ProjectID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ProjectCode;
                    },
                    placeholder: "Choose Project",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            project_id = "";
                        }
                        else {
                            project_id = $("#lookup_project").dxLookup("instance").option('value');
                        }
                    }
                });
                if ($("#hf_project").val() != null || $("#hf_project").val() != "") {
                    $("#lookup_project").dxLookup('instance').option('value', $("#hf_project").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var supportType_id = '';
function Load_Support_Type_List() {
    var result = [{
        "SupportTypeID": "Phone",
        "SupportTypeName": "Phone"
    },
    {
        "SupportTypeID": "Email",
        "SupportTypeName": "Email"
    },
    {
        "SupportTypeID": "Meeting at Support Site",
        "SupportTypeName": "Meeting at Support Site"
    },
    {
        "SupportTypeID": "Meeting at Request Site",
        "SupportTypeName": "Meeting at Request Site"
    },
    {
        "SupportTypeID": "Other",
        "SupportTypeName": "Other"
    }
    ];

    $("#lookup_support_type").dxLookup({
        items: result,
        showClearButton: true,
        valueExpr: 'SupportTypeID',
        closeOnOutsideClick: true,
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.SupportTypeName;
        },
        placeholder: "Select Category",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                supportType_id = "";

            }
            else {
                supportType_id = $("#lookup_support_type").dxLookup("instance").option('value');
            }
            $("#hf_support_type").val(supportType_id);
        }
    });
    if ($("#hf_support_type").val() != null || $("#hf_support_type").val() != "") {
        $("#lookup_support_type").dxLookup('instance').option('value', $("#hf_support_type").val());
    }

}

var supportStatus_id = '';
function Load_Support_Status_List() {
    var result = [{
        "SupportStatusID": "New",
        "SupportStatusName": "New"
    }, {
        "SupportStatusID": "Pending",
        "SupportStatusName": "Pending"
    },

    {
        "SupportStatusID": "Completed",
        "SupportStatusName": "Completed"
    }
    ];

    $("#lookup_support_status").dxLookup({
        items: result,
        showClearButton: true,
        valueExpr: 'SupportStatusID',
        closeOnOutsideClick: true,
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.SupportStatusName;
        },
        placeholder: "Select Status",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                supportStatus_id = "";

            }
            else {
                supportStatus_id = $("#lookup_support_status").dxLookup("instance").option('value');
            }
            $("#hf_support_status").val(supportStatus_id);
        }
    });
    if ($("#hf_support_status").val() != null || $("#hf_support_status").val() != "") {
        $("#lookup_support_status").dxLookup('instance').option('value', $("#hf_support_status").val());
    }

}


var approvedBy_id = "";
Load_ApprovedBy_List();
function Load_ApprovedBy_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_approved_by").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'UserID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UserName;
                    },
                    placeholder: " ",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            approvedBy_id = "";
                        }
                        else {
                            approvedBy_id = $("#lookup_approved_by").dxLookup("instance").option('value');
                        }

                    }
                });
                if ($("#hf_approved_by").val() != null || $("#hf_approved_by").val() != "") {
                    $("#lookup_approved_by").dxLookup('instance').option('value', $("#hf_approved_by").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GoProjectDetail() {
    window.open('project_detail?id=' + project_id, '_blank');
}

function GoApprovedByDetail() {
    window.open('sysuser?id=' + approvedBy_id, '_blank');
}

function GoSupportByDetail() {
    window.open('sysuser?id=' + supportBy_id, '_blank');
}

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/support');
    }
    else {
        window.close();
    }

}

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Supports.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetSupport(data.d.toString().split('~')[1]);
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