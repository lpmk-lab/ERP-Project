$('title').html(get_current_organization_title() + "User");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_menu').addClass('active-link');
AutoScrollToGroupMenu('menu_system_menu');

$("#tab-main").tabs();

$('#hf_menu_id').hide();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$(document).ready(function () {
    $("#chk_isHeader").change(function () {
        if (this.checked) {
            $('#menu_group').css('display', 'none');
            $('#menu_logo').css('display', 'block');
            $('#sub_menu').css('display', 'none');
            $('#sub_menumm').css('display', 'none');
        }
        else {
            $('#menu_group').css('display', 'block');
            $('#menu_logo').css('display', 'none');
            $('#sub_menumm').css('display', 'block');
        }
    });
});

var menu_id = "";
function Load_Menu_Name_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/GetAllIsHeaderMenuJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                //var result = data.d;
                $("#lookup_menu_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'SysMenuID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.MenuName;
                    },
                    placeholder: "Choose Menu Group",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_menu_id").val("");
                        }
                        else {
                            menu_id = $("#lookup_menu_name").dxLookup("instance").option('value');
                            $('#hf_menu_id').val(menu_id);
                            $('#the_menu_form.parsley-errors-list li').hide();
                        }
                    }
                });
                if ($("#hf_menu_id").val() != null || $("#hf_menu_id").val() != "") {
                    $("#lookup_menu_name").dxLookup('instance').option('value', $("#hf_menu_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetMenuDetail(GetURLData('id'));
    Load_Menu_Name_List();
}
else {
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

function SaveMenu() {
    if (SaveRecordVerification() == false)
        return;
    //if ($("#chk_isHeader").is(":checked") == true) {
    //    if ($("#tb_logo").val() == null || $("#tb_logo").val() == "") {
    //        ShowErrorBoxMessage("Please fill logo name.");
    //        return;
    //    }
    //}
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/Save_Menu",
        data: "{ " +
            "'sysmenu_id':'" + $("#tb_id").val() + "' " +
            ",'menu_name':'" + $("#tb_name").val() + "' " +
            ",'menu_nameMM':'" + $("#tb_namemm").val() + "' " +
            ",'sub_menu_name':'" + $("#tb_subname").val() + "' " +
            ",'sub_menu_nameMM':'" + $("#tb_subnamemm").val() + "' " +
            ",'menu_logo':'" + $("#tb_logo").val() + "' " +
            ",'is_header':'" + $("#chk_isHeader").is(":checked") + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'headerMenu_id':'" + menu_id + "' " +
            ",'descrption':'" + esc_quot($("#tb_description").val()) + "' " +
            ",'menu_code':'" + esc_quot($("#tb_code").val()) + "' " +
            ",'menu_header_code':'" + esc_quot($("#tb_header_code").val()) + "' " +
            ",'link_page':'" + esc_quot($("#tb_link_page").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");
                var url = "";
                if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
                // window.history.replaceState({}, document.title, "sysmenu_detail?id=" + data.d.toString().split('~')[1]);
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
//#end Save_region

//#region New Record
function LoadNew() {
    Pace.start();

    $("#tb_id").val("");
    $("#tab_detail_header").html('Create Program');

    Load_Menu_Name_List();

    menu_id = "";
    $("#tb_name").val("");
    $("#tb_namemm").val("");
    $("#tb_subname").val("");
    $("#tb_subnamemm").val("");
    $("#tb_logo").val("");
    $("#tb_seq").val("");
    $("#tb_description").val("");
    $("#tb_code").val("");
    $("#tb_header_code").val("");
    $("#tb_link_page").val("");
    $('#chk_isHeader').prop('checked', false);
    $('#menu_group').css('display', 'block');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lookup_menu_name").dxLookup('instance').option('value', "");
    $("#hf_menu_id").val("");
    $('#dialogBox_Detail_Form').modal('show');

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "sysmenu_detail");
}
//#endregion


function GetMenuDetail(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/GetMenu",
        data: "{ " +
            "'sysmenu_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SysMenuID"]);
                $("#tb_name").val(data.d["MenuName"]);
                $("#tb_namemm").val(data.d["MenuNameMM"]);
                $("#tb_subname").val(data.d["SubMenuName"]);
                $("#tb_subnamemm").val(data.d["SubMenuNameMM"]);
                $("#tb_logo").val(data.d["MenuLogo"]);
                $("#tb_seq").val(data.d["Seq"]);
                $("#tb_description").val(data.d["Description"]);
                $("#tb_code").val(data.d["MenuCode"]);
                $("#tb_header_code").val(data.d["MenuHearderCode"]);
                $("#tb_link_page").val(data.d["LinkPage"]);
                if (data.d['IsHeader'] == true) {
                    $("#chk_isHeader").prop("checked", true);
                    $('#menu_group').css('display', 'none');
                    $('#menu_logo').css('display', 'block');
                    $('#sub_menu').css('display', 'none');
                    $('#sub_menumm').css('display', 'none');
                }
                else {
                    $("#chk_isHeader").prop("checked", false);
                    $('#menu_group').css('display', 'block');
                    $('#menu_logo').css('display', 'none');
                    $('#sub_menu').css('display', 'block');
                    $('#sub_menumm').css('display', 'block');
                }

                $("#hf_menu_id").val(data.d["HeaderMenuID"]);
                menu_id = data.d["HeaderMenuID"];
                Load_Menu_Name_List();
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy: " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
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
    ShowConfirmation("Are you sure you want to delete?", "Delete_Menu");
}

function Delete_Menu() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/Delete_Menu",
        data: "{ " +
            "'sysmenu_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                LoadNew();
                ShowSuccessMessage("Deleted.");
                window.history.replaceState({}, document.title, "sysmenu_detail");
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
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysMenu.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetMenuDetail(data.d.toString().split('~')[1]);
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


function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sysmenu_list');
    }
    else {
        GotoPage('Portal/sysmenu_list');
    }

}

//#endregion