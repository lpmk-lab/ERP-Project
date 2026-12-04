/* URL and Title of Order Page Edit */
$('title').html(get_current_organization_title() + "Order Detail");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_order').addClass('active-link');
AutoScrollToGroupMenu('menu_order');
$("#tab-main").tabs();
lookup_customer();
Setup_Customer_PopUp();

lookup_from_location();
lookup_to_location();
Setup_LocationToPopUp();
Setup_LocationFromPopUp();

$('#hf_itemgrouptype').val("Medical Treatment");
$("#hf_status_id").hide();
$("#hf_customer_id").hide();
$('#hf_from_location_id').hide();
$('#hf_to_location_id').hide();
$("#hf_from_location_id").val("");
$("#hf_to_location_id").val("");
$('#hf_addtype_id').val("EMR");
Load_ItemUnit_Name_List("All");
Load_staffs();
lookup_genericname();
//#region /* Declaration variables for item group*/
var ItemGroup_DXPopup = "";
var ItemGroup_DxTxtBox = "";
var SearchItemGroup_DXTxtBox = "";
var ItemGroup_DXDataGrid = "";
var isReload = true;
var $itemGroupTxtBox = $("#lookup_itemGroup_name");
var $itemGroupPopUp = $("#popup_itemGroup_search");
var $searchItemGroupTxtBox = $("#tb_item_group_search");
var $itemGroupID = $("#hf_itemgroup_id");
var $itemGroupDataGrid = $("#gridContainer_itemGroupSearch");
var $itemGroupPanel = $("#panel_list_background");
var $loadItemGroup_btn = $('#loadStationList_btn');
var $requestNewItemGroup_btn = $('#requestNewStation_btn');
var $clearSelectedItemGroupName_btn = $('#clearSelectedStationName_btn');
//#endregion
var operator_id = "";
var $orderNo = $("#tb_orderNo");
var $orderNoBredcrud = $("#tb_orderNo_bredcrud");
var isSaveEvtDisable = false;
function Load_staffs() {
    $("#div_operator_control_popup").dxPopover({
        target: "#lbl_operator",
        showEvent: "dxclick",
        position: "top",
        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperatorDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_operator").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'OperatorID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.OperatorName;
                    },
                    placeholder: "Choose Created by Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_patient_no_id").val("");
                        }
                        else {
                            operator_id = $("#lookup_operator").dxLookup("instance").option('value');
                            $('#hf_operator_id').val(operator_id);
                            $('#hf_operator_id').hide();
                        }
                    }
                });
                if ($("#hf_operator_id").val() != null || $("#hf_operator_id").val() != "") {
                    $("#lookup_operator").dxLookup('instance').option('value', $("#hf_operator_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

delcDxForItemGroup();
Load_ItemGroupType();
Load_AutoComplete_ItemGroup_List();
Load_AutoComplete_Item_List();
function Load_ItemGroupType() {
    var result = [{
        "ItemGroupID": "Medical Treatment",
        "ItemGroupName": "Medical Treatment"
    }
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
                $('#hf_itemgrouptype').val("Medical Treatment");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));
            }

        }

    });
    if ($("#hf_itemgrouptype").val() != null && $("#hf_itemgrouptype").val() != "" && $("#hf_itemgrouptype").val() != undefined) {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }

}
//endregion
/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date Time box Selected DateTime Value To Date String Format(eg-2020/08/01 23:06 AM)
   Parameters :DateTime Fromat From devexpress DateTime box
    Return     : Date Time String Format(eg-2020/08/01 23:06 AM)
  */
var price = 0;
var Something;

Load_item_Lists();
Load_uon_Lists('All');
lookup_item();
var Item_List = '';


function Load_item_Lists() {
    DoLog("<-- Load Item List :: Start");
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                Item_List = JSON.parse(data.d);


            }
            DoLog("--> Load Item List :: End ");
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

function Load_ItemUnit_Name_List(Newid) {
    DoLog("<-- Load Item Unit List :: Start");
    var new_uom = '';
    if (Newid.split('~')[1] == null) {
        new_uom = Newid;
    }
    else {
        new_uom = Newid.split('~')[0];
    }

    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: new_uom
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var DefaultVal = "";
                if (Newid.split('~')[1] == null) {
                    if (Newid != 'All') {
                        DefaultVal = JSON.parse(data.d)[0].ItemUOMID;
                    }
                    else {
                        DefaultVal = '';
                    }
                }
                else {
                    DefaultVal = Newid.split('~')[1];
                }

                $("#lookup_itemunit").dxLookup({
                    items: JSON.parse(data.d),
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    value: DefaultVal,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item Unit  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemunit_id").val("");
                            numberbox();
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            numberbox();
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
                    $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
                }

            }
            DoLog("--> Load Item Unit List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
function getPrice(uom_id) {
    DoLog("<-- Load Item Price List :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var price = parseInt(data.d);
            $("#tb_price").val(data.d);
            if ($("#tb_price").val() != "" && $("#tb_cost").val() == "") {
                $("#tb_price").val(NumberWithCommas(price));
                $("#tb_qty").dxNumberBox('instance').option('value', "1");
                $("#tb_cost").val(NumberWithCommas(price));
                var amount = parseInt(price - (price * $("#hf_price_id").val()) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));

            }
            else if ($("#tb_price").val() == "" && data.d == "" && $("#hf_itemunit_id").val() == "") {
                $("#tb_qty").dxNumberBox('instance').option('value', "0");
                $("#tb_Discount").dxNumberBox('instance').option('value', "0");
                $("#tb_cost").val("");
                $("#tb_amount").val("");
                $('#hf_addtype_id').val("EMR");
                Load_Add_type();
                $("#tb_remark").val("");
            }
            else if (data.d) {
                $("#tb_price").val(NumberWithCommas(price));
                $("#tb_cost").val(NumberWithCommas(price * quantity));
                var amt = parseInt(price - (price * $("#hf_price_id").val()) / 100) * quantity;
                $("#tb_amount").val(NumberWithCommas(amt));
            }

            DoLog("--> Load Item Price List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
var uom_list = '';
function Load_uon_Lists(id) {
    DoLog("<-- Load Item UOM List :: Start");
    var Newid = "";
    if (id.split("~")[1] = "1") {
        Newid = id.split("~")[0];
    } else {
        Newid = id;
    }
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: Newid
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                uom_list = JSON.parse(data.d);
                if (Something != '' && Something != undefined)
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);
                if (Something == 0 && id.split("~")[1] != "1")
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);

            }
            DoLog("--> Load Item UOM List :: End ");
            return uom_list;
        },

        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function NewOrderItem() {
    //numberbox();
    DoLog("<-- New Order Item :: Start");
    $("#tb_item_id").val("");
    $("#tb_Discount").dxNumberBox(('instance')).option('value', "0");
    $("#hf_price_id").val("");
    $("#hf_qty_id").val('');
    $("#hf_itemunit_id").val("");
    $("#tb_price").val("");
    $('#warning').css('display', 'none');
    $("#tb_amount").val("");
    $("#tb_remark").val("");
    $("#lbl_balance").text("");
    $('#hf_addtype_id').val("EMR");
    Load_Add_type();
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    $("#hf_itemgroup_id").val("");
    $('#lookup_itemGroup_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    Load_ItemUnit_Name_List("All");
    $("#tb_qty").dxNumberBox(('instance')).option('value', "");
    $("#tb_cost").val("");
    $("#lbl_addon").text("");
    $('.parsley-errors-list').hide();
    DoLog("--> New Order Item :: End ");
}
function Save_order_item() {
    DoLog("<-- Save Order Item :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Order information First ");
    else
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
    DoLog("-->Save Order Item  :: End ");
}

var quantity = 1;
function GetOrderItemsDetail(id) {
    DoLog("<-- Get Order Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_OrderItem.asmx/GetItem",
        data: "{ " +
            "'item_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                isReload = false;
                $("#tb_item_id").val(data.d["OrderItemID"]);


                $("#hf_qty_id").val(data.d["Qty"]);
                $("#hf_itemunit_id").val(data.d["UnitID"]);
                var uomName_list; var uomID_list;
                var uomObject_list = [];
                if (data.d["UOMCombineLabels"] != null) {
                    uomName_list = data.d["UOMCombineLabels"].split('/');
                    uomID_list = data.d["UOMCombineIDs"].split('/');
                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                CheckStockBalance(data.d["ItemID"]);
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);
                $("#tb_price").val(data.d["Price"]);
                Load_ItemUnit_Name_List(data.d["ItemID"] + "~" + data.d["UnitID"]);
                $("#tb_amount").val(data.d["TotalCost"]);
                $("#tb_remark").val(data.d["Remarks"]);

                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);
                $("#hf_generic_name_id").val(data.d["GenericID"]);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.d["GenericName"]);
                $("#hf_itemgroup_id").val(data.d["ItemGroupID"]);
                $('#lookup_itemGroup_name').dxAutocomplete("instance").option('value', data.d["ItemGroupName"]);
                generic_name = data.d["GenericName"];

                $("#tb_qty").dxNumberBox(('instance')).option('value', data.d["Qty"]);

                $("#tb_Discount").dxNumberBox(('instance')).option('value', data.d["Discount"]);
                $("#hf_price_id").val(data.d["Discount"]);

                var cost = 0;
                cost = data.d["Cost"];
                $("#tb_cost").val(NumberWithCommas(cost));

                quantity = data.d["Qty"];
                $('#hf_addtype_id').val(data.d["AddedType"]);
                Load_Add_type();


                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["AddedByCode"] + " on " + JsonDateToFormat(data.d["AddedOn"], 'DD/MM/YYYY HH:mm'));
                isReload = true;
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Order Item:: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
numberbox();


function numberbox() {

    $("#tb_Discount").dxNumberBox({
        //format: "#,##0",
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value < 0) {
                data.value = 0;
                $("#tb_Discount").dxNumberBox('instance').option('value', "0");
            }
            $("#hf_price_id").val('');
            $("#hf_price_id").val(Number(data.value));

            var cost = $("#tb_cost").val().split(',').join('');
            var amount = parseInt(cost - (cost * data.value) / 100);
            $("#tb_amount").val(NumberWithCommas(amount));
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            inputElement.value = inputElement.value.toString().split(',').join('');
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 3);
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    });

    $("#tb_qty").dxNumberBox({


        placeholder: "Enter Qty",
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value < 0) {
                data.value = 0;
                $("#tb_qty").dxNumberBox('instance').option('value', "0");
            }

            $("#hf_qty_id").val(Number(data.value));
            if ($("#tb_price").val() == "")
                $("#tb_price").val('0');
            var cost = $("#tb_price").val().split(',').join('') * data.value;
            $("#tb_cost").val(NumberWithCommas(cost));
            var amount = parseInt(cost) - ((parseInt($("#tb_Discount").dxNumberBox('instance').option('value')) * parseInt(cost)) / 100);
            $("#tb_amount").val(NumberWithCommas(amount));

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            inputElement.value = inputElement.value.toString().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }
        }
    });

}

var Save_button = $("#Save_button").dxButton({
    stylingMode: "contained",
    text: "Save",
    type: "normal",
    width: 120,
    onClick: function () {
        DevExpress.ui.notify("The Contained button was clicked");
    }
});
/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date Time box Selected DateTime Value To Date String Format(eg-2020/08/01 23:06 AM)
   Parameters :DateTime Fromat From devexpress DateTime box
    Return     : Date Time String Format(eg-2020/08/01 23:06 AM)
  */
function ConvertDateTime(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    var ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    hh = hh ? hh : 12; // the hour '0' should be '12'
    mm = mm < 10 ? '0' + mm : mm;
    var strTime = (hh < 10 ? '0' : '') + hh + ':' + mm + ':00 ' + ampm;
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd + " " + strTime;
    return output;
}
Load_Add_type();
// region Creating Devexpress Date Time Box 
var order_date = ConvertDateTime(new Date());
$("#dtp_start_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        order_date = ConvertDateTime($("#dtp_start_on").dxDateBox('instance').option('value'));
    }
});
var deliver_date = ConvertDateTime(new Date());
$("#dtp_deliver_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        deliver_date = ConvertDateTime($("#dtp_deliver_on").dxDateBox('instance').option('value'));
    }
});
//end Region


//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

    Load_Status();
    GetOrderDetail(GetURLData('id'));
}
else {
    Load_Status();
    LoadNew();
}
//endregion
//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status :: Start");
    var result = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "Ordered",
            "StatusName": "Ordered"
        },
        {
            "StatusID": "Invoice Pending",
            "StatusName": "Invoice Pending"
        },
        {
            "StatusID": "Completed",
            "StatusName": "Completed"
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
                status_id = "";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }
            $('#hf_status_id').val(status_id);
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }
    DoLog("--> Load Status :: End ");
}

function Load_Add_type() {
    DoLog("<-- Load Add Type :: Start");
    var result = [{
        "StatusID": "EMR",
        "StatusName": "EMR"
    },
    {
        "StatusID": "Pharmarcy",
        "StatusName": "Pharmarcy"
    },
    {
        "StatusID": "Billing",
        "StatusName": "Billing"
    }
    ];

    $("#lookup_addtype").dxLookup({
        items: result,
        readOnly: true,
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
        placeholder: "Select Add Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                status_id = "EMR";
            }
            else {
                status_id = $("#lookup_addtype").dxLookup("instance").option('value');
                $('#hf_addtype_id').val(status_id);
            }
            $('#hf_addtype_id').val(status_id);
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_addtype").dxLookup('instance').option('value', $("#hf_addtype_id").val());
    }
    DoLog("--> Load Add Type :: End ");
}
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

//#region Save 
/* function Name -SaveRecordVerification ()
  Description- this function is used to check parsley check in form item
  return-if at least one need form items is forgetted to fill is return Warnning label in under this from item
  Call from -SaveVisit
  */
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
function SaveItemVerification() {
    var parsleyForm = $('#Form_detail2').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}
/* function Name -SaveVisit ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Save Visit record through SaveVisit Api when Click Save Button
   Parameters :Visit form Item Data
    Return     :Sussess Message and Visit ID  */
function SaveOrder() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Order :: Start");
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/SaveOrder",
            data: "{ " +
                "'order_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'patient_id':'" + $("#hf_customer_id").val() + "' " +
                ",'start_on':'" + order_date + "' " +
                ",'status':'" + $('#hf_status_id').val() + "' " +
                ",'re_type':'" + "" + "' " +
                ",'re_id':'" + $("#hf_customer_id").val() + "' " +
                ",'staff':'" + operator_id + "' " +
                ",'delivery_date':'" + deliver_date + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'from_location_id':'" + $("#hf_from_location_id").val() + "' " +
                ",'to_location_id':'" + $("#hf_from_location_id").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);
                    $orderNo.html(data.d.toString().split('~')[2]);
                    $orderNoBredcrud.css("display", "block");
                    window.history.replaceState({}, document.title, "order_detail?id=" + data.d.toString().split('~')[1]);

                    if (GetURLData('id') !== null && GetURLData('id') !== "") {
                        //url = document.location.href;
                        //var urlSplit = url.split("#");
                        //document.location = urlSplit[0];
                        GetOrderDetail(data.d.toString().split('~')[1]);
                    }

                    //else {
                    //    url = document.location.href;
                    //    var urlSplit2 = url.split("#");
                    //    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    //    document.location = link;
                    //}
                }
                else if (data.d.toString().split('~')[0] == "Error") {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    scrollToDiv('#tab-main');
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
                DoLog("-->Save Order :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

//#endregion

//#region New Record
/* function Name -LoadNew ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:All text box ,Date box,Commbo box clean by Clicking New button
   Call from : DeleteVisit
    */
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();
    $("#tab_detail_header").html('Create New Order');
    $("#tb_id").val("");
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    $("#dtp_start_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#dtp_deliver_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $('title').html(get_current_organization_title() + "Order Detail");
    $("#hf_operator_id").val("");
    $("#tb_remark").val("");
    $("#tb_staff").val("");
    $("#tb_no").val("");
    $orderNo.html("");
    $orderNoBredcrud.css("display", "none");
    isSaveEvtDisable = false;
    $("#hf_location_id").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    $("#hf_customer_id").val("");
    $('#lookup_customer').dxTextBox("instance").option('value', "");
    $("#tb_name").focus();
    rebuild__order_item_table('');
    $("#hf_from_location_id").val("");
    $('#lookup_from_location').dxTextBox("instance").option('value', "");
    $("#hf_to_location_id").val("");
    $('#lookup_to_location').dxTextBox("instance").option('value', "");
    $("#hf_operator_id").val("");
    $("#gv_item").find(".modal-title").html("Delivery Order");
    Load_staffs();
    NewOrderItem();
    invoice_id = "";
    order_no = "";
    customer_id = "";
    customer_name = "";
    location_id = "";
    location_name = "";
    $("#tb_amount").val("");
    $("#save_order").prop("disabled", false);
    $("#delete_order").prop("disabled", false);
    DoLog("--> Load New :: End ");
    window.history.replaceState({}, document.title, "order_detail");

}
//#endregion


//#region Delete

/* function Name -DeleteRecordConfirmation ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Delete visit Record through DeleteVisit API
     Parameters :visit_id,user_id,Request_id
    Return     :Delete Message and Clean All Form Data (By Calling Load New)  */
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteOrder");
}
function DeleteOrder() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Order :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/DeleteOrder",
            data: "{ " +
                "'order_id':'" + $("#tb_id").val() + "' " +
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
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                
                $("#panel_list_background").loading('stop');
                DoLog("--> Delete Order :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

    }
}

//#endregion

//#region Search From Location Panel
var tb_fromLocation_search_text;
function lookup_from_location() {
    $("#lookup_from_location").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            search_fromLlocation();
        },

        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_fromLlocation();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_from_location_new();
                }

            }
        }
        ]
    }).dxTextBox("instance");
}
function Setup_LocationFromPopUp() {
    tb_fromLocation_search_text = $("#tb_fromLocation_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_from_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_from_location_search = $("#popup_from_location_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                Load_search_from_location_List();
                BindTable_FromLocation_SearchList("[]");
                tb_fromLocation_search_text.option('value', '');
                tb_fromLocation_search_text.focus();
            }
        });
}
var current_search_from_location_text_control = '';
function search_fromLlocation() {
    current_search_from_location_text_control = "lookup_from_location";//Search engine change
    var popup_from_location_search = $("#popup_from_location_search").dxPopup("instance");
    popup_from_location_search.show();
}

//Clear Value
function search_fromLlocation_clear_value() {
    if (current_search_from_location_text_control == "lookup_from_location") {
        $("#hf_from_location_id").val("");
        $('#lookup_from_location').dxTextBox("instance").option('value', "");
        BindTable_FromLocation_SearchList("[]");
    }
    var popup_from_location_search = $("#popup_from_location_search").dxPopup("instance");
    popup_from_location_search.hide();
}

/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_from_location_List() {
    DoLog("<-- Search Location :: Start");
    $("#panel_list_background5").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");

    $("#panel_list_background5").dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_fromLocation_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_FromLocation_SearchList(data.d);
            }
            $("#panel_list_background5").dxLoadPanel("hide");

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search Location :: End ");
}

var ColumnLocation = [];
function Build_ColumnHeader_FromLocation_search() {
    ColumnLocation = [

        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
            sortOrder: "asc",
            allowHeaderFiltering: true,
        },
        {
            dataField: "LocationCode",
            caption: "Location Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationType",
            caption: "Location Type ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];

}
var Location_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_FromLocation_SearchList(data) {
    Build_ColumnHeader_FromLocation_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_FromLocationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Location List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },

        summary: {
            totalItems: [{
                column: "LocationName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: ColumnLocation,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_from_location_search = $("#popup_from_location_search").dxPopup("instance");
                popup_from_location_search.hide();
                if (current_search_from_location_text_control == "lookup_from_location") {
                    $("#hf_from_location_id").val(data.LocationID);
                    $('#lookup_from_location').dxTextBox("instance").option('value', data.LocationName);
                    $("input[id=hf_from_location_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}
function search_from_location_new() {
    tb_fromLocation_search_text.focus();
    GotoPageNewTab("portal/location_detail");
}
//#endregion

//#region Search To Location Panel
var tb_toLocation_search_text;
function lookup_to_location() {
    $("#lookup_to_location").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            search_to_location();
        },
        onValueChanged: function (data) {

        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_to_location();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_to_location_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
function Setup_LocationToPopUp() {
    tb_toLocation_search_text = $("#tb_toLocation_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_to_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_to_location_search = $("#popup_to_location_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                Load_search_to_location_List();
                BindTable_ToLocation_SearchList("[]");
                tb_toLocation_search_text.option('value', '');
                tb_toLocation_search_text.focus();
            }
        });
}
var current_search_to_location_text_control = '';
function search_to_location() {
    current_search_to_location_text_control = "lookup_to_location";//Search engine change
    var popup_to_location_search = $("#popup_to_location_search").dxPopup("instance");
    popup_to_location_search.show();
}
//Clear Value
function search_to_location_clear_value() {
    if (current_search_to_location_text_control == "lookup_to_location") {
        $("#hf_to_location_id").val("");
        $('#lookup_to_location').dxTextBox("instance").option('value', "");
        BindTable_ToLocation_SearchList("[]");
    }
    var popup_to_location_search = $("#popup_to_location_search").dxPopup("instance");
    popup_to_location_search.hide();
}

/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_to_location_List() {
    DoLog("<-- Search To Location :: Start");
    $("#panel_list_background6").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");


    $("#panel_list_background6").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_toLocation_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_ToLocation_SearchList(data.d);
            }
            $("#panel_list_background6").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search To Location :: End ");
}

var ColumnToLocation = [];
function Build_ColumnHeader_To_Location_search() {
    ColumnToLocation = [

        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
            sortOrder: "asc",
            allowHeaderFiltering: true,
        },
        {
            dataField: "LocationCode",
            caption: "Location Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationType",
            caption: "Location Type ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];

}
var To_Location_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_ToLocation_SearchList(data) {
    Build_ColumnHeader_To_Location_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_ToLocationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Location List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },

        summary: {
            totalItems: [{
                column: "LocationName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: ColumnToLocation,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_to_location_search = $("#popup_to_location_search").dxPopup("instance");
                popup_to_location_search.hide();
                if (current_search_to_location_text_control == "lookup_to_location") {
                    $("#hf_to_location_id").val(data.LocationID);
                    $('#lookup_to_location').dxTextBox("instance").option('value', data.LocationName);
                    $("input[id=hf_to_location_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
function search_to_location_new() {
    tb_toLocation_search_text.focus();
    GotoPageNewTab("portal/location_detail");
}
//#endregion

//#region Load Record
/* function Name -GetOrderDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Visit record From GetOrderDetail Web API and Show in All Form Items
     Parameters :id (visit_id) and RequestID
     call from : if URL link carry Id , this function will call at form load.
  */
function GetOrderDetail(id) {
    DoLog("<-- Get Order :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/GetOrder",
        data: "{ " +
            "'order_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["OrderID"]);
                $("#tab_detail_header").html(data.d["OrderNo"]);
                $("#tb_no").val(data.d["OrderNo"]);
                $('title').html(data.d["OrderNo"]+ " | Order Detail");
                $orderNo.html(data.d["OrderNo"]);
                $orderNoBredcrud.css("display", "block");
                $("#hf_customer_id").val(data.d["PatientID"]);
                $("#hf_from_location_id").val(data.d["LocationIDFrom"]);
                $("#hf_to_location_id").val(data.d["LocationIDTo"]);
                $("#hf_operator_id").val(data.d["StaffName"]);
                Load_staffs();
                GetOrderInvoice(id);
                $('#lookup_from_location').dxTextBox("instance").option('value', data.d["FromLocation"]);
                $('#lookup_to_location').dxTextBox("instance").option('value', data.d["ToLocation"]);
                $("#hf_status_id").val(data.d["OrderStatus"]);
                status = data.d["OrderStatus"];
                Load_Status();
                Load_item_Lists();
                var StartOn = new Date(JsonDateToFormat(data.d["StartOn"]));
                if (data.d["StartOn"] == null) {
                    $("#dtp_start_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_start_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: StartOn
                    });
                }
                var DeliverOn = new Date(JsonDateToFormat(data.d["DeliveryDate"]));
                if (data.d["DeliveryDate"] == null) {
                    $("#dtp_deliver_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_deliver_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: DeliverOn
                    });
                }
                //$("#tb_staff").val(data.d["StaffName"]);
                Load_uon_Lists('All');
                BindOrderItem(data.d["OrderID"]);

                if (status != 'New') {
                    $("#save_order").prop("disabled", true);
                    $("#delete_order").prop("disabled", true);
                    isSaveEvtDisable = true;
                }
                order_no = data.d["OrderNo"];
                customer_id = data.d["PatientID"];
                customer_name = data.d["CustomerName"];
                location_id = data.d["LocationIDTo"];
                location_name = data.d["ToLocation"];
                $('#lookup_customer').dxTextBox("instance").option('value', data.d["CustomerName"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Order :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var invoice_id = "";
var order_no = "";
var customer_id = "";
var customer_name = "";
var location_id = "";
var location_name = "";
function GetOrderInvoice(id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetOrderInvoice",
        data: "{ " +
            "'order_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                invoice_id = data.d["InvoiceID"];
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


function GoVisitDetail() {
    window.open('visit_detail?id=', '_blank');
}
checkedSinglePage();
/* function UrlClose()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the visit list page when Click Close

  */
function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/order_list');
    }
    else {
        window.close();
    }

}



//#region Single Search
/* function do_single_search()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To search the Visit  Detail when Click Search Button right Slider Bar calling do_single_search  API 
   Parameters :Search Text (from Silder Bar Text Box ) and Request ID
  */
function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetOrderDetail(data.d.toString().split('~')[1]);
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
}
//region Log

/* function GoToLog()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: redirect List Page that show  Some change in Selected record
  */
function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion


//START:: Search Customer Panel

var tb_customer_search_text;
var popup_customer_search;
var current_search_customer_text_control = "";

//Creating  look up box 
function lookup_customer() {
    $("#lookup_customer").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the customer",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {

        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                //text: "Search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_customer();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                //text: "Search",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_customer_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information

function Setup_Customer_PopUp() {
    tb_customer_search_text = $("#tb_customer_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Customer",
        onEnterKey: function (data) {
            Load_search_customer_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_customer_search = $("#popup_customer_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Customer",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Customer_SearchList("[]");
                tb_customer_search_text.option('value', '');
                tb_customer_search_text.focus();

            }
        });
}
function search_customer() {
    current_search_customer_text_control = "lookup_customer"; //Search engine change
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.show();
}
//Clear Value
function search_customer_clear_value() {
    if (current_search_customer_text_control == "lookup_customer") {

        $("#hf_customer_id").val("");
        $('#lookup_customer').dxTextBox("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.hide();
}
//New Customer
function search_customer_new() {
    GotoPageNewTab("portal/mst_patient");
}



/* function Load_search_customer_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_customer_List() {
    DoLog("<-- Search Customer :: Start");
    $("#panel_list_background2").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background2").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SearchAllCustomerDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_customer_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Customer_SearchList(data.d);
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Customer  :: End");
        },
        error: function (xhr, msg) {
            $("#panel_list_background2").dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Customer Data
  */
var Columns = [];
function Build_ColumnHeader_Customer_search() {
    Columns = [
        {
            dataField: "CustomerName",
            caption: "Customer Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Customer Code",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "ContactInfo",
            cssClass: 'cls'
        }
    ];
}
/* function BindTable_Customer_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Customer   List to Devexpress Table /This function is call from Load_search_customer_List function
    Parameters : Customer List Json Format String
    Return     : Table of Customer List
  */
function BindTable_Customer_SearchList(data) {
    Build_ColumnHeader_Customer_search();

    var dataGrid = $("#gridContainer_customerSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CustomerID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Customer Name List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },

        summary: {
            totalItems: [{
                column: "CustomerName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
                popup_customer_search.hide();
                if (current_search_customer_text_control == "lookup_customer") {
                    $("#hf_customer_id").val(data.CustomerID);
                    $('#lookup_customer').dxTextBox("instance").option('value', data.CustomerName);
                    $("input[id=hf_customer_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}


//END:: Search Customer Panel
//START:: Search Item Panel
var tb_Item_search_text = "";
function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onValueChanged: function (data) {
            if ((data.value == null || data.value == "") && isReload == true) {
                $("#lookup_itemunit").dxLookup("instance").option("items", "");
                $("#lookup_itemunit").dxLookup("instance").option("value", "");

            }

        },
        onEnterKey: function (data) {
            $("#lookup_manufacture").dxLookup('instance').focus();
            //$("#tb_qty").dxNumberBox(('instance')).focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_item_id").val(data.selectedItem.ItemID);
                //$("#hf_generic_name_id").val(data.selectedItem.GenericID);
                //$('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);
                var uomName_list; var uomID_list;
                var uomObject_list = []; var DefaultVal = '';
                if (data.selectedItem.UOMCombineLabels != null) {
                    uomName_list = data.selectedItem.UOMCombineLabels.split('/');
                    uomID_list = data.selectedItem.UOMCombineIDs.split('/');
                    DefaultVal = uomID_list[0];

                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", DefaultVal);
                CheckStockBalance(data.selectedItem.ItemID);
                $("input[id=hf_item_id]").parsley().reset();
            }
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    seach_item();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_item_new();
                    $('#item_grid').css('display', 'block');
                }
            }
        }
        ]
    }).dxAutocomplete("instance");
}
$(document).ready(function () {
    tb_item_search_text = $("#tb_item_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item  no.",
        onEnterKey: function (data) {
            Load_search_item_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_item_search = $("#popup_item_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Item_SearchList("[]");
                //$("#gridContainer_customerSearch").html('');
                //var grid = $('#gridContainer_customerSearch').dxDataGrid('instance');
                //grid.option('dataSource', []);  
                tb_item_search_text.option('value', '');
                tb_item_search_text.focus();


            },
        })
});
var current_search_item_text_control = '';
function seach_item() {
    current_search_item_text_control = "lookup_item_no";//Search engine change
    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    // $('#hf_itemgrouptype').val(" ");
    $('#hf_itemgrouptype').val("Medical Treatment");
    //$("#lookup_itemgrouptype").dxLookup('instance').option('value', "");
    Load_ItemGroupType();

    popup_item_search.show();

}
//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
        // $('#hf_itemgrouptype').val("");
        $('#hf_itemgrouptype').val("Medical Treatment");
        Load_ItemGroupType();
        BindTable_Item_SearchList("[]");
    }


    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_item_List() {
    DoLog("<-- Search Item :: Start");
    $("#panel_list_background4").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        //position: { of: "#employee" },
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
            //setTimeout(function () {
            //    loadPanel.hide();
            //}, 3000);
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background4").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_generic_name_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background4").dxLoadPanel("hide");
            DoLog("--> Search Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [

        {
            dataField: "ItemNo",
            caption: "Product No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Product Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },

        {
            dataField: "ItemGroupName",
            caption: "Category ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }




    ];

}
var Item_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Item_SearchList(data) {
    Build_ColumnHeader_Items_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_ItemSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Irem No List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 460,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },

        summary: {
            totalItems: [{
                column: "ItemNo",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: ColumnItemss,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_item_search = $("#popup_item_search").dxPopup("instance");
                popup_item_search.hide();

                if (current_search_item_text_control == "lookup_item_no") {
                    $('#hf_itemgrouptype').val("Medical Treatment");
                    Load_ItemGroupType();
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    CheckStockBalance(data.ItemID);
                    //if (data.AlertNote != null || data.AlertNote != "") {
                    //    var c = data.AlertNote.toString();
                    //    var a = c.toString().split(';"')[1];
                    //    var b = a.split('/b')[0];
                    //    var d = $.trim(b);
                    //    d = d.replace(/\s/g, '');
                    //    d = d.replace(/(\r\n|\n|\r)/gm, "");
                    //    if (d != "> <" && d != "><") {
                    //        $('#warning').css('display', 'block');
                    //        var val = $('#note').html(data.AlertNote);
                    //    }
                    //    else {
                    //        $('#warning').css('display', 'none');
                    //    }
                    //}
                    $("input[id=hf_item_id]").parsley().reset();
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_item_new() {
    GotoPageNewTab("portal/item_detail");
}
function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'item_type':'" + $("#hf_generic_name_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_item_no").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'ItemName'
                });
                $("#hf_item_id").val("");
                $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
                $("#lookup_itemunit").dxLookup("instance").option("items", "");
                $("#lookup_itemunit").dxLookup("instance").option("value", "");
                if (result.length == 1) {
                    $("#hf_item_id").val(result[0].ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', result[0].ItemName);
                    var uomName_list; var uomID_list;
                    var uomObject_list = []; var DefaultVal = '';
                    if (result[0].UOMCombineLabels != null) {
                        uomName_list = result[0].UOMCombineLabels.split('/');
                        uomID_list = result[0].UOMCombineIDs.split('/');
                        DefaultVal = uomID_list[0];

                        for (i = 0; i < uomName_list.length; i++) {
                            var uomObject = {};
                            uomObject['ItemUOMID'] = uomID_list[i];
                            uomObject['UomLabel'] = uomName_list[i];
                            uomObject_list.push(uomObject);
                        }
                        CheckStockBalance(result[0].ItemID);
                    }
                    $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                    $("#lookup_itemunit").dxLookup("instance").option("value", DefaultVal);
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Item_List : End");
}
//END:: Search Item Panel

//#region Request Item


function BindOrderItem(order_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_OrderItem.asmx/GetAllOrderItemDataJSONbyOrder",
        data: "{ " +
            "'order_id':'" + order_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__order_item_table(data.d);
                var innerText, orderListCount;
                orderListCount = JSON.parse(data.d);

                if (orderListCount.length > 0) {
                    innerText = "Delivery Order - " + "(" + orderListCount.length + ")";
                } else {
                    innerText = "Delivery Order";
                }

                $("#gv_item").find(".modal-title").html(innerText);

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
var Column2s = [];
function Build_ColumnHeader2() {

    Column2s = [
        //{
        //    dataField: "ItemGroupName",
        //    caption: "Category",
        //    cssClass: 'cls',
        //    allowHeaderFiltering: true,
        //    groupIndex: 0
        //},
        {
            caption: "Product Name",
            dataField: "ItemName",
            width: "50%",
            allowHeaderFiltering: false

        }, {
            caption: "Grouping",
            dataField: "ItemType",
            allowHeaderFiltering: false,
            width: 150,
            visible: false
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "20%",
        },

        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%",
        },
        {
            dataField: "Qty",
            caption: "Qty	",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            precision: 3,
            width: "10%",

        }, {
            dataField: "TotalCost",
            caption: "Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%",
        },
        //{
        //    dataField: "Cost",
        //    caption: "Cost	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false,

        //},
        //{
        //    dataField: "Discount",
        //    caption: "Disc(%)	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false,

        //},


        //{
        //    caption: "Remark",
        //    dataField: "Remarks",
        //    allowHeaderFiltering: false,

        //    formItem: {
        //        colSpan: 2,
        //        editorType: "dxTextArea",
        //        editorOptions: {
        //            height: 100
        //        }
        //    }
        //},

    ];


}
var Something2;
function rebuild__order_item_table(data) {

    Build_ColumnHeader2();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        keyExpr: "OrderItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Request Item  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Delivery Order");
                }
            });
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,

        searchPanel: {
            visible: false
        }, columns: Column2s
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.DeliveryQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
            Load_uon_Lists(e.data["ItemID"]);
        }, onRowInserting: function (e) {

            Save_Item('', Item_ID, e.data["ItemUOMID"], e.data["Price"], e.data["Qty"], e.data["Cost"], e.data["Discount"], e.data["DiscountValue"], e.data["TotalCost"], e.data["Remarks"]);
            Load_uon_Lists('All~');

        }, onRowUpdating: function (e) {


            var _ItemID = Item_ID;
            var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            var _UOMLabel = e.oldData["ItemUOMID"]; if (e.newData["ItemUOMID"] != null) _UOMLabel = e.newData["ItemUOMID"];
            var _Qty = e.oldData["Qty"]; if (e.newData["Qty"] != null) _Qty = e.newData["Qty"];
            var _Cost = e.oldData["Cost"]; if (e.newData["Cost"] != null) _Cost = e.newData["Cost"];
            var _Discount = e.oldData["Discount"]; if (e.newData["Discount"] != null) _Discount = e.newData["Discount"];
            var _DiscountValue = e.oldData["DiscountValue"]; if (e.newData["DiscountValue"] != null) _DiscountValue = e.newData["DiscountValue"];
            var _TotalCost = e.oldData["TotalCost"]; if (e.newData["TotalCost"] != null) _TotalCost = e.newData["TotalCost"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remarks"] != null) _Remark = e.newData["Remarks"];

            Save_Item(e.oldData["OrderItemID"], _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.OrderItemID);
        },
        //groupPanel: {
        //    visible: true,
        //    allowColumnDragging: false
        //},
        //groupPanel: {
        //    visible: false
        //},
        onEditorPrepared: function (options) {
            if (options.parentType == 'dataRow') {

                if (options.dataField == 'ItemID') {
                    Something = options.row.rowIndex;
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                        Load_uon_Lists(e.value);
                        Item_ID = e.value;
                        $("#gv_item").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("value", '');

                    }
                    );
                }
                else if (options.dataField == 'UOMLabel') {
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                        //Something2 = options.component;
                        //get_price(e.value);
                        //$("#gv_item").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'Price').dxTextBox("instance").option("value", price);
                    }
                    );

                }

            }
        },



        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                GetOrderItemsDetail(data);

            }
        },
    }).dxDataGrid("instance");

}
function AddItem() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Order  First.");
    }
    else {
        var detailGrid = $("#gv_item").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
function get_price(uom_id) {

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data != null)
                price = data;
            else
                price = 0;
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var item_bal = 0;
var IsCheckStock;
function CheckStockBalance(item_id) {
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data: "{ " +
            "'date':'" + order_date + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'location_id':'" + $("#hf_from_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var bal = data.d.split('~')[0];
                IsCheckStock = data.d.split('~')[1];
                $("#panel_list_background2").loading('stop');
                $("#lbl_balance").text(parseInt(bal));
                item_bal = parseInt(bal);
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

function Save_Item(orderItem, _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark, addby, addon, addtype) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveItemVerification() == false)
            return;
        if (_Qty == 0) {
            ShowErrorBoxMessage("Please fill qty. ");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
        }
        if (parseFloat(item_bal) == 0 && IsCheckStock != "True") {
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            return;
        }
        if (parseFloat(_Qty) > parseFloat(item_bal) && IsCheckStock != "True") {
            ShowErrorBoxMessage("Order qty is greater than balance qty. ");
            return;
        }
        $("#panel_list_background2").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_OrderItem.asmx/SaveOrderItem",
            data: "{ " +
                "'order_item_id':'" + orderItem + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'order_id':'" + $("#tb_id").val() + "' " +
                ",'item_id':'" + _ItemID + "' " +
                ",'unit_id':'" + _UOMLabel + "' " +
                ",'price':'" + _Price + "' " +
                ",'qty':'" + _Qty + "' " +
                ",'cost':'" + _Cost + "' " +
                ",'discount':'" + _Discount + "' " +
                ",'dis_per':'" + 'true' + "' " +
                ",'dis_value':'" + _DiscountValue + "' " +
                ",'remark':'" + _Remark + "' " +
                ",'totalcost':'" + _TotalCost + "' " +
                ",'addby':'" + addby + "' " +
                ",'addon':'" + addon + "' " +
                ",'addtype':'" + addtype + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background2").loading('stop');
                    ShowSuccessMessage("Saved.");
                    NewOrderItem();
                    BindOrderItem($("#tb_id").val());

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
}
function DeleteItemConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this items?", "Delete_item");

}
function Delete_item(mritem_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {

        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_OrderItem.asmx/DeleteOrderItem",
            data: "{ " +
                "'order_item_id':'" + mritem_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    //GetItem($("#tb_id").val());
                    BindOrderItem($("#tb_id").val());

                    $("#panel_list_background2").loading('stop');

                    ShowSuccessMessage("Deleted.");
                    NewOrderItem();
                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindOrderItem($("#tb_id").val());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

    }
}

//end_Region


//shortcut

function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveOrder();
}

function KeyBoardRefreshEvent() {
    GetOrderDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

//end
//#region Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Grouping",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
            if ((data.value == null || data.value == "") && isReload == true) {
                $("#hf_generic_name_id").val("");
                Load_AutoComplete_Item_List();
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null && isReload == true) {
                $("#hf_generic_name_id").val(data.selectedItem.GenericID);
                Load_AutoComplete_Item_List();
            }
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_itemgeneric();
                    $('#item_generic_grid').css('display', 'block');
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_item_generic_new();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");
}

function Load_search_item_generic_ID(generic_name) {
    DoLog("<-- Load_search_item_generic_ID  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetAllGenericDetailJSONAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + esc_quot(generic_name) + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            if (result.length > 0) {
                $("#hf_generic_name_id").val(result[0].GenericID);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', result[0].GenericName);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load_search_item_generic_ID  :: End");
}

//Search the information
function search_itemgeneric() {
    current_search_item_generic_text_control = "lookup_generic_name"; //Search engine change
    var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
    popup_item_generic_search.show();
}

//Clear Value
function search_item_generic_clear_value() {
    if (current_search_item_generic_text_control == "lookup_generic_name") {
        $("#hf_generic_name_id").val("");
        $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
        BindTable_ItemGeneric_SearchList("[]");
    }
    var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
    popup_item_generic_search.hide();
}

function search_item_generic_new() {
    tb_item_generic_search.focus();
    GotoPageNewTab("portal/itemtype");
}

var tb_item_generic_search;
var popup_item_generic_search;
var current_search_item_generic_text_control = "";
$(document).ready(function () {
    tb_item_generic_search = $("#tb_item_generic_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item Type.",
        onEnterKey: function (data) {
            Load_search_item_generic_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_item_group_search = $("#popup_item_generic_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item Type",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_ItemGeneric_SearchList("[]");
                tb_item_generic_search.option('value', '');
                tb_item_generic_search.focus();
                Load_search_item_generic_List();
            }
        });
});

function Load_search_item_generic_List() {
    DoLog("<-- Load_search_item_generic_List :: Start");
    $("#panel_list_background3").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");
    $("#panel_list_background3").dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SearchGenericDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_item_generic_search.option('value') + "' " +
            ",'item_group':'" + $("#hf_itemgroup_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_ItemGeneric_SearchList(data.d);
                $('#panel_list_background').loading('stop');
            }
            $("#panel_list_background3").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_search_item_generic_List :: End ");
}

function Load_AutoComplete_ItemGeneric_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetAllGenericDataJSONAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'item_group':'" + $("#hf_itemgroup_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_generic_name").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'GenericName'
                });
                $("#hf_generic_name_id").val("");
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
                if (result.length == 1) {
                    $("#hf_generic_name_id").val(result[0].GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', result[0].GenericName);
                    $("input[id=hf_item_id]").parsley().reset();
                    Load_AutoComplete_Item_List();
                    CheckStockBalance(result[0].ItemID);
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Item_List : End");
}

var Column_itemgeneric = [];
function Build_ColumnHeader_Itemgeneric_search() {
    Column_itemgeneric = [
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];
}

function BindTable_ItemGeneric_SearchList(data) {
    Build_ColumnHeader_Itemgeneric_search();
    var dataGrid = $("#gridContainer_itemgenericSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "GenericID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item generic List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },
        summary: {
            totalItems: [{
                column: "GenericName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: Column_itemgeneric,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
                popup_item_generic_search.hide();

                if (current_search_item_generic_text_control == "lookup_generic_name") {
                    $("#hf_generic_name_id").val(data.GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                    Load_AutoComplete_Item_List();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Functions for Item Group Lookup Search

/* Declaration dev express functions for station*/
function delcDxForItemGroup() {

    ItemGroup_DxTxtBox = $itemGroupTxtBox.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Item Category",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {
            if ((data.value == null || data.value == "") && isReload == true) {
                $("#hf_itemgroup_id").val("");
                //Load_AutoComplete_ItemGeneric_List();
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null && isReload == true) {
                $("#hf_itemgroup_id").val(data.selectedItem.ItemGroupID);
                //Load_AutoComplete_ItemGeneric_List();
            }
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                //text: "Search",
                stylingMode: "text",
                width: 27,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    searchItemGroup();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                //text: "Search",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    requestNewItemGroup();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");

    ItemGroup_DXPopup = $itemGroupPopUp.dxPopup(
        {
            showTitle: true,
            height: 650,
            //width: 800,
            title: "Search the Item Category",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    SearchItemGroup_DXTxtBox = $searchItemGroupTxtBox.dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item Group.",
        onEnterKey: function (data) {
            loadItemGroupList();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var itemGroupDataColumns = [
        {
            dataField: "ItemGroupName",
            caption: "Item Category Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "ItemGroupCode",
            caption: "Item Category Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Seq",
            caption: "Sequence",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }

    ];

    ItemGroup_DXDataGrid = $itemGroupDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item group List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },
        summary: {
            totalItems: [{
                column: "ItemGroupName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"

            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift(
                {
                    location: "before",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        text: "New",
                        type: "normal",
                        hoverStateEnabled: false,
                        template: function () {
                            return '<button type="button" class="btn btn-info btn-block btnAvsearch">New <i class="ion-plus"></i></button>';
                        },
                        onClick: function () {
                            requestNewItemGroup();
                        }
                    }
                },
                {
                    location: "before",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        text: "New",
                        type: "normal",
                        hoverStateEnabled: false,
                        template: function () {
                            return '<button type="button" class="btn btn-danger btn-block btnAvsearch">Clear <i class="ion-close"></i></button>';
                        },
                        onClick: function () {
                            clearSelectedItemGroupName();
                        }
                    }
                },
                {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        type: "normal",
                        icon: "refresh",
                        hoverStateEnabled: false,
                        onClick: function () {
                            loadItemGroupList();
                        }
                    }
                });
        },
        searchPanel: {
            visible: true,
            placeholder: "Search Item Category."
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: itemGroupDataColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                ItemGroup_DXPopup.hide();
                if (CurrentSearchPopupControl === "lookup_itemGroup_1") {
                    $itemGroupID.val(data.ItemGroupID);
                    ItemGroup_DxTxtBox.option('value', data.ItemGroupName);
                    //Load_AutoComplete_ItemGeneric_List();
                }
                ItemGroup_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadItemGroup_btn.on('click', loadItemGroupList);
    $requestNewItemGroup_btn.on('click', requestNewItemGroup);
    $clearSelectedItemGroupName_btn.on('click', clearSelectedItemGroupName);

}

function Load_AutoComplete_ItemGroup_List() {
    DoLog("<-- Load_AutoComplete_ItemGroup_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroupJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $itemGroupTxtBox.dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'ItemGroupName'
                });

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_ItemGroup_List : End");
}

/* Item Group List popup form */
function loadItemGroupList() {
    DoLog("<-- Search Item Group  :: Start");
    $itemGroupPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllGroupDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: SearchItemGroup_DXTxtBox.option('value')
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $itemGroupPanel.loading('stop');
            if (data.d !== null) {
                ItemGroup_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            DoLog("<-- Search Item Group  :: End");
        },
        error: function (xhr, msg) {
            $itemGroupPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Search Item Group */
function searchItemGroup() {
    CurrentSearchPopupControl = "lookup_itemGroup_1"; //Search engine change
    ItemGroup_DXPopup.show();
    loadItemGroupList();
}

/* Clear value for selected item group */
function clearSelectedItemGroupName() {
    if (CurrentSearchPopupControl === "lookup_itemGroup_1") {
        $itemGroupID.val("");
        ItemGroup_DxTxtBox.option('value', "");
    }
    ItemGroup_DXPopup.hide();
}

/* Request new item group */
function requestNewItemGroup() {
    GotoPageNewTab("portal/itemcategory_detial");
}

//#endregion   

function NewInvoice(id) {
    GotoPage('Portal/invoice_detail?visit_id=' + id + '&order_no=' + order_no + '&customer_id=' + customer_id + '&customer_name=' + customer_name + '&location_id=' + location_id +'&location_name='+location_name);
}
function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Order first.");
    }
    else if (invoice_id == "") {

        ShowConfirmation("Are you sure you want to create new Invoice?", "NewInvoice", $('#tb_id').val());
    }
    else
        window.open('invoice_detail?id=' + invoice_id);
}



