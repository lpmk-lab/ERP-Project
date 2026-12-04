$('title').html(get_current_organization_title() + "Stock Exception Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_exception').addClass('active-link');
AutoScrollToGroupMenu('menu_exception');

var total = 0;
var isSaveEvtDisable = false;
var isExceptionItemView = false;
var selected_itemID, selected_itemName;
var selcected_station = ""; var service_loading_time = true; var searchKey_service = ""; var searchKey = ""; var app_min_date = "";
var exp_date = ConvertDateTime(new Date());
var request_date = ConvertDateTime(new Date());
var status_date = ConvertDateTime(new Date());
var item_price_by_unit;
Load_Item_List();
lookup_itemUnit();
Load_AutoComplete_Location_List();
//#region Item List
var $itemStockBalanceQty = $("#lbl_balance");
/* Variables for Supplier*/
var Supplier_DxLookup = "";
var $supplierLookup = $("#lookup_supplier");
var $supplierID = $('#hf_supplier_id');
var supplierData;
loadSupplierList();
var TotalStockBalance = 0;
function loadSupplierList() {
    DoLog("<-- Load Supplier list :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                supplierData = JSON.parse(data.d);
                delcDxForSupplier();
            }
            DoLog("<-- Load Supplier list :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}
function delcDxForSupplier() {
    Supplier_DxLookup = $supplierLookup.dxLookup({
        items: supplierData,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,
        valueExpr: 'SupplierID',
        placeholder: "Please Select Supplier",
        displayExpr: function (item) {
            if (!item) {
                return "";
            }
            return item.SupplierName;
        },
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $supplierID.val("");
            }
            else {
                $supplierID.val(e.value);
            }
            $("input[id=hf_supplier_id]").parsley().reset();
        }
    }).dxLookup("instance");

}
function Load_Item_List() {
    DoLog("<-- Load_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                var i; var j = 0;
                var cc = new Array();
                for (i = 0; i < result.length; i++) {
                    var aa = result[i];
                    var bb = aa.ItemName;
                    cc[i] = bb;
                }
                $("#lookup_item_no").dxAutocomplete({ dataSource: cc });
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Item_List :: End ");
}
//#endregion

//#region Dev express declaration
$("#dtp_sec_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        exp_date = ConvertDateTime($("#dtp_sec_on").dxDateBox('instance').option('value'));
    }
});
$("#dtp_request_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        request_date = ConvertDateTime($("#dtp_request_on").dxDateBox('instance').option('value'));
    }
});
$("#dtp_status_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        status_date = ConvertDateTime($("#dtp_status_on").dxDateBox('instance').option('value'));

    }
});

$("#lookup_requestby").dxLookup({
    items: null,
    showClearButton: true,
    showCancelButton: false,
    closeOnOutsideClick: true,
    clearButtonText: "Clear",
    showPopupTitle: false,

    valueExpr: 'UserID',

    displayExpr: function (item) {
        if (!item) {
            return "";
        }

        return item.UserName;
    },
   

    onValueChanged: function (e) {
        if (e.value === "null" || e.value == null) {
            reg_by_id = get_current_user_id();
        }
        else {
            reg_by_id = $("#lookup_requestby").dxLookup("instance").option('value');
            $('#hf_requestby_id').val(reg_by_id);
        }
        $('#hf_requestby_id').val(reg_by_id);
    }

});
$("#lookup_statusby").dxLookup({
    items: null,
    showClearButton: true,
    showCancelButton: false,
    closeOnOutsideClick: true,
    clearButtonText: "Clear",
    showPopupTitle: false,

    valueExpr: 'UserID',

    displayExpr: function (item) {
        if (!item) {
            return "";
        }

        return item.UserName;
    },
    placeholder: "Choose User Name",

    onValueChanged: function (e) {
        if (e.value === "null" || e.value == null) {
            reg_by_id = null;
        }
        else {
            reg_by_id = $("#lookup_statusby").dxLookup("instance").option('value');
            $('#hf_statusby_id').val(reg_by_id);
        }
        $('#hf_statusby_id').val(reg_by_id);
    }

});
function getCovQty(uom_id) {
    DoLog("<-- Load Item Price List :: Start");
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
            var default_qty = 0;
            if (data.d == "") {
                default_qty = 1;
            } else {
                var default_qty = parseInt(data.d);
            }
            $("#tb_def_qty").val(default_qty);
            
            Calulate_total();
            CheckTotal();
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load Item Price List :: End ");
}
function Calulate_total() {
    var total = 0;
    if ($("#tb_def_qty").val() == "" || $("#tb_def_qty").val() == "") {
        $("#tb_def_qty").val("0");
    }
    if ($("#tb_qty").val() == "" || $("#tb_qty").val() == "") {
        $("#tb_qty").val("0");
    }
    total = parseInt($("#tb_def_qty").val()) * parseInt($("#tb_qty").val().split(',').join(''));
    $("#tb_total_qty").val(total);
    ////#region for expire form
    //if (total != Total_Qty /*&& ischeck_expire == true*/ && $("#hf_item_id").val() != "") {
    //    $("#check_expire").css("display", "block");
    //    $("#btn_item_expire").addClass("btn-dark");
    //    $("#btn_item_expire").removeClass("btn-success");
    //    $("#save_item").prop("disabled", true);
    //}

    //else if (total == Total_Qty /*&& ischeck_expire == true*/ && ($("#hf_item_id").val()!="" && invoice_item_id == $("#hf_item_id").val())) {
    //    $("#check_expire").css("display", "block");
    //    $("#btn_item_expire").removeClass("btn-dark");
    //    $("#btn_item_expire").addClass("btn-success");
    //    $("#save_item").prop("disabled", false);
    //}
    //        //#endregion

}
$("#tb_qty").keyup(function () {
    Calulate_total();
});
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
                $("#lookup_from_location").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'LocationName'
                });
                $("#hf_from_location_id").val("");
                $('#lookup_from_location').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
var lookup_from_location = $("#lookup_from_location").dxAutocomplete({
    value: "",
    showClearButton: true,

    placeholder: "Search the Location",
    onEnterKey: function (data) {
        //search_location(); 
        $("#tb_to_location").focus();
    },
    onSelectionChanged: function (data) {
        if (data.selectedItem != null) {
            $("#hf_from_location_id").val(data.selectedItem.LocationID);
            $("input[id=hf_from_location_id]").parsley().reset();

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
                search_from_Llocation();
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
                search_from_location_new();
            }
        }
    },
    ]
}).dxAutocomplete("instance");
var tb_fromLocation_search_text = $("#tb_fromLocation_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type Location",
    onEnterKey: function (data) {
        Load_location_List("from_loc");
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_from_location_search = $("#popup_from_location_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the Location",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {
            tb_fromLocation_search_text.option('value', '');
            tb_fromLocation_search_text.focus();
            BindTable_FromLocation_SearchList("[]");
            Load_location_List("from_loc");
        }
    }).dxPopup("instance");

var lookup_to_location = $("#lookup_to_location").dxTextBox({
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
            //text: "Search",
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
            //text: "Search",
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
var tb_toLocation_search_text = $("#tb_toLocation_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type Location",
    onEnterKey: function (data) {
        Load_search_to_location_List();
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_to_location_search = $("#popup_to_location_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the Location",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {
            tb_toLocation_search_text.option('value', '');
            tb_toLocation_search_text.focus();
            BindTable_ToLocation_SearchList("[]");
            Load_location_List("to_loc");

        }
    }).dxPopup("instance");

var lookup_from_station = $("#lookup_from_station").dxTextBox({
    value: "",
    showClearButton: true,

    placeholder: "Search the station",
    onEnterKey: function (data) {
        search_from_station();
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
                search_from_station();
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
                search_from_station_new();
            }
        }
    }
    ]
}).dxTextBox("instance");
var tb_fromstation_search_text = $("#tb_fromstation_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type station",
    onEnterKey: function (data) {
        Load_station_List("from_station");
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_from_station_search = $("#popup_from_station_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the station",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {
            tb_fromstation_search_text.option('value', '');
            tb_fromstation_search_text.focus();
            BindTable_Fromstation_SearchList("[]");
            Load_station_List("from_station");
        }
    }).dxPopup("instance");

var lookup_to_station = $("#lookup_to_station").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Search the station",
    onEnterKey: function (data) {
        search_to_station();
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
                search_to_station();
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
                search_to_station_new();
            }
        }
    }
    ]
}).dxTextBox("instance");
var tb_tostation_search_text = $("#tb_tostation_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type station",
    onEnterKey: function (data) {
        Load_search_to_station_List();
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_to_station_search = $("#popup_to_station_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the station",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {
            tb_tostation_search_text.option('value', '');
            tb_tostation_search_text.focus();
            BindTable_Tostation_SearchList("[]");
            Load_station_List("to_station");

        }
    }).dxPopup("instance");

var lookup_item_Generic = $("#lookup_generic_name").dxTextBox({
    value: "",
    showClearButton: true,

    placeholder: "Search the Grouping",
    onEnterKey: function (data) {
        search_itemgeneric();
        $('#item_generic_grid').css('display', 'block');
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
}).dxTextBox("instance");
var tb_item_generic_search = $("#tb_item_generic_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type Grouping.",
    onEnterKey: function (data) {
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_item_generic_search = $("#popup_item_generic_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the Item Generic",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {
            BindTable_ItemGeneric_SearchList("[]");
            tb_item_generic_search.option('value', '');
            tb_item_generic_search.focus();
            Load_search_item_generic_List();
        },
    }).dxPopup("instance");

var reload = true;
var lookup_item = $("#lookup_item_no").dxAutocomplete({
    value: "",
    showClearButton: true,

    placeholder: "Type here to search",
    onEnterKey: function (data) {
        var currentValue = data.component.option("value");

        // If an item ID is already set, just focus quantity
        //if ($("#hf_item_id").val() != null && $("#hf_item_id").val() !== "") {
        //    $("#tb_qty").dxNumberBox("instance").focus();
        //    $("#tb_qty").dxNumberBox("instance").element().find("input").select();
        //    return;
        //}

        // If text is entered and no item ID selected yet, perform search
        if (currentValue && currentValue.trim() !== "") {

            $.ajax({
                url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetAllBarcodeBytext",
                data: JSON.stringify({ barcodeNo: currentValue }),
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (response) {


                    if (response.d != null && response.d !== "") {
                        // Parse the JSON array returned from backend
                        var items = JSON.parse(response.d);

                        if (items.length > 0) {
                            var selectedItem = items[0];

                            // 1. Set Hidden Item ID
                            $("#hf_item_id").val(selectedItem.ItemID);
                            $('#lookup_item_no').dxAutocomplete("instance").option('value', selectedItem.ItemName);
                            // 2. Set Default Quantity to 1
                            $("#tb_qty").dxNumberBox('instance').option('value', 1);

                            // 3. Build UOM List
                            var uomObject_list = [];
                            var defaultVal = selectedItem.selectedUomId || '';

                            if (selectedItem.UOMCombineLabels) {
                                var uomName_list = selectedItem.UOMCombineLabels.split('/');
                                var uomID_list = selectedItem.UOMCombineIDs.split('/');

                                if (!defaultVal && uomID_list.length > 0) {
                                    defaultVal = uomID_list[0];
                                }

                                for (var i = 0; i < uomName_list.length; i++) {
                                    uomObject_list.push({
                                        'ItemUOMID': uomID_list[i],
                                        'UomLabel': uomName_list[i]
                                    });
                                }
                            }

                            // Bind UOM Lookup
                            $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                            $("#lookup_itemunit").dxLookup("instance").option("value", defaultVal);

                            // 4. Check Stock Balance
                            CheckStockBalance(selectedItem.ItemID, $("#hf_location_iditem").val());

                            // 5. Handle Expiration Check
                            if (selectedItem.isCheckExpire === true) {
                                $("#demo-container").css("display", "block");
                                CheckExpireForm();
                                ischeck_expire = true;
                            } else {
                                $("#demo-container").css("display", "none");
                                CheckExpireForm();
                                ischeck_expire = false;
                            }

                            // Reset Parsley validation if present
                            if ($("input[id=hf_item_id]").parsley) {
                                $("input[id=hf_item_id]").parsley().reset();
                            }

                            // 6. Focus Quantity box after auto-populating
                            $("#tb_qty").focus();
                        }
                    } else {
                        DevExpress.ui.notify("No item found with barcode: " + currentValue, "warning", 2000);
                    }
                },
                error: function (xhr, msg) {
                    $("#panel_list_background4").dxLoadPanel("hide");
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                }
            });
        }
    },
     
   
    onValueChanged: function (data) {
        if (reload == true) {
            searchKey_service = data.value;
            Load_search_item_ID(searchKey_service);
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
function Load_search_item_ID(service_name) {
    DoLog("<-- Load_search_item_ID  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSONAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + esc_quot(service_name) + "' " +
            ",'item_group_type':'" + "Pharmacy" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            if (result.length > 0) {

                $("#hf_item_id").val(result[0].ItemID);
                $("#hf_generic_name_id").val(result[0].GenericID);
                $('#lookup_generic_name').dxTextBox("instance").option('value', result[0].GenericName);

                ////#region for expire form
                //if (ischeck_expire == false && result[0].isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && result[0].isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else {
                //    if (result[0].isCheckExpire == true) {
                //        $("#check_expire").css("display", "block");
                //        $("#save_item").prop("disabled", true);
                //        ischeck_expire = true;
                //    }
                //    else {
                //        $("#check_expire").css("display", "none");
                //        $("#save_item").prop("disabled", false);
                //        ischeck_expire = false;
                //        itemExpireSavePackage = "";
                //        $("#tb_item_expire").val(itemExpireSavePackage);
                //    }
                //}
                ////#endregion
                generic_name = result[0].GenericName;
                Load_ItemUnit_Name_List(result[0].ItemID);
                $("input[id=hf_item_id]").parsley().reset();
                $("input[id=hf_itemunit_id]").parsley().reset();
                checkStockBalanceByItemIDAndLocation(result[0].ItemID);
                //#region for expire formupdate
                if (result[0].isCheckExpire == true) {
                    $("#demo-container").css("display", "block");
                    CheckExpireForm();
                    ischeck_expire = true;
                } else {
                    $("#demo-container").css("display", "none");
                    CheckExpireForm();
                    ischeck_expire = false;
                }
                  //#endregion for expire formupdate
            }
            else {
                $("#hf_itemunit_id").val("");
                $("#hf_generic_name_id").val("");
                $('#lookup_generic_name').dxTextBox("instance").option('value', "");
                generic_name = "";
            }
            DoLog("--> Load_search_item_ID  :: End");
        },
        error: function (xhr, msg) {

            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
var tb_Item_search_text = "";
var generic_name = "";
tb_Item_search_text = $("#tb_item_search").dxTextBox({
    value: "",
    showClearButton: true,
    placeholder: "Type Item no.",
    onEnterKey: function (data) {
        Load_search_item_List();
    },
    onValueChanged: function (data) {
    }
}).dxTextBox("instance");
var popup_item_search = $("#popup_item_search").dxPopup(
    {
        showTitle: true,
        height: 650,
        title: "Search the Item",
        closeOnOutsideClick: true,
        fullScreen: false,
        visible: false,
        onShown: function () {

            BindTable_Item_SearchList("[]");
            tb_Item_search_text.option('value', '');
            tb_Item_search_text.focus();
            Load_ItemGroupType();
            Load_search_item_List();

        }
    }).dxPopup("instance");

$('.numberonly').keypress(function (e) {

    var charCode = (e.which) ? e.which : event.keyCode

    if (String.fromCharCode(charCode).match(/[^0-9]/g))

        return false;

});

//#endregion

Load_Staff_List();
Load_Status();
Load_Stock_Exception_Type();


if (GetURLData('id') != null && GetURLData('id') != "") {

    GetStockException(GetURLData('id'));
}
else {
    LoadNew();

}


//#region Staff List (Request By,Status By)
function Load_Staff_List() {
    DoLog("<-- Load_Staff_List :: Start");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                Load_RequestBy_List(result);
                Load_StatusBy_List(result);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Load_Staff_List :: End ");
}
function Load_RequestBy_List(result) {
    $("#lookup_requestby").dxLookup({ items: result });
    if ($("#hf_requestby_id").val() != null || $("#hf_requestby_id").val() != "") {
        $("#lookup_requestby").dxLookup('instance').option('value', $("#hf_requestby_id").val());
    }
}
function Load_StatusBy_List(result) {
    $("#lookup_statusby").dxLookup({
        items: result,

    });
    if ($("#hf_statusby_id").val() != null || $("#hf_statusby_id").val() != "") {
        $("#lookup_statusby").dxLookup('instance').option('value', $("#hf_statusby_id").val());
    }
}
//#endregion

//#region Location List
function Load_location_List(location_dir) {
    DoLog("<-- Search Location :: Start");
    if (location_dir == "from_loc")
        searchText = tb_fromLocation_search_text.option('value');
    else
        searchText = tb_toLocation_search_text.option('value');
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + searchText + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                console.log(JSON.parse(data.d));
                if (location_dir == "from_loc")
                    BindTable_FromLocation_SearchList(data.d);
                else
                    BindTable_ToLocation_SearchList(data.d);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search Location :: End ");
}

var ColumnLocation = [];
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [

        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            sortOrder: "asc"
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

var current_search_from_location_text_control = '';
function BindTable_FromLocation_SearchList(data) {
    Build_ColumnHeader_Location_search();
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
                popup_from_location_search.hide();

                if (current_search_from_location_text_control == "lookup_from_location") {

                    $("#hf_from_location_id").val(data.LocationID);
                    lookup_from_location.option('value', data.LocationName);
                    $('#tb_to_location').val(data.LocationName);
                    

                    $("input[id=hf_from_location_id]").parsley().reset();
                }
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_from_Llocation() {
    current_search_from_location_text_control = "lookup_from_location";//Search engine change
    popup_from_location_search.show();
}
function search_fromLlocation_clear_value() {
    if (current_search_from_location_text_control == "lookup_from_location") {
        $("#hf_from_location_id").val("");
        $('#lookup_from_location').dxAutocomplete("instance").option('value', "");
        BindTable_FromLocation_SearchList("[]");

    }


    var popup_from_location_search = $("#popup_from_location_search").dxPopup("instance");
    popup_from_location_search.hide();
}
function search_from_location_new() {
    tb_fromLocation_search_text.focus();
    GotoPageNewTab("portal/location_detail");
}

var current_search_to_location_text_control = '';
function BindTable_ToLocation_SearchList(data) {
    Build_ColumnHeader_Location_search();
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
                popup_to_location_search.hide();

                if (current_search_to_location_text_control == "lookup_to_location") {

                    $("#hf_to_location_id").val(data.LocationID);
                    lookup_to_location.option('value', data.LocationName);

                }
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_to_location() {
    current_search_to_location_text_control = "lookup_to_location";//Search engine change
    popup_to_location_search.show();
}
function search_to_location_clear_value() {
    if (current_search_to_location_text_control == "lookup_to_location") {
        $("#hf_to_location_id").val("");
        $('#lookup_to_location').dxTextBox("instance").option('value', "");
        BindTable_ToLocation_SearchList("[]");
    }


    var popup_to_location_search = $("#popup_to_location_search").dxPopup("instance");
    popup_to_location_search.hide();
}
function search_to_location_new() {
    GotoPageNewTab("portal/location_detail");
}
//#endregion

//#region Station List
function Load_station_List(station_dir) {
    DoLog("<-- Search station :: Start");
    if (station_dir == "from_station")
        searchText = tb_fromstation_search_text.option('value');
    else
        searchText = tb_fromstation_search_text.option('value');
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/SearchAllStationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + searchText + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                console.log(JSON.parse(data.d));
                if (station_dir == "from_station")
                    BindTable_Fromstation_SearchList(data.d);
                else
                    BindTable_Tostation_SearchList(data.d);
            }

            DoLog("--> Search station :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var Columnstation = [];
function Build_ColumnHeader_station_search() {
    Columnstation = [

        {
            dataField: "StationName",
            caption: "Station Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            sortOrder: "asc"
        },
        {
            dataField: "StationCode",
            caption: "Station Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Address",
            caption: "Address",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];
}

var current_search_from_station_text_control = '';
function BindTable_Fromstation_SearchList(data) {
    Build_ColumnHeader_station_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_FromstationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "StationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Station List",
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
                column: "StationName",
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
        columns: Columnstation,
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
                popup_from_station_search.hide();

                if (current_search_from_station_text_control == "lookup_from_station") {

                    $("#hf_from_station_id").val(data.StationID);
                    lookup_from_station.option('value', data.StationName);
                    $('#tb_to_station').val(data.StationName);
                }
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_from_station() {
    current_search_from_station_text_control = "lookup_from_station";//Search engine change
    popup_from_station_search.show();
}
function search_fromLstation_clear_value() {
    if (current_search_from_station_text_control == "lookup_from_station") {
        $("#hf_from_station_id").val("");
        $('#lookup_from_station').dxTextBox("instance").option('value', "");
        BindTable_Fromstation_SearchList("[]");
    }


    var popup_from_station_search = $("#popup_from_station_search").dxPopup("instance");
    popup_from_station_search.hide();
}
function search_from_station_new() {
    tb_fromstation_search_text.focus();
    GotoPageNewTab("portal/station");
}

var current_search_to_station_text_control = '';
function BindTable_Tostation_SearchList(data) {
    Build_ColumnHeader_station_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_TostationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "StationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Station List",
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
                column: "StationName",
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
        columns: Columnstation,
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
                popup_to_station_search.hide();

                if (current_search_to_station_text_control == "lookup_to_station") {

                    $("#hf_to_station_id").val(data.StationID);
                    lookup_to_station.option('value', data.StationName);

                }
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_to_station() {
    current_search_to_station_text_control = "lookup_to_station";//Search engine change
    popup_to_station_search.show();
}
function search_to_station_clear_value() {
    if (current_search_to_station_text_control == "lookup_to_station") {
        $("#hf_to_station_id").val("");
        $('#lookup_to_station').dxTextBox("instance").option('value', "");
        BindTable_Tostation_SearchList("[]");
    }


    var popup_to_station_search = $("#popup_to_station_search").dxPopup("instance");
    popup_to_station_search.hide();
}
function search_to_station_new() {
    GotoPageNewTab("portal/station_detail");
}
//#endregion

//#region Status List
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Pending",
        "StatusName": "Pending"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
    },
    {
        "StatusID": "Rejected",
        "StatusName": "Rejected"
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
                $('#hf_status').val("New");
            }
            else {
                $('#hf_status').val($("#lookup_status").dxLookup("instance").option('value'));

            }

            //if ($('#hf_status').val() != "New") {
            //    $('#hf_statusby_id').attr('required', '');
            //    $('#status_by_validation_symbol').show();
            //}
            //else {
            //    $('#hf_statusby_id').removeAttr('required');
            //    $('#status_by_validation_symbol').hide();

            //}

        }

    }).dxLookup("instance");
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }
}
//#endregion

//#region Stock_Exception_Type List
function Load_Stock_Exception_Type() {
    var result = [
        {
            "TypeID": "Damage/Lost",
            "TypeName": "Damage/Lost"
        },
        //{
        //    "TypeID": "Lost",
        //    "TypeName": "Lost"
        //},
        //{
        //    "TypeID": "FOC (In)",
        //    "TypeName": "FOC (In)"
        //},
        {
            "TypeID": "FOC (Out)",
            "TypeName": "FOC (Out)"
        },
        //{
        //    "TypeID": "Urgent Sale",
        //    "TypeName": "Urgent Sale"
        //} 
        {
            "TypeID": "Consignment",
            "TypeName": "Consignment"
        },
        {
            "TypeID": "Expired",
            "TypeName": "Expired"
        }
    ];

    $("#lookup_stock_exception_type").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'TypeID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.TypeName;
        },
        placeholder: "Select Exception Type",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_stock_exception_type').val("");            
            }
            else {
                $('#hf_stock_exception_type').val($("#lookup_stock_exception_type").dxLookup("instance").option('value'));
                $("input[id=hf_stock_exception_type]").parsley().reset();
            }
            if ($('#hf_stock_exception_type').val() == 'Consignment') {
                $('#Div_supplier').css('display', 'block');
            } else {
                $('#Div_supplier').css('display', 'none');
            }
        }
    });
    if ($("#hf_stock_exception_type").val() != null || $("#hf_stock_exception_type").val() != "") {
        $("#lookup_stock_exception_type").dxLookup('instance').option('value', $("#hf_stock_exception_type").val());
    }
}
//#endregion

//#region Item Generic List
var current_search_item_generic_text_control = "";
function search_itemgeneric() {
    current_search_item_generic_text_control = "lookup_generic_name"; //Search engine change
    popup_item_generic_search.show();
}
function search_item_generic_clear_value() {
    if (current_search_item_generic_text_control == "lookup_generic_name") {

        $("#hf_generic_name_id").val("");
        $('#lookup_generic_name').dxTextBox("instance").option('value', "");
        BindTable_ItemGeneric_SearchList("[]");

    }
    popup_item_generic_search.hide();
}
function search_item_generic_new() {
    tb_item_generic_search.focus();
    GotoPageNewTab("portal/item_group");
}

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
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_ItemGeneric_SearchList(data.d);
                console.log("return_data", data.d);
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
                popup_item_generic_search.hide();

                if (current_search_item_generic_text_control == "lookup_generic_name") {
                    $("#hf_generic_name_id").val(data.GenericID);
                    lookup_item_Generic.option('value', data.GenericName);
                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}
//#endregion

//#region Item Item List
var current_search_item_text_control = '';
function seach_item() {
    current_search_item_text_control = "lookup_item_no";//Search engine change
    $('#hf_itemgrouptype').val("Pharmacy");
    Load_ItemGroupType();
    popup_item_search.show();

}
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
        $('#hf_itemgrouptype').val("Pharmacy");
        Load_ItemGroupType();
        BindTable_Item_SearchList("[]");

    }
    popup_item_search.hide();
}
function Load_search_item_List() {
    DoLog("<-- Search Item :: Start");
    $("#panel_list_background4").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");


    $("#panel_list_background4").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_Item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_itemgrouptype").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                console.log("return_data", data.d);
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
            dataField: "ItemName",
            caption: "Item (Brand) Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
      
        {
            dataField: "ItemNo",
            caption: "Item No",
            width: 200,
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        //{
        //    dataField: "ItemGroupName",
        //    caption: "Category ",
        //    allowHeaderFiltering: true,
        //    cssClass: 'cls'
        //},
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];

}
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
                column: "ItemName",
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
                popup_item_search.hide();

                //#region for expire form
                //if (ischeck_expire == false && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.isCheckExpire == true) {
                //        $("#check_expire").css("display", "block");
                //        $("#save_item").prop("disabled", true);
                //        ischeck_expire = true;
                //    }
                //    else {
                //        $("#check_expire").css("display", "none");
                //        $("#save_item").prop("disabled", false);
                //        ischeck_expire = false;
                //        itemExpireSavePackage = "";
                //        $("#tb_item_expire").val(itemExpireSavePackage);
                //    }
                //}
                //#endregion
                if (current_search_item_text_control == "lookup_item_no") {
                    $('#hf_itemgrouptype').val("Pharmacy");
                    Load_ItemGroupType();
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    Load_ItemUnit_Name_List(data.ItemID);
                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxTextBox("instance").option('value', data.GenericName);
                    checkStockBalanceByItemIDAndLocation(data.ItemID);
                    generic_name = data.GenericName;
                }
                //#region for expire formupdate

                if (data.isCheckExpire == true) {
                    CheckExpireForm();
                    $("#demo-container").css("display", "block");
                    ischeck_expire = true;
                } else {
                    $("#demo-container").css("display", "none");
                    CheckExpireForm();
                    ischeck_expire = false;
                }
                     //#endregion for expire formupdate
                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}
function search_item_new() {
    tb_Item_search_text.focus();
    GotoPageNewTab("portal/item");
}
//#endregion

//#region Item Group Type
function Load_ItemGroupType() {
    var result = [{
        "ItemGroupID": "Pharmacy",
        "ItemGroupName": "Pharmacy"
    },
    {
        "ItemGroupID": "Medical Equipment",
        "ItemGroupName": "Medical Equipment"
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
                $('#hf_itemgrouptype').val("Pharmacy");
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
//#endregion

//#region Item Unite

function lookup_itemUnit() {
    $("#lookup_itemunit").dxLookup({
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
        placeholder: "UOM",
        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $("#hf_itemunit_id").val("");
                getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
            }
            else {
                $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
            }
        }
    });
    if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
        $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
    }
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
                    placeholder: "Choose Item Unit Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemunit_id").val("");
                            //getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));

                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            if (e.previousValue != e.value && isExceptionItemView == false) {
                                Get_Item_price($("#hf_item_id").val(), $("#lookup_itemunit").dxLookup("instance").option('value'));
                                //getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            }
                        }
                        getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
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
//#endregion

//#region Item Price
function Get_Item_price(item_id, unit_id) {
    DoLog("<-- Get_Item_price :: Start");
    $("#panel_list_background_Item").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByItemWithUnit",
        data: JSON.stringify({
            item_id: item_id,
            unit_id: unit_id,
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background_Item").loading('stop');
            if (data.d != null) {
                $("#tb_price").val(data.d["Price"]);
                if ($("#tb_qty").val() == "0") $("#tb_qty").val("1");
                Get_Total_Price();
            }
        },
        error: function (xhr, msg) {
            $("#panel_list_background_Item").loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Get_Item_price :: End ");
}

function Get_Total_Price() {

    var qty = Number($("#tb_qty").val().replace(',', ""));
    var price = Number($("#tb_price").val().replace(',', ""));
    var cost = price * qty;

    $("#tb_qty").val(NumberWithCommas(qty));
    $("#tb_price").val(NumberWithCommas(price));
    $("#tb_cost").val(NumberWithCommas(cost.toString()));
}          
//#endregion

//#region Common Function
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

function CheckStockExceptionStatus() {
    if ($('#hf_status').val() == "Completed") {
        $('#save_btn').attr('disabled', 'disabled');
        $('#save_item').attr('disabled', 'disabled');
        $('#new_item').attr('disabled', 'disabled');
        $('#delete_btn').attr('disabled', 'disabled');
        $("#lookup_status").dxLookup({ disabled: true }).dxLookup("instance");
        isSaveEvtDisable = true;
    }
    else {
        $('#save_btn').removeAttr('disabled');
        $('#save_item').removeAttr('disabled');
        $('#new_item').removeAttr('disabled');
        $('#delete_btn').removeAttr('disabled');
        $("#lookup_status").dxLookup({ disabled: false }).dxLookup("instance");
        isSaveEvtDisable = false;
    }

    if ($('#hf_status').val() != "Completed") {

        $('.exception_item_proccess').show();
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true,
            }
        }).dxDataGrid("instance");
    }
    else {

        $('.exception_item_proccess').hide();
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false,
            }
        }).dxDataGrid("instance");
    }
}
//#endregion

//#region New Record
function LoadNew() {

    Pace.start();

    NewExceptionItem();
    $('title').html(get_current_organization_title() + "Stock Exception Detail");
    //$('#tb_exception_form').hide();
    $("#tb_id").val("");

    $('#tb_exception_no').val("");
    $("#tb_senumber").html("");
    $("#tb_senumber_bredcrud").css("display", "none");

    $("#hf_status").val("New");
    $("#lookup_status").dxLookup('instance').option('value', "New");
    CheckStockExceptionStatus();
    $supplierID.val("");
    //Supplier_DxLookup.option('value', '');
    $("#tb_caseUser").val("");

    $('#hf_stock_exception_type').val("");
    $("#lookup_stock_exception_type").dxLookup('instance').option('value', "");

    $("#tb_caseDesp").val("");
    isSaveEvtDisable = false;
    $("#hf_requestby_id").val(get_current_user_id());
    $("#lookup_requestby").dxLookup('instance').option('value', get_current_user_id());

    $("#hf_statusby_id").val("");
    $("#lookup_statusby").dxLookup('instance').option('value', null);

    $("#gv_item").find(".modal-title").html("Stock Exception");

    $("#hf_from_location_id").val("");
    lookup_from_location.option('value', "");

    $("#tb_to_location").val("");
    $("#tb_to_station").val("");

    $("#hf_to_location_id").val("");
    lookup_to_location.option('value', "");

    $("#hf_from_station_id").val("");
    lookup_from_station.option('value', "");

    $("#hf_to_station_id").val("");
    lookup_to_station.option('value', "");

    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $("#dtp_request_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#dtp_status_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#dtp_sec_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    Load_Stock_Exception_Item_List();
    $('.parsley-errors-list').hide();

    $("#tb_caseUser").focus();

    $("#lbl_created").text("");
    $("#lbl_modified").text("");

    $("#lookup_from_location").dxAutocomplete('instance').focus();
    window.history.replaceState({}, document.title, "stock_exception");
}
//#endregion

//#region Stock Exception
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
function SaveStockException() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Stock_Exception :: Start");
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockException.asmx/SaveStockException",
            data: JSON.stringify({
                exception_id: $("#tb_id").val(),
                exception_date: exp_date,
                exception_status: $("#hf_status").val(),
                user_name: $("#tb_caseUser").val(),
                exception_type: $("#hf_stock_exception_type").val(),
                request_by_id: $("#hf_requestby_id").val(),
                request_on: request_date,
                status_by_id: $("#hf_statusby_id").val(),
                status_on: status_date,
                from_location_id: $("#hf_from_location_id").val(),
                to_location_id: /*$("#hf_to_location_id").val()*/  $("#tb_to_location").val(),
                from_station_id: $("#hf_from_station_id").val(),
                to_station_id: $("#tb_to_station").val(),
                exception_desp: esc_quot($("#tb_caseDesp").val()),
                RequestID: get_current_user_id(),
                supplier_id: $supplierID.val(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                $("#panel_list_background").loading('stop');
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $('#tb_exception_no').val(data.d.toString().split('~')[2]);
                    $("#tb_senumber").html(data.d.toString().split('~')[2]);
                    $("#tb_senumber_bredcrud").css("display", "block");

                    if (GetURLData('id') === null || GetURLData('id') === "") {
                        GetStockException(data.d.toString().split('~')[1]);
                        window.history.replaceState({}, document.title, "stock_exception?id=" + data.d.toString().split('~')[1]);
                    }
                    $("#lookup_from_location").find("ul.parsley-errors-list").css("display", "none");
                    Load_Stock_Exception_Item_List();
                    $("#lookup_item_no").dxAutocomplete("instance").focus();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());

                }
                CheckStockExceptionStatus();

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("-->Save_Stock_Exception :: End ");
    }
}

function GetStockException(id) {
    DoLog("<-- Get_tock_Exception :: Start");
    //$('#tb_exception_form').show();
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockException.asmx/GetStockException",
        data: JSON.stringify({
            exception_id: id,
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d['StockExceptionID']);
                $('title').html(data.d['ExceptionNo']+ " | Stock Exception Detail");
                $('#tb_exception_no').val(data.d['ExceptionNo']);
                $("#tb_senumber").html(data.d['ExceptionNo']);
                $("#tb_senumber_bredcrud").css("display", "block");

                $("#hf_status").val(data.d['Status']);
                $("#lookup_status").dxLookup('instance').option('value', data.d["Status"]);

                $("#tb_caseUser").val(data.d['UserName']);

                $("#hf_stock_exception_type").val(data.d['ExceptionType']);
                $("#lookup_stock_exception_type").dxLookup('instance').option('value', data.d["ExceptionType"]);
                $supplierID.val(data.d["SupplierID"]);
                Supplier_DxLookup.option('value', data.d["SupplierID"]);

                $("#hf_requestby_id").val(data.d['RequestBy']);
                $("#lookup_requestby").dxLookup('instance').option('value', data.d["RequestBy"]);

                $("#hf_statusby_id").val(data.d['StatusBy']);
                $("#lookup_statusby").dxLookup('instance').option('value', data.d["StatusBy"]);

                $("#hf_from_location_id").val(data.d['FromLocation']);
                lookup_from_location.option('value', data.d["FromLocationName"]);

                $("#tb_to_location").val(data.d['ToLocation']);

                $("#hf_to_location_id").val(data.d['ToLocation']);
                lookup_to_location.option('value', data.d["ToLocationName"]);

                $("#hf_from_station_id").val(data.d['FromStation']);
                lookup_from_station.option('value', data.d["FromStationName"]);

                $("#tb_to_station").val(data.d['ToStation']);

                $("#hf_to_station_id").val(data.d['ToStation']);
                lookup_to_station.option('value', data.d["ToStationName"]);

                $("#tb_caseDesp").val(data.d['Description']);

                $("#dtp_sec_on").dxDateBox({
                    type: "datetime",
                    showClearButton: true,
                    value: new Date(JsonDateToFormat(data.d["Date"]))
                });

                $("#dtp_request_on").dxDateBox({
                    type: "datetime",
                    showClearButton: true,
                    value: new Date(JsonDateToFormat(data.d["RequestOn"]))
                });

                $("#dtp_status_on").dxDateBox({
                    type: "datetime",
                    showClearButton: true,
                    value: new Date(JsonDateToFormat(data.d["StatusOn"]))
                });

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByName"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByName"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                CheckStockExceptionStatus();
                Load_Stock_Exception_Item_List();

            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Get_tock_Exception :: End ");
}

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteStockException");
}
function DeleteStockException() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Stock_Exception :: Start");
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockException.asmx/DeleteStockException",
            data: JSON.stringify({
                exception_id: $("#tb_id").val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                $("#panel_list_background").loading('stop');
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#tb_id").val("");
                    LoadNew();

                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_Stock_Exception :: End ");
    }
}
//#endregion

//#region Stock Exception Item
function SaveItemRecordVerification() {
    var parsleyForm = $('#Item_Form_detail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}
function Save_stockException_item() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Stock Exception Item :: Start");
        if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined) {
            ShowErrorBoxMessage("Save the Stock Exception Information First ");
            return;
        }
        if ($("#hf_item_id").val() == "") {
            ShowErrorBoxMessage("Please fill Item(Brand) Name. ");
            return;
        }
        if ($("#hf_itemunit_id").val() == "") {
            ShowErrorBoxMessage("Please fill Item Unit. ");
            return;
        }
        if ($("#tb_qty").val() == 0) {
            ShowErrorBoxMessage("Please fill qty. ");
            return;
        }
        if (parseInt(TotalStockBalance) == 0) {
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            return false;
        }
        if (parseInt($("#tb_total_qty").val()) > parseInt(TotalStockBalance)) {
            ShowErrorBoxMessage("Issue qty is greater than balance qty. ");
            return false;
        }
        //Expire Update Form

        resultData = [];
        resultData = $('#gridContainer_expireSearch').dxDataGrid('instance').option('dataSource');
        if (ischeck_expire == true) {
            var JsonData = resultData;
            var total_Ex_out = 0;
            for (i = 0; i < JsonData.length; i++) {
                total_Ex_out += JsonData[i].OutQTY;
            }
            if (parseInt($("#tb_total_qty").val()) != total_Ex_out) {
                ShowErrorBoxMessage("Total  Qty must be same with Expire Out Qty. ");
                $("#panel_list_background_New_move_Item").loading('stop');
                return
            }
        }
        var ex_data = JSON.stringify(resultData);
        if (SaveItemRecordVerification() == false)
            return;
        $("#panel_list_background_Item").loading();
        Pace.start();
        $("#tb_exception_item_id").val()
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockExceptionItem.asmx/SaveStockExceptionItem",
            data: JSON.stringify({
                exception_item_id: $("#tb_exception_item_id").val(),
                exception_id: $("#tb_id").val(),
                generic_id: $("#hf_generic_name_id").val(),
                item_id: $("#hf_item_id").val(),
                unit: $("#hf_itemunit_id").val(),
                qty: $("#tb_qty").val().replace(',', ""),
                price: $("#tb_price").val().replace(',', ""),
                cost: $("#tb_cost").val().replace(',', ""),
                remark: esc_quot($("#tb_item_remark").val()),
                RequestID: get_current_user_id(),
                itemExpireSavePackage: ex_data,
           
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                $("#panel_list_background_Item").loading('stop');
                if (data.d.toString().split('~')[0] == "Success") {
                    NewExceptionItem();
                    Load_Stock_Exception_Item_List();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());

                }


            },
            error: function (xhr, msg) {
                $("#panel_list_background_Item").loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

        DoLog("-->Save Stock Exception Item   :: End ");
    }
}

function NewExceptionItem() {
    $("#tb_exception_item_id").val("");

    $("#hf_generic_name_id").val("");
    lookup_item_Generic.option('value', "");

    $("#hf_item_id").val("");
    lookup_item.option('value', "");

    $("#hf_itemunit_id").val();
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#tb_qty").val("0");
    $("#tb_price").val("0");
    $("#tb_cost").val("0");
    $("#tb_item_remark").val("");
    $("#lbl_item_created").val("");
    $("#lbl_item_modified").val("");
    invoice_item_id = "";
    $("#tb_def_qty").val("");
    $("#tb_total_qty").val("");
    $itemStockBalanceQty.text("");
    //#region for expire form
    $("#tb_item_expire").val("");
    invoice_item_id = "";
    $("#total_qty").val("");
    
    Total_Qty = 0;
    CheckExpireForm();
    $("#demo-container").css("display", "none");
    //#endregion
    $("#lookup_item_no").dxAutocomplete(('instance')).focus();
    $("#check_expire").css("display", "none");
    $('.parsley-errors-list').hide();

}

function DeleteItemRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteStockExceptionItem");
}
function DeleteStockExceptionItem(id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Stock_Exception_Item :: Start");
        $("#panel_list_background_Item").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockExceptionItem.asmx/DeleteStockExceptionItem",
            data: JSON.stringify({
                exception_id: id,
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                $("#panel_list_background_Item").loading('stop');
                if (data.d.toString().split('~')[0] == "Success") {
                    NewExceptionItem();
                    Load_Stock_Exception_Item_List($('#tb_id').val());
                }
                else {
                    Load_Stock_Exception_Item_List($('#tb_id').val());
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
            },
            error: function (xhr, msg) {
                $("#panel_list_background_Item").loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_Stock_Exception_Item :: End ");
    }
}
function do_single_search() {
    DoLog("<-- Search single record :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockException.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                GetStockException(data.d.toString().split('~')[1]);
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

    DoLog("<-- Search single record :: End");
}
var invoice_item_id = "";
function GetStockExceptionItem(id) {
    DoLog("<-- Get_Stock_Exception_Item :: Start");
    $("#panel_list_background_Item").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockExceptionItem.asmx/GetStockExceptionItem",
        data: JSON.stringify({
            exception_id: id,
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background_Item").loading('stop');
            if (data.d != null) {
                isExceptionItemView = true;
                reload = false;
                
                $("#tb_exception_item_id").val(data.d["StockExceptionItemID"]);

                $("#hf_generic_name_id").val(data.d["GenericID"]);
                lookup_item_Generic.option('value', data.d["GenericName"]);

                checkStockBalanceByItemIDAndLocation(data.d["ItemID"]);
                ////#region for expire form
                //$("#tb_item_expire").val(data.d["ItemExpireSave"]);
                //if (data.d["isCheckExpire"] == true) {
                //    ischeck_expire = true;
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-success");
                //    $("#btn_item_expire").removeClass("btn-dark");
                //}
                //else {
                //    ischeck_expire = false;
                //    $("#check_expire").css("display", "none");
                //}
                ////#endregion
                $("#hf_item_id").val(data.d["ItemID"]);
                lookup_item.option('value', data.d["ItemName"]);


                $("#hf_itemunit_id").val(data.d["ItemUOMID"]);               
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
                invoice_item_id = data.d["ItemID"];
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["ItemUOMID"]);
                getCovQty(data.d["ItemUOMID"]);
                $("#tb_qty").val(data.d["QTY"]);
                $("#tb_price").val(data.d["Price"]);
                $("#tb_cost").val(data.d["Cost"]);
                $("#tb_item_remark").val(data.d["Remark"]);
                total = data.d["TotalQty"];
                //#region for expire form
                //invoice_item_id = data.d["ItemID"];
                //Total_Qty = total;
                //$("#out_qty").val(total + "/");
                //$("#total_qty").val(total.toString());
                //itemExpireSavePackage = data.d["ItemExpireSave"];
                if (itemExpireSavePackage = data.d["ItemExpireSave"] == '[]') {
                    $("#demo-container").css("display", "none");
                    ischeck_expire = false;
                }
                else {
                    $("#demo-container").css("display", "Block");
                    ischeck_expire = true;

                }
                CheckExpireForm();
                //#endregion
                //var item = $("#total_qty").val();
                
                $("#lbl_item_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByName"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_item_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByName"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                $("#tb_qty").focus();
                reload = true;
            }

        },
        error: function (xhr, msg) {
            $("#panel_list_background_Item").loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Get_Stock_Exception_Item :: End ");
}

function Load_Stock_Exception_Item_List() {
    DoLog("<-- Load_Stock_Exception_Item_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockExceptionItem.asmx/GetAllStockExceptionItemJson",
        data: JSON.stringify({
            exception_id: $('#tb_id').val(),
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                BindTable_ExceptionItem_List(data.d);

                var innerText, exceptionListCount;

                exceptionListCount = JSON.parse(data.d);

                if (exceptionListCount.length > 0) {
                    innerText = "Stock Exception - " + "(" + exceptionListCount.length + ")";
                } else {
                    innerText = "Stock Exception";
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
    DoLog("-->Load_Stock_Exception_Item_List :: End ");
}
var ExceptionItem_Columns = [];
function Build_ExceptionItem_ColumnHeader() {

    ExceptionItem_Columns = [

        {
            caption: "Item(Brand) Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: "50%"
        },
        {
            dataField: "ItemNo",
            caption: "Item No",
            width: "20%",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            caption: "QTY",
            dataField: "QTY",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width:"10%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width:"10%"
        },

        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            visible: false
        },
        {
            dataField: "Cost",
            caption: "Cost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width:"10%"
        }
    ];
}

function BindTable_ExceptionItem_List(data) {
    Build_ExceptionItem_ColumnHeader();
    var dt = new Date();
    $('#ExceptionItemCount').html(JSON.parse(data).length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        keyExpr: "StockExceptionItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Stock Exception Item List (" + $("#tb_exception_no").val() + ") " + dt.getDate().toString() + "/" + (dt.getMonth()+1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 10
        },
        pager: {
            visible: false,
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Stock Exception");
                }
            });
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
        showColumnLines: true,
        searchPanel: {
            visible: false
        }, columns: ExceptionItem_Columns,

        groupPanel: {
            visible: false
        },
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false
        },

        onRowRemoved: function (e) {
            DeleteStockExceptionItem(e.data.StockExceptionItemID);
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                GetStockExceptionItem(data);
            }
        }
    }).dxDataGrid("instance");
    if ($('#hf_status').val() == "New") {
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true,
            }
        }).dxDataGrid("instance");
    }
    else {
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false,
            }
        }).dxDataGrid("instance");
    }

}
//#endregion

function checkStockBalanceByItemIDAndLocation(itemID) {
    DoLog("<--Check Stock Balance by Item Id and location :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data: JSON.stringify({
            date: exp_date,
            item_id: itemID,
            location_id: $("#hf_from_location_id").val(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $itemStockBalanceQty.text(parseInt(data.d));
                TotalStockBalance = parseInt(data.d);
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("<--Check Stock Balance by Item Id and location:: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}



//#region shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveStockException();
}
function KeyBoardRefreshEvent() {
    GetStockException($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion

$("#tb_to_location").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_caseUser").focus();
    }
});
$("#tb_caseUser").keypress(function (event) {
    if (event.keyCode === 13) {
        $('#lookup_stock_exception_type').dxLookup("instance").focus();
    }
});
$("#tb_qty").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_price").focus();
    }
});
var pressed = false;
$("#tb_price").keypress(function (event) {
    if (event.keyCode === 13) {
        //if (!pressed) {
        //    pressed = true;
        //    return setTimeout(function () {
        //        if (ischeck_expire == true)
        //            CheckExpireForm();
        //        else {
        //            Save_stockException_item();
        //        }
        //        pressed = false;
        //    }, 1000);
        //}
        
    }
});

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
    //if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined) {
    //    ShowErrorBoxMessage("Save the Stock Exception Information First ");
    //    return;
    //}
    //if ($("#hf_item_id").val() == "") {
    //    ShowErrorBoxMessage("Please fill Item Name. ");
    //    return;
    //}
    //if ($("#hf_itemunit_id").val() == "") {
    //    ShowErrorBoxMessage("Please fill Item Unit. ");
    //    return;
    //}
    //if ($("#tb_qty").val() == 0) {
    //    ShowErrorBoxMessage("Please fill qty. ");
    //    return;
    //}
    //if (parseInt(TotalStockBalance) == 0) {
    //    ShowErrorBoxMessage(" Stock is not enough in this location. ");
    //    return false;
    //}
    //if (parseInt($("#tb_total_qty").val()) > parseInt(TotalStockBalance)) {
    //    ShowErrorBoxMessage("Issue qty is greater than balance qty. ");
    //    return false;
    //}
    //search_expire_from();
    Load_search_expire_List(exp_date.split(' ')[0], $("#hf_item_id").val(), $("#hf_from_location_id").val());
}

function Load_search_expire_List(date, item_id, location_id) {
    DoLog("<-- Search Expire :: Start");
    //$("#panel_list_background2").dxLoadPanel({
    //    shadingColor: "rgba(0,0,0,0.4)",
    //    visible: false,
    //    showIndicator: true,
    //    showPane: true,
    //    shading: true,
    //    closeOnOutsideClick: false,
    //    message: "Searching ...",
    //    onShown: function () {
    //    },
    //    onHidden: function () {
    //        //showEmployeeInfo(employee);
    //    }
    //}).dxLoadPanel("instance");


    $("#panel_list_background2").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/GetStockBalanceByExpire",
        data: "{ " +
        "'exp_date':'" + date + "' " +
        ",'selected_item_id':'" + item_id + "' " +
        ",'selected_location_id':'" + location_id + "' " +
        ",'RequestID':'" + get_current_user_id() + "' " +
        ",'Ref_ID':'" + $("#tb_exception_item_id").val() + "' " +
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
var itemkey = "";
var Columns_expire = [];
function Build_ColumnHeader_Expire_search() {
    Columns_expire = [
        {
            dataField: "ExpireDate",
            caption: "Expire Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            allowEditing: false
        },
        {
            dataField: "RemainQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            allowHeaderFiltering: false,
            allowEditing: false
        }, {
            dataField: "OutQTY",
            caption: "Out",
            allowHeaderFiltering: false
        },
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
        //selection: {
        //    mode: 'multiple',
        //    deferred: false
        //},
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
            mode: "cell",
            useIcons: true,
            allowUpdating: true,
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
        //selectionFilter: ['isCheck', '=', true],
        onInitNewRow: function (e) {
            e.data.ExpireDate = new Date();
        }, onRowUpdating: function (e) {

            var RemainQty = e.oldData["RemainQty"]; if (e.newData["RemainQty"] != null) RemainQty = e.newData["RemainQty"];


            var OutQTY = e.oldData["OutQTY"]; if (e.newData["OutQTY"] != null) OutQTY = e.newData["OutQTY"];
            if (OutQTY > RemainQty) {
                e.newData["OutQTY"] = e.oldData["OutQTY"];
            }
        },
        onSelectionChanged(selectedItems) {
            //var array = [];
            //$.each($("#gridContainer_expireSearch").dxDataGrid("instance").getSelectedRowsData(), function () {
            //    array.push(this.ExpireInID + "~" + this.RemainQty);
            //});
            //selectedItems.component.getSelectedRowsData().then((rowData) => {
            //let Total_qty = 0;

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
            //itemExpireSavePackage = "";
            //itemkey = "";

            //var total_expireQty = 0;

            //var estamate_qty = parseInt($("#total_qty").val().split("/")[1]);
            //for (let i = 0; i < array.length; i += 1) {
            //    Total_qty += parseInt(array[i].toString().split('~')[1]);
            //    if (total_expireQty != estamate_qty) {
            //        itemExpireSavePackage += array[i].toString().split('~')[0] + "~";

            //        if (Total_qty <= estamate_qty) {
            //            itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) + "/";
            //            total_expireQty += parseInt(array[i].toString().split('~')[1]);
            //        }
            //        else {
            //            itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty) + "/";
            //            total_expireQty += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty);
            //        }
            //    }
            //}
            //$("#tb_item_expire").val(itemExpireSavePackage);
            //if (Total_qty >= parseInt($("#total_qty").val().split("/")[1])) {
            //    $("#out_qty").val($("#total_qty").val().split("/")[1]);
            //} else {
            //    $("#out_qty").val(Total_qty);
            //}

            //$("#lbl_error").text("");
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
    if ($("#hf_status").val() != "New") {
        $("#saveExpireBtn").prop("disabled", true);
    } else {
        $("#saveExpireBtn").prop("disabled", false);
    }
}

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
    Save_stockException_item();
}

function CheckTotal() {
    var newtotal = parseInt($("#tb_qty").val() * $("#tb_def_qty").val());
    //if (newtotal != total /*&& ischeck_expire == true*/ && $("#hf_item_id").val() != "") {
    //    $("#check_expire").css("display", "block");
    //    $("#btn_item_expire").addClass("btn-dark");
    //    $("#btn_item_expire").removeClass("btn-success");
    //    $("#save_item").prop("disabled", true);
    //}
    //else if (newtotal == total /*&& ischeck_expire == true*/ && invoice_item_id == $("#hf_item_id").val() && $("#hf_status").val() == "New") {
    //    $("#btn_item_expire").removeClass("btn-dark");
    //    $("#btn_item_expire").addClass("btn-success");
    //    $("#save_item").prop("disabled", false);
    //}
    //else if ($("#hf_status").val() != "New") {
    //    $("#btn_item_expire").removeClass("btn-dark");
    //    $("#btn_item_expire").addClass("btn-success");
    //    $("#save_item").prop("disabled", true);
    //}
}

function search_expire_from_clear_value() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.hide();
    $("#panel_list_background_New_order_Item").loading('stop');
}


//#endregion

function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "StoreException" + "' " +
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