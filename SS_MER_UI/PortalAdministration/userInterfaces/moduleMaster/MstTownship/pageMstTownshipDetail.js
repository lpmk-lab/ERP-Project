$('title').html(get_current_organization_title() + "Township Detail");

//$('#menu_mst').addClass('active-sub');
//$('#menu_mst_group').addClass('in');
$('#menu_additional').addClass('active-sub');
$('#menu_additional_group').addClass('in');
$('#menu_township').addClass('active-link');
AutoScrollToGroupMenu('menu_township');

$('#hf_city_name').hide();
$("#tab-main").tabs();





if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_City_Name_List();
    GetTownship(GetURLData('id'));
    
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

function SaveTownship() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstTownship.asmx/SaveTownship",
        data: "{ " +
            "'Township_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Township_code':'" + $("#tb_twp_code").val() + "' " +
            ",'Township_name':'" + $("#tb_twp_name").val() + "' " +
            ",'Township_name2':'" + $("#tb_twp_name2").val() + "' " +
            ",'City_id':'" + $("#hf_city_name").val() + "' " +
            ",'note':'" + $("#tb_note").val() + "' " +
            
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetTownship(data.d.toString().split('~')[1]);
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
                ShowErrorBoxMessage("Oops." + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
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
    $("#tb_twp_code").val("");
    $("#tb_twp_name").val("");
    $("#tb_twp_name2").val("");
    $("#hf_city_name").val("");
    Load_City_Name_List();
    $("#tb_note").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_city_code").focus();
    $('#dialogBox_Detail_Form').modal('show');
    $("#tb_twp_code").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_twp_code').focus();
    });

    window.history.replaceState({}, document.title, "mstTownship_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteTownship");
}
function DeleteTownship() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstTownship.asmx/DeleteTownship",
        data: "{ " +
            "'Township_id':'" + $("#tb_id").val() + "' " +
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


}

//#endregion

//#region Load Record
function GetTownship(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstTownship.asmx/GetTownship",
        data: "{ " +
            "'Township_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["TownshipID"]);

                $("#tab_detail_header").html(data.d["tb_twp_code"]);

                $("#tb_twp_code").val(data.d["TownshipCode"]);
                $("#tb_twp_name").val(data.d["TownshipName"]);
                $("#tb_twp_name2").val(data.d["TownshipName2"]);
               
                $("#tb_note").val(data.d["Note"]);
                $("#hf_city_name").val(data.d["CityID"]);
                Load_City_Name_List();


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

Load_City_Name_List();
function Load_City_Name_List() {
    $("#div_city_control_popup").dxPopover({
        target: "#lbl_city",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCity.asmx/GetAllCityJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_city_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'CityID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CityName;
                    },
                    placeholder: "Choose City",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_city_name").val("");
                        }
                        else {
                            $("#hf_city_name").val($("#lookup_city_name").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_city_name").val() != null || $("#hf_city_name").val() != "") {
                    $("#lookup_city_name").dxLookup('instance').option('value', $("#hf_city_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

checkedSinglePage();


function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_townships');
    }
    else {
        window.close();
    }

}


function GoCityDetail() {
    window.open('mstCity_detail?id=' + $("#hf_city_name").val());
}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstTownship.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetTownship(data.d.toString().split('~')[1]);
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
    SaveTownship();
}

function KeyBoardRefreshEvent() {
    GetTownship($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end