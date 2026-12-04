/* URL and Title of Order Page Edit */
$('title').html(get_current_organization_title() + "UltraSound Invoice Detail");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_ult_invoice').addClass('active-link');
AutoScrollToGroupMenu('menu_ult_invoice');


$("#tab-main").tabs();

//regoin Hiding All id of look up combo box
lookup_customer();
Setup_Customer_PopUp();
Setup_Customer_form_PopUp();
Load_AutoComplete_Customer_List();
lookup_doctor();
Setup_Doctor_PopUp();
Load_AutoComplete_service_persons();

lookup_tech();
Setup_tech_PopUp();
Load_AutoComplete_service_persons_tech();
var isSaveEvtDisable = false;
lookup_radio();
Setup_radio_PopUp();
Load_AutoComplete_service_persons_radio();

Load_AutoComplete_Location_List();
lookup_order();
Setup_Order_PopUp();
lookup_location();
Setup_Location_PopUp();
$('#hf_itemgrouptype').val("Medical Treatment");
$("#hf_status_id").hide();
$("#hf_customer_id").hide();
$("#hf_doctor_id").hide();
$("#hf_radio_id").hide();
$("#hf_tech_id").hide();
$("#hf_order_id").hide();
$('#hf_addtype_id').val("EMR");
$('#hf_currency_id').hide();
Load_ItemUnit_Name_List("All");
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
//rebuild__order_item_table('[]');
Load_uon_Lists('All');
lookup_item();
Load_AutoComplete_Item_List();
//#region /* Declaration variables for item group*/
var ItemGroup_DXPopup = "";
var ItemGroup_DxTxtBox = "";
var SearchItemGroup_DXTxtBox = "";
var ItemGroup_DXDataGrid = "";

var $itemGroupTxtBox = $("#lookup_itemGroup_name");
var $itemGroupPopUp = $("#popup_itemGroup_search");
var $searchItemGroupTxtBox = $("#tb_item_group_search");
var $itemGroupID = $("#hf_itemgroup_id");
var $itemGroupDataGrid = $("#gridContainer_itemGroupSearch");
var $itemGroupPanel = $("#panel_list_background");
var $loadItemGroup_btn = $('#loadStationList_btn');
var $requestNewItemGroup_btn = $('#requestNewStation_btn');
var $clearSelectedItemGroupName_btn = $('#clearSelectedStationName_btn');
var $invNo = $("#tb_invNo");
var $invNoBredcrud = $("#tb_invNo_bredcrud");
//#endregion
delcDxForItemGroup();
loadItemGroupList();
Load_AutoComplete_ItemGroup_List();
var Item_List = '';
var isReload = true;
lookup_genericname();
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
function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON_forAutoCompleteByGrouping",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'item_type':'" + "UltraSound" + "' " +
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
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            if (isReload == true)
                                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            if (isReload == true)
                                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        DoLog("--> Load Item Unit List :: End ");
                    }


                });
                if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
                    $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function Load_ItemGroupType() {
    DoLog("<-- Load Item group type :: Start");
    var result = [{
        "ItemGroupID": "Medical Treatment",
        "ItemGroupName": "Medical Treatment"
    }
        //    , {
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
                //$('#hf_itemgrouptype').val("Active");
                $('#hf_itemgrouptype').val("Medical Treatment");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));

            }
            DoLog("--> Load Item group type :: End ");
        }

    });
    if ($("#hf_itemgrouptype").val() != null || $("#hf_itemgrouptype").val() != "") {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }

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
                $("#tb_qty").dxNumberBox('instance').option('value', "1");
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
    DoLog("<-- Load Item uom List :: Start");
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
            DoLog("--> Load Item uom List :: End ");
            return uom_list;
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


Load_ItemGroupType();

function NewInvoiceItem() {
    DoLog("<-- New inovice item :: Start");
    //numberbox();

    $("#tb_item_id").val("");
    $("#tb_Discount").dxNumberBox(('instance')).option('value', "0");
    $("#hf_price_id").val("");
    $("#hf_qty_id").val('');
    $("#tb_def_qty").val('1');
    $("#tb_total_qty").val('1');
    $("#hf_itemunit_id").val("");
    $("#tb_price").val("");
    $("#InvoiceNo").text("");
    $("#lbl_balance").text("");
    $('#warning').css('display', 'none');
    $("#tb_remark").val("");
    $('#hf_addtype_id').val("EMR");
    Load_Add_type();
    $("#cb_is_doctorIncentive").prop("checked", false);
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    $("#hf_itemgroup_id").val("");
    $('#lookup_itemGroup_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    //Load_ItemUnit_Name_List("All");
    $("#tb_qty").dxNumberBox(('instance')).option('value', "1");
    $("#tb_cost").val("");
    $("#tb_amount").val("");
    //Load_RequestBy_List();
    $("#lbl_addon").text("");
    $("#lookup_item_no").dxAutocomplete(('instance')).focus();
    $("#save_invoice").prop("disabled", false);
    $("#delete_invoice").prop("disabled", false);
    $("#save_item").prop("disabled", false);
    $("#new_item").prop("disabled", false);
    $('.parsley-errors-list').hide();


    //#region for expire form
    invoice_item_id = "";
    $("#total_qty").val("");
    $("#check_expire").css("display", "none");
    Total_Qty = 0;
    //#endregion
    DoLog("--> New invoice item :: End ");
}
function Save_order_item() {
    DoLog("<-- Save order item :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        SaveInvoice("Item");
    else
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
    DoLog("--> Save order item :: End ");
}
var quantity = 1;
var def_qty = 0;
var total = 0;
function GetInvoiceItemsDetail(id) {
    DoLog("<-- Get invoice item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/GetItem",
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

                $("#tb_item_id").val(data.d["InvoiceItemID"]);


                $("#hf_qty_id").val(data.d["Qty"]);
                $("#hf_itemunit_id").val(data.d["UnitID"]);
                $("#tb_price").val(data.d["Price"]);
                //Load_ItemUnit_Name_List(data.d["ItemID"] + "~" + data.d["UnitID"]);
                CheckStockBalance(data.d["ItemID"]);
                $("#tb_amount").val(data.d["TotalCost"]);
                $("#tb_remark").val(data.d["Remarks"]);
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
                if (data.d["isNotDoctorIncentive"] == true) {
                    $("#cb_is_doctorIncentive").prop("checked", true);
                }
                else {
                    $("#cb_is_doctorIncentive").prop("checked", false);
                }
                //#region for expire form
                if (data.d["isCheckExpire"] == true) {
                    ischeck_expire = true;
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-success");
                    $("#btn_item_expire").removeClass("btn-dark");
                }
                else {
                    ischeck_expire = false;
                    $("#check_expire").css("display", "none");
                }
                //#endregion

                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);
                $("#tb_price").val(NumberWithCommas(data.d["Price"]));
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);

                $("#hf_generic_name_id").val(data.d["GenericID"]);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.d["GenericName"]);
                $("#hf_itemgroup_id").val(data.d["ItemGroupID"]);
                $('#lookup_itemGroup_name').dxAutocomplete("instance").option('value', data.d["ItemGroupName"]);
                generic_name = data.d["GenericName"];

                $("#tb_qty").dxNumberBox(('instance')).option('value', data.d["Qty"]);

                $("#hf_price_id").val(data.d["Discount"]);

                var cost = 0;
                cost = data.d["Cost"];
                $("#tb_cost").val(NumberWithCommas(cost));

                $("#tb_Discount").dxNumberBox(('instance')).option('value', data.d["Discount"]);

                $('#hf_addtype_id').val(data.d["AddedType"]);
                Load_Add_type();
                quantity = data.d["Qty"];
                def_qty = data.d["DefaultUnitQty"];
                $("#tb_def_qty").val(NumberWithCommas(def_qty));
                total = data.d["TotalQty"];
                $("#tb_total_qty").val(NumberWithCommas(total));

                //#region for expire form
                invoice_item_id = data.d["ItemID"];
                Total_Qty = total;
                $("#out_qty").val(total + "/");
                $("#total_qty").val(total.toString());
                itemExpireSavePackage = data.d["ItemExpireSave"];
                //#endregion

                $("#InvoiceNo").text(" ( Invoice No-" + data.d["InvoiceNo"] + " )");
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["AddedByCode"] + " on " + JsonDateToFormat(data.d["AddedOn"], 'DD/MM/YYYY HH:mm'));
                isReload = true;
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get invoice item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
numberbox();

function priceChange(price) {
    var qty = $("#hf_qty_id").val();
    if ($("#tb_price").val() == "")
        $("#tb_price").val('0');
    price = $("#tb_price").val().split(',').join('');
    var cost = price * qty;
    $("#tb_cost").val(NumberWithCommas(cost));
    var discount = 0;
    if ($("#tb_Discount").dxNumberBox('instance').option('value') != "") {
        discount = parseInt($("#tb_Discount").dxNumberBox(('instance')).option('value'));
    }


    var amount = parseInt(cost) - ((parseInt(cost) * discount) / 100);
    $("#tb_amount").val(NumberWithCommas(amount));
    var total = parseFloat($("#hf_qty_id").val() * $("#tb_def_qty").val());
    $("#tb_total_qty").val(NumberWithCommas(total));
}


function numberbox() {

    $("#tb_Discount").dxNumberBox({
        //format: "#0",
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_price_id").val('');
            $("#hf_price_id").val(data.value);
            if ($("#tb_cost").val() != undefined) {
                var cost = $("#tb_cost").val().split(",").join('');
                var amount = parseInt(cost - (cost * data.value) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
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
        format: '#,##0',

        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);
            if ($("#tb_price").val() == "")
                $("#tb_price").val('0');
            var price = $("#tb_price").val().split(',').join('');
            var cost = price * data.value;
            $("#tb_cost").val(NumberWithCommas(cost));
            var amount = parseInt(cost) - ((parseInt(cost) * parseInt($("#tb_Discount").dxNumberBox(('instance')).option('value'))) / 100);
            $("#tb_amount").val(NumberWithCommas(amount));
            var total = parseFloat($("#hf_qty_id").val() * $("#tb_def_qty").val());
            $("#tb_total_qty").val(NumberWithCommas(total));

            //#region for expire form
            if (total != Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").addClass("btn-dark");
                $("#btn_item_expire").removeClass("btn-success");
                $("#save_item").prop("disabled", true);
            }

            else if (total == Total_Qty && ischeck_expire == true && invoice_item_id == $("#hf_item_id").val()) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").removeClass("btn-dark");
                $("#btn_item_expire").addClass("btn-success");
                $("#save_item").prop("disabled", false);
            }
            //#endregion

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }
        }
    });

    $("#tb_disc").dxNumberBox({


        placeholder: "Enter Disc",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value > cost)
                $("#tb_disc").dxNumberBox(('instance')).option('value', 0);
            else
                $("#hf_disc").val(data.value);
            var bal = cost - $("#hf_disc").val() - $("#hf_prepaid").val() - payment;
            if (bal <= 0) {
                $("#tb_bal").val(NumberWithCommas(0));
            }
            else {
                $("#tb_bal").val(NumberWithCommas(bal));
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var item_cost = $("#tb_total").val().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > parseInt(item_cost)) {
                inputElement.value = 0;
            }
        }

    });
    $("#tb_prepaid").dxNumberBox({


        placeholder: "Enter Prepaid",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value > cost)
                $("#tb_prepaid").dxNumberBox(('instance')).option('value', 0);
            else
                $("#hf_prepaid").val(data.value);
            var bal = cost - $("#hf_disc").val() - $("#hf_prepaid").val() - payment;

            $("#tb_bal").val(NumberWithCommas(bal));

        }, onEnterKey: function (e) {
            $("#lookup_item_no").dxAutocomplete(('instance')).focus();
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var item_cost = $("#tb_total").val().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 /*|| inputElement.value > parseInt(item_cost)*/) {
                inputElement.value = 0;
            }
        }
    });

    $("#tb_doctor_percent").dxNumberBox({
        placeholder: "Enter %",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_doctor_percent").val(data.value);
            if ($("#tb_doc_bal").val() == 0)
                $("#tb_doctor").val(0);
            else {
                //var amt = (cost - $("#hf_disc").val()) * ($("#hf_doctor_percent").val() / 100);
                var amt = (parseInt($("#tb_doc_bal").val().split(',').join(''))) * ($("#hf_doctor_percent").val() / 100);
                $("#tb_doctor").val(amt);
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 3);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");
    $("#tb_tech_percent").dxNumberBox({
        placeholder: "Enter %",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_tech_percent").val(data.value);
            if ($("#tb_doc_bal").val() == 0)
                $("#tb_tech").val(0);
            else {
                //var amt = (cost - $("#hf_disc").val()) * ($("#hf_doctor_percent").val() / 100);
                var amt = (parseInt($("#tb_doc_bal").val().split(',').join(''))) * ($("#hf_tech_percent").val() / 100);
                $("#tb_tech").val(amt);
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 3);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");
    $("#tb_radio_percent").dxNumberBox({
        placeholder: "Enter %",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_radio_percent").val(data.value);
            if ($("#tb_doc_bal").val() == 0)
                $("#tb_radio").val(0);
            else {
                //var amt = (cost - $("#hf_disc").val()) * ($("#hf_doctor_percent").val() / 100);
                var amt = (parseInt($("#tb_doc_bal").val().split(',').join(''))) * ($("#hf_radio_percent").val() / 100);
                $("#tb_radio").val(amt);
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 3);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");

}

//#region Save Item when enter price box 
$("#tb_qty").keyup(function (event) {
    if (event.keyCode === 13 && $("#hf_status_id").val() == "New") {
        if (ischeck_expire == true)
            CheckExpireForm();
        else
            Save_order_item();
    }
});
//#endregion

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
var invoice_date = ConvertDateTime(new Date());
$("#dtp_invoice_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        invoice_date = ConvertDateTime($("#dtp_invoice_on").dxDateBox('instance').option('value'));
    }
});
var due_date = ConvertDateTime(new Date());
$("#dtp_due_date").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        due_date = ConvertDateTime($("#dtp_due_date").dxDateBox('instance').option('value'));
    }
});
//end Region
//var add_date = ConvertDateTime(new Date());
//$("#dtp_add_on").dxDateBox({
//    displayFormat: "dd/MM/yyyy hh:mm:ss a",
//    type: "datetime",
//    value: new Date(),
//    min: new Date(1900, 0, 1),
//    onValueChanged: function (data) {
//    add_date = ConvertDateTime($("#dtp_add_on").dxDateBox('instance').option('value'));
//    }
//});

//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

    Load_Status();
    //Load_location_List();
    Load_Payment_List();
    GetInvoiceDetail(GetURLData('id'));

}
else if (GetURLData('visit_id') != null && GetURLData('visit_id') != "") {

    //Load_location_List();
    //Pace.start();
    //Load_Status();
    //$("#tab_detail_header").html('Create New Visit');
    //$("#tb_id").val("");
    //$("#hf_status_id").val("New");
    //$("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");

    //$("#dtp_invoice_on").dxDateBox({
    //    //displayFormat: "dd/MM/yyyy",
    //    type: "datetime",
    //    value: new Date()
    //});

    //$("#tb_remark").val("");
    //$("#tb_no").val("");
    //$("#tb_total").val("");
    //$("#tb_payment").val("");
    //$("#tb_disc").val("");
    //$("#tb_prepaid").val("");
    //$("#tb_bal").val("");

    ////$("#lookup_location").dxLookup('instance').option('value', $("#hf_location_id").val());

    //$("#lbl_created").text("");
    //$("#lbl_modified").text("");
    //$("#lbl_lastlogin").text("");

    //$('.parsley-errors-list').hide();
    //$("#hf_customer_id").val("");
    //$('#lookup_customer').dxTextBox("instance").option('value', "");
    //$("#tb_name").focus();
    //rebuild__invoice_item_table('');
    //NewInvoiceItem();
    //Load_Payment_List();
    ////GetVisitDetail(GetURLData('visit_id'));
    //window.history.replaceState({}, document.title, "invoice_detail");
    Load_Status();
    $('#hf_status_id').val("New");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    Pace.start();
    $("#hf_order_id").val(GetURLData('visit_id'));
    $('#lookup_order').dxTextBox("instance").option('value', GetURLData('order_no'));
    $("#hf_customer_id").val(GetURLData('customer_id'));
    GetCustomerName(GetURLData('customer_id'));
    $("#hf_location_id").val(GetURLData('location_id'));
    $('#lookup_location').dxAutocomplete("instance").option('value', GetURLData('location_name'));

}
else {
    Load_Status();
    //Load_location_List();

    LoadNew();
}
//endregion
function GetVisitDetail(id) {
    DoLog("<-- Get visit detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Visit.asmx/GetVisitDetail",
        data: "{ " +
            "'visit_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {



                $("#hf_visit_id").val(data.d["VisitID"]);

                $('#lookup_visit_no').dxTextBox("instance").option('value', data.d["VisitNo"]);
                $("#hf_customer_id").val(data.d["PatientID"]);
                $('#lookup_customer').dxTextBox("instance").option('value', data.d["PatientName"]);

            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get visit detail :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status:: Start");
    var result = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        //{
        //    "StatusID": "Pending",
        //    "StatusName": "Pending"
        //},
        //{
        //    "StatusID": "Credit Completed",
        //    "StatusName": "Credit Completed"
        //},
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
                status_id = "New";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }
            $('#hf_status_id').val(status_id);
            DoLog("--> Load Status :: End ");
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }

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

//#region Load_Unit_Conversion
function getCovQty(uom_id) {
    DoLog("<-- Load_Unit_Conversion :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetUOMCovByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var default_qty = parseInt(data.d);
            $("#tb_def_qty").val(data.d);
            var total;
            if ($("#tb_def_qty").val() != "") {
                total = parseInt(default_qty * $("#hf_qty_id").val());
                $("#tb_total_qty").val(NumberWithCommas(total));
            }
            else {
                $("#tb_def_qty").val(1);
                total = parseInt($("#tb_def_qty").val() * $("#hf_qty_id").val());
                $("#tb_total_qty").val(NumberWithCommas(total));
            }
            // region for expire form
            CheckTotal();
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Unit_Conversion :: End ");
}
//#endregion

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
        //hf_patient_no_id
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
        //hf_patient_no_id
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
function SaveInvoice(event) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (event == 'Save' || event == 'Item' || (event == 'GetData' && $("#tb_id").val() == '')) {


            DoLog("<-- Save Invoice :: Start");
            if (SaveRecordVerification() == false)
                return;
            $("#panel_list_background").loading();
            Pace.start();

            $.ajax({
                url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/SaveInvoice",
                data: "{ " +
                    "'invoice_id':'" + $("#tb_id").val() + "' " +
                    ",'user_id':'" + get_current_user_id() + "' " +
                    ",'invoice_no':'" + $("#tb_no").val() + "' " +
                    ",'visit_id':'" + $("#hf_order_id").val() + "' " +
                    ",'patient_id':'" + $("#hf_customer_id").val() + "' " +
                    ",'invoice_on':'" + invoice_date + "' " +
                    ",'status':'" + $('#hf_status_id').val() + "' " +
                    ",'payment':'" + $("#hf_payment").val() + "' " +
                    ",'total_cost':'" + "" + "' " +
                    ",'disc_per':'" + "" + "' " +
                    ",'disc':'" + $('#hf_disc').val() + "' " +
                    ",'balance':'" + $('#tb_bal').val() + "' " +
                    ",'other1':'" + "" + "' " +
                    ",'other1_amount':'" + "" + "' " +
                    ",'other2':'" + "" + "' " +
                    ",'other2_amount':'" + "" + "' " +
                    ",'remark':'" + $("#tb_inv_remark").val() + "' " +
                    ",'currency':'" + $("#hf_currency_id").val() + "' " +
                    ",'location_id':'" + $("#hf_location_id").val() + "' " +
                    ",'prepaid':'" + $("#hf_prepaid").val() + "' " +
                    ",'doctor_id':'" + $("#hf_doctor_id").val() + "' " +
                    ",'doctor_per':'" + $('#hf_doctor_percent').val() + "' " +
                    ",'doctor_amt':'" + $('#tb_doctor').val() + "' " +
                    ",'tech_id':'" + $("#hf_tech_id").val() + "' " +
                    ",'tech_per':'" + $('#hf_tech_percent').val() + "' " +
                    ",'tech_amt':'" + $('#tb_tech').val() + "' " +
                    ",'radio_id':'" + $("#hf_radio_id").val() + "' " +
                    ",'radio_per':'" + $('#hf_radio_percent').val() + "' " +
                    ",'radio_amt':'" + $('#tb_radio').val() + "' " +
                    ",'voucher_type':'" + "UltraSound" + "' " +
                    ",'creditpaid':'" + $('#tb_credit_receive').val() + "' " +
                    ",'due_date':'" + due_date + "' " +
                    ",'patient_sub_name':'" + $('#lookup_customer').dxAutocomplete("instance").option('value') + "' " +
                    ",'RequestID':'" + get_current_user_id() + "' " +
                    ",'patient_age':'" + $('#tb_patient_age').val() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d.toString().split('~')[0] == "Success") {
                        $("#panel_list_background").loading('stop');
                        ShowSuccessMessage("Saved.");
                        UpdateStockBalance($("#tb_id").val());
                        $("#tb_id").val(data.d.toString().split('~')[1]);
                        $("#tb_no").val(data.d.toString().split('~')[2]);
                        $invNo.html(data.d.toString().split('~')[2]);
                        $invNoBredcrud.css("display", "block");
                        BindInvoiceItem($("#tb_id").val());
                        $("#lookup_item_no").dxAutocomplete(('instance')).focus();
                        if (event == 'Item') {
                            Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
                        }
                        window.history.replaceState({}, document.title, "ult_invoice?id=" + data.d.toString().split('~')[1]);
                        GetInvoiceDetail(data.d.toString().split('~')[1]);
                        if (event == 'GetData') {
                            GetOrderItem();
                        }


                    }
                    else if (data.d.toString().split('~')[0] == "Error") {
                        ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                        scrollToDiv('#tab-main');
                    }

                    else {
                        ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    }
                    DoLog("-->Save Invoice :: End ");
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

                }
            });



        } else {
            GetOrderItem();
        }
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
    $('title').html(get_current_organization_title() + "Invoice Detail");
    $("#tab_detail_header").html('Create New Visit');
    $("#tb_id").val("");
    $("#hf_status_id").val("New");
    Load_Status();
    $("#dtp_invoice_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $("#dtp_due_date").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    $("#tb_sale_person").val("");
    $("#tb_prepaid").dxNumberBox("instance").option('readOnly', false);
    $("#tb_prepaid").dxNumberBox(('instance')).option('value', 0);
    isSaveEvtDisable = false;
    $("#tb_remark").val("");
    $("#tb_no").val("");
    $invNo.html("");
    $invNoBredcrud.css("display", "none");

    $("#tb_total").val("");
    $("#tb_doc_bal").val("");
    $("#tb_credit_receive").val("");
    $("#tb_patient_age").val("");
    $("#tb_payment").val("");
    $("#tb_disc").dxNumberBox(('instance')).option('value', 0);
    $("#tb_doctor_percent").dxNumberBox(('instance')).option('value', 10);
    $("#tb_doctor").text("0");
    $("#tb_tech_percent").dxNumberBox(('instance')).option('value', 0);
    $("#tb_tech").text("0");
    $("#tb_radio_percent").dxNumberBox(('instance')).option('value', 15);
    $("#tb_radio").text("0");
    $("#tb_bal").val("");

    $("#hf_location_id").val("");
    $('#lookup_location').dxAutocomplete("instance").option('value', "");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    $("#tb_inv_remark").val("");
    $('.parsley-errors-list').hide();
    cost = 0;
    payment = 0;
    discount = 0;
    bal = 0;
    credit_receive = 0;
    $("#hf_customer_id").val("");
    $('#lookup_customer').dxAutocomplete("instance").option('value', "");

    $("#hf_doctor_id").val("");
    $('#lookup_doctor').dxAutocomplete("instance").option('value', "");
    $("#hf_tech_id").val("");
    $('#lookup_tech').dxAutocomplete("instance").option('value', "");
    $("#hf_radio_id").val("");
    $('#lookup_radio').dxAutocomplete("instance").option('value', "");

    $("#hf_order_id").val("");
    $('#lookup_order').dxTextBox("instance").option('value', "");
    $("#tb_name").focus();

    $("#save_invoice").prop("disabled", false);
    $("#save_item").prop("disabled", false);
    $("#add_payemnt").prop("disabled", false);
    $("#delete_invoice").prop("disabled", false);
    $("#gv_item").find(".modal-title").html("");
    rebuild__invoice_item_table('');
    NewInvoiceItem();
    Load_Payment_List();
    $("#lookup_location").dxAutocomplete(('instance')).focus();
    window.history.replaceState({}, document.title, "ult_invoice");
    DoLog("--> Load New :: End ");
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
    ShowConfirmation("Are you sure you want to delete?", "DeleteInvoice");
}
function DeleteInvoice() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Invoice :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/DeleteInvoice",
            data: "{ " +
                "'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    UpdateStockBalance($("#tb_id").val());
                    LoadNew();
                    ShowSuccessMessage("Deleted.");

                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }

                $("#panel_list_background").loading('stop');
                DoLog("--> Delete Invoice :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

    }
}

//#endregion

//#region Load Record
/* function Name -GetInvoiceDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Visit record From GetInvoiceDetail Web API and Show in All Form Items
     Parameters :id (visit_id) and RequestID
     call from : if URL link carry Id , this function will call at form load.
  */

var cost = 0;
var payment = 0;
var discount = 0;
var bal = 0;
function GetInvoiceDetail(id) {
    DoLog("<-- Get Invoice Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetInvoice",
        data: "{ " +
            "'invoice_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["InvoiceID"]);
                $("#tab_detail_header").html(data.d["InvoiceNo"]);
                $("#tb_no").val(data.d["InvoiceNo"]);
                $invNo.html(data.d["InvoiceNo"]);
                $invNoBredcrud.css("display", "block");
                $('title').html(data.d["InvoiceNo"] + " | Invoice Detail");
                cost = data.d["TotalCost"];
                $("#tb_total").val(NumberWithCommas(cost));
                d_cost = data.d["TotalCostBelongToDoctorIncentive"];
                $("#tb_doc_bal").val(NumberWithCommas(d_cost));

                payment = data.d["InvoicePayment"];
                $("#tb_payment").val(NumberWithCommas(payment));

                $("#tb_disc").dxNumberBox(('instance')).option('value', data.d["TotalDiscount"]);
                $("#tb_doctor_percent").dxNumberBox(('instance')).option('value', data.d["DoctorPercent"]);
                amt = data.d["DoctorAmount"];
                $("#tb_doctor").val(NumberWithCommas(amt));
                $("#tb_tech_percent").dxNumberBox(('instance')).option('value', data.d["TechPercent"]);
                amt = data.d["TechAmount"];
                $("#tb_tech").val(NumberWithCommas(amt));
                $("#tb_radio_percent").dxNumberBox(('instance')).option('value', data.d["radioPercent"]);
                amt = data.d["radioAmount"];
                $("#tb_radio").val(NumberWithCommas(amt));
                $("#tb_prepaid").dxNumberBox(('instance')).option('value', data.d["Prepaid"]);

                bal = parseInt(data.d["Balance"]);
                $("#tb_bal").val(NumberWithCommas(bal));
                credit_receive = parseInt(data.d["CreditReceivedAmount"]);
                $("#tb_credit_receive").val(NumberWithCommas(credit_receive));

                $("#hf_status_id").val(data.d["Status"]);
                $("#tb_patient_age").val(data.d["PatientAge"]);
                Load_Status();
                Load_item_Lists();

                var StartOn = new Date(JsonDateToFormat(data.d["InvoiceDate"]));
                if (data.d["InvoiceDate"] == null) {
                    $("#dtp_invoice_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_invoice_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: StartOn
                    });
                }
                var DueDate = new Date(JsonDateToFormat(data.d["CreditDueDate"]));
                if (data.d["CreditDueDate"] == null) {
                    $("#dtp_due_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_due_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: DueDate
                    });
                }
                Load_uon_Lists('All');
                BindInvoiceItem(data.d["InvoiceID"]);

                Load_Payment_List();
                status = data.d["Status"];
                if (status == 'Completed') {
                    $("#save_invoice").prop("disabled", true);
                    $("#delete_invoice").prop("disabled", true);
                    $("#save_item").prop("disabled", true);
                    $("#new_item").prop("disabled", true);
                    $("#add_payemnt").prop("disabled", true);
                    isSaveEvtDisable = true;
                }
                $("#hf_currency_id").val(data.d["CurrencyExchangeID"]);
                Load_Currency_List();
                if (data.d["CurrencyExchangeID"] != "b2162f4c-1b0b-4f94-aef9-51bf95057e22" && !(data.d["Status"].includes("Complete"))) {
                    ExchangeRemark(data.d["CurrencyExchangeID"]);
                }
                else if (data.d["CurrencyExchangeID"] != "b2162f4c-1b0b-4f94-aef9-51bf95057e22") {
                    //ExchangeRemark(data.d["CurrencyExchangeID"]);
                }
                else
                    $("#tb_inv_remark").val("");


                if (status == "Pending") {
                    var status_data = [

                        {
                            "StatusID": "Pending",
                            "StatusName": "Pending"
                        },

                        {
                            "StatusID": "Completed",
                            "StatusName": "Completed"
                        }
                    ];
                    var look_up = $("#lookup_status").dxLookup("instance").option('items', status_data);
                    var Preapid_box = $("#tb_prepaid").dxNumberBox("instance").option('readOnly', true);
                    //look_up.items= status_data;
                }
                $("#hf_customer_id").val(data.d["PatientID"]);
                $("#hf_doctor_id").val(data.d["DoctorID"]);
                $("#hf_tech_id").val(data.d["TechID"]);
                $("#hf_radio_id").val(data.d["radioID"]);
                $("#hf_order_id").val(data.d["VisitID"]);
                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);
                $("#tb_inv_remark").val(data.d["Remark"]);
                $('#lookup_customer').dxAutocomplete("instance").option('value', data.d["PatientSubName"]);
                $('#lookup_doctor').dxAutocomplete("instance").option('value', data.d["DoctorName"]);
                $('#lookup_tech').dxAutocomplete("instance").option('value', data.d["TechName"]);
                $('#lookup_radio').dxAutocomplete("instance").option('value', data.d["RadioName"]);
                $('#lookup_order').dxTextBox("instance").option('value', data.d["OrderNo"]);

                if (status == 'Credit Completed' || status == 'Completed') {
                    $("#save_invoice").prop("disabled", true);
                    $("#delete_invoice").prop("disabled", true);
                }
                $("#tb_sale_person").val(data.d["CreatedByCode"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Invoice Detail :: End ");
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
        GotoPage('Portal/ult_invoices');
    }
    else {
        window.close();
    }

}


/* function GolocationDetail()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the location Detail  page when Click pop up form of Location Look up

  */
function GolocationDetail() {
    GotoPage('Portal/location_detail?id=' + $("#hf_location_id").val());
    //window.open('location_detail');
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
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetInvoiceDetail(data.d.toString().split('~')[1]);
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


//#region Search Customer Panel

var tb_customer_search_text;
var popup_customer_search;
var current_search_customer_text_control = "";

//Creating  look up box 
function lookup_customer() {
    $("#lookup_customer").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Patient",
        onEnterKey: function (data) {
            $("#tb_prepaid").dxNumberBox("instance").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_customer_id").val(data.selectedItem.CustomerID);
            }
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
            //{
            //    name: "Add",
            //    location: "after",
            //    options: {
            //        icon: "add",
            //        //text: "Search",
            //        stylingMode: "text",
            //        width: 40,
            //        elementAttr: {
            //            class: "Search"
            //        },
            //        onClick: function (e) {
            //            search_customer_form();
            //        }
            //    }
            //},
        ]
    }).dxAutocomplete("instance");
}
//Search the information

function Setup_Customer_PopUp() {
    tb_customer_search_text = $("#tb_customer_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient",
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
            title: "Search the Patient",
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

var tb_customer_Name;
var tb_customer_Phone;
var popup_customer_form;
var current_search_customer_form_text_control = "";
function Setup_Customer_form_PopUp() {
    tb_customer_Name = $("#tb_customer_Name").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient Name",
        onEnterKey: function (data) {
            $("#tb_customer_Phone").dxTextBox("instance").focus();
            //Load_search_customer_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    tb_customer_Phone = $("#tb_customer_Phone").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient Phone",
        onEnterKey: function (data) {
            //Load_search_customer_List();
            SaveNewCustomer();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_customer_form = $("#popup_customer_form").dxPopup(
        {
            showTitle: true,
            height: 250,
            width: 600,
            title: "Create New Patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                //BindTable_Customer_SearchList("[]");
                tb_customer_Name.option('value', '');
                tb_customer_Phone.option('value', '');
                tb_customer_Name.focus();

            }
        });
}

function search_customer_form() {
    current_search_customer_form_text_control = "lookup_customer"; //Search engine change
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.show();
}
function search_customer_from_clear_value() {
    if (current_search_customer_text_control == "lookup_customer") {

        $("#hf_customer_id").val("");
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.hide();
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
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");

        $("#hf_order_id").val("");
        $('#lookup_order').dxTextBox("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.hide();
}
//New Customer
function search_customer_new() {
    GotoPageNewTab("portal/mst_patient");
    tb_customer_search_text.focus();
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

function Load_AutoComplete_Customer_List() {
    DoLog("<-- Search AutoComplete Customer :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetAllCustomerJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_customer").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'CustomerName'
                });
                $("#hf_customer_id").val("");
                $('#lookup_customer').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search AutoComplete Customer  :: End");
}
/*Build Column Show the Customer Data
  */
var Columns = [];
function Build_ColumnHeader_Customer_search() {
    Columns = [
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Patient Code",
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
                column: "CustomerCode",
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
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.CustomerName);
                    $("input[id=hf_customer_id]").parsley().reset();
                    $("#tb_prepaid").dxNumberBox("instance").focus();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

function SaveNewCustomer() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if ($('#tb_customer_Name').dxTextBox("instance").option('value') == '') {
            ShowErrorBoxMessage("Oops. Patient Name can not be blank ");
            return;
        }
        //if ($('#tb_customer_Phone').dxTextBox("instance").option('value') == '') {
        //    ShowErrorBoxMessage("Oops. Phone no can not be blank ");
        //    return;
        //}
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SaveNewCustomer",
            data: JSON.stringify({
                Customer_id: "",
                user_id: get_current_user_id(),
                Customer_code: "",
                Customer_name: $('#tb_customer_Name').dxTextBox("instance").option('value'),
                email: "",
                contact_info: "",
                contact_person: $('#tb_customer_Phone').dxTextBox("instance").option('value'),
                source: "",
                description: "",
                dob: "1920/03/03",
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
                    popup_customer_form.hide();
                    $('#hf_customer_id').val(data.d.toString().split('~')[1]);
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.d.toString().split('~')[2]);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                //$customerFormPanel.loading('stop');
                DoLog("<-- Save Customer Form :: End");
            },
            error: function (xhr, msg) {
                //$customerFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });


    }
}
//#endregion

//#region Search Doctor Panel

var tb_doctor_search_text;
var popup_doctor_search;
var current_search_doctor_text_control = "";

//Creating  look up box 
function lookup_doctor() {
    $("#lookup_doctor").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the doctor",
        //onEnterKey: function (data) {
        //    $("#lookup_status").dxLookup("instance").focus();
        //},
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_doctor_id").val(data.selectedItem.PersonID);
            }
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
                    search_doctor();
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
                    search_doctor_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
//Search the information

function Setup_Doctor_PopUp() {
    tb_doctor_search_text = $("#tb_doctor_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Doctor",
        onEnterKey: function (data) {
            Load_search_service_persons();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_doctor_search = $("#popup_doctor_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Doctor",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Doctor_SearchList("[]");
                tb_doctor_search_text.option('value', '');
                tb_doctor_search_text.focus();

            }
        });
}
function search_doctor() {
    current_search_doctor_text_control = "lookup_doctor"; //Search engine change
    var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
    popup_doctor_search.show();
}
//Clear Value
function search_doctor_clear_value() {
    if (current_search_doctor_text_control == "lookup_doctor") {

        $("#hf_doctor_id").val("");
        $('#lookup_doctor').dxAutocomplete("instance").option('value', "");
        BindTable_Doctor_SearchList("[]");
    }
    var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
    popup_doctor_search.hide();
}
//New Customer
function search_doctor_new() {
    GotoPageNewTab("portal/service_type?id=" + "ab81e46d-77bb-475a-b158-8280da10d1bc");
}



/* function Load_search_customer_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_service_persons() {
    DoLog("<-- Search Doctor :: Start");
    $("#panel_list_background10").dxLoadPanel({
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


    $("#panel_list_background10").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "ab81e46d-77bb-475a-b158-8280da10d1bc" + "' " +
            ",'searchText':'" + tb_doctor_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Doctor_SearchList(data.d);
            }
            $("#panel_list_background10").dxLoadPanel("hide");
            DoLog("--> Search Doctor  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_service_persons() {
    DoLog("<-- Search AutoComplete Doctor :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "ab81e46d-77bb-475a-b158-8280da10d1bc" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_doctor").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'DoctorName'
                });
                $("#hf_doctor_id").val("");
                $('#lookup_doctor').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search AutoComplete Doctor  :: End");
}
/*Build Column Show the Customer Data
  */
var Columns_Dc = [];
function Build_ColumnHeader_Doctor_search() {
    Columns_Dc = [
        {
            dataField: "ServiceTypeName",
            caption: "Service Type",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "Doctor Name",
            cssClass: 'cls'
        },
        {
            dataField: "Price",
            caption: "Price",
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
function BindTable_Doctor_SearchList(data) {
    Build_ColumnHeader_Doctor_search();

    var dataGrid = $("#gridContainer_DoctorSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "PersonID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Customer Doctor List",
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
                column: "DocotrName",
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
        columns: Columns_Dc,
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
                var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
                popup_doctor_search.hide();
                if (current_search_doctor_text_control == "lookup_doctor") {
                    $("#hf_doctor_id").val(data.PersonID);
                    $('#lookup_doctor').dxAutocomplete("instance").option('value', data.DoctorName);
                    $("input[id=hf_doctor_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

//#endregion


//#region Search order

var tb_order_search_text;
var popup_order_search;
var current_search_order_text_control = "";

//Creating  look up box 
function lookup_order() {
    $("#lookup_order").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the order",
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
                    search_order();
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
                    search_order_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information

function Setup_Order_PopUp() {
    tb_order_search_text = $("#tb_order_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Order",
        onEnterKey: function (data) {
            Load_search_order_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_customer_search = $("#popup_order_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Order",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Order_SearchList("[]");
                tb_order_search_text.option('value', '');
                tb_order_search_text.focus();

            }
        });
}
function search_order() {
    current_search_order_text_control = "lookup_order"; //Search engine change
    var popup_order_search = $("#popup_order_search").dxPopup("instance");
    popup_order_search.show();
}
//Clear Value
function search_order_clear_value() {
    if (current_search_order_text_control == "lookup_order") {

        $("#hf_order_id").val("");
        $('#lookup_order').dxTextBox("instance").option('value', "");

        $("#hf_customer_id").val("");
        $('#lookup_customer').dxTextBox("instance").option('value', "");
        BindTable_Order_SearchList("[]");
    }
    var popup_order_search = $("#popup_order_search").dxPopup("instance");
    popup_order_search.hide();
}
//New Customer
function search_order_new() {
    GotoPageNewTab("portal/order_detail");
}



/* function Load_search_order_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_order_List() {
    DoLog("<-- Search Order :: Start");
    $("#panel_list_background3").dxLoadPanel({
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


    $("#panel_list_background3").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Order.asmx/GetOrderbyCustomerDataJSON",
        data: "{ " +
            "'customer_id':'" + $("#hf_customer_id").val() + "' " +
            ",'searchText':'" + tb_customer_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Order_SearchList(data.d);
            }
            $("#panel_list_background3").dxLoadPanel("hide");
            DoLog("--> Search Order  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Customer Data
  */
var Order_Columns = [];
function Build_ColumnHeader_Order_search() {
    Order_Columns = [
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
            dataField: "OrderNo",
            caption: "Order No",
            cssClass: 'cls'
        },
        {
            dataField: "OrderStatus",
            caption: "Order Status",
            cssClass: 'cls'
        }
    ];
}
/* function BindTable_Customer_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Customer   List to Devexpress Table /This function is call from Load_search_order_List function
    Parameters : Customer List Json Format String
    Return     : Table of Customer List
  */
function BindTable_Order_SearchList(data) {
    Build_ColumnHeader_Order_search();

    var dataGrid = $("#gridContainer_orderSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "OrderID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Order No List",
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
                column: "OrderNo",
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
        columns: Order_Columns,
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
                var popup_order_search = $("#popup_order_search").dxPopup("instance");
                popup_order_search.hide();
                if (current_search_order_text_control == "lookup_order") {
                    $("#hf_order_id").val(data.OrderID);
                    $('#lookup_order').dxTextBox("instance").option('value', data.OrderNo);
                    $("#hf_customer_id").val(data.PatientID);
                    $('#lookup_customer').dxTextBox("instance").option('value', data.CustomerName);
                    $("#hf_location_id").val(data.LocationIDTo);
                    $('#lookup_location').dxAutocomplete("instance").option('value', data.ToLocation);
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

//#endregion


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
            //$("#lookup_itemunit").dxLookup('instance').focus();
            if ($("#hf_item_id").val() != null && $("#hf_item_id").val() != "") {
                $("#tb_qty").dxNumberBox(('instance')).focus();
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_item_id").val(data.selectedItem.ItemID);

                //#region for expire form
                if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $("#save_item").prop("disabled", true);
                    ischeck_expire = true;
                }
                else if (ischeck_expire == true && data.selectedItem.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $("#save_item").prop("disabled", true);
                    ischeck_expire = true;
                }
                else {
                    if (data.selectedItem.isCheckExpire == true) {
                        $("#check_expire").css("display", "block");
                        $("#save_item").prop("disabled", true);
                        ischeck_expire = true;
                    }
                    else {
                        $("#check_expire").css("display", "none");
                        $("#save_item").prop("disabled", false);
                        ischeck_expire = false;
                        itemExpireSavePackage = "";
                        $("#tb_item_expire").val(itemExpireSavePackage);
                    }
                }
                //#endregion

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
                //$("#gridContainer_patientSearch").html('');
                //var grid = $('#gridContainer_patientSearch').dxDataGrid('instance');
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
    popup_item_search.show();
    // $("#hf_itemgrouptype").val("");
    $('#hf_itemgrouptype').val("Medical Treatment");
    Load_ItemGroupType();
}
//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_item_no').dxAutocomplete("instance").option('value', "");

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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemByItemGroupingDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + "UltraSound" + "' " +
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
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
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
                //#region for expire form
                if (ischeck_expire == false && data.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $("#save_item").prop("disabled", true);
                    ischeck_expire = true;
                }
                else if (ischeck_expire == true && data.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $("#save_item").prop("disabled", true);
                    ischeck_expire = true;
                }
                else {
                    if (data.isCheckExpire == true) {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $("#save_item").prop("disabled", true);
                    }
                    else {
                        ischeck_expire = false;
                        $("#check_expire").css("display", "none");
                        $("#save_item").prop("disabled", false);
                        itemExpireSavePackage = "";
                        $("#tb_item_expire").val(itemExpireSavePackage);
                    }
                }
                //#endregion

                if (current_search_item_text_control == "lookup_item_no") {


                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    CheckStockBalance(data.ItemID);
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");

                    $("input[id=hf_item_id]").parsley().reset();
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_item_new() {
    GotoPageNewTab("portal/item");
    tb_item_search_text.focus();
}
//END:: Search Item Panel

//#region Request Item


function BindInvoiceItem(invoice_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/GetAllInvoiceItemDataJSONbyOrder",
        data: "{ " +
            "'invoice_id':'" + invoice_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__invoice_item_table(data.d);
                var innerText, invoiceListCount;
                invoiceListCount = JSON.parse(data.d);

                if (invoiceListCount.length > 0) {
                    innerText = "Invoice - " + "(" + invoiceListCount.length + ")";
                } else {
                    innerText = "Invoice";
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
            caption: "Item Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: "35%"
        }, {
            dataField: "ItemType",
            caption: "Grouping",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "30%",
            visible: false
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"
        }, {
            caption: "Not Incentive",
            dataField: "isNotDoctorIncentive",
            allowHeaderFiltering: false,
            width: "10%"
        },


        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "Qty",
            caption: "Qty	",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            precision: 3,
            width: "10%"
        },
        {
            dataField: "TotalCost",
            caption: "Amount	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        //{
        //    dataField: "Discount",
        //    caption: "Disc(%)	",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false,

        //},
        //{
        //    dataField: "TotalCost",
        //    caption: "Amount",
        //    dataType: "number",
        //    format: 'decimal fixedPoint',
        //    allowHeaderFiltering: false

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
function rebuild__invoice_item_table(data) {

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
        keyExpr: "InvoiceItemID",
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
            showInfo: true,
            visible: false

        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Invoice");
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
        summary: {
            totalItems: [
                {
                    column: "TotalCost",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: "{0}"
                }]
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.DeliveryQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

            //Something = e.row.rowIndex;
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

            Save_Item(e.oldData["InvoiceItemID"], _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.InvoiceItemID);
        },
        groupPanel: {
            visible: false
        },
        onEditorPrepared: function (options) {
            if (options.parentType == 'dataRow') {

                if (options.dataField == 'ItemID') {
                    Something = options.row.rowIndex;
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                        //Something = options.row.rowIndex;
                        Load_uon_Lists(e.value);
                        Item_ID = e.value;
                        //$("#gv_item").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("datasource", uom_list);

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

                GetInvoiceItemsDetail(data)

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
            price = data;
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
            "'date':'" + invoice_date + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var bal = data.d.split('~')[0];
                IsCheckStock = data.d.split('~')[1];
                $("#panel_list_background2").loading('stop');
                if (IsCheckStock == "False") {
                    $("#lbl_balance").text(parseInt(bal));
                    item_bal = parseInt(bal);
                }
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

function Save_Item(invoiceItem, _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark, addby, addon, addtype) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveItemVerification() == false)
            return;
        $("#panel_list_background_New_order_Item").loading();
        if (parseInt(item_bal) == 0 && IsCheckStock != "True") {
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            $("#panel_list_background_New_order_Item").loading('stop');
            return;
        }
        if (parseInt(_Qty) > parseInt(item_bal) && IsCheckStock != "True") {
            ShowErrorBoxMessage("Sale qty is greater than balance qty. ");
            $("#panel_list_background_New_order_Item").loading('stop');
            return;
        }
        _isdoc = "false";
        if ($("#cb_is_doctorIncentive").is(":checked")) _isdoc = "true";
        else _isdoc = "false";

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/SaveInvoiceItem",
            data: "{ " +
                "'invoice_item_id':'" + invoiceItem + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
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
                ",'unit_qty':'" + $("#tb_def_qty").val() + "' " +
                ",'total_qty':'" + $("#tb_total_qty").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'itemExpireSavePackage':'" + $("#tb_item_expire").val() + "' " +
                ",'isNotIncentive':'" + _isdoc + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    UpdateStockBalance($("#tb_id").val());
                    NewInvoiceItem();
                    BindInvoiceItem($("#tb_id").val());
                    //GetOrderItemsDetail(data.d.toString().split('~')[1])
                    GetInvoiceDetail($("#tb_id").val());

                    //numberbox();

                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

        $("#panel_list_background_New_order_Item").loading('stop');
    }
}
function DeleteItemConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this items?", "Delete_item");

}
function Delete_item(invoice_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/DeleteInvoiceItem",
            data: "{ " +
                "'invoice_item_id':'" + invoice_item_id + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    //GetItem($("#tb_id").val());


                    $("#panel_list_background2").loading('stop');
                    BindInvoiceItem($("#tb_id").val());
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                    NewInvoiceItem();
                    GetInvoiceDetail($("#tb_id").val());
                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindInvoiceItem($("#tb_id").val());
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
    SaveInvoice("Save");
}

function KeyBoardRefreshEvent() {
    GetInvoiceDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
function KeyForItemForm() {
    AddPayment();
    window.scrollTo(0, document.body.scrollHeight);
}
function GetOrderItem() {
    DoLog("<--Get Order Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetOrderItem",
        data: "{ " +
            "'customer_id':'" + $("#hf_customer_id").val() + "' " +
            ",'order_no':'" + $("#hf_order_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'invoice_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Saved.");
                BindInvoiceItem($("#tb_id").val());
                GetInvoiceDetail($("#tb_id").val());
                //window.history.replaceState({}, document.title, "invoice_detail?id=" + data.d.toString().split('~')[1]);                
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            $("#panel_list_background").loading('stop');
            DoLog("--> Get Order Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Invoice first.");
    }
    else
        window.open('report_labInvoice?id=' + $('#tb_id').val());
}

//end

function Load_Payment_List() {
    DoLog("<-- Load Payment List :: Start");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Payment.asmx/SearchAllPaymentJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + "" + "' " +
            ",'invoice_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                reburebuild_invoice_payment_table(data.d);
                $('#panel_list_background').loading('stop');
            }
            DoLog("--> Load Payment List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns_Payment = [];
function Build_ColumnHeader() {
    Load_Currency_List();
    Columns_Payment = [
        //{
        //    dataField: "InvoiceNo",
        //    caption: "Invoice No",
        //    cssClass: 'cls',         
        //    width: 90
        //},

        {
            dataField: "PaymentAmount",
            caption: "Amount",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 100,
            validationRules: [{ type: "required" }],
            visible: true,
        },
        {
            dataField: "CurrencyExchangeID",
            caption: "Currency",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: 115,
            formItem: {
                colSpan: 1
            },
            lookup: {
                dataSource: currency,
                displayExpr: "CurrencyExchangeCode",
                valueExpr: "CurrencyExchangeID"
            }
        },

        {
            dataField: "PaymentDate",
            caption: "Payment Date",
            dataType: "datetime",
            format: "dd/MM/yy hh:mm a",
            cssClass: 'cls',
            width: 200,
            allowEditing: false,
            formItem: {
                colSpan: 1
            }
        },
        {
            dataField: "Remark",
            caption: "Remark",
            formItem: {
                //colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 50
                }
            },
            cssClass: 'cls'
        }
    ];
}

function reburebuild_invoice_payment_table(data) {

    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "PaymentID",
        selection: {
            mode: "single"
        },
        //"export": {
        //    enabled: true,
        //    fileName: "Invoice Payment List",
        //    allowExportSelectedData: false

        //},
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
        },
        scrolling: {
            mode: "virtual"
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        //searchPanel: {
        //    visible: true
        //},
        groupPanel: {
            visible: false
        },
        columns: Columns_Payment,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false
            ,
            allowDeleting: true,
            confirmDelete: true
        }, summary: {
            totalItems: [{
                column: "PaymentDate",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            }
            ]
        },
        focusedRowEnabled: true,
        focusedRowIndex: 2,
        onContentReady: function (options) {
            var $dataGridElement = options.element;
            $dataGridElement.selectedRowindex = 2;
            //$dataGridElement.focusedRowIndex = 2;
        },
        onInitNewRow: function (e) {
            //$("#gridContainer").find(".dx-textbox").eq(1).dxTextBox("instance").focus();  
            e.data.PaymentDate = new Date();
            e.data.CurrencyExchangeID = "b2162f4c-1b0b-4f94-aef9-51bf95057e22";
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }
        , onRowInserting: function (e) {
            if (e.data["PaymentAmount"] <= 0 || e.data["PaymentAmount"] > 1000000) {
                ShowErrorBoxMessage("Oops. " + "Amount must be between  0 and 1000000 ");
                Load_Payment_List();
            } else {
                SavePayment('', e.data["PaymentDate"], e.data["PaymentAmount"], e.data["Remark"], e.data["CurrencyExchangeID"]);
            }
        }
        , onRowUpdating: function (e) {

            var _paymentDate = e.oldData["PaymentDate"]; if (e.newData["PaymentDate"] != null) _paymentDate = e.newData["PaymentDate"];
            var _amount = e.oldData["PaymentAmount"]; if (e.newData["PaymentAmount"] != null) _amount = e.newData["PaymentAmount"];


            //var _visitNo = e.oldData["VisitID"]; if (e.newData["VisitID"] != null) _visitNo = e.newData["VisitID"];
            //var _patientNo = e.oldData["PatientID"]; if (e.newData["PatientID"] != null) _patientNo = e.newData["PatientID"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _Remark = e.newData["Remark"];
            var _Currency = e.oldData["CurrencyExchangeID"]; if (e.newData["CurrencyExchangeID"] != null) _Currency = e.newData["CurrencyExchangeID"];
            if (_amount <= 0 || _amount > 1000000) {
                ShowErrorBoxMessage("Oops. " + "Amount must be between  0 and 1000000 ");
                Load_Payment_List();
            } else {
                SavePayment(e.oldData["PaymentID"], _paymentDate, _amount, _Remark, _Currency);
            }
        },
        onRowRemoved: function (e) {
            DeletePayment(e.data.PaymentID);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

        }
    }).dxDataGrid("instance");

}

var currency;
Load_Currency_List();
function Load_Currency_List() {
    DoLog("<-- Load Currency List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/GetAllCurrencyExchangeJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                currency = JSON.parse(data.d);
                var result = JSON.parse(data.d);
                $("#lookup_currency").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'CurrencyExchangeID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CurrencyExchangeCode;
                    },
                    placeholder: "",
                    onValueChanged: function (e) {

                        if (e.value === "null" || e.value == null) {
                            $("#hf_currency_id").val("");
                        }
                        else {
                            $('#hf_currency_id').val($("#lookup_currency").dxLookup("instance").option('value'));
                            $('#the_category_form .parsley-errors-list li').hide();
                            if (e.value != "b2162f4c-1b0b-4f94-aef9-51bf95057e22" && !status_id.includes("Complete"))
                                ExchangeRemark(e.value);
                            else if ($("#tb_inv_remark").val() != "") { }
                            else $("#tb_inv_remark").val("");
                        }
                    }

                });

                if ($("#hf_currency_id").val() == "") {
                    $("#hf_currency_id").val("b2162f4c - 1b0b - 4f94 - aef9 - 51bf95057e22");
                    //$("#lookup_currency").dxLookup('instance').option('value', $("#hf_currency_id").val());
                    //$('#hf_currency_id').val($("#lookup_currency").dxLookup("instance").option('value'));
                }
                else if ($("#hf_currency_id").val() != null || $("#hf_currency_id").val() != "") {
                    $("#lookup_currency").dxLookup('instance').option('value', $("#hf_currency_id").val());

                }
            }
            DoLog("--> Load Currency List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

checkedSinglePage();
function SavePayment(payment_id, payment_on, amount, remark, currency) {
    var totalRemain = parseInt($("#tb_bal").val().split(',').join('')) - parseInt(amount.toString().split(',').join(''));
    if (totalRemain < 0) {
        ShowErrorBoxMessage("Oops. " + "Total Payment is more than  Voucher Remain Balance! ");
        Load_Payment_List();
        return;
    }
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Payment :: Start");
        $("#panel_list_background5").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Payment.asmx/SavePayment",
            data: "{ " +
                "'payment_id':'" + payment_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'payment_on':'" + ConvertDateTime(payment_on) + "' " +
                ",'amount':'" + amount + "' " +
                ",'remark':'" + esc_quot(remark) + "' " +
                ",'currency':'" + currency + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background5").loading('stop');
                    ShowSuccessMessage("Saved.");
                    GetInvoiceDetail($("#tb_id").val());
                    Load_Payment_List();
                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    GetInvoiceDetail($("#tb_id").val());
                }
                DoLog("--> Save Payment :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background5").loading('stop');
    }
}
function DeletePayment(payment_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Payment :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Payment.asmx/DeletePayment",
            data: "{ " +
                "'payment_id':'" + payment_id + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background2").loading('stop');
                    GetInvoiceDetail($("#tb_id").val());
                    Load_Payment_List();

                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    GetInvoiceDetail($("#tb_id").val());
                }
                DoLog("--> Delete Payment :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
function AddPayment() {

    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Invoice First. ");
    } else {
        var detailGrid = $("#gridContainer").dxDataGrid("instance");
        detailGrid.addRow();
    }
}

function ExchangeRemark(currency_ID) {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/GetCurrency",
        data: "{ " +
            "'currency_id':'" + currency_ID + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var exchange_rate = data.d["CurrencyExchangeRate"];
                var currency_name = data.d["CurrencyExchangeCode"];
                var invoice_total = (cost / exchange_rate).toFixed(2);
                var invoice_payment = (payment / exchange_rate).toFixed(2);
                var invoice_remain = (bal / exchange_rate).toFixed(2);
                $("#tb_inv_remark").val("Total : " + NumberWithCommas(invoice_total) + " " + currency_name + "\n" + "Payment : " + NumberWithCommas(invoice_payment) + " " + currency_name + "\n" + "Remain : " + NumberWithCommas(invoice_remain) + " " + currency_name);

            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


//START:: Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            $("#lookup_customer").dxAutocomplete("instance").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_location_id").val(data.selectedItem.LocationID);
                $("input[id=hf_location_id]").parsley().reset();
            }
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
                    seach_location();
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
                    search_location_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
function Setup_Location_PopUp() {
    tb_location_search_text = $("#tb_location_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_location_search = $("#popup_location_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Location_SearchList("[]");
                Load_search_location_List();
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();
            }
        });
}
var current_search_location_text_control = '';
function seach_location() {
    current_search_location_text_control = "lookup_location";//Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");

    popup_location_search.show();
}
//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location") {
        $("#hf_location_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_location').dxAutocomplete("instance").option('value', "");
        BindTable_Location_SearchList("[]");
    }
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_location_List() {
    DoLog("<-- Search Location :: Start");
    $("#panel_list_background6").dxLoadPanel({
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


    $("#panel_list_background6").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_location_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Location_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background6").dxLoadPanel("hide");
            DoLog("--> Search Location :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_Location_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocationJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_location").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'LocationName'
                });
                $("#hf_location_id").val("");
                $('#lookup_location').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

var ColumnLocation = [];
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [
        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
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
function BindTable_Location_SearchList(data) {
    Build_ColumnHeader_Location_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_LocationSearch").dxDataGrid({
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
                var popup_location_search = $("#popup_location_search").dxPopup("instance");
                popup_location_search.hide();
                //GoPatientDetail(data.PatientID);

                if (current_search_location_text_control == "lookup_location") {

                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxAutocomplete("instance").option('value', data.LocationName);

                }
                $("input[id=hf_location_id]").parsley().reset();
                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance");

}
function search_location_new() {
    GotoPageNewTab("portal/location_detail");
    tb_location_search_text.focus();
}

//END:: Search Location Panel

//Region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "Ultrl_sell" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //NewInvoiceItem();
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

//End Region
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
        placeholder: "Type Grouping.",
        onEnterKey: function (data) {
            loadItemGroupList();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var itemGroupDataColumns = [
        {
            dataField: "ItemGroupName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "ItemGroupCode",
            caption: "Category",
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

function GetCustomerName(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetCustomer",
        data: "{ " +
            "'Customer_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $('#lookup_customer').dxTextBox("instance").option('value', data.d["CustomerName"]);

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

//#region Expire Feature

Setup_Expire_from_PopUp();
var ischeck_expire = false;
var Total_Qty = 0;
var invoice_item_id = "";
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

function CheckExpireForm() {
    if (SaveItemVerification() == false)
        return;
    $("#panel_list_background_New_order_Item").loading();
    if (parseInt(item_bal) == 0 && IsCheckStock != "True") {
        ShowErrorBoxMessage(" Stock is not enough in this location. ");
        $("#panel_list_background_New_order_Item").loading('stop');
        return;
    }
    if (parseInt($("#tb_total_qty").val()) > parseInt(item_bal) && IsCheckStock != "True") {
        ShowErrorBoxMessage("Sale qty is greater than balance qty. ");
        $("#panel_list_background_New_order_Item").loading('stop');
        return;
    }
    search_expire_from();
    Load_search_expire_List(invoice_date.split(' ')[0], $("#hf_item_id").val(), $("#hf_location_id").val());
}

function Load_search_expire_List(date, item_id, location_id) {
    DoLog("<-- Search Expire :: Start");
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

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/GetStockBalanceByExpire",
        data: "{ " +
            "'exp_date':'" + date + "' " +
            ",'selected_item_id':'" + item_id + "' " +
            ",'selected_location_id':'" + location_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            ",'Ref_ID':'" + $("#tb_item_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Expire_SearchList(data.d.toString().split('~')[0]);
                //JSON.parse(data.d);
                if ($("#hf_item_id").val().toString() == invoice_item_id) {
                    $("#out_qty").val(data.d.toString().split('~')[1]);
                }
                else
                    $("#out_qty").val(0);
                $("#total_qty").val("/" + $("#tb_total_qty").val());
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Expire  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columns_expire = [];
function Build_ColumnHeader_Expire_search() {
    Columns_expire = [
        {
            dataField: "ExpireDate",
            caption: "Expire Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "RemainQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            allowHeaderFiltering: false
        },
        {
            dataField: "ItemName",
            caption: "Item",
            allowHeaderFiltering: false,
            groupIndex: 0
        }
    ];
}
/* function BindTable_Expire_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Customer   List to Devexpress Table /This function is call from Load_search_expire_List function
    Parameters : Customer List Json Format String
    Return     : Table of Customer List
  */

function BindTable_Expire_SearchList(data) {
    var IsCheckArray = [];
    Build_ColumnHeader_Expire_search();
    var checkItem = JSON.parse(data);
    $.each(checkItem, function (key, value) {
        if (value.isCheck == true) {
            IsCheckArray.push(value.ExpireInID);
        }
    });
    var dataGrid = $("#gridContainer_expireSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ExpireInID",
        selection: {
            mode: 'multiple',
            deferred: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        //height: 520,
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
        editing: {
            mode: "row",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: true
        },
        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },

        columns: Columns_expire,
        selectedRowKeys: IsCheckArray,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        selectionFilter: ['isCheck', '=', 'true'],
        onInitNewRow: function (e) {
            e.data.ExpireDate = new Date();
        },
        onSelectionChanged(selectedItems) {
            var array = [];
            $.each($("#gridContainer_expireSearch").dxDataGrid("instance").getSelectedRowsData(), function () {
                array.push(this.ExpireInID + "~" + this.RemainQty);
            });
            //selectedItems.component.getSelectedRowsData().then((rowData) => {
            let Total_qty = 0;

            //    if (itemSort.length > rowData.length) {
            //        for (let i = 0; i < itemSort.length; i += 1) {
            //            var isDelete = false;
            //            for (let j = 0; j < rowData.length; j += 1) {
            //                if (itemSort[i] == itemSort[j]) {
            //                    isDelete == true;
            //                } 
            //            }
            //            if (isDelete == false) {
            //                itemSort.slice(i, 1)
            //            }
            //        }
            //    } else {
            //        alert("check");
            //    }
            itemExpireSavePackage = "";
            itemkey = "";

            var total_expireQty = 0;

            var estamate_qty = parseInt($("#total_qty").val().split("/")[1]);
            for (let i = 0; i < array.length; i += 1) {
                Total_qty += parseInt(array[i].toString().split('~')[1]);
                if (total_expireQty != estamate_qty) {
                    itemExpireSavePackage += array[i].toString().split('~')[0] + "~";

                    if (Total_qty <= estamate_qty) {
                        itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) + "/";
                        total_expireQty += parseInt(array[i].toString().split('~')[1]);
                    }
                    else {
                        itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty) + "/";
                        total_expireQty += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty);
                    }
                }
            }
            $("#tb_item_expire").val(itemExpireSavePackage);
            if (Total_qty >= parseInt($("#total_qty").val().split("/")[1])) {
                $("#out_qty").val($("#total_qty").val().split("/")[1]);
            } else {
                $("#out_qty").val(Total_qty);
            }

            $("#lbl_error").text("");
        }
    }).dxDataGrid("instance");


}

var itemExpireSavePackage = "";
var popup_expire_form;
var current_search_expire_from_text_control = "";
function Setup_Expire_from_PopUp() {

    popup_expire_form = $("#popup_expire_form").dxPopup(
        {
            showTitle: false,
            height: 500,
            width: 600,
            title: "Create New Expire Date",
            closeOnOutsideClick: false,
            fullScreen: false,
            visible: false,
            onShown: function () {

            }
        });
}
function search_expire_from() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.show();
    var status = $("#lookup_status").dxLookup("instance").option('value');
    if (status != "New") {
        $("#saveExpireBtn").prop("disabled", true);
    } else {
        $("#saveExpireBtn").prop("disabled", false);
    }
}
//Clear Value
function SaveExpireData() {
    $("#panel_list_background_New_order_Item").loading();
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    var in_qty = $("#out_qty").val().toString().split(',').join('');
    var total_qty = $("#total_qty").val().toString().split("/")[1];
    var total = total_qty.toString().split(',').join('');
    if (parseFloat(in_qty) < parseFloat(total)) {
        $("#lbl_error").text("Need to fill In Qty.");
        return;
    }
    else if (parseFloat(in_qty) > parseFloat(total)) {
        $("#lbl_error").text("Qty is greater than stock In Qty.");
        return;
    }
    popup_expire_form.hide();
    Save_order_item();
}

function CheckTotal() {
    var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
        $("#check_expire").css("display", "block");
        $("#btn_item_expire").addClass("btn-dark");
        $("#btn_item_expire").removeClass("btn-success");
        $("#save_item").prop("disabled", true);
    }
    else if (newtotal == total && ischeck_expire == true && $("#hf_item_id").val() != "" && invoice_item_id == $("#hf_item_id").val() && status == "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#save_item").prop("disabled", false);
    }
    else if (status != "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#save_item").prop("disabled", true);
    }
}

function search_expire_from_clear_value() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.hide();
    $("#panel_list_background_New_order_Item").loading('stop');
}


//#endregion
//#region Search tech Panel

var tb_tech_search_text;
var popup_tech_search;
var current_search_tech_text_control = "";

//Creating  look up box 
function lookup_tech() {
    $("#lookup_tech").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the tech",
        //onEnterKey: function (data) {
        //    $("#lookup_status").dxLookup("instance").focus();
        //},
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_tech_id").val(data.selectedItem.PersonID);
            }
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
                    search_tech();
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
                    search_tech_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
//Search the information

function Setup_tech_PopUp() {
    tb_tech_search_text = $("#tb_tech_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type tech",
        onEnterKey: function (data) {
            Load_search_service_persons_tech();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_tech_search = $("#popup_tech_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the tech",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_tech_SearchList("[]");
                tb_tech_search_text.option('value', '');
                tb_tech_search_text.focus();

            }
        });
}
function search_tech() {
    current_search_tech_text_control = "lookup_tech"; //Search engine change
    var popup_tech_search = $("#popup_tech_search").dxPopup("instance");
    popup_tech_search.show();
}
//Clear Value
function search_tech_clear_value() {
    if (current_search_tech_text_control == "lookup_tech") {

        $("#hf_tech_id").val("");
        $('#lookup_tech').dxAutocomplete("instance").option('value', "");
        BindTable_tech_SearchList("[]");
    }
    var popup_tech_search = $("#popup_tech_search").dxPopup("instance");
    popup_tech_search.hide();
}
//New Customer
function search_tech_new() {
    GotoPageNewTab("portal/service_type?id=" + "3f451b55-8c55-4142-902a-4f894b60fa34");
}



/* function Load_search_customer_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_service_persons_tech() {
    DoLog("<-- Search tech :: Start");
    $("#panel_list_background10").dxLoadPanel({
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


    $("#panel_list_background10").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "3f451b55-8c55-4142-902a-4f894b60fa34" + "' " +
            ",'searchText':'" + tb_tech_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_tech_SearchList(data.d);
            }
            $("#panel_list_background10").dxLoadPanel("hide");
            DoLog("--> Search tech  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_service_persons_tech() {
    DoLog("<-- Search AutoComplete tech :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "3f451b55-8c55-4142-902a-4f894b60fa34" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_tech").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'DoctorName'
                });
                $("#hf_tech_id").val("");
                $('#lookup_tech').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search AutoComplete tech  :: End");
}
/*Build Column Show the Customer Data
  */
var Columns_Dc = [];
function Build_ColumnHeader_tech_search() {
    Columns_Dc = [
        {
            dataField: "ServiceTypeName",
            caption: "Service Type",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "tech Name",
            cssClass: 'cls'
        },
        {
            dataField: "Price",
            caption: "Price",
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
function BindTable_tech_SearchList(data) {
    Build_ColumnHeader_tech_search();

    var dataGrid = $("#gridContainer_techSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "PersonID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Customer tech List",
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
                column: "DocotrName",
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
        columns: Columns_Dc,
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
                var popup_tech_search = $("#popup_tech_search").dxPopup("instance");
                popup_tech_search.hide();
                if (current_search_tech_text_control == "lookup_tech") {
                    $("#hf_tech_id").val(data.PersonID);
                    $('#lookup_tech').dxAutocomplete("instance").option('value', data.DoctorName);
                    $("input[id=hf_tech_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

//#endregion
//#region Search radio Panel

var tb_radio_search_text;
var popup_radio_search;
var current_search_radio_text_control = "";

//Creating  look up box 
function lookup_radio() {
    $("#lookup_radio").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the radio",
        //onEnterKey: function (data) {
        //    $("#lookup_status").dxLookup("instance").focus();
        //},
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_radio_id").val(data.selectedItem.PersonID);
            }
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
                    search_radio();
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
                    search_radio_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
//Search the information

function Setup_radio_PopUp() {
    tb_radio_search_text = $("#tb_radio_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type radio",
        onEnterKey: function (data) {
            Load_search_service_persons_radio();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_radio_search = $("#popup_radio_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the radio",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_radio_SearchList("[]");
                tb_radio_search_text.option('value', '');
                tb_radio_search_text.focus();

            }
        });
}
function search_radio() {
    current_search_radio_text_control = "lookup_radio"; //Search engine change
    var popup_radio_search = $("#popup_radio_search").dxPopup("instance");
    popup_radio_search.show();
}
//Clear Value
function search_radio_clear_value() {
    if (current_search_radio_text_control == "lookup_radio") {

        $("#hf_radio_id").val("");
        $('#lookup_radio').dxAutocomplete("instance").option('value', "");
        BindTable_radio_SearchList("[]");
    }
    var popup_radio_search = $("#popup_radio_search").dxPopup("instance");
    popup_radio_search.hide();
}
//New Customer
function search_radio_new() {
    GotoPageNewTab("portal/service_type?id=" + "a9b0782a-5ba3-4b10-8dbb-a880702af06c");
}



/* function Load_search_customer_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_service_persons_radio() {
    DoLog("<-- Search radio :: Start");
    $("#panel_list_background10").dxLoadPanel({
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


    $("#panel_list_background10").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "a9b0782a-5ba3-4b10-8dbb-a880702af06c" + "' " +
            ",'searchText':'" + tb_radio_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_radio_SearchList(data.d);
            }
            $("#panel_list_background10").dxLoadPanel("hide");
            DoLog("--> Search radio  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_service_persons_radio() {
    DoLog("<-- Search AutoComplete radio :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + "a9b0782a-5ba3-4b10-8dbb-a880702af06c" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_radio").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'DoctorName'
                });
                $("#hf_radio_id").val("");
                $('#lookup_radio').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search AutoComplete radio  :: End");
}
/*Build Column Show the Customer Data
  */
var Columns_Dc = [];
function Build_ColumnHeader_radio_search() {
    Columns_Dc = [
        {
            dataField: "ServiceTypeName",
            caption: "Service Type",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "radio Name",
            cssClass: 'cls'
        },
        {
            dataField: "Price",
            caption: "Price",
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
function BindTable_radio_SearchList(data) {
    Build_ColumnHeader_radio_search();

    var dataGrid = $("#gridContainer_radioSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "PersonID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Customer radio List",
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
                column: "DocotrName",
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
        columns: Columns_Dc,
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
                var popup_radio_search = $("#popup_radio_search").dxPopup("instance");
                popup_radio_search.hide();
                if (current_search_radio_text_control == "lookup_radio") {
                    $("#hf_radio_id").val(data.PersonID);
                    $('#lookup_radio').dxAutocomplete("instance").option('value', data.DoctorName);
                    $("input[id=hf_radio_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

//#endregion
function GoPageResult() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Invoice first.");
    }
    else
        window.open('lab_result?id=' + $('#tb_id').val());
}

function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "Sell" + "' " +
            ",'UserID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString() == "Success") {
                //NewInvoiceItem();
                ShowSuccessMessage("Changed!.");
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

//End Region