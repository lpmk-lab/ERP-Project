$('title').html("UOM Convertion Detail");
$('#menu_schmage').addClass('active-sub');
$('title').html(get_current_organization_title() + "UOM Convertion  Detail");

$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_uomCon').addClass('active-link');
AutoScrollToGroupMenu('menu_uomCon');

$("#tab-main").tabs();


var itemId ='';


if (GetURLData('id') != null && GetURLData('id') != "") {
    GetItemUOMCov(GetURLData('id'));
}
else if (GetURLData('item_id') != null && GetURLData('item_id') != "") {
    var itemId = GetURLData('item_id');
    Load_new();
    $('#hf_item_id').val(itemId);

    Load_Item_Name_List();
}
else {
    Load_new();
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
Load_Item_Name_List();
function Load_Item_Name_List() {
    $("#div_itemgroup_control_popup").dxPopover({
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

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItem",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#lookup_item").dxLookup({
                    items: data.d,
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
                    placeholder: "Choose  Item Group  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_item_id").val("");
                             itemId = $("#hf_item_id").val();
                        }
                        else {
                            $("#hf_item_id").val($("#lookup_item").dxLookup("instance").option('value'));
                            itemId = $("#hf_item_id").val();
                            Load_itemUOM_List();
                            Load_itemUOMFrom_List();
                        }

                    }


                });
                if ($("#hf_item_id").val() != null || $("#hf_item_id").val() != "") {
                    $("#lookup_item").dxLookup('instance').option('value', $("#hf_item_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_Status();
function Load_itemUOM_List() {
 
    Pace.start();
    
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMWithoutFromUOM",
        data: "{ " +
            "'item_id':'" + itemId + "' " +
            ",'fromuom_id':'" + GetURLData('itemUOM_ID') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#lookup_uom").dxLookup({
                    items: data.d,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item UOM  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_uom_id").val("");
                        }
                        else {
                            $("#hf_uom_id").val($("#lookup_uom").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_uom_id").val() != null || $("#hf_uom_id").val() != "") {
                    $("#lookup_uom").dxLookup('instance').option('value', $("#hf_uom_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function Load_itemUOMFrom_List() {

    Pace.start();

    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMWithoutFromUOM",
        data: "{ " +
            "'item_id':'" + itemId + "' " +
            ",'fromuom_id':'" + GetURLData('itemUOM_ID') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#lookup_uomfrom").dxLookup({
                    items: data.d,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item UOM  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_uomfrom_id").val("");
                        }
                        else {
                            $("#hf_uomfrom_id").val($("#lookup_uomfrom").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_uomfrom_id").val() != null || $("#hf_uomfrom_id").val() != "") {
                    $("#lookup_uomfrom").dxLookup('instance').option('value', $("#hf_uomfrom_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}




function Load_Status() {
    var result = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Inactive",
        "StatusName": "Inactive"
    }
    ];

    $("#lookup_status").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'StatusID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_status').val("Active");
            }
            else {
                $('#hf_status').val($("#lookup_status").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }

}



function GetItemUOMCov(itemID) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetUOMCoverstion",
        data: "{ " +
            "'uom_cov_id':'" + itemID + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                
                $('#tb_id').val(data.d["ItemUOMCovID"]);
                $('#tb_cov_name').val(data.d["Name"]);
                $('#tb_con').val(data.d["Conversion"]);
             
                $('#hf_uom_id').val(data.d["ToUOM"]);
               
                $('#hf_uomfrom_id').val(data.d["FromUOM"]);
             
                $('#hf_item_id').val(data.d["ItemID"]);
           
                Load_Item_Name_List();
          
              

                $("#tb_To_Unit").val(data.d["ShowSeq"]);
                
                $("#hf_status").val(data.d["Status"]);
                Load_Status();
                //$("#lookup_unit").dxLookup('instance').option('value', "");
                $('#dialogBox_Detail_Form').modal('show');
                $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
                    $(this).find('#tb_cov_name').focus();
                });


                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                //attachment ads
               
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


function Load_new() {

    current_cargoitem_id = '';
    $('#tb_cov_name').val('');
    $('#tb_con').val('');
    $('#hf_uom_id').val('');
    $('#hf_uomfrom_id').val('');
    Load_itemUOM_List();
    $('#hf_item_id').val('');
    Load_itemUOMFrom_List();
    Load_Item_Name_List();
    $("#tb_To_Unit").val('');
    $('#tb_cov_name').focus();
    $("#hf_status").val("");
    Load_Status();
    $("#tb_item_uom_id").val("")
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "itemuom_convertion_detial");
    
}


function Save_UOMConVertion() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
  

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/SaveUOMConverstion",
            data: "{ " +
                "'uom_cov_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'item_id':'" + $("#hf_item_id").val() + "' " +
                ",'fromuom':'" + $("#hf_uomfrom_id").val() + "' " +
                ",'touom':'" + $("#hf_uom_id").val() + "' " +
                ",'conversion':'" + $("#tb_con").val() + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'seq':'" + $("#tb_To_Unit").val() + "' " +
                ",'name':'" + $("#tb_cov_name").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "itemuom_convertion_detial?id=" + data.d.toString().split('~')[1] );
                    GetItemUOMCov(data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }

    


//#endregion

//#region New Record

//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteItemUOMConvertion");
}
function DeleteItemUOMConvertion() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/DeleteUOMConvertion",
        data: "{ " +
            "'uom_cov_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                Load_new();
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






//function GoCityDetail() {
//    window.open('mstCity_detail?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/itemuom_convertion');
    }
    else {
        window.close();
    }

}

//#region Single Search
function GoItem() {
    window.open('item?id=' + $("#hf_item_id").val());
}

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetItemUOMCov(data.d.toString().split('~')[1]);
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
    Save_UOMConVertion();
}

function KeyBoardRefreshEvent() {
    GetItemUOMCov($("#tb_id").val());
}
function KeyBoardNewEvent() {
    Load_new();
}
//end