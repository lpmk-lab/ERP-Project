$('title').html(get_current_organization_title() + "Company");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_system_company').addClass('active-link');
AutoScrollToGroupMenu('menu_system_company');

$("#tab-main").tabs();

//$("#hf_group_id").hide();



function Refresh() {
    GotoPage('Portal/syscompany');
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

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysCompany.asmx/GetCompany",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_id").val(data.d["CompanyID"]);
                $("#tab_detail_header").html(data.d["tb_company_name"]);
                $("#tb_company_name").val(data.d["CompanyName"]);
                $("#tb_company_code").val(data.d["CompanyCode"]);
                $("#tb_branch").val(data.d["BrandInfo"]);
                $("#tb_contact_info").val(data.d["ContactInformation"]);
                $("#tb_tax").val(data.d["Tax"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#tb_email_client").val(data.d["DefaultEmailClient"]);
                $("#tb_email_port").val(data.d["DefaultEmailClientPort"]);
                $("#tb_email_addr").val(data.d["DefaultEmailAddress"]);
                $("#tb_email_ccAddr").val(data.d["DefaultEmailCCAddress"]);
                $("#tb_email_pass").val(data.d["DefaultEmailPassword"]);
                $("#tb_fb").val(data.d["DefaultFacebook"]);
                $("#tb_website").val(data.d["DefaultWebsite"]);

                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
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

function SaveCompany() {
    if (SaveRecordVerification() == false)
        return;

    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysCompany.asmx/Save_Company",
        data: "{ " +
            "'company_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'company_code':'" + $("#tb_company_code").val() + "' " +
            ",'company_name':'" + $("#tb_company_name").val() + "' " +
            ",'branch_info':'" + $("#tb_branch").val() + "' " +
            ",'contact_info':'" + $('#tb_contact_info').val() + "' " +
            ",'tax':'" + $("#tb_tax").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'email_client':'" + $("#tb_email_client").val() + "' " +
            ",'email_port':'" + $('#tb_email_port').val() + "' " +
            ",'email_addr':'" + $("#tb_email_addr").val() + "' " +
            ",'email_ccAddr':'" + $("#tb_email_ccAddr").val() + "' " +
            ",'email_pwd':'" + $('#tb_email_pass').val() + "' " +
            ",'facebook':'" + $("#tb_fb").val() + "' " +
            ",'website':'" + $("#tb_website").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

                var url = "";
                if (GetURLData('id') == null || GetURLData('id') == "") {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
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


//function GetSettingDetail(id) {
//    Pace.start();
//    $.ajax({
//        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysSetting.asmx/GetSetting",
//        data: "{ " +
//            "'setting_id':'" + id + "' " +
//            ",'RequestID':'" + get_current_user_id() + "' " +
//            " }",
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {

//                $("#tb_id").val(data.d["SettingID"]);

//                var closedate = new Date(JsonDateToFormat(data.d["CloseDate"]));
//                $("#dp_closedate").dxDateBox({
//                    type: "date",
//                    value: closedate
//                });
//                $("#tb_name").val(data.d["SoftwareName"]);
//                $("#tb_version").val(NumberWithCommas(data.d["Version"]));
//                $("#tb_updatepath").val(data.d["UpdatePath"]);
//                $("#tb_backuplocation").val(data.d["DBBackupLocation"]);
//                $("#tb_backupdatabasename").val(data.d["DBBackupDatabaseName"]);
//                $("#tb_backupconnection").val(data.d["DBBackupConnectionString"]);
//                $("#tb_backupinitialname").val(data.d["DBBackupInitialName"]);
//                $("#tb_warnrow").val(NumberWithCommas(data.d["WarningRowCount"]));
//                $("#tb_warndbsize").val(NumberWithCommas(data.d["WarningDBSize"]));
//                $("#tb_actualrow").val(NumberWithCommas(data.d["ActualRowCount"]));
//                $("#tb_actualdbsize").val(NumberWithCommas(data.d["ActualDBSize"]));


//                if (data.d['ForceUpdate'] == true)
//                    $("#chk_forceupdate").prop("checked", true);
//                else
//                    $("#chk_forceupdate").prop("checked", false);

//                if (data.d['EnableUpdate'] == true)
//                    $("#chk_enableupdate").prop("checked", true);
//                else
//                    $("#chk_enableupdate").prop("checked", false);
//                if (data.d['IsDBSizeLimit'] == true)
//                    $("#chk_dbsize").prop("checked", true);
//                else
//                    $("#chk_dbsize").prop("checked", false);

//                if (data.d['IsRowSizeLimit'] == true)
//                    $("#chk_rowsize").prop("checked", true);
//                else
//                    $("#chk_rowsize").prop("checked", false);
//                if (data.d['IsCloseDateLimit'] == true)
//                    $("#chk_closedate").prop("checked", true);
//                else
//                    $("#chk_closedate").prop("checked", false);

//                if (data.d['UseCloudService'] == true)
//                    $("#chk_cloudservice").prop("checked", true);
//                else
//                    $("#chk_cloudservice").prop("checked", false);
//                if (data.d['ExcelUpload24HourFormat'] == true)
//                    $("#chk_excelupload").prop("checked", true);
//                else
//                    $("#chk_excelupload").prop("checked", false);

//                ShowSuccessMessage("Loaded.");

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



checkedSinglePage();

