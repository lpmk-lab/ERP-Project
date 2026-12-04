$('title').html(get_current_organization_title() + "System Roles");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_user_role').addClass('active-link');
AutoScrollToGroupMenu('menu_user_role');


$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetUserRole(GetURLData('id'));
}
else {
    LoadNew();
}



function RefreshItem() {

    if ($("#tb_id").val() != "") {
        GetUserRole($("#tb_id").val());
    }
    else {
        GetUserRole(GetURLData('id'));
    }

}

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

var menu_check_list = '';
function SaveUserRole() {
    if (SaveRecordVerification() == false)
        return;

    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/SaveUserRole",
        data: "{ " +
            "'record_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'role_name':'" + $("#tb_name").val() + "' " +
            ",'role_code':'" + $("#tb_code").val() + "' " +

            ",'RequestID':'" + get_current_user_id() + "' " +



            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");
                Load_Program_Roles($("#tb_id").val());
                Load_Menu_Roles($("#tb_id").val());
                var url = "";
                if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
                if ($("#tb_id").val() == $.cookie('roleid')) {
                    ShowConfirmation("Your menu is changed.Do You want to log out to see changes?", "dologout");
                }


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


function dologout() {
    isclicklogout = false;
    //if (value == 'dologout')
    //    isclicklogout = true;

    $.ajax({
        url: baseUrl() + "WebServices/WebService_System.asmx/do_logout",
        data: "{ " +
            "'isclicklogout':'" + isclicklogout + "' " +
            ",'userid':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $.cookie('userid', "", { expires: 1, path: '/' });
                $.cookie('usercode', "", { expires: 1, path: '/' });
                $.cookie('username', "", { expires: 1, path: '/' });
                $.cookie('refid', "", { expires: 1, path: '/' });
                $.cookie('reftype', "", { expires: 1, path: '/' });
                $.cookie('roleid', "", { expires: 1, path: '/' });
                $.cookie('rolename', "", { expires: 1, path: '/' });
                $.cookie('rolemenu', "", { expires: 1, path: '/' });
                $.cookie('DepartmentID', "", { expires: 1, path: '/' });
                $.cookie('DepartmentName', "", { expires: 1, path: '/' });

                localStorage.removeItem('MeetingAgenda');
                localStorage.removeItem('MeetingMinute');
                localStorage.removeItem('SysConfig');
                localStorage.removeItem('MeetingRequest');
                localStorage.removeItem('UserControl');
                localStorage.clear();
                sessionStorage.clear();

                GotoPage('portal/login');
            }
            else if (data.d.toString().split('~')[0] != "Error") {
                ShowErrorMessage(data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

//#region New Record
function LoadNew() {
    Pace.start();
    //$("#tab_detail_header").html('Add New User Role');

    $("#tb_id").val("");
    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#tb_menu").val("");

    $("#tb_name").focus();


    //$('#menu - list').empty();
    $('#table_item_list').empty();
    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "roledetail");
    // Load_Menus();
    //var id = "";
    //Load_SysMenu_TreeView(id);
    //for (var i = 0; i < menu_list_id.length; i++) {// all menu id       
    //    $('#ch_menu_' + menu_list_id[i]).prop('checked', false);
    //}
}


function GetUserRole(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/GetUserRole",
        data: "{ " +
            "'record_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["RoleID"]);

                $("#tab_detail_header").html(data.d["RoleName"]);

                $("#tb_name").val(data.d["RoleName"]);
                $("#tb_code").val(data.d["RoleCode"]);
                $("#tb_menu").val(data.d["RoleMenu"]);
                $("#lbl_created").text("Created By : " + data.d["CreatedByCode"] + " on " + moment(data.d["CreatedOn"]).format('DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("Modified By : " + data.d["ModifiedByCode"] + " on " + moment(data.d["ModifiedOn"]).format('DD/MM/YYYY HH:mm'));


                Load_Program_Roles(id);
                Load_Menu_Roles(id);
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

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteUserRole");
}
function DeleteUserRole() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/DeleteUserRole",
        data: "{ " +
            "'record_id':'" + $("#tb_id").val() + "' " +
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
                ShowErrorBoxMessage("Oops," + data.d.toString());
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion



//#region User Program Roles
function Load_Program_Roles(id) {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/GetProgramUserRole",
        data: "{ " +
            "'roleid':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                generate_program_roles(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function generate_program_roles(records) {
    var allCardsCodeITEM = '';
    rowindex = 0;

    $.each(records, function (key, val) {
        rowindex++;


        _isCreate = "";
        if (records[key]['AllowCreate'] == true) _isCreate = "checked";
        _isUpdate = "";
        if (records[key]['AllowUpdate'] == true) _isUpdate = "checked";
        _isView = "";
        if (records[key]['AllowView'] == true) _isView = "checked";
        _isDelete = "";
        if (records[key]['AllowDelete'] == true) _isDelete = "checked";
        _isAllowDecision = "";
        if (records[key]['AllowDecision'] == true) _isAllowDecision = "checked";
        _isAllowAllDepartment = "";
        if (records[key]['AllowAllDepartment'] == true) _isAllowAllDepartment = "checked";

        the_item_template = $('#template_item_row').html();
        allCardsCodeITEM += the_item_template.replace()
            .replace("[ProgramID]", records[key]['SysProgramID'])
            .replace("[ProgramID]", records[key]['SysProgramID'])
            .replace("[ProgramID]", records[key]['SysProgramID'])
            .replace("[ProgramID]", records[key]['SysProgramID'])
            //.replace("[ProgramID]", records[key]['SysProgramID'])
            //.replace("[ProgramID]", records[key]['SysProgramID'])

            .replace("[ProgramName]", records[key]['ProgramName'])
            .replace("[is_create_checked]", _isCreate)
            .replace("[is_view_checked]", _isView)
            .replace("[is_update_checked]", _isUpdate)
            .replace("[is_delete_checked]", _isDelete);
        //.replace("[is_allowdecision_checked]", _isAllowDecision)
        //.replace("[is_allowalldepartment_checked]", _isAllowAllDepartment);




    });
    if (rowindex == 0) $('#panel_item_list').hide();
    else {
        $('#panel_item_list').show();
    }

    $('#table_item_list').empty();
    $('#table_item_list').append(allCardsCodeITEM);

}

function SetProgramRoles(id, type, control) {
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/SetProgramRoles",
        data: "{ " +
            "'role_id':'" + $("#tb_id").val() + "' " +
            ",'program_id':'" + id + "' " +
            ",'type':'" + type + "' " +
            ",'data':'" + ($(control).is(":checked")) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Updated Successfully.");

            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                GetUserRole(GetURLData('id'));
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
        GotoPage('Portal/roles');
    }
    else {
        window.close();
    }

}

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetUserRole(data.d.toString().split('~')[1]);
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

//#region User Role Menu
function Load_Menu_Roles(id) {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/GetUserRoleMenu",
        data: "{ " +
            "'roleid':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                generate_menu_roles(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function generate_menu_roles(records) {
    var allCardsCodeMenu = '';
    rowindex = 0;
    var header_menu = '';
    $.each(records, function (key, val) {
        rowindex++;
        _isView = "";
        if (records[key]['AllowView'] == true) _isView = "checked";
        if (records[key]['IsHeader'] == false) {
            header_menu = '&nbsp;&nbsp;' + " " + records[key]['MenuName'];
        }
        else {
            header_menu = ' <b>' + records[key]['MenuName'] + '</b>';
        }
        the_menu_template = $('#template_menu_row').html();
        allCardsCodeMenu += the_menu_template.replace()
            .replace("[SysMenuID]", records[key]['SysMenuID'])
            .replace("[MenuName]", header_menu)
            .replace("[is_view_checked]", _isView)
    });
    if (rowindex == 0) $('#panel_menu_list').hide();
    else {
        $('#panel_menu_list').show();
    }

    $('#table_menu_list').empty();
    $('#table_menu_list').append(allCardsCodeMenu);

}

function SetMenuRoles(id, type, control) {
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/SetMenuRoles",
        data: "{ " +
            "'role_id':'" + $("#tb_id").val() + "' " +
            ",'menu_id':'" + id + "' " +
            ",'type':'" + type + "' " +
            ",'data':'" + ($(control).is(":checked")) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Updated Successfully.");
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                GetUserRole(GetURLData('id'));
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion




