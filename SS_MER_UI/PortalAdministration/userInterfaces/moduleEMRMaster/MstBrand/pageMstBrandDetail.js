$('title').html(get_current_organization_title() + "FDA Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_brand').addClass('active-link');
AutoScrollToGroupMenu('menu_brand');


$("#tab-main").tabs();






if (GetURLData('id') != null && GetURLData('id') != "") {
    GetBrand(GetURLData('id'));
   // request_attachment_type = "Project";
}
else {
    LoadNew();
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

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

function SaveBrand() {
    DoLog("<-Save Brand : Start ");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/SaveBrand",
        data: "{ " +
            "'Brand_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Brand_code':'" + $("#tb_code").val() + "' " +
            ",'Brand_name':'" + $("#tb_name").val() + "' " +
            ",'description':'" + $("#tb_des").val() + "' " +
            
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
               
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetBrand(data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');

                var url = "";
                if (GetURLData('id') !== null && GetURLData('id') !== "") {
                    url = document.location.href;
                    var urlSplit = url.split("#");
                    document.location = urlSplit[0];
                }

                else {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }
                
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    $("#panel_list_background").loading('stop');
    DoLog("<-Save Brand : End ");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<-Load New : Start ");
    Pace.start();
    
    $("#tab_detail_header").html('Create New City');
    $("#tb_id").val("");
    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_des").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_code").focus();

    window.history.replaceState({}, document.title, "mstBrand_detail");

    DoLog("<-Load New : End ");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteBrand");
}
function DeleteBrand() {
    DoLog("<-Delete Brand : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/DeleteBrand",
        data: "{ " +
            "'Brand_id':'" + $("#tb_id").val() + "' " +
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
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Delete Brand : End ");
    $("#panel_list_background").loading('stop');
}

//#endregion

//#region Load Record
function GetBrand(id) {
    DoLog("<-Get Brand : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/GetBrand",
        data: "{ " +
            "'Brand_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["BrandID"]);

                $("#tab_detail_header").html(data.d["tb_code"]);

                $("#tb_name").val(data.d["BrandName"]);
                $("#tb_code").val(data.d["BrandCode"]);
                $("#tb_des").val(data.d["Description"]);
               
               
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

               
               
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
    $("#panel_list_background").loading('stop');
    DoLog("<-Get Brand : End ");
}
//#endregion


function GoBrandDetail() {
    window.open('mstBrand_detail?id='  , '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_brands');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();
    DoLog("<-Single Search : Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetBrand(data.d.toString().split('~')[1]);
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
    DoLog("<-Single Search : End ");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

//shortcut
function KeyBoardSaveEvent() {
    SaveBrand();
}

function KeyBoardRefreshEvent() {
    GetBrand($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

