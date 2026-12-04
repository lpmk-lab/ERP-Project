$('title').html(get_current_organization_title() + "Commodity Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_commodity').addClass('active-link');

$('#hf_category_name').hide();
$("#tab-main").tabs();





if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Category_Name_List();
    GetCommodity(GetURLData('id'));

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

function SaveCommodity() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/SaveCommodity",
        data: "{ " +
            "'commodity_id':'" + $("#tb_id").val() + "' " +
            ",'commodity_name':'" + $("#tb_commo_name").val() + "' " +
            ",'commodity_name_uni':'" + $("#tb_commo_nameuni").val() + "' " +
            ",'category_id':'" + $("#hf_category_name").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetCommodity(data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Commodity');
    $("#tb_id").val("");
   
    $("#tb_commo_name").val("");
    $("#tb_commo_nameuni").val("");
    $("#hf_category_name").val("");
    Load_Category_Name_List();
    $("#tb_remark").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_commo_name").focus();
    $('#dialogBox_Detail_Form').modal('show');
    //$("#tb_twp_code").focus();
    ////for focus on first page load
    //$('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
    //    $(this).find('#tb_twp_code').focus();
    //});

    window.history.replaceState({}, document.title, "commodity_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCommodity");
}
function DeleteCommodity() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/DeleteCommodity",
        data: "{ " +
            "'commodity_id':'" + $("#tb_id").val() + "' " +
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
function GetCommodity(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/GetCommodity",
        data: "{ " +
            "'commodity_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CommodityID"]);

                $("#tab_detail_header").html(data.d["tb_twp_code"]);

                $("#tb_commo_name").val(data.d["CommodityName"]);
                $("#tb_commo_nameuni").val(data.d["CommodityName_Uni"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#hf_category_name").val(data.d["CategroyID"]);
                Load_Category_Name_List();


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

Load_Category_Name_List();
function Load_Category_Name_List() {
    $("#div_category_control_popup").dxPopover({
        target: "#lbl_category",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/GetAllCategoryJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_category_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'CategroyID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CategoryName;
                    },
                    placeholder: "Choose Category",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_category_name").val("");
                        }
                        else {
                            $("#hf_category_name").val($("#lookup_category_name").dxLookup("instance").option('value'));
                            $('#the_category_form .parsley-errors-list li').hide();
                        }

                    }


                });
                if ($("#hf_category_name").val() != null || $("#hf_category_name").val() != "") {
                    $("#lookup_category_name").dxLookup('instance').option('value', $("#hf_category_name").val());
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
        GotoPage('Portal/commodities');
    }
    else {
        window.close();
    }

}


function GoCategoryDetail() {
    window.open('category?id=' + $("#hf_category_name").val());
}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCommodity(data.d.toString().split('~')[1]);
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
    SaveCommodity();
}

function KeyBoardRefreshEvent() {
    GetCommodity($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end