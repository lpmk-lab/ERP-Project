$('title').html(get_current_organization_title() + "Setting");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system1_setting').addClass('active-link');

$("#tab-main").tabs();

//$("#hf_group_id").hide();



function Refresh() {
    GotoPage('Portal/syssetting');
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysSetting.asmx/GetAllSettingJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_id").val(data.d["SettingID"]);

                var closedate = new Date(JsonDateToFormat(data.d["CloseDate"]));
                $("#dp_closedate").dxDateBox({
                    type: "date",
                    value: closedate
                });
                $("#tb_name").val(data.d["SoftwareName"]);
                $("#tb_version").val(data.d["Version"]);
                $("#tb_updatepath").val(data.d["UpdatePath"]);
                $("#tb_backuplocation").val(data.d["DBBackupLocation"]);
                $("#tb_backupdatabasename").val(data.d["DBBackupDatabaseName"]);
                $("#tb_backupconnection").val(data.d["DBBackupConnectionString"]);
                $("#tb_backupinitialname").val(data.d["DBBackupInitialName"]);
                $("#tb_warnrow").val(data.d["WarningRowCount"]);
                $("#tb_warndbsize").val(data.d["WarningDBSize"]);
                $("#tb_actualrow").val(data.d["ActualRowCount"]);
                $("#tb_actualdbsize").val(data.d["ActualDBSize"]);


                if (data.d['ForceUpdate'] == true)
                    $("#chk_forceupdate").prop("checked", true);
                else
                    $("#chk_forceupdate").prop("checked", false);

                if (data.d['EnableUpdate'] == true)
                    $("#chk_enableupdate").prop("checked", true);
                else
                    $("#chk_enableupdate").prop("checked", false);
                if (data.d['IsDBSizeLimit'] == true)
                    $("#chk_dbsize").prop("checked", true);
                else
                    $("#chk_dbsize").prop("checked", false);

                if (data.d['IsRowSizeLimit'] == true)
                    $("#chk_rowsize").prop("checked", true);
                else
                    $("#chk_rowsize").prop("checked", false);
                if (data.d['IsCloseDateLimit'] == true)
                    $("#chk_closedate").prop("checked", true);
                else
                    $("#chk_closedate").prop("checked", false);

                if (data.d['UseCloudService'] == true)
                    $("#chk_cloudservice").prop("checked", true);
                else
                    $("#chk_cloudservice").prop("checked", false);
                if (data.d['ExcelUpload24HourFormat'] == true)
                    $("#chk_excelupload").prop("checked", true);
                else
                    $("#chk_excelupload").prop("checked", false);
                //$("#lbl_created").text("Created By : " + data.d["CreatedByCode"] + " on " + moment(data.d["CreatedOn"]).format('DD / MM / YYYY HH:mm'));
                //$("#lbl_modified").text("Modified By: " + data.d["ModifiedByCode"] + " on " + moment(data.d["ModifiedOn"]).format('DD / MM / YYYY HH:mm'));

               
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

var close_Date = ConvertDate(new Date());
$("#dp_closedate").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        close_Date = ConvertDate($("#dp_closedate").dxDateBox('instance').option('value'));
    }
});

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}


//if (GetURLData('id') != null && GetURLData('id') != "") {

//    GetSettingDetail(GetURLData('id'));
//}
//else {
//    GetSettingDetail(GetURLData('id'));
//    //LoadNew();
//}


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

function SaveSetting() {
    if (SaveRecordVerification() == false)
        return;

    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysSetting.asmx/Save_Setting",
        data: "{ " +
            "'setting_id':'" + $("#tb_id").val() + "' " +
            ",'close_date':'" + close_Date + "' " +
            ",'software_name':'" + $("#tb_name").val() + "' " +
            ",'version':'" + $("#tb_version").val() + "' " +
            ",'update_path':'" + esc_quot($("#tb_updatepath").val()) + "' " +
            ",'bk_location':'" + $("#tb_backuplocation").val() + "' " +
            ",'bk_database':'" + $("#tb_backupdatabasename").val() + "' " +
            ",'bk_connection':'" + $("#tb_backupconnection").val() + "' " +
            ",'bk_initial':'" + $("#tb_backupinitialname").val() + "' " +
            ",'warn_row':'" + $("#tb_warnrow").val() + "' " +
            ",'warn_size':'" + $("#tb_warndbsize").val() + "' " +
            ",'actual_row':'" + $("#tb_actualrow").val() + "' " +
            ",'actual_size':'" + $("#tb_actualdbsize").val() + "' " +

            ",'force_update':'" + $("#chk_forceupdate").is(":checked") + "' " +
            ",'enable_update':'" + $("#chk_enableupdate").is(":checked") + "' " +
            ",'db_size':'" + $("#chk_dbsize").is(":checked") + "' " +
            ",'row_size':'" + $("#chk_rowsize").is(":checked") + "' " +
            ",'chkclose_date':'" + $("#chk_closedate").is(":checked") + "' " +
            ",'cloudservice':'" + $("#chk_cloudservice").is(":checked") + "' " +
            ",'excelupload':'" + $("#chk_excelupload").is(":checked") + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            
            
            
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);

                ShowSuccessMessage("Saved.");

                window.history.replaceState({}, document.title, "syssetting?id=" + data.d.toString().split('~')[1]);
            }

            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops."+data.d.toString().split('~')[1]);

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
//#end Save_region

////#region New Record
//function LoadNew() {
//    Pace.start();

//    $("#tb_id").val("");
//    $("#tab_detail_header").html('Create Program');

//    $("#hf_group_id").val("");
//    $("#lookup_group_name").dxLookup('instance').option('value', "");

//    $("#tb_code").val("");
//    $("#tb_name").val("");
//    $("#tb_remark").val("");

//    $("#lbl_created").text("");
//    $("#lbl_modified").text("");

//    $('#dialogBox_Detail_Form').modal('show');

//    $('.parsley-errors-list').hide();
//    window.history.replaceState({}, document.title, "sysprogram");
//}
////#endregion


function GetSettingDetail(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysSetting.asmx/GetSetting",
        data: "{ " +
            "'setting_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SettingID"]);

                var closedate = new Date(JsonDateToFormat(data.d["CloseDate"]));
                $("#dp_closedate").dxDateBox({
                    type: "date",
                    value: closedate
                });
                $("#tb_name").val(data.d["SoftwareName"]);
                $("#tb_version").val(NumberWithCommas(data.d["Version"]));
                $("#tb_updatepath").val(data.d["UpdatePath"]);
                $("#tb_backuplocation").val(data.d["DBBackupLocation"]);
                $("#tb_backupdatabasename").val(data.d["DBBackupDatabaseName"]);
                $("#tb_backupconnection").val(data.d["DBBackupConnectionString"]);
                $("#tb_backupinitialname").val(data.d["DBBackupInitialName"]);
                $("#tb_warnrow").val(NumberWithCommas(data.d["WarningRowCount"]));
                $("#tb_warndbsize").val(NumberWithCommas(data.d["WarningDBSize"]));
                $("#tb_actualrow").val(NumberWithCommas(data.d["ActualRowCount"]));
                $("#tb_actualdbsize").val(NumberWithCommas(data.d["ActualDBSize"]));
                

                if (data.d['ForceUpdate'] == true)
                    $("#chk_forceupdate").prop("checked", true);
                else
                    $("#chk_forceupdate").prop("checked", false);

                if (data.d['EnableUpdate'] == true)
                    $("#chk_enableupdate").prop("checked", true);
                else
                    $("#chk_enableupdate").prop("checked", false);
                if (data.d['IsDBSizeLimit'] == true)
                    $("#chk_dbsize").prop("checked", true);
                else
                    $("#chk_dbsize").prop("checked", false);

                if (data.d['IsRowSizeLimit'] == true)
                    $("#chk_rowsize").prop("checked", true);
                else
                    $("#chk_rowsize").prop("checked", false);
                if (data.d['IsCloseDateLimit'] == true)
                    $("#chk_closedate").prop("checked", true);
                else
                    $("#chk_closedate").prop("checked", false);

                if (data.d['UseCloudService'] == true)
                    $("#chk_cloudservice").prop("checked", true);
                else
                    $("#chk_cloudservice").prop("checked", false);
                if (data.d['ExcelUpload24HourFormat'] == true)
                    $("#chk_excelupload").prop("checked", true);
                else
                    $("#chk_excelupload").prop("checked", false);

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



checkedSinglePage();

