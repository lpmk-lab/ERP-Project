$('title').html(get_current_organization_title() + "Favourite Detail");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_favourite').addClass('active-link');

$('#hf_item_name').hide();
$("#tab-main").tabs();



if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Item_Name_List();

    GetFavourite(GetURLData('id'));
    // request_attachment_type = "Project";
}
else {
    LoadNew();
}


$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var dtp_date = ConvertDate(new Date());
$("#dtp_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        dtp_date = ConvertDate($("#dtp_date").dxDateBox('instance').option('value'));
    }
});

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

function SaveFavourite() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdFavourite.asmx/SaveFavourite",
        data: "{ " +
            "'favourite_id':'" + $("#tb_id").val() + "' " +
            ",'date':'" + dtp_date + "' " +
            ",'mobile':'" + $("#tb_mobile").val() + "' " +
            ",'type':'" + $("#tb_type").val() + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'url':'" + $("#tb_url").val() + "' " +
            ",'item_id':'" + $("#hf_item_name").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetFavourite(data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Item ');
    $("#tb_id").val("");
    $("#tb_mobile").val("");
    $("#tb_type").val("");
    $("#tb_title").val("");
    $("#tb_url").val("");
    $("#hf_item_name").val("");
    Load_Item_Name_List();

    $("#dtp_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    //$("#tb_seq").focus();
    //$('#dialogBox_Detail_Form').modal('show');
    //$("#tb_name").focus();
    ////for focus on first page load
    //$('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
    //    $(this).find('#tb_name').focus();
    //});

    window.history.replaceState({}, document.title, "favourite_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteFavourite");
}
function DeleteFavourite() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdFavourite.asmx/DeleteFavourite",
        data: "{ " +
            "'favourite_id':'" + $("#tb_id").val() + "' " +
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
function GetFavourite(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdFavourite.asmx/GetFavourite",
        data: "{ " +
            "'favourite_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["FavouriteID"]);

                $("#tab_detail_header").html(data.d["tb_mobile"]);

                $("#tb_mobile").val(data.d["MobileID"]);
                $("#tb_type").val(data.d["Type"]);
                $("#tb_title").val(data.d["Title"]);
                $("#tb_url").val(data.d["URL"]);

                var dtp_date = new Date(JsonDateToFormat(data.d["Date"]));
                if (data.d["Date"] == null) {
                    $("#dtp_date").dxDateBox({
                        type: "date",
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_date").dxDateBox({
                        type: "date",
                        value: dtp_date
                    });
                }

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#hf_item_name").val(data.d["ItemID"]);
                Load_Item_Name_List();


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
Load_Item_Name_List();
function Load_Item_Name_List() {
    $("#div_group_control_popup").dxPopover({
        target: "#lbl_item",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_item_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ItemName;
                    },
                    placeholder: "Choose Item Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_item_name").val("");
                        }
                        else {
                            $("#hf_item_name").val($("#lookup_item_name").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_item_name").val() != null || $("#hf_item_name").val() != "") {
                    $("#lookup_item_name").dxLookup('instance').option('value', $("#hf_item_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GoFavouriteDetail() {
    window.open('favourite_detail', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/favourite_list');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_OrdFavourite.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetFavourite(data.d.toString().split('~')[1]);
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



function GoItemDetail(id) {

    GotoPage('Portal/mst_items?id=' + $("#hf_item_name").val());
}
function KeyBoardSaveEvent() {
    SaveFavourite();
}

function KeyBoardRefreshEvent() {
    GetFavourite($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
