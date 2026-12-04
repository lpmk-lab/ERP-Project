$('title').html(get_current_organization_title() + "Stock In Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_consignment').addClass('active-link');
AutoScrollToGroupMenu('menu_consignment');

$('#hf_itemgrouptype').val("Pharmacy");

var searchKey = "";
lookup_item();
lookup_location();
Load_AutoComplete_Location_List();
Setup_LocationPopUp();
Setup_itemPopUp();
Setup_Expire_from_PopUp();
numberbox();
lookup_itemUnit();
lookup_genericname();
Load_AutoComplete_Item_List();
Load_Manufacture_List();
var isSaveEvtDisable = false;
$("#tab-main").tabs();
$("#hf_status_id").hide();
$('#hf_country_id').hide();
$('#hf_manufacture_id').hide();
$('#hf_location_id').hide();
$("#hf_manufacture_id").val("");
$('#hf_currency_id').hide();
$("#gv_item").find(".modal-title").html("Consignment Item");
var $csNumber = $("#tb_csnumber");
var $bredcrud = $("#tb_csnumber_bredcrud");
var $saveItemBtn = $("#btn_item_save");
var $newItemBtn = $("#btn_item_new");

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

//#region Load Item Unit List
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
                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
            }
            else {
                $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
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
            var result = JSON.parse(data.d);
            if (result.length > 0) {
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
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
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
    DoLog("-->Load Item Unit List :: End ");
}
//#endregion

//#region Item Price
var quantity = 1;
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
        async: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var price = parseInt(data.d);
            $("#tb_price").val(data.d);
            if ($("#tb_price").val() != "" && $("#tb_cost").val() == "") {
                $("#tb_price").dxNumberBox(('instance')).option('value', price);
                $("#tb_total_qty").dxNumberBox('instance').option('value', "1");
                $("#tb_total_cost").val(NumberWithCommas(price));
            }
            else if ($("#tb_price").val() == "" && data.d == "" && $("#hf_itemunit_id").val() == "") {
                $("#tb_total_cost").val("");
                $("#tb_remark").val("");
            }
            else if (data.d) {
                $("#tb_price").dxNumberBox(('instance')).option('value', price);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load Item Price List :: End ");
}
//#endregion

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
        async:false,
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

//#region Date format change
var cs_date = ConvertDateTime(new Date());
$("#dtp_cs_date").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        cs_date = ConvertDateTime($("#dtp_cs_date").dxDateBox('instance').option('value'));
    }
});
//#endregion

//#region Get URL
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetConsignmentDetail(GetURLData('id'));
}
else {
    LoadNew();
}
//#endregion

//#region Load Status
var status_id = "";
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
    }, {
        "StatusID": "Cancelled",
        "StatusName": "Cancelled"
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
//#endregion

//#region Load_Manufacture_List
function Load_Manufacture_List() {
    DoLog("<-- Load_Manufacture_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstSupplier.asmx/GetAllSupplierDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_manufacture").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'SupplierID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.SupplierName;
                    },
                    placeholder: "Choose Manufacture Name",
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_manufacture_id").val("");
                        }
                        else {
                            location_id = $("#lookup_manufacture").dxLookup("instance").option('value');
                            $('#hf_manufacture_id').val(location_id);
                            $('#hf_manufacture_id').hide();
                        }
                       
                    }
                });
                if ($("#hf_manufacture_id").val() != null || $("#hf_manufacture_id").val() != "") {
                    $("#lookup_manufacture").dxLookup('instance').option('value', $("#hf_manufacture_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Manufacture_List :: End ");
}
//#endregion

//#region Load_Stock_in_Supplier_List
function Load_Stock_in_Supplier_List() {
    DoLog("<-- Load_Stock_in_Supplier_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSONOnlyConsigment",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_stock_in_supplier").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'SupplierID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.SupplierName;
                    },
                    placeholder: "Choose Supplier Name",
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_stock_in_supplier_id").val("");
                        }
                        else {
                            location_id = $("#lookup_stock_in_supplier").dxLookup("instance").option('value');
                            $('#hf_stock_in_supplier_id').val(location_id);
                            $('#hf_stock_in_supplier_id').hide();
                            $("input[id=hf_stock_in_supplier_id]").parsley().reset();
                        }
                    }
                });
                if ($("#hf_stock_in_supplier_id").val() != null || $("#hf_stock_in_supplier_id").val() != "") {
                    $("#lookup_stock_in_supplier").dxLookup('instance').option('value', $("#hf_stock_in_supplier_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Stock_in_Supplier_List :: End ");
}
//#endregion

//#region Load_ItemGroupType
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

//#region New
function LoadNew() {
    Pace.start();
    $('title').html(get_current_organization_title() + "Consignment Detail");
    NewConsignmentItem();
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#hf_status").val("New");
    $("#tb_no").val("");
    $("#tb_invoice_no").val("");
    $("#tb_ref_no").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxAutocomplete("instance").option('value', "");
    $("#hf_stock_in_supplier_id").val("");
    Load_Stock_in_Supplier_List();
    $("#tb_remark").val("");
    $("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    CheckConsignmentStatus();
    $("#dtp_cs_date").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    isSaveEvtDisable = false;
    Load_Status();
    var data = '';
    $("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    rebuild_consignment_item_table(data);
    $('.parsley-errors-list').hide();
    $("#hf_location_id").focus();
    $csNumber.html("");
    $bredcrud.css("display", "none");
    $('#lookup_stock_in_supplier').dxLookup("instance").focus();
    window.history.replaceState({}, document.title, "consignment");
}
//#endregion

//#region Save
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

function SaveConsignment(isCSItemSave) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        DoLog("<-- Save_Consignment :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignment.asmx/SaveConsignment",
            data: "{ " +
                "'cs_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'cs_no':'" + $("#tb_no").val() + "' " +
                ",'cs_date':'" + cs_date + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'supplier_id':'" + $("#hf_stock_in_supplier_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'terms':'" + $("#tb_terms").val() + "' " +
                ",'request_id':'" + get_current_user_id() + "' " +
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
                    $csNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    if (isCSItemSave) {
                        SaveConsignmentItem();
                    }
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                    $("#lookup_item_no").dxAutocomplete("instance").focus();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
                CheckConsignmentStatus();
                $("#lookup_item_no").dxAutocomplete('instance').focus();
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Save_Consignment :: End ");
    }
}
//#endregion

//#region Load Record
function GetConsignmentDetail(id) {
    $("#panel_list_background").loading();
    DoLog("<-- Get_Consignment :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignment.asmx/GetConsignmentDetail",
        data: "{ " +
            "'cs_id':'" + id + "' " +
            ",'request_id':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["CSID"]);
                $("#hf_status").val(data.d["Status"]);
                $("#tb_no").val(data.d["CSNo"]);
                $('title').html(data.d["CSNo"] + " | Consignment Detail");
                $("#hf_location_id").val(data.d["StoreID"]);
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);
                $("#hf_stock_in_supplier_id").val(data.d["SupplierID"]);

                $csNumber.html(data.d["CSNo"]);
                $bredcrud.css("display", "block");
                Load_Stock_in_Supplier_List();
                Load_Status();
                var stockIn_date = new Date(JsonDateToFormat(data.d["Date"]));
                if (data.d["Date"] == null) {
                    $("#dtp_cs_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_cs_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: stockIn_date
                    });
                }
                $("#tb_remark").val(data.d["Remark"]);
                $("#tb_terms").val(data.d["Terms"]);
                lookup_genericname();
                BindConsignmentItem(data.d["CSID"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");
                CheckConsignmentStatus();
            }
            else {
                ShowBoxMessage("Oops. " + "You don't have permission to view this Record");
                $("#panel_list_background").loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Get_stockIn :: End ");
}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this voucher?", "DeleteConsignment");
}

function DeleteConsignment() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        DoLog("<-- Delete_Consignment :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignment.asmx/DeleteConsignment",
            data: "{ " +
                "'cs_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'request_id':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Cancelled.");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    KeyBoardRefreshEvent();
                }
                else if (data.d.toString().split(':')[0] == "Error ") {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_Consignment :: End ");
    }
}

//#endregion

//#region Close
checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/consignments');
    }
    else {
        window.close();
    }

}
//#endregion

//#region CheckConsignmentStatus
function CheckConsignmentStatus() {
    if ($('#hf_status').val() != "New") {
        $('#save_btn').attr('disabled', '');
        //$('#delete_btn').attr('disabled', '');
        $("#lookup_status").dxLookup({ disabled: true }).dxLookup("instance");
        $saveItemBtn.attr('disabled', 'disabled');
        $newItemBtn.attr('disabled', 'disabled');
        isSaveEvtDisable = true;
    }
    else {
        $('#save_btn').removeAttr('disabled');
        //$('#delete_btn').removeAttr('disabled');
        $("#lookup_status").dxLookup({ disabled: false }).dxLookup("instance");
        $saveItemBtn.removeAttr('disabled');
        $newItemBtn.removeAttr('disabled');
        isSaveEvtDisable = false;

    }
    if ($('#hf_status').val() == "Cancelled") {
        $('#save_btn').attr('disabled', '');
        $('#delete_btn').attr('disabled', '');
        $("#lookup_status").dxLookup({ disabled: true }).dxLookup("instance");
        $('.item_proccess').hide();
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false
            }
        }).dxDataGrid("instance");
    }


    if ($('#hf_status').val() == "New") {
        $('.item_proccess').show();
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true
            }
        }).dxDataGrid("instance");
        $('#delete_btn').removeAttr('disabled');
    }
    else {
        $('.item_proccess').hide();
        $("#gv_item").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false
            }
        }).dxDataGrid("instance");
    }
}
//#endregion

//#region Currency exchange
function ExchangeRemark(currency_ID) {
    DoLog("<-- Load_Currency_Exchange :: Start");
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
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Currency_Exchange :: End ");
}
//#endregion

//#region Bind Consignment Item
function BindConsignmentItem(cs_id) {
    DoLog("<-- Bind_Consignment_Item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignmentItem.asmx/GetAllConsignmentItemDataJSON",
        data: "{ " +
            "'cs_id':'" + cs_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                rebuild_consignment_item_table(data.d);
                var itemListCount = JSON.parse(data.d);

                if (itemListCount.length > 0) {
                    innerText = "Consignment Item - " + "(" + itemListCount.length + ")";
                } else {
                    innerText = "Consignment Item";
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
    DoLog("-->Bind_Consignment_Item :: End ");
}
var Columns = [];
function Build_ColumnHeader() {

    Columns = [
        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            width: "40%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "15%"
        },
        {
            dataField: "InQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "20%"
        },
        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "20%"
        },
        {
            dataField: "Cost",
            caption: "Cost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "20%"
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
            visible: false
        }
    ];
}
function rebuild_consignment_item_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        width: "100%",
        rowAlternationEnabled: true,
        keyExpr: "CSItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Consignment Item  List",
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
        }, columns: Columns
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.DeliveryQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Consignment Item");
                }
            });
        },
        onRowRemoved: function (e) {
            Delete_Item(e.data.CSItemID);
        },
        groupPanel: {
            visible: false
        },


        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                GetConsignmentItemDetail(data);
            }
        },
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


function numberbox() {
    var pressed = false; // qty number no change whille save item
    $("#tb_qty").dxNumberBox({
        step: 0,//disable mouse scrolling for number fields
        placeholder: "Enter Qty",
        min: 0,
        valueChangeEvent: "keyup",
        onEnterKey: function (data) {
            //$("#tb_price").dxNumberBox('instance').focus();  
        //// save item  row add in item
            if (!pressed) {
                pressed = true;
                return setTimeout(function () {
                    if (ischeck_expire == true)
                        CheckExpireForm();
                    else {
                        SaveConsignmentItem();
                    }
                    pressed = false;
                }, 1000);
            }
        },
        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);

            var total = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
            $("#tb_total_qty").val(NumberWithCommas(total));

            //#region for expire form
            if (total != Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").addClass("btn-dark");
                $("#btn_item_expire").removeClass("btn-success");
                $saveItemBtn.attr('disabled', 'disabled');
            }
            else if (total == Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").removeClass("btn-dark");
                $("#btn_item_expire").addClass("btn-success");
                $saveItemBtn.removeAttr('disabled');
            }
            //#endregion

            var amount = parseInt($("#hf_qty_id").val() * $("#hf_price_id").val());
            $("#tb_total_cost").val(amount);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0) {
                inputElement.value = 0;
            }
        }
    });

    $("#tb_price").dxNumberBox({


        placeholder: "Enter Price",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_price_id").val(data.value);
            var amount = parseInt($("#hf_qty_id").val() * $("#hf_price_id").val());
            $("#tb_total_cost").val(amount);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0) {
                inputElement.value = 0;
            }
        }
    });
}
//#endregion

//#region  Get Consignment Item
var def_qty = 0;
var total = 0;
var cost = 0;
function GetConsignmentItemDetail(id) {
    DoLog("<-- Get Consignment Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignmentItem.asmx/GetConsignmentItem",
        data: "{ " +
            "'cs_item_id':'" + id + "' " +
            ",'request_id':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_item_id").val(data.d["CSItemID"]);
                cs_item_id = data.d["CSItemID"];
               
                $("#hf_qty_id").val(data.d["InQty"]);
                $("#tb_qty").dxNumberBox('instance').option('value', data.d["InQty"]);

                $("#tb_def_qty").val(data.d["DefQty"]);
                $("#tb_total_qty").val(data.d["TotalQty"]);

                $("#hf_item_id").val(data.d["CSRealItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);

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

                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);

                //#region for expire form
                ref_id = data.d["CSItemID"];
                if (data.d["isCheckExpire"] == true) {
                    ischeck_expire = true;
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-success");
                    $("#btn_item_expire").removeClass("btn-dark");
                    $saveItemBtn.removeAttr('disabled');
                }
                else {
                    ischeck_expire = false;
                    $("#check_expire").css("display", "none");
                }
                //#endregion

                $("#hf_price_id").val(data.d["Price"]);
                $("#tb_price").dxNumberBox('instance').option('value', data.d["Price"]);

                $("#tb_itemremark").val(data.d["Remark"]);

                cost = data.d["Cost"];
                $("#tb_total_cost").val(NumberWithCommas(cost));

                total = data.d["TotalQty"];
                $("#tb_total_qty").val(NumberWithCommas(total));

                //#region for expire form

                Total_Qty = total;
                $("#in_qty").val(total + "/");
                $("#total_qty").val(total);
                isNewItemRecord = false;
                //#endregion

                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                $("#tb_qty").dxNumberBox(('instance')).focus();
            }
            else {
                ShowBoxMessage("Oops. " + "You don't have permission to view this Record");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Get Consignment Item:: End ");
}
//#endregion

//#region New Item
function NewConsignmentItem() {
    DoLog("<-- New Stock In Item :: Start");
    $("#tb_item_id").val("");
    $("#hf_qty_id").val('');
    $("#tb_qty").dxNumberBox('instance').option('value', "");
    $("#tb_def_qty").val('1');
    $("#tb_total_qty").val('');
    $("#hf_price_id").val('');
    $("#tb_price").dxNumberBox('instance').option('value', "");
    $("#hf_itemunit_id").val("");
    $("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    $("#hf_currency_id").val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    $("#tb_total_cost").val("");
    $("#tb_remark2").val("");
    $("#hf_manufacture_id").val("");
    $("#hf_country_id").val("");

    Load_Manufacture_List();
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    cs_item_id = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#lbl_addon").text("");
    $("#lookup_item_no").dxAutocomplete(('instance')).focus();

    //#region for expire form
    Total_Qty = 0;
    ref_id = "";
    $("#total_qty").val("");
    isReload = false;
    isNewItemRecord = false;
    $("#check_expire").css("display", "none");
    $saveItemBtn.removeAttr('disabled');
    //#endregion

    $('.parsley-errors-list').hide();
    DoLog("--> New Stock In Item :: End ");
}
//#endregion

//#region Save Item
function SaveItemRecordVerification() {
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

function SaveConsignmentItem() {
    if (SaveItemRecordVerification() == false)
        return;
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        SaveConsignment(true);
    else
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#hf_qty_id").val(), $("#tb_def_qty").val(), $("#tb_total_qty").val(), $("#hf_price_id").val(), $("#tb_total_cost").val(), $("#tb_itemremark").val());
}

var isNewItemRecord = false;
function Save_Item(cs_item_id, item_id, unit_id, in_qty,def_qty, total_qty, price, total_cost, remark) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background_new_cs_item").loading();
        DoLog("<-- Save Item :: Start");
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignmentItem.asmx/SaveConsignmentItem",
            data: "{ " +
                "'cs_item_id':'" + cs_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'cs_id':'" + $("#tb_id").val() + "' " +
                ",'item_id':'" + item_id + "' " +
                ",'in_qty':'" + in_qty + "' " +
                ",'def_qty':'" + def_qty + "' " +
                ",'total_qty':'" + total_qty + "' " +
                ",'unit_id':'" + unit_id + "' " +
                ",'price':'" + price + "' " +
                ",'cost':'" + total_cost + "' " +
                ",'remark':'" + remark + "' " +
                ",'request_id':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    BindConsignmentItem($("#tb_id").val());

                    //#region for expire form                
                    if (cs_item_id == "") {
                        isNewItemRecord = true;
                        cs_item_id = data.d.toString().split('~')[1];
                    }
                    ref_id = cs_item_id;
                    Load_search_expire_List(cs_item_id);
                    $("#in_qty").val(total_qty + " /");
                    $("#total_qty").val(total_qty);

                    if (ischeck_expire == false && isReload == false) {
                        DeleteAllExpire(cs_item_id);
                        NewConsignmentItem();
                    }
                    if (isReload == false)
                        NewConsignmentItem();
                    //#endregion

                    $("#panel_list_background_new_cs_item").loading('stop');
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background_new_cs_item").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("--> Save Item  :: End ");
    }
}
//#endregion

//#region Delete Item
function Delete_Item(cs_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Item :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignmentItem.asmx/DeleteConsignmentItem",
            data: "{ " +
                "'cs_item_id':'" + cs_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'request_id':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background2").loading('stop');
                    BindConsignmentItem($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    BindConsignmentItem($("#tb_id").val());
                    $("#panel_list_background2").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_Item :: End ");
    }

}
//#endregion

//#region Single Search
function do_single_search() {
    DoLog("<-- do_single_search :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVConsignment.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'request_id':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetConsignmentDetail(data.d.toString().split('~')[1]);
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
    DoLog("-->do_single_search :: End ");
}
//#endregion

//#region GoToLog
function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}
//#endregion

//#region ShortCut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveConsignment(false);
}

function KeyBoardRefreshEvent() {
    GetConsignmentDetail($("#tb_id").val());
}

function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion

//#region Search Item Panel
Load_ItemGroupType();
var tb_Item_search_text = "";
var generic_name = "";

function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
            if ($("#hf_item_id").val() != null && $("#hf_item_id").val() != "")
                $("#tb_qty").dxNumberBox(('instance')).focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("input[id=hf_item_id]").parsley().reset();
                $("#hf_item_id").val(data.selectedItem.ItemID);
                $("#hf_generic_name_id").val(data.selectedItem.GenericID);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);
                //#region for expire form
                if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $saveItemBtn.attr('disabled', 'disabled');
                    ischeck_expire = true;
                }
                else {
                    if (data.selectedItem.isCheckExpire == true && ref_id == "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $saveItemBtn.attr('disabled', 'disabled');
                    }
                    else if (data.selectedItem.isCheckExpire == true && ref_id != "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $saveItemBtn.removeAttr('disabled');
                    }
                    else {
                        $("#check_expire").css("display", "none");
                        $saveItemBtn.removeAttr('disabled');
                        ischeck_expire = false;
                    }
                }
                
                //#engregion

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

function Setup_itemPopUp() {
    tb_item_search_text = $("#tb_item_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item no.",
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
                tb_item_search_text.option('value', '');
                tb_item_search_text.focus();
                Load_ItemGroupType();
            }
        });
}

var current_search_item_text_control = '';
function seach_item() {
    current_search_item_text_control = "lookup_item_no";//Search engine change
    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    $('#hf_itemgrouptype').val("Pharmacy");
    Load_ItemGroupType();
    popup_item_search.show();
}

//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        $("#tb_item_id").val("");
        $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
        $('#hf_itemgrouptype').val("Pharmacy");
        Load_ItemGroupType();
        BindTable_Item_SearchList("[]");
    }

    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.hide();
}

function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetNotCosingmetItemJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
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
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Item_List : End");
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
        onShown: function () {
        },
        onHidden: function () {
        }
    }).dxLoadPanel("instance");
    $("#panel_list_background4").dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetNotConsignmentItemDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_itemgrouptype").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                $("#tb_item_search").focus();
                $("#tb_item_search").attr("tabindex", -1);
                $("#gridContainer_ItemSearch").attr("tabindex", 0);
            }
            $("#panel_list_background4").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Search Item :: End ");
}

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [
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
            dataField: "ItemNo",
            caption: "Item No",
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

var Item_ID = "";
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
        tabindex: 103,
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
                    $('#hf_itemgrouptype').val("Pharmacy");
                    Load_ItemGroupType();
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);

                    //#region for expire form
                    if (ischeck_expire == false && data.isCheckExpire == true) {
                        $("#check_expire").css("display", "block");
                        $("#btn_item_expire").addClass("btn-dark");
                        $("#btn_item_expire").removeClass("btn-success");
                        $saveItemBtn.attr('disabled', 'disabled');
                        ischeck_expire = true;
                    }
                    else {
                        if (data.isCheckExpire == true && ref_id == "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $saveItemBtn.attr('disabled', 'disabled');
                        }
                        else if (data.isCheckExpire == true && ref_id != "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $saveItemBtn.removeAttr('disabled');
                        }
                        else {
                            ischeck_expire = false;
                            $("#check_expire").css("display", "none");
                            $saveItemBtn.removeAttr('disabled');
                        }
                    }
                    //#endregion

                    $("input[id=hf_item_id]").parsley().reset();
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    if ($('#hf_generic_name_id').val() == "") {
                        $("#tb_qty").dxNumberBox('instance').option('value', 1);
                        $('#tb_def_qty').val(1);
                        $('#tb_total_qty').val(1);
                    }
                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

function search_item_new() {
    tb_item_search_text.focus();
    GotoPageNewTab("portal/item");
}
//#endregion

//#region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    DoLog("<-- Update_Stock_Balance :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "consignment" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] != "Success")
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Update_Stock_Balance :: End ");
}
//#endregion

//#region Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Location",
        onEnterKey: function (data) {
            SaveConsignment(false);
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
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_location();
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
                    search_location_new();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");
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
function Setup_LocationPopUp() {
    tb_location_search_text = $("#tb_location_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_location_List();
        },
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
                Load_search_location_List();
                BindTable_Location_SearchList("[]");
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();
            }
        });
}

var current_search_location_text_control = '';
function search_location() {
    current_search_location_text_control = "lookup_location";//Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.show();
}

//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location") {
        $("#hf_location_id").val("");
        $('#lookup_location').dxAutocomplete("instance").option('value', "");
        BindTable_Location_SearchList("[]");
    }
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.hide();
}

function Load_search_location_List() {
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
            ",'searchText':'" + tb_location_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Location_SearchList(data.d);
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
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [
        {
            dataField: "LocationName",
            caption: "Location Name",
            cssClass: 'cls',
            sortOrder: "asc",
            allowHeaderFiltering: true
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

                if (current_search_location_text_control == "lookup_location") {

                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxAutocomplete("instance").option('value', data.LocationName);
                    $("input[id=hf_location_id]").parsley().reset();
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

function search_location_new() {
    tb_location_search_text.focus();
    GotoPageNewTab("portal/location_detail");
}
//#endregion

//#region Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Grouping",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
            searchGenericKey_service = data.value;
            Load_search_item_generic_ID(searchGenericKey_service);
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
        $('#lookup_generic_name').dxTextBox("instance").option('value', "");
        BindTable_ItemGeneric_SearchList("[]");
    }
    var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
    popup_item_generic_search.hide();
}

function search_item_generic_new() {
    tb_item_generic_search.focus();
    GotoPageNewTab("portal/item_group");
}

var tb_item_generic_search;
var popup_item_generic_search;
var current_search_item_generic_text_control = "";
$(document).ready(function () {
    tb_item_generic_search = $("#tb_item_generic_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Grouping.",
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
            title: "Search the Item Generic",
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
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Expire Feature
var Total_Qty = 0;
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

function Load_search_expire_List(id) {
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/GetAllExpierInItemDataJSON",
        data: "{ " +
            "'ref_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                var total_exp = 0;
                $.each(result, function (key, value) {
                    total_exp += value.InQty;
                });
                $("#in_qty").val(total_exp + "/");
                $("#total_qty").val($("#tb_total_qty").val());
                $("#panel_list_background2").dxLoadPanel("hide");
                BindTable_Expire_SearchList(data.d);
            }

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
            cssClass: 'cls',
            sortOrder: 'asc'
        },
        {
            dataField: "InQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            cssClass: 'cls'
        }
    ];
}

function BindTable_Expire_SearchList(data) {
    Build_ColumnHeader_Expire_search();

    var dataGrid = $("#gridContainer_expireSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ExpireInID",
        selection: {
            mode: "single"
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
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true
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

        columns: Columns_expire,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onInitNewRow: function (e) {
            e.data.ExpireDate = new Date();
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        onRowInserted: function (e) {
            SaveExpire('', e.data["ExpireDate"], e.data["InQty"], e.data["BatchNo"]);
            $("#lbl_error").text("");
        },
        onRowUpdating: function (e) {
            var expire_date = e.oldData["ExpireDate"]; if (e.newData["ExpireDate"] != null) expire_date = e.newData["ExpireDate"];
            var qty = e.oldData["InQty"]; if (e.newData["InQty"] != null) qty = e.newData["InQty"];
            var batch_no = e.oldData["BatchNo"]; if (e.newData["BatchNo"] != null) batch_no = e.newData["BatchNo"];
            SaveExpire(e.oldData["ExpireInID"], expire_date, qty, batch_no);
            $("#lbl_error").text("");
        },
        onRowRemoved: function (e) {
            DeleteExpire(e.data.ExpireInID);
            $("#lbl_error").text("");
        }
    }).dxDataGrid("instance");

}

var ref_id = "";
var isReload = false;
var ischeck_expire = false;
function CheckExpireForm() {
    isReload = true;
    if ($("#tb_item_id").val() == "")
        SaveConsignmentItem();
    ref_id = $("#tb_item_id").val();
    search_expire_from();
    Load_search_expire_List($("#tb_item_id").val());
}

function SaveExpire(exp_id, expire_date, qty, batch_no) {
    DoLog("<-- Save Expire :: Start");

    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/SaveExpireIn",
        data: "{ " +
            "'exin_id':'" + exp_id + "' " +
            ",'date':'" + ConvertDate(expire_date) + "' " +
            ",'qty':'" + qty + "' " +
            ",'transactionID':'" + ref_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            ",'Ref_type':'" + "consignment" + "' " +
            ",'batch_no':'" + batch_no + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                $("#in_qty").val(data.d.toString().split('~')[2] + " /");
                ShowSuccessMessage("Saved.");
                Load_search_expire_List(ref_id);
                $("#btn_item_expire").addClass("btn-success");
                $("#btn_item_expire").removeClass("btn-dark");
                $saveItemBtn.removeAttr('disabled');
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("--> Save Expire :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function DeleteExpire(exp_id) {
    DoLog("<-- Delete Expire :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/DeleteExpire",
        data: "{ " +
            "'exp_id':'" + exp_id + "' " +
            ",'ref_id':'" + cs_item_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Deleted Expire.");
                $("#panel_list_background2").loading('stop');
                $("#in_qty").val(data.d.toString().split('~')[1] + " /");
                Load_search_expire_List($("#tb_item_id").val());

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Expire :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function DeleteAllExpire(ref_id) {
    DoLog("<-- Delete Expire :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/DeleteAllExpireIn",
        data: "{ " +
            "'transactionID':'" + ref_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Cancelled.");
                $("#panel_list_background2").loading('stop');
                $("#in_qty").val(data.d.toString().split('~')[1] + " /");
                Load_search_expire_List($("#tb_item_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
            DoLog("--> Delete Expire :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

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

function Add() {
    var detailGrid = $("#gridContainer_expireSearch").dxDataGrid("instance");
    detailGrid.addRow();
}

function SaveExpireData() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    var inqty = $("#in_qty").val().toString().split("/")[0];
    var in_qty = inqty.toString().split(',').join('');
    var total = $("#total_qty").val().toString().split(',').join('');
    if (parseFloat(in_qty) < parseFloat(total)) {
        $("#lbl_error").text("Need to fill In Qty.");
        return;
    }
    else if (parseFloat(in_qty) > parseFloat(total)) {
        $("#lbl_error").text("Qty is greater than stock In Qty.");
        return;
    }
    popup_expire_form.hide();
    if ($("#tb_item_id").val() != "")
        SaveConsignmentItem();
    NewConsignmentItem();
}

function search_expire_from_clear_value() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.hide();
    isReload = false;
    if (isNewItemRecord == true) {
        DeleteAllExpire(ref_id);
        Delete_Item(ref_id);
    }

}

function CheckTotal() {
    var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
        $("#check_expire").css("display", "block");
        $("#btn_item_expire").addClass("btn-dark");
        $("#btn_item_expire").removeClass("btn-success");
        $saveItemBtn.attr('disabled', 'disabled');
    }
    else if (newtotal == total && ischeck_expire == true && $("#hf_status").val() == "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $saveItemBtn.removeAttr('disabled');
    }
    else if ($("#hf_status").val() != "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#save_item").prop("disabled", true);
    }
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
            ",'refType':'" + "consigment" + "' " +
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