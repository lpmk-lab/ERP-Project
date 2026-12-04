$('title').html(get_current_organization_title() + "User");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_user').addClass('active-link');

$("#tab-main").tabs();

$("#hf_dept_id").hide();
$("#hf_station_id").hide();
$("#hf_userrole_id").hide();
$('#hf_warehouse').hide();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sysusers');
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

var station_id = "";
function Load_Station_Name_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/GetAllStation",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = data.d;
                $("#lookup_station_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'StationID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.StationName;
                    },
                    placeholder: "Choose Station Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_station_id").val("");
                        }
                        else {
                            station_id = $("#lookup_station_name").dxLookup("instance").option('value');
                            $('#hf_station_id').val(station_id);
                            $('#the_station_form .parsley-errors-list li').hide();
                        }                       
                    }              
                });
                if ($("#hf_station_id").val() != null || $("#hf_station_id").val() != "") {
                    $("#lookup_station_name").dxLookup('instance').option('value', $("#hf_station_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#region Load Department 
var dept_id = "";
function Load_Dept_Name_List() {
    var result = [{
        "DepartmentID": "7a15c82a-ca49-4ef7-8b97-747e027f0e5d",
        "DepartmentName": "System Administrator"
    },
    {
        "DepartmentID": "7a15c82a-ca49-4ef7-8b97-747sdse027f0e5d",
        "DepartmentName": "StationUser"
    }
    ];
    $("#lookup_dept_name").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,
        valueExpr: 'DepartmentID',
        displayExpr: function (item) {
            if (!item) {
                return "";
            }
            return item.DepartmentName;
        },
        placeholder: "Choose Department Name",
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_dept_id').val("");
            }
            else {
                $('#hf_dept_id').val($("#lookup_dept_name").dxLookup("instance").option('value'));
            }
        }
    });
    if ($("#hf_dept_id").val() != null || $("#hf_dept_id").val() != "") {
        $("#lookup_dept_name").dxLookup('instance').option('value', $("#hf_dept_id").val());
    }
}
//#endregion


var role_id = "";
function Load_RoleName_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_UserRole.asmx/GetAllUserRole",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_user_role").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'RoleID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.RoleName;
                    },
                    placeholder: "Choose Role Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_userrole_id").val("");
                        }
                        else {
                            role_id = $("#lookup_user_role").dxLookup("instance").option('value');
                            $('#hf_userrole_id').val(role_id);
                            $('#the_userrole_form .parsley-errors-list li').hide();
                        }
                    }
                });
                if ($("#hf_userrole_id").val() != null || $("#hf_userrole_id").val() != "") {
                    $("#lookup_user_role").dxLookup('instance').option('value', $("#hf_userrole_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
var warehouse_id = "";
//function Load_Warehouse_List() {
//    Pace.start();
//    $.ajax({

//        url: baseUrl() + "Modules/GNG/WebServices/WebService_Warehouse.asmx/GetAllWarehouseJSON",
//        data: JSON.stringify({
//            RequestID: get_current_user_id()
//        }),
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {
//                var result = JSON.parse(data.d);
//                $("#lookup_warehouse").dxLookup({
//                    items: result,
//                    showClearButton: true,
//                    valueExpr: 'WarehouseID',
//                    closeOnOutsideClick: true,
//                    displayExpr: function (item) {
//                        if (!item) {
//                            return "";
//                        }

//                        return item.WarehouseName;
//                    },
//                    placeholder: "Choose Warehouse",

//                    showPopupTitle: false,
//                    onValueChanged: function (e) {
//                        if (e.value === "null" || e.value == null) {
//                            //commodity_id = "";
//                            $("#hf_warehouse").val("");
//                        }
//                        else {
//                            warehouse_id = $("#lookup_warehouse").dxLookup("instance").option('value');
//                            $('#hf_warehouse').val(warehouse_id);
//                            $('#warehouse_form .parsley-errors-list li').hide();
//                        }
                      
//                        if ($("#lookup_warehouse").dxLookup("instance").option('value') == null) {
//                            warehouse_id = '';
//                        }
//                        $('#hf_warehouse').val(warehouse_id);
//                    }
//                });
//                if ($("#hf_warehouse").val() != null || $("#hf_warehouse").val() != "") {
//                    $("#lookup_warehouse").dxLookup('instance').option('value', $("#hf_warehouse").val());
//                }

//            }
//        },
//        error: function (xhr, msg) {
//            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

//        }
//    });
//}

if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_RoleName_List();
    Load_Dept_Name_List();
    Load_Station_Name_List();
    //Load_Warehouse_List();
    GetUserDetail(GetURLData('id'));
    //GetUserAddition(GetURLData('id'));
}
else {
    Load_RoleName_List();
    Load_Dept_Name_List();
    Load_Station_Name_List();
    //Load_Warehouse_List();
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

function SaveUser() {
    if (SaveRecordVerification() == false)
        return;

    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/Save_User",
        data: "{ " +
            "'sysuser_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'sysuser_code':'" + $("#tb_code").val() + "' " +
            ",'sysuser_name':'" + $("#tb_name").val() + "' " +
            ",'dept_id':'" + $('#hf_dept_id').val() + "' " +
            ",'station_id':'" + station_id + "' " +
            ",'role_id':'" + role_id + "' " +
            ",'password':'" + $("#tb_password").val() + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            ", 'Addition_ID': '" + $("#tb_id_addition").val() + "' " +
            ",'warehouse':'" + warehouse_id + "' " +
            ",'mobile':'" + $("#tb_mobile").val() + "' " +
            ",'is_login':'" +" false" + "' " +
            ",'device_type':'" + ""+ "' " +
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

                //window.history.replaceState({}, document.title, "sysuser?id=" + data.d.toString().split('~')[1]);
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

    $("#hf_dept_id").val("");
    $("#lookup_dept_name").dxLookup('instance').option('value', "");
    
    $("#hf_station_id").val("");
    $("#lookup_station_name").dxLookup('instance').option('value', "");


    $("#hf_userrole_id").val("");
    $("#lookup_user_role").dxLookup('instance').option('value', "");

    //$("#tb_id_addition").val("");
    //$("#tb_mobile").val("");
    //$("#hf_warehouse").val("");
    //$("#lookup_warehouse").dxLookup('instance').option('value', "");
    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_remark").val("");
    $("#tb_email").val("");
    $("#tb_password").val("");


    $("#lbl_created").text("");
    $("#lbl_modified").text("");
  
    $("#tb_password").prop("disabled", false);
    $("#tb_password").prop("required", true);
    $('#dialogBox_Detail_Form').modal('show');

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "sysuser");
}
//#endregion


function GetUserDetail(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetUser",
        data: "{ " +
            "'sysuser_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["UserID"]);
                $("#tb_password").prop("disabled", true);
                $("#tb_password").prop("required", false);
                $("#tb_code").val(data.d["UserCode"]);
                $("#tb_name").val(data.d["UserName"]);
                $("#tb_remark").val(data.d["Note"]);
                $("#tb_email").val(data.d["Email"]);
                $("#tb_password").val(data.d["Password"]);
                $("#tb_password").attr("disabled", "disabled");

                $("#hf_dept_id").val(data.d["DepartmentID"]);
                Load_Dept_Name_List();
                $("#hf_station_id").val(data.d["StationID"]);
                station_id = data.d["StationID"];
                Load_Station_Name_List();
                $("#hf_userrole_id").val(data.d["RoleID"]);
                role_id = data.d["RoleID"];
                Load_RoleName_List();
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
//function GetUserAddition(id) {
//    Pace.start();
//    $.ajax({
//        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetUserAddition",
//        data: "{ " +
//            "'sysuser_id':'" + id + "' " +
//            ",'RequestID':'" + get_current_user_id() + "' " +
//            " }",
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {

//                $("#tb_id_addition").val(data.d["UserAdditionalID"]);
//                $("#tb_mobile").val(data.d["MobileUserType"]); 
//                $("#hf_warehouse").val(data.d["WareHouseID"]);
                
//                $("#lookup_warehouse").dxLookup('instance').option('value', data.d["WareHouseID"]);

               
                           

//            }
//            else {
//                ShowBoxMessage("Oops, we can't find the record. ");
//            }

//        },
//        error: function (xhr, msg) {
//            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

//        }
//    });
//}

//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteUser");
}
function DeleteUser() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/Delete_User",
        data: "{ " +
            "'sysuser_id':'" + $("#tb_id").val() + "' " +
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
                window.history.replaceState({}, document.title, "sysuser");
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
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetUserDetail(data.d.toString().split('~')[1]);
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

function GoDepartmentDetail() {
    window.open();
}

function GoUserRoleDetail() {
    window.open('roledetail?id=' + role_id);
}
function GoWarehouseDetail() {
    window.open('warehouse_detail?id=' + warehouse_id, '_blank');
}
//#endregion