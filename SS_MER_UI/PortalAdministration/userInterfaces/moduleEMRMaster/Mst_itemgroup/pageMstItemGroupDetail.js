$('title').html(get_current_organization_title() + "Category Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_itemgroup').addClass('active-link');
AutoScrollToGroupMenu('menu_itemgroup');

$("#tab-main").tabs();

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetItemGroup(GetURLData('id'));
}
else {
    LoadNew();
}

Load_ItemGroup_Name_List();

function Load_ItemGroup_Name_List() {
    DoLog("<--Item Group Look up :: Start");
    $("#div_group_control_popup").dxPopover({
        target: "#lbl_itemgroup",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroup",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
             
                $("#lookup_itemgroup_name").dxLookup({
                    items: data.d,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemGroupID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ItemGroupName;
                    },
                    placeholder: "Choose Parent Item Group  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemgroup_name").val("");
                        }
                        else {
                            $("#hf_itemgroup_name").val($("#lookup_itemgroup_name").dxLookup("instance").option('value'));
                        }

                    }
                });
                if ($("#hf_itemgroup_name").val() != null || $("#hf_itemgroup_name").val() != "") {
                    $("#lookup_itemgroup_name").dxLookup('instance').option('value', $("#hf_itemgroup_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--Item Group Look up :: End");
}
Load_ItemGroupType();
var status_id = "";
function Load_ItemGroupType() {
    DoLog("<--Item Group Type Look up :: Start");
    var result = [{
        "ItemGroupID": "Medical Treatment",
        "ItemGroupName": "Medical Treatment"
    },
    //    {
    //    "ItemGroupID": "Doctor Procedure",
    //    "ItemGroupName": "Doctor Procedure"
    //},
    //{
    //    "ItemGroupID": "Nursing Procedures",
    //    "ItemGroupName": "Nursing Procedures"
    //},
    //{
    //    "ItemGroupID": "Equipment and medicines",
    //    "ItemGroupName": "Equipment and medicines"
    //},
    //{
    //    "ItemGroupID": "Reception and Cashier",
    //    "ItemGroupName": "Reception and Cashier"
    //},
    //{
    //    "ItemGroupID": " Ambulance",
    //    "ItemGroupName": " Ambulance"
    //}
    ];

    $("#lookup_itemgrouptype").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'ItemGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.ItemGroupName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_itemgrouptype').val("Active");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_itemgrouptype").val() != null || $("#hf_itemgrouptype").val() != "") {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }
    DoLog("<--Item Group Type Look up :: End");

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

function SaveItemGroup() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<--Save  Item Group   :: Start");

    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
    var is_parent = "false";
    if ($("#hf_itemgroup_name").val() != "") {
        is_parent = "true";
    }

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/SaveItemGroup",
            data: "{ " +
                "'itemgp_id':'" + $("#tb_id").val() + "' " +
                ",'itemgp_name':'" + esc_quot($("#tb_name").val()) + "' " +
                ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
                ",'parent_id':'" + $("#hf_itemgroup_name").val() + "' " +
                ",'is_parent':'" + is_parent + "' " +
                ",'seq':'" + $("#tb_sequence").val() + "' " +
                ",'stock_type':'" + esc_quot($("#tb_item_groupCode").val()) + "' " +
                ",'itemgroup_type':'" + $("#hf_itemgrouptype").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    GetItemGroup(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "item_category_detial?id=" + data.d.toString().split('~')[1]);
                    scrollToDiv('#tab-main');
                    var url = "";

                }
                else if (data.d.toString().split('~')[0] == "Error") {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    scrollToDiv('#tab-main');
                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                $("#panel_list_background").loading('stop');
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<--Save  Item Group   :: End");

    }
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<--Load New   :: Start");
    Pace.start();
    $('title').html(get_current_organization_title() + "Category Detail");
    $("#tab_detail_header").html('Create New Item Group');
    $("#tb_id").val("");

    //$("#tab_detail_header").html(data.d["tb_name"]);
    $("#tb_name").val("");
    $("#tb_item_groupCode").val("");
    $("#tb_catno").html("");
    $("#tb_catno_bredcrud").css("display", "none");

    $("#hf_itemgroup_name").val("");
    $("#hf_itemgrouptype").val("");
    Load_ItemGroupType();
    $("#tb_sequence").val("");
    $("#tb_remark").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    Load_ItemGroup_Name_List();
    $("#tb_name").focus();


    window.history.replaceState({}, document.title, "item_category_detial");
    DoLog("<--Load New   :: End");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteItemGroup");
}
function DeleteItemGroup() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<--Delete Item Group    :: Start");

    $("#panel_list_background").loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/DeleteItemGroup",
            data: "{ " +
                "'itemgp_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    LoadNew();
                    ShowSuccessMessage("Deleted.");

                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<--Delete Item Group    :: Ebd");

    }
}

//#endregion

//#region Load Record
function GetItemGroup(id) {
    DoLog("<--Get Item Group Detail    :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetItemGroup",
        data: "{ " +
            "'itemgp_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ItemGroupID"]);

                //$("#tab_detail_header").html(data.d["tb_name"]);
                $("#tb_name").val(data.d["ItemGroupName"]);
                $("#tb_item_groupCode").val(data.d["ItemGroupCode"]);
                $("#tb_catno").html(data.d["ItemGroupCode"]);
                $("#tb_catno_bredcrud").css("display", "block");
                $('title').html(data.d["ItemGroupCode"] + " |  Category Detail");
                $("#hf_itemgroup_name").val(data.d["ParentID"]);
                $("#tb_sequence").val(data.d["Seq"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#hf_itemgrouptype").val(data.d["itemGroupType"]);
                Load_ItemGroupType();

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                //attachment ads
                //request_attachment_id = data.d["ItemGroupID"];
                //request_attachment_type = "erm_itemgroup";
                //Load_Attachment();
                Load_ItemGroup_Name_List();
               
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<--Get Item Group Detail    :: End");
}
//#endregion

function GoItemGroupDetail(id) {

    window.open('item_category_detial?id=' + $("#hf_itemgroup_name").val());
}

checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/item_category');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<--Single Search    :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetItemGroup(data.d.toString().split('~')[1]);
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
        DoLog("<--Single Search    :: End");
    }
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion
//attachement news
//function UploadAttachment() {
//    if ($("#tb_id").val() == "")
//        ShowErrorBoxMessage("Please firstly , click Save buttom.");
//    else {
//        request_attachment_id = $("#tb_id").val();
//        request_attachment_type = "erm_itemgroup";
//        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=erm_itemgroup');
//    }

//}
//shortcut
function KeyBoardSaveEvent() {
    SaveItemGroup();
}

function KeyBoardRefreshEvent() {
    GetItemGroup($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end


