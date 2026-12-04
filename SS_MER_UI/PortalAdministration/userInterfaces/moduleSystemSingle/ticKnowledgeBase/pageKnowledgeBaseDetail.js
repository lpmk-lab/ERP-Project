$('title').html(get_current_organization_title() + "KnowledgeBase Detail");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_knowledge').addClass('active-link');

$("#tab-main").tabs();
$('#hf_knowledge_gp_id').hide();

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
    selector: '#tb_info',
    plugins: "autoresize",
    autoresize_on_init: false,
    min_height: 800,
    menubar: false,
    statusbar: false,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});



var prepared_Date = ConvertDate(new Date());

$("#dtp_preparedOn").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "dd/MM/yyyy",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        prepared_Date = ConvertDate($("#dtp_preparedOn").dxDateBox('instance').option('value'));
    }
});

var approved_Date = ConvertDate(new Date());

$("#dtp_approvedOn").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "dd/MM/yyyy",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        approved_Date = ConvertDate($("#dtp_approvedOn").dxDateBox('instance').option('value'));
    }
});


Status();
Load_PreparedBy_List();
Load_ApprovedBy_List();
Load_GroupName_List();

if (GetURLData('id') != null && GetURLData('id') != "") {

    
    GetKnowledgeBase(GetURLData('id'));
}
else {

    LoadNew();
    

}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function RefreshItem() {

    if ($("#tb_id").val() != "") {
        GetKnowledgeBase($("#tb_id").val());
    }
    else {
        GetKnowledgeBase(GetURLData('id'));
    }
}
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


function SaveKnowledgeBase() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBase.asmx/SaveKnowledgeBase",
        data: "{ " +
            "'knowledge_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            //",'request_id':'" + dailyReport_id.val() + "' " +
            ",'knowledge_no':'" + $("#tb_knowledgeNo").val() + "' " +
            ",'knowledge_group_id':'" + group_id + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'status_id':'" + status_id + "' " +
            ",'information':'" + esc_quot(tinyMCE.get('tb_info').getContent()) + "' " +
            //",'report_information':'" + $("#tb_report_info").val() + "' " +
            //",'report_information':'" + esc_quot(tinyMCE.get('tb_report_info').getContent()) + "' " +
            ",'prepared_by_id':'" + preparedBy_id + "' " +
            ",'perpared_on':'" + prepared_Date + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'approved_by_id':'" + approvedBy_id + "' " +
            ",'approved_on':'" + approved_Date + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'search_keyword':'" + $("#tb_searchKeyword").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#tb_id").val(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");
                window.history.replaceState({}, document.title, "knowledge_detail?id=" + data.d.toString().split('~')[1]);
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
    new_Attachment();
    $("#tab_detail_header").html('Create New KnowledgeBase');
    $("#tb_id").val("");

    $("#tb_knowledgeNo").val("");
    $("#hf_status").val("New");
    $("#lookup_status").val("");
    $("#hf_knowledge_gp_id").val("");
    $("#lookup_knowledge_gp_id").val("");
    $("#tb_title").val("");
    $("#tb_info").val("");
    tinymce.get('tb_info').setContent('');

    $("hf_preparedBy").val("");
    $("#lookup_preparedBy").val("");

    $("#hf_approvedBy").val("");
    $("#lookup_approvedBy").val("");

    $("#tb_searchKeyword").val("");
    $("#tb_remark").val("");
    Status();
    Load_PreparedBy_List();
    Load_ApprovedBy_List();
    Load_GroupName_List();
    var preparedOn = ConvertDate(new Date());

    $("#dtp_preparedOn").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "MM/dd/yyyy",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            preparedOn = ConvertDate($("#dtp_preparedOn").dxDateBox('instance').option('value'));
        }
    });

    var approvedOn = ConvertDate(new Date());

    $("#dtp_approvedOn").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "MM/dd/yyyy",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            approvedOn = ConvertDate($("#dtp_approvedOn").dxDateBox('instance').option('value'));
        }
    });


    
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "knowledge_detail");
    $('#dialogBox_Detail_Form').modal('show');
    $("#tb_request_type").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_report_by').focus();
    });



}
//#endregion

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteKnowledgeBase");
}
function DeleteKnowledgeBase() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBase.asmx/DeleteKnowledgeBase",
        data: "{ " +
            "'knowledge_id':'" + $("#tb_id").val() + "' " +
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
                window.history.replaceState({}, document.title, "knowledge_detail");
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
function GetKnowledgeBase(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBase.asmx/GetKnowledgeBase",
        data: "{ " +
            "'request_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                request_attachment_type = "knowledge";
                request_attachment_id = "request_id";
                request_attachment_no = "KnowledgeNo";

                $("#tb_id").val(data.d["KnowledgeID"]);

                $("#tab_detail_header").html(data.d["RequestID"]);

                $("#tb_knowledgeNo").val(data.d["KnowledgeNo"]);

                $("#hf_knowledge_gp_id").val(data.d["KnowledgeGroupID"]);

                //$("#tb_info").val(data.d["Information"]);

                $('#tb_info').html(data.d["Information"]);
                tinymce.get('tb_info').setContent(data.d["Information"]);

                $("#hf_status").val(data.d["Status"]);
                $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
                $("#tb_title").val(data.d["Title"]);




                $("#hf_preparedBy").val(data.d["PreparedBy"]);


                var prepared_date = new Date(JsonDateToFormat(data.d["PreparedOn"], 'MM-DD-YYYY'));
                $("#dtp_preparedOn ").dxDateBox({
                    type: "date",
                    value: prepared_date,
                });

                $("#hf_approvedBy").val(data.d["ApprovedBy"]);


                var approved_date = new Date(JsonDateToFormat(data.d["ApprovedOn"], 'MM-DD-YYYY'));
                $("#dtp_approvedOn ").dxDateBox({
                    type: "date",
                    value: approved_date,
                });

                $("#tb_remark").val(data.d["Remark"]);
                $("#tb_searchKeyword").val(data.d["SearchKeywords"]);
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lookup_knowledge_gp_id").dxLookup('instance').option('value', $("#hf_knowledge_gp_id").val());

                $("#lookup_preparedBy").dxLookup('instance').option('value', $("#hf_preparedBy ").val());

                $("#lookup_approvedBy").dxLookup('instance').option('value', $("#hf_approvedBy").val());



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
var group_id;

function Load_GroupName_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBaseGroup.asmx/GetAllKnowledgeBaseGroupJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_knowledge_gp_id").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'KnowledgeGroupID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.GroupName;
                    },
                    placeholder: "Knowledge Group Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            group_id = get_current_user_id();
                        }
                        else {
                            group_id = $("#lookup_knowledge_gp_id").dxLookup("instance").option('value');
                            $('#knowledge_form .parsley-errors-list').hide();
                        }

                        $("#hf_knowledge_gp_id").val(group_id);

                    }


                });
                //if ($("#hf_report_by").val() != null || $("#hf_report_by").val() != "") {
                //    $("#lookup_report_by").dxLookup('instance').option('value', $("#hf_report_by").val());
                //}
                if (group_id != null || group_id != "") {
                    $("#lookup_knowledge_gp_id").dxLookup('instance').option('value', $("#hf_knowledge_gp_id").val());
                    //reportBy_id = get_current_user_id();
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}



var preparedBy_id = get_current_user_id();

function Load_PreparedBy_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJson",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_preparedBy").dxLookup({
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
                    placeholder: "Prepared Person",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            preparedBy_id = get_current_user_id();
                        }
                        else {
                            preparedBy_id = $("#lookup_preparedBy").dxLookup("instance").option('value');
                        }

                        $("#hf_preparedBy").val(preparedBy_id);

                    }


                });
                //if ($("#hf_report_by").val() != null || $("#hf_report_by").val() != "") {
                //    $("#lookup_report_by").dxLookup('instance').option('value', $("#hf_report_by").val());
                //}
                if (preparedBy_id != null || preparedBy_id != "") {
                    $("#lookup_preparedBy").dxLookup('instance').option('value', $("#hf_preparedBy").val());
                    //reportBy_id = get_current_user_id();
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var approvedBy_id = get_current_user_id();

function Load_ApprovedBy_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJson",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_approvedBy").dxLookup({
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
                    placeholder: "Approved Person",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            approvedBy_id = get_current_user_id();
                        }
                        else {
                            approvedBy_id = $("#lookup_approvedBy").dxLookup("instance").option('value');
                        }

                        $("#hf_approvedBy").val(approvedBy_id);

                    }


                });
                //if ($("#hf_report_by").val() != null || $("#hf_report_by").val() != "") {
                //    $("#lookup_report_by").dxLookup('instance').option('value', $("#hf_report_by").val());
                //}
                if (approvedBy_id != null || approvedBy_id != "") {
                    $("#lookup_approvedBy").dxLookup('instance').option('value', $("#hf_approvedBy").val());
                    //reportBy_id = get_current_user_id();
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}



var status_id = "New";
function Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Confirmed",
        "StatusName": "Confirmed"
    },
    {
        "StatusID": "Approved",
        "StatusName": "Approved"
    }];

    $("#lookup_status").dxLookup({
        items: result,
        showClearButton: true,
        valueExpr: 'StatusID',
        closeOnOutsideClick: true,
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Status",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                status_id = "New";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
            }
            $("#hf_status").val(status_id);
        }


    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());

        //if (status_id.val() != null || status_id.val() != "") {
        //    $("#lookup_report_status").dxLookup('instance').option('value', status_id.val());

        //}

    }
}
function GoKnowledgeBaseGroup() {
    window.open('knowledge_group_detail?id=' + group_id, '_blank');
}
function GoPreparedBy() {
    window.open('sysuser?id=' + preparedBy_id, '_blank');
}
function GoApprovedBy() {
    window.open('sysuser?id=' + approvedBy_id, '_blank');
}

checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/knowledge');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBase.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetKnowledgeBase(data.d.toString().split('~')[1]);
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