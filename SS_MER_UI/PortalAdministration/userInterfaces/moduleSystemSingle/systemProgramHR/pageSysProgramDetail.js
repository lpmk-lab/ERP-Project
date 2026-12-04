$('title').html(get_current_organization_title() + "Program");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_program').addClass('active-link');
AutoScrollToGroupMenu('menu_system_program');

$("#tab-main").tabs();

$("#hf_group_id").hide();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sysprograms');
    }
    else {
        window.close();
    }

}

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

function loadRefresh() {
     group_id = "";
    Load_Group_Name_List();
    $("#lookup_group_name").dxLookup("instance").option('value', '');
    $('#hf_group_id').val('');
}
var group_id = "";
function Load_Group_Name_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgramGroup.asmx/GetAllProgramgroupJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_group_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'SystemGroupID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.GroupName;
                    },
                    placeholder: "Choose Group Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_group_id").val("");
                        }
                        else {
                            group_id = $("#lookup_group_name").dxLookup("instance").option('value');
                            $('#hf_group_id').val(group_id);
                            
                        }
                    }


                });
                if ($("#hf_group_id").val() != null || $("#hf_group_id").val() != "") {
                    $("#lookup_group_name").dxLookup('instance').option('value', $("#hf_group_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


if (GetURLData('id') != null && GetURLData('id') != "") {

    Load_Group_Name_List();
    GetProgramDetail(GetURLData('id'));
}
else {
    Load_Group_Name_List();
    LoadNew();
}


//Save_region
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

function SaveProgram() {
    if (SaveRecordVerification() == false)
        return;

    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgram.asmx/Save_Program",
        data: "{ " +
            "'program_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'program_code':'" + $("#tb_code").val() + "' " +
            ",'program_name':'" + $("#tb_name").val() + "' " +
            ",'group_id':'" + group_id + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);

                ShowSuccessMessage("Saved.");

                window.history.replaceState({}, document.title, "sysprogram?id=" + data.d.toString().split('~')[1]);
            }

            //else if (data.d.toString().split('~')[0] == "Error") {
            //    ShowErrorBoxMessage("Duplicate Program name");

            //}

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#end Save_region

//#region New Record
function LoadNew() {
    Pace.start();

    $("#tb_id").val("");
    $("#tab_detail_header").html('Create Program');
    
    $("#hf_group_id").val("");
    $("#lookup_group_name").dxLookup('instance').option('value', "");

    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_remark").val("");
    
    $("#lbl_created").text("");
    $("#lbl_modified").text("");

    $('#dialogBox_Detail_Form').modal('show');

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "sysprogram");
}
//#endregion


function GetProgramDetail(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgram.asmx/GetProgram",
        data: "{ " +
            "'program_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SysProgramID"]);
                

                $("#tb_code").val(data.d["ProgramCode"]);
                $("#tb_name").val(data.d["ProgramName"]);
                $("#tb_remark").val(data.d["Note"]);
                
              
                $("#hf_group_id").val(data.d["SystemGroupID"]);
                $("#lookup_group_name").dxLookup('instance').option('value', data.d["SystemGroupID"]);


                $("#lbl_created").text("Created By : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("Modified By : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));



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

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteProgram");
}
function DeleteProgram() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgram.asmx/Delete_Program",
        data: "{ " +
            "'program_id':'" + $("#tb_id").val() + "' " +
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
                window.history.replaceState({}, document.title, "sysprogram");
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString());
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

checkedSinglePage();

//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysProgram.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetProgramDetail(data.d.toString().split('~')[1]);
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

function GoGroupDetail() {
    window.open('programGroup?id=' + group_id);
}

//#endregion