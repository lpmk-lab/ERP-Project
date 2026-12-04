$('title').html(get_current_organization_title() + "Country Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_country').addClass('active-link');
AutoScrollToGroupMenu('menu_country');


$("#tab-main").tabs();





if (GetURLData('id') != null && GetURLData('id') != "") {
    
    GetCountry(GetURLData('id'));
    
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

function SaveCountry() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCountry.asmx/SaveCountry",
        data: "{ " +
            "'Country_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Country_code':'" + $("#tb_code").val() + "' " +
            ",'Country_name':'" + $("#tb_name").val() + "' " +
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
                GetCountry(data.d.toString().split('~')[1]);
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
}

//#endregion

//#region New Record
function LoadNew() {
   
    Pace.start();
    
    $("#tab_detail_header").html('Create New Township');
    $("#tb_id").val("");
    $("#tb_code").val("");
    $("#tb_name").val("");
    $("#tb_des").val("");
   

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

   
    $('#dialogBox_Detail_Form').modal('show');
    $("#tb_code").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_code').focus();
    });
    window.history.replaceState({}, document.title, "mstCountry_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCountry");
}
function DeleteCountry() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCountry.asmx/DeleteCountry",
        data: "{ " +
            "'Country_id':'" + $("#tb_id").val() + "' " +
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
                GotoPage('mstCountry_detail');
                
            }
            else {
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
function GetCountry(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCountry.asmx/GetCountry",
        data: "{ " +
            "'Country_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CountryID"]);

                $("#tab_detail_header").html(data.d["tb_code"]);

                $("#tb_code").val(data.d["CountryCode"]);
                $("#tb_name").val(data.d["CountryName"]);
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
}
//#endregion


//function GoCountryDetail() {
//    window.open('mstCountry_detail?id='  , '_blank');
//}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_countries');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCountry.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCountry(data.d.toString().split('~')[1]);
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

//shortcut
function KeyBoardSaveEvent() {
    SaveCountry();
}

function KeyBoardRefreshEvent() {
    GetCountry($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end
