$('title').html("UOM Barcode Detail");
$('#menu_schmage').addClass('active-sub');
$('title').html(get_current_organization_title() + "UOM Barcode  Detail");

$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_uomBar').addClass('active-link');
AutoScrollToGroupMenu('menu_uomBar');

//$("#tab-main").tabs();


var itemId = "";

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetItemUOMBarcode(GetURLData('id'));
}
else if (GetURLData('item_id') != null && GetURLData('item_id') != "") {
    var itemId = GetURLData('item_id');
    LoadNew();
    $('#hf_item_id').val(itemId);

    Load_Item_Name_List();
}
else {
    LoadNew();
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_Status();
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

//var Columns = [];
//function Build_ColumnHeader() {

//    Columns = [
//        {
//            caption: "BarcodeNo",
//            dataField: "BarcodeNo",
//            allowHeaderFiltering: true

//        },
//        {
//            caption: "Remark",
//            dataField: "Remark",
//            allowHeaderFiltering: false

//        },

//        ,
//        {
//            caption: " Status",
//            dataField: "Status",
//            allowHeaderFiltering: true

//        }


//    ];


//}

function GetItemUOMBarcode(itemID) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetlBarcode",
        data: "{ " +
            "'barcode_id':'" + itemID + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $('#tb_id').val(data.d["ItemBarcodeID"]);
                $('#tb_barcode_no').val(data.d["BarcodeNo"]);


                $('#tb_remark').val(data.d["Remark"]);

                $("#hf_status").val(data.d["Status"]);
                $('#hf_uom_id').val(data.d["UOMID"]);

            

                $('#hf_item_id').val(data.d["ItemID"]);

                Load_Item_Name_List();

                Load_Status();
                //$("#lookup_unit").dxLookup('instance').option('value', "");

                var settings = {
                    barWidth: 2,
                    barHeight: 90,


                };
                $("#demo").css(
                    'display', 'block'
                );     
                $("#demo").barcode(
                    data.d["BarcodeNo"], // Value barcode (dependent on the type of barcode)
                    "code128", settings // type (string)
                );     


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

function LoadNew() {
    $('#tb_id').val('');
    current_cargoitem_id = '';
    $('#tb_barcode_no').val('');
    $('#tb_remark').val('');

    $('#hf_uom_id').val('');
    
    Load_itemUOM_List();
    $('#hf_item_id').val('');
  
    Load_Item_Name_List();

    $('#tb_barcode_no').focus();
    $("#hf_status").val("");
    Load_Status();
    $("#tb_item_uom_id").val("");
    $("#tb_item_uom_id").val("")
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $("#demo").css(
        'display','none'
    );     
    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "itembarcode_detial");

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
function Save_item_barcode() {
    if (SaveRecordVerification() == false)
      return;
    Pace.start();


        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/SaveBarcode",
            data: "{ " +
                "'barcode_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'item_id':'" + $("#hf_item_id").val() + "' " +
                ",'barcode_no':'" + $("#tb_barcode_no").val() + "' " +
                ",'uom_id':'" + $("#hf_uom_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "itembarcode_detial?id=" + data.d.toString().split('~')[1]);
                    GetItemUOMBarcode(data.d.toString().split('~')[1]);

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
    ShowConfirmation("Are you sure you want to delete?", "DeleteItemUOMBarcode");
}
function DeleteItemUOMBarcode() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/DeleteBarcode",
        data: "{ " +
            "'barcode_id':'" + $("#tb_id").val() + "' " +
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






//function GoCityDetail() {
//    window.open('mstCity_detail?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/itembarcode');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetLocation(data.d.toString().split('~')[1]);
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

function GoItem() {
    window.open('item?id=' + $("#hf_item_id").val());
}
//shortcut
function KeyBoardSaveEvent() {
    Save_item_barcode();
}

function KeyBoardRefreshEvent() {
    GetItemUOMBarcode($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end