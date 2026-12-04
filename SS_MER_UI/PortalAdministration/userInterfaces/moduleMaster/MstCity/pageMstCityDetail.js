$('title').html(get_current_organization_title() + "City Detail");

//$('#menu_mst').addClass('active-sub');
//$('#menu_mst_group').addClass('in');
$('#menu_additional').addClass('active-sub');
$('#menu_additional_group').addClass('in');
$('#menu_city').addClass('active-link');
AutoScrollToGroupMenu('menu_city');

$('#hf_stage').hide();

$("#tab-main").tabs();








if (GetURLData('id') != null && GetURLData('id') != "") {
    GetCity(GetURLData('id'));
    Load_Stage_Name_List();
}
else {
    Load_Stage_Name_List();
    LoadNew();
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

var stage_id = "";
function Load_Stage_Name_List() {
    $("#div_stage_control_popup").dxPopover({
        target: "#lbl_stage",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Master/WebServices/WebService_Stage.asmx/GetAllStageJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_stage").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'StageID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.StageName;
                    },
                    placeholder: "Choose Stage Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            stage_id = "";
                        }
                        else {
                            stage_id = $("#lookup_stage").dxLookup("instance").option('value');
                            $('#hf_stage').val(stage_id);
                            $('#the_form_stage .parsley-errors-list li').hide();


                        }

                        $('#hf_stage').val(stage_id);
                    }


                });
                if ($("#hf_stage").val() != null || $("#hf_stage").val() != "") {
                    $("#lookup_stage").dxLookup('instance').option('value', $("#hf_stage").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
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

function SaveCity() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCity.asmx/SaveCity",
        data: "{ " +
            "'City_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'City_code':'" + $("#tb_city_code").val() + "' " +
            ",'City_name':'" + $("#tb_city_name").val() + "' " +
            ",'stage_id':'" + stage_id + "' " +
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
                GetCity(data.d.toString().split('~')[1]);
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
    
    $("#tab_detail_header").html('Create New City');
    $("#tb_id").val("");
    $("#tb_city_code").val("");
    $("#tb_city_name").val("");
    $("#tb_note").val("");

    $("#hf_stage").val("");
    Load_Stage_Name_List();

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_city_code").focus();
    window.history.replaceState({}, document.title, "mstCity_detail");



}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCity");
}
function DeleteCity() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCity.asmx/DeleteCity",
        data: "{ " +
            "'City_id':'" + $("#tb_id").val() + "' " +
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
function GetCity(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCity.asmx/GetCity",
        data: "{ " +
            "'City_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CityID"]);

                $("#tab_detail_header").html(data.d["tb_city_name"]);

                $("#tb_city_name").val(data.d["CityName"]);
                $("#tb_city_code").val(data.d["CityCode"]);

                $("#hf_stage").val(data.d["StageID"]);
                Load_Stage_Name_List();

                $("#tb_note").val(data.d["Note"]);
               
               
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


function GoStageDetail() {
    window.open('mstStage_detail?id=' + stage_id, '_blank');
}


function GoCityDetail() {
    window.open('mstCity_detail?id='  , '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_cities');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCity.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCity(data.d.toString().split('~')[1]);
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
    SaveCity();
}

function KeyBoardRefreshEvent() {
    GetCity($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end