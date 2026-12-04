/* URL and Title of Store Receipt Page */
$('title').html(get_current_organization_title() + "Store Receive Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_receipt').addClass('active-link');
AutoScrollToGroupMenu('menu_receipt');

$('#hf_itemgrouptype').val("Pharmacy");
lookup_item();
lookup_location();
Load_AutoComplete_Location_List();
lookup_genericname();
Setup_LocationPopUp();
Setup_itemPopUp();
var isfillLocation = "";
Setup_Expire_from_PopUp();
numberbox();
var isSaveEvtDisable = false;
lookup_itemUnit();
Load_AutoComplete_Item_List();
var selected_itemID, selected_itemName;
var selcected_station = ""; var service_loading_time = true; var searchKey_service = ""; var searchKey = ""; var app_min_date = "";
$("#tab-main").tabs();

//#regoin Hiding All id of look up combo box
$("#hf_status_id").hide();
$('#hf_requestby_id').hide();
$('#hf_requestto_id').hide();
$('#hf_approvedby_id').hide();
$('#hf_location_id').hide();
$("#hf_reason").hide();
$("#hf_ref_type").hide();
//#endregion 

/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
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

//#region Creating Devexpress Date Time Box 
var receipt_date = ConvertDateTime(new Date());
$("#dtp_receipt_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        receipt_date = ConvertDateTime($("#dtp_receipt_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

//#region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetReceiptDetail(GetURLData('id'));
}
else {
    LoadNew();
}
//#endregion

//#region status list
var Something;
var status_id = "";
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Received",
        "StatusName": "Received"
    },
    {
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
                $('#hf_status').val("New");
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

//#region look up for ReceiptBy List
var receipt_by_id = "";
function Load_ReceiptBy_List() {
    DoLog("<-- Load_ReceiptBy_List :: Start");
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
                $("#lookup_receiptby").dxLookup({
                    items: result,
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
                            receipt_by_id = "";
                        }
                        else {
                            receipt_by_id = $("#lookup_receiptby").dxLookup("instance").option('value');
                            $('#hf_receiptby_id').val(receipt_by_id);
                        }
                        $('#hf_receiptby_id').val(receipt_by_id);
                    }
                });
                if ($("#hf_receiptby_id").val() != null || $("#hf_receiptby_id").val() != "") {
                    $("#lookup_receiptby").dxLookup('instance').option('value', $("#hf_receiptby_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Load_ReceiptBy_List :: End ");
}
//#endregion

//#region look up for Supplier List
var supplier_id = "";
function Load_Supplier_List() {
    DoLog("<-- Load_Supplier_List :: Start");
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
                $("#lookup_supplier").dxLookup({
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
                    placeholder: "Choose Manufacturer Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_supplier_id").val("");
                        }
                        else {
                            supplier_id = $("#lookup_supplier").dxLookup("instance").option('value');
                            $('#hf_supplier_id').val(supplier_id);
                            $('#hf_supplier_id').hide();
                        }
                    }
                });
                if ($("#hf_supplier_id").val() != null || $("#hf_supplier_id").val() != "") {
                    $("#lookup_supplier").dxLookup('instance').option('value', $("#hf_supplier_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Supplier_List :: End ");
}

//#region look up for Supplier List
var country_id = "";
function Load_Country_List() {
    DoLog("<-- Load_Country_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Country.asmx/GetAllCountryJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_country").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'CountryID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.CountryName;
                    },
                    placeholder: "Choose Country Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_country_id").val("");
                        }
                        else {
                            supplier_id = $("#lookup_country").dxLookup("instance").option('value');
                            $('#hf_country_id').val(supplier_id);
                            $('#hf_country_id').hide();
                        }
                    }
                });
                if ($("#hf_country_id").val() != null || $("#hf_country_id").val() != "") {
                    $("#lookup_country").dxLookup('instance').option('value', $("#hf_country_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Country_List :: End ");
}

var ref_type = "";
function Load_RefType() {
    var result = [
        {
            "RefTypeID": "PurchaseOrder",
            "RefTypeName": "Purchase Order"
        },
    
    ];

    $("#lookup_ref_type").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'RefTypeID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.RefTypeName;
        },
        placeholder: "Select RefType Name",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_ref_type').val("PurchaseOrder");
            }
            else {
                $('#hf_ref_type').val($("#lookup_ref_type").dxLookup("instance").option('value'));
                $("input[id=hf_ref_type]").parsley().reset();

            }
        }

    });
    if ($("#hf_ref_type").val() != null || $("#hf_ref_type").val() != "") {
        $("#lookup_ref_type").dxLookup('instance').option('value', $("#hf_ref_type").val());
    }

}

var Item_List = '';
function Load_item_Lists() {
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
        },

        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function GoUser(id) {
    if (id = 1)
        window.open('sysusers?id=' + $("#hf_requestby_id").val());
    else if (id = 2)
        window.open('sysusers?id=' + $("#hf_requestto_id").val());
    else
        window.open('sysusers?id=' + $("#hf_approvedby_id").val());
}
function GolocationDetail() {
    window.open('location_detail?id=' + $("#hf_location_id").val());
    //window.open('location_detail');
}
function GoSupplierDetail() {

    window.open('mstSupplier_detail?id=' + $("#hf_supplier_id").val());
}
//#endregion

//#region Unit Conversion
function getCovQty(uom_id) {
    DoLog("<-- Unit Conversion :: Start");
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
            var default_qty = parseFloat(data.d);
            $("#tb_def_qty").val(data.d);
            var total;
            if ($("#tb_def_qty").val() != "") {
                total = parseFloat(default_qty * $("#hf_qty_id").val());
                $("#tb_total_receive").val(total);
            }
            else {
                $("#tb_def_qty").val(1);
                total = parseFloat($("#tb_def_qty").val() * $("#hf_qty_id").val());
                $("#tb_total_receive").val(total);
            }
            // region for expire form
            CheckTotal();
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Unit Conversion :: End ");
}
//#endregion

//#region New Record
function LoadNew() {
    Pace.start();
    isfillLocation = "";
    $('title').html(get_current_organization_title() + "Store Receive Detail");
    NewReceiveItem();
    $("#tab_detail_header").html('Create New Receipt');
    $("#tb_id").val("");
    $("#tb_ref_id").val("");
    $("#tb_no").val("");
    $("#tb_ref_no").val("");
    $("#tb_reason").val("");
    $("#hf_status").val("New");
    $("#hf_receiptby_id").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxAutocomplete("instance").option('value', "");
    $("#hf_reason").val("");
    $("#hf_ref_type").val("");
    $("#hf_supplier_id").val("");
    $("#hf_country_id").val("");
    $("#tb_remark").attr('disabled','disabled');
    $("#tb_remark").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    isSaveEvtDisable = false;
    $("#tb_srNo").html("");
    $("#tb_sr_bredcrud").css("display", "none");

    $("#dtp_receipt_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#gv_item").find(".modal-title").html("Receive Item");

    CheckReceiptStatus();
    Load_ReceiptBy_List();

    Load_RefType();
    $('#hf_ref_type').val("PurchaseOrder");
    $("#lookup_ref_type").dxLookup('instance').option('value', "PurchaseOrder");
    Load_Supplier_List();
    Load_Country_List();
    Load_Status();
    Load_ExpireData_List();
    var data = '';
    //$("#hf_location_id").prop('required', false);
    rebuild__receipt_item_table(data);
    $('.parsley-errors-list').hide();

    $("#hf_location_id").focus();
    $("#save").prop("disabled", false);
    $("#delete").prop("disabled", false);
    $("#save_item_btn").prop("disabled", false);
    $("#tb_ref_no").attr('readonly', false);
    $("#gv_item").dxDataGrid({
        editing: {
            allowDeleting: true,
            confirmDelete: true,
        }
    }).dxDataGrid("instance");
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#hf_location_id').focus();
    });
    $('#lookup_location').dxAutocomplete("instance").focus();
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }
    window.history.replaceState({}, document.title, "store_receive");
}
//#endregion

//#region Save 
/* function Name -SaveRecordVerification ()
  Description- this function is used to check parsley check in form item
  return-if at least one need form items is forgetted to fill is return Warnning label in under this from item
  Call from -SaveReceipt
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
function RefTypeControl(){
    if ($("#hf_ref_type").val() == "Manual") {
        $("#tb_remark").removeAttr('disabled');
    }
    else if ($("#hf_ref_type").val() == "PurchaseOrder") {
        $("#tb_remark").attr('disabled', 'disabled');
    }
}

/* function Name -SaveReceipt ()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description:Save Receipt record when Click Save Button
   Parameters :Receipt Data
    Return     :Sussess Message and Receipt ID  */
function SaveReceipt() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Receipt:: Start");
        //if ($("#hf_status").val() == "Received")
        //    $("#hf_location_id").prop('required', true);
        //else
        //    $("#hf_location_id").prop('required', false);
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/SaveReceipt",
            data: "{ " +
                "'receipt_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'receipt_no':'" + $("#tb_no").val() + "' " +
                ",'receipt_on':'" + receipt_date + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'ref_type':'" + $("#hf_ref_type").val() + "' " +
                ",'ref_id':'" + $("#tb_ref_id").val() + "' " +
                ",'ref_no':'" + $("#tb_ref_no").val() + "' " +
                ",'reason':'" + $("#tb_reason").val() + "' " +
                ",'supplier_id':'" + $("#hf_supplier_id").val() + "' " +
                ",'country_id':'" + $("#hf_country_id").val() + "' " +
                ",'receipt_by':'" + $("#hf_receiptby_id").val() + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Saved.");
                    RefTypeControl();
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_srNo").html(data.d.toString().split('~')[2]);
                    $("#tb_sr_bredcrud").css("display", "block");
                    //scrollToDiv('#tab-main');
                    var url = "";
                    GetReceiptDetail(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("#panel_list_background").loading('stop');
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                    $("#lookup_item_no").dxAutocomplete("instance").focus();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
                CheckReceiptStatus();
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

        DoLog("-->Save_Receipt :: End ");
    }
}
//#endregion

//#region Load Record
/* function Name -GetReceiptDetail (id)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description:Get Detial of Selected Receipt record Form Web API and Show in All Form Items 
     Parameters :id (receipt_id)
  */
function GetReceiptDetail(id) {
    DoLog("<-- Get_store_receive :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/GetReceiptDetail",
        data: "{ " +
            "'receipt_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                $("#tb_id").val(data.d["ReceiptID"]);
                $("#tb_no").val(data.d["ReceiptNo"]);
                $("#tb_srNo").html(data.d["ReceiptNo"]);
                $("#tb_sr_bredcrud").css("display", "block");
                $("#hf_status").val(data.d["ReceiptStatus"]);
                $("#hf_ref_type").val(data.d["SRRefType"]);
                $("#tb_ref_id").val(data.d["SRRefID"]);
                $("#tb_ref_no").val(data.d["SRRefNo"]);
                $('title').html(data.d["ReceiptNo"] + " | Store Receive Detail");
                $("#tb_reason").val(data.d["Reason"]);
                $("#hf_supplier_id").val(data.d["SupplierID"]);
                $("#hf_country_id").val(data.d["CountryID"]);
                $("#hf_receiptby_id").val(data.d["ReceiptByID"]);
                $("#hf_location_id").val(data.d["LocationID"]);
                isfillLocation = data.d["LocationID"];
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);
                status = data.d["ReceiptStatus"];
                Load_ReceiptBy_List();
                Load_RefType();
                Load_Supplier_List();
                Load_Country_List();
                Load_Status();
                var receipt_date = new Date(JsonDateToFormat(data.d["ReceiptOn"]));
                if (data.d["ReceiptOn"] == null) {
                    $("#dtp_receipt_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_receipt_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: receipt_date
                    });
                }
                $("#tb_remark").val(data.d["Remark"]);
                Load_item_Lists();
                BindReceiptItem(data.d["ReceiptID"]);
                lookup_genericname();
                RefTypeControl();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#panel_list_background").loading('stop');
                CheckReceiptStatus();
                Load_ExpireData_List();

                if (data.d["SRRefNo"] != "" || data.d["SRRefNo"] != null)
                    $("#tb_ref_no").attr('readonly', true);
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
                ShowSuccessMessage("Loaded.");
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
    DoLog("-->Get_store_receive :: End ");
}
//#endregion

//#region Delete
/* function Name -DeleteRecordConfirmation ()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description:Delete Receipt Record 
     Parameters :receipt_id,user_id,Request_id
    Return     :Delete Message and Clean All Form Data (By Calling Load New)  */
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteReceipt");
}

function DeleteReceipt() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Receipt :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/DeleteReceipt",
            data: "{ " +
                "'receipt_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    UpdateStockBalance($("#tb_id").val());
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
        DoLog("-->Delete_Receipt :: End ");
    }
}

//#endregion
function CheckReceiptStatus() {
    if ($('#hf_status').val() == 'Received' || $('#hf_status').val() == 'Cancelled') {
        $("#save").prop("disabled", true);
        $("#delete").prop("disabled", true);
        $("#save_item_btn").prop("disabled", true);
        $("#new_item_btn").prop("disabled", true);
        isSaveEvtDisable = true;
    }
    else {
        $("#save").prop("disabled", false);
        $("#delete").prop("disabled", false);
        $("#save_item_btn").prop("disabled", false);
        $("#new_item_btn").prop("disabled", false);
        isSaveEvtDisable = false;
    }
}
checkedSinglePage();

/* function UrlClose()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To redirect the receipt list page when Click Close 
  */
function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/store_receives');
    }
    else {
        window.close();
    }

}


//#region Receipt Item

/* Description this is the Receipt item Child Page of Receipt 
  */
/* function BindReceiptItem(receipt_id)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To get the List of Receipt Item ID According to Selected Receipt  from Web API
    Parameters : Receipt id
    Return     : List of ReceiptItemID record and Call Binding Function
  */
function BindReceiptItem(receipt_id) {
    DoLog("<-- Bind_Receipt_Item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceiptItem.asmx/GetAllReceiptItemDataJSON",
        data: "{ " +
            "'receipt_id':'" + receipt_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                rebuild__receipt_item_table(data.d);

                var innerText, receiptitemListCount;

                receiptitemListCount = JSON.parse(data.d);

                if (receiptitemListCount.length > 0) {
                    innerText = "Receive Item - " + "(" + receiptitemListCount.length + ")";
                } else {
                    innerText = "Receive Item";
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
    DoLog("-->Bind_Receipt_Item :: End ");
}

/* Choosing ReceiptItem columns in Table  */
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "Created On",
            dataField: "CreatedOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm:ss a",
            cssClass: 'cls',
            sortOrder: "asc",
            visible: false
        },
        {
            caption: "Item(Brand) Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: "30%"
        },
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            visible: false
        },
        {
            dataField: "ItemNo",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "20%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "15%"
        },
        {
            dataField: "RefQty",
            caption: "Ref",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "ReceiptQty",
            caption: "Receive",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            caption: "Remark",
            dataField: "Remark",
            allowHeaderFiltering: false,
            visible: false
        }
    ];
}

/* function rebuild__receipt_item_table(data)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To bind the ReceiptItem List to Devexpress Table
    Parameters : ReceiptItemID List Json Format String
    Return     : Table of ReceiptItemID  List
  */
function rebuild__receipt_item_table(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        width: '100%',
        keyExpr: "ReceiptItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Store Receive Item List (" + $("#tb_no").val() + ") " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                        .text("Receive Item");
                }
            });
        },
        scrolling: {
            mode: "virtual"
        },
        //height: 490,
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
        },
        onRowInserting: function (e) {
            Save_Item('', e.data["GenericID"], Item_ID, e.data["UnitID"], e.data["RefQty"], e.data["ReceiptQty"], e.data["Remark"]);
            Load_uon_Lists('All~');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.ReceiptItemID);
        },
        groupPanel: {
            visible: false
        },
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
            }
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                GetReceiptItemsDetail(data);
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

//#region Add Item
/*function AddItem()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: To Open The Edit From of ReceiptItem Table when add new icon Click
  */
function AddItem() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Receipt First.");
    }
    else {
        var detailGrid = $("#gv_item").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
//#endregion

//#region Save Item
/* function Save_Item(receipt_item_id,  item_id, ref_qty, receipt_qty,remark)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:    10/9 /2020
   Description: Save ReceiptItem record  when Save Button in ReceiptItemID Edit From  is Clicked
    Parameters : parent Receipt Item ID, ItemID, RefQty, ReceiptQty and Remark
    Return     : Success Message and Receipt Item ID
  */
function Save_Receive_item() {
    DoLog("<-- Save Order Item :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Order information First ");      
    else
        Save_Item($("#tb_item_id").val(), $("#hf_generic_name_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_qty").val(), $("#hf_qty_id").val(), $("#tb_def_qty").val(), $("#tb_total_receive").val(), $("#tb_item_remark").val());
    DoLog("-->Save Order Item  :: End ");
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

function Save_Item(receipt_item_id, generic_id, item_id, _UOMLabel, ref_qty, receipt_qty, unit_qty, total_qty, remark) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Item :: Start");
        $("#panel_list_background2").loading();
        if (item_id == "" && generic_id == "") {
            ShowErrorBoxMessage("Please fill Item Name or Generic.");
            return;
        } 
        if( ($('#hf_ref_type').val() == "PurchaseOrder") && ($("#hf_qty_id").val() == 0) ){
                ShowErrorBoxMessage("Please fill qty. ");
                return;
        }
        if ($('#hf_ref_type').val() == "PurchaseOrder") {
            if (parseFloat(receipt_qty) > parseFloat(ref_qty)) {
                ShowErrorBoxMessage("Receive qty is greater than ref qty. ");
                return;
            }
        }
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceiptItem.asmx/SaveReceiptItem",
            data: "{ " +
                "'receipt_item_id':'" + receipt_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'receipt_id':'" + $("#tb_id").val() + "' " +
                ",'generic_id':'" + generic_id + "' " +
                ",'item_id':'" + item_id + "' " +
                ",'unit_id':'" + _UOMLabel + "' " +
                ",'ref_qty':'" + ref_qty + "' " +
                ",'receipt_qty':'" + receipt_qty + "' " +
                ",'unit_qty':'" + unit_qty + "' " +
                ",'total_qty':'" + total_qty + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'remark':'" + remark + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background2").loading('stop');
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Saved.");
                    BindReceiptItem($("#tb_id").val());

                    //#region for expire form                
                    if (receipt_item_id == "") {
                        isNewItemRecord = true;
                        receipt_item_id = data.d.toString().split('~')[1];
                    }
                    ref_id = receipt_item_id;
                    Load_search_expire_List(receipt_item_id);
                    $("#in_qty").val(total_qty + " /");
                    $("#total_qty").val(total_qty);
                    if (ischeck_expire == false && isReload == false) {
                        //DeleteAllExpire(receipt_item_id);
                        NewReceiveItem();
                    }         
                    if (isReload == false)
                        NewReceiveItem();
                    //#endregion

                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background_New_stockIn_Item").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Save_Item :: End ");
    }
}
//#endregion

//#region Get Receipt Item
var def_qty = 0, total = 0;
function GetReceiptItemsDetail(id) {
    DoLog("<-- Get Receipt Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceiptItem.asmx/GetReceiptItem",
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
                $("#tb_item_id").val(data.d["ReceiptItemID"]);
                receipt_item_id = data.d["ReceiptItemID"];

                //#region for expire form
                ref_id = data.d["ReceiptItemID"];
                if (data.d["isCheckExpire"] == true) {
                    ischeck_expire = true;
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-success");
                    $("#btn_item_expire").removeClass("btn-dark");
                    $("#save_item_btn").prop("disabled", false);
                }
                else {
                    ischeck_expire = false;
                    $("#check_expire").css("display", "none");
                }
                //#endregion

                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);

                $("#hf_itemunit_id").val(data.d["UnitID"]);
                $("#tb_qty").val(data.d["RefQty"]);
                $("#hf_qty_id").val(data.d["ReceiptQty"]);
                $("#tb_rec_qty").dxNumberBox(('instance')).option('value', data.d["ReceiptQty"]);
                if (data.d["DefaultUnitQty"] != null)
                    def_qty = data.d["DefaultUnitQty"];
                $("#tb_def_qty").val(NumberWithCommas(def_qty));
                if (data.d["TotalReceiptQty"] != null)
                    total = data.d["TotalReceiptQty"];
                $("#tb_total_receive").val(NumberWithCommas(total));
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
                $("#hf_generic_name_id").val(data.d["GenericID"]);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.d["GenericName"]);
                generic_name = data.d["GenericName"];
                $("#tb_item_remark").val(data.d["Remark"]);
             
                //#region for expire form
                Total_Qty = total;
                $("#in_qty").val(total + "/");
                $("#total_qty").val(total);
                isNewItemRecord = false;
                //#endregion

                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                $("#tb_rec_qty").dxNumberBox(('instance')).focus();
            }
            else {
                ShowBoxMessage("Oops. " + "You don't have permission to view this Record");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Get Receipt Item:: End ");
}
//#endregion

//#region numberbox
function numberbox() {
    $("#tb_rec_qty").dxNumberBox({
        placeholder: "Enter Qty",
        min: 0,
        valueChangeEvent: "keyup",
        onEnterKey: function (data) {
            //$("#tb_price").dxNumberBox('instance').focus();

            if (ischeck_expire == true)
                CheckExpireForm();
            else
                Save_Receive_item();
        },
        onValueChanged: function (data) {
            $("#hf_qty_id").val(data.value);
            var total = parseFloat($("#tb_def_qty").val() * $("#hf_qty_id").val());
            $("#tb_total_receive").val(total);

            //#region for expire form
            if (total != Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").addClass("btn-dark");
                $("#btn_item_expire").removeClass("btn-success");
                $("#save_item_btn").prop("disabled", true);
            }
            else if (total == Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").removeClass("btn-dark");
                $("#btn_item_expire").addClass("btn-success");
                $("#save_item_btn").prop("disabled", false);
            }
            //#endregion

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

//#region New receive item
function NewReceiveItem() {
    DoLog("<-- New Receive Item :: Start");
    visit = "";
    Patient = "";
    Vital = "";
    Medical = "";
    Order = "";
    Invoice = "";

    $("#tb_item_id").val("");
    $("#tb_qty").val('0');
    $("#tb_item_remark").val("");
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $("#tb_def_qty").val('1');
    $("#tb_rec_qty").dxNumberBox('instance').option('value', "");
    $("#hf_qty_id").val('');
    $("#tb_total_receive").val('');
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    $("#hf_itemunit_id").val("");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#lbl_addon").text("");
    //#region for expire form
    Total_Qty = 0;
    ref_id = "";
    $("#total_qty").val("");
    isReload = false;
    isNewItemRecord = false;
    $("#check_expire").css("display", "none");
    $("#save_item_btn").prop("disabled", false);
    //#endregion
    $("#lookup_item_no").dxAutocomplete('instance').focus();
    DoLog("--> New Receive Item :: End ");
}
//#endregion

//#region Delete Item
/* function Delete_item(receipt_item_id)
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   10/9 /2020
   Description: Delete selected ReceiptItemID record  when Delete Button in ReceiptItemID Edit From  is Clicked
    Parameters : receipt_item_id,user_id and request_id
    Return     : Delete Message 
  */
function Delete_item(receipt_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_item :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceiptItem.asmx/DeleteReceiptItem",
            data: "{ " +
                "'receipt_item_id':'" + receipt_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background2").loading('stop');
                    BindReceiptItem($("#tb_id").val());
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    BindReceiptItem($("#tb_id").val());
                    $("#panel_list_background2").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_item :: End ");
    }
}
//#endregion

/* function  GetDetailData()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   10/9 /2020
   Description: Check Ref No and if have Ref No, Get detail data of this Ref No connect with store issue or MR
  */
function GetDetailData() {
    if ($("#tb_ref_no").val() != "" && $("#tb_ref_no").val() != null) {
        SaveReceipt();
    }
}

//#region Single Search
function do_single_search() {
    DoLog("<-- do_single_search :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetReceiptDetail(data.d.toString().split('~')[1]);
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

//endregion
/* function GoToLog()
   Author1: Systematic
   Author2: Nang Nilar Tun
   Date:   10/9 /2020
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

//#region shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveReceipt();
}

function KeyBoardRefreshEvent() {
    GetReceiptDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion

//#region Load Item Type
Load_ItemGroupType();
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

//#region Load Item Unit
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
                    placeholder: "Choose  Item Unit  Name",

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
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load Item Unit List :: End ");
}
//#endregion

//#region Search Item Panel
var tb_Item_search_text = "";
var generic_name = "";
function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
            if ($("#hf_item_id").val() != null && $("#hf_item_id").val() != "")
                $("#tb_qty").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_item_id").val(data.selectedItem.ItemID);
                $("#hf_generic_name_id").val(data.selectedItem.GenericID);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);

                //#region for expire form
                if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-dark");
                    $("#btn_item_expire").removeClass("btn-success");
                    $("#save_item_btn").prop("disabled", true);
                    ischeck_expire = true;
                }
                else {
                    if (data.selectedItem.isCheckExpire == true && ref_id == "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $("#save_item_btn").prop("disabled", true);
                    }
                    else if (data.selectedItem.isCheckExpire == true && ref_id != "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $("#save_item_btn").prop("disabled", false);
                    }
                    else {
                        $("#check_expire").css("display", "none");
                        $("#save_item_btn").prop("disabled", false);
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


//#region Load_AutoComplete_Item_List
function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                DoLog("<-- Load_AutoComplete_Item_List :: Got Result");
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
    DoLog("<-- Load_AutoComplete_Item_List ::End ");
}
//#endregion

//#region Load_search_item_List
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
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
                console.log("return_data", data.d);
            }
            $("#panel_list_background4").dxLoadPanel("hide");

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search Item :: End ");
}
//#endregion

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [
        {
            dataField: "ItemName",
            caption: "Item(Brand) Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            width: 150
        },
        {
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        //{
        //    dataField: "ItemGroupName",
        //    caption: "Category",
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
                        $("#save_item_btn").prop("disabled", true);
                        ischeck_expire = true;
                    }
                    else {
                        if (data.isCheckExpire == true && ref_id == "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $("#save_item_btn").prop("disabled", true);
                        }
                        else if (data.isCheckExpire == true && ref_id != "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $("#save_item_btn").prop("disabled", false);
                        }
                        else {
                            ischeck_expire = false;
                            $("#check_expire").css("display", "none");
                            $("#save_item_btn").prop("disabled", false);
                        }
                    }
                    //#endregion

                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
                    $('#tb_def_qty').val(1);
                    $('#tb_total_receive').val(0);
                    if (data.AlertNote != null || data.AlertNote != "") {
                        var c = data.AlertNote.toString();
                        var a = c.toString().split(';"')[1];
                        var b = a.split('/b')[0];
                        var d = $.trim(b);
                        d = d.replace(/\s/g, '');
                        d = d.replace(/(\r\n|\n|\r)/gm, "");
                        if (d != "> <" && d != "><") {
                            $('#warning').css('display', 'block');
                            var val = $('#note').html(data.AlertNote);
                        }
                        else {
                            $('#warning').css('display', 'none');
                        }
                    }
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
            "'transactionType':'" + "store_receipt" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] != "Success") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Update_Stock_Balance :: End ");
}
//#endregion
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
//#region  Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Location",
        onEnterKey: function (data) {
            //search_location(); 

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_location_id").val(data.selectedItem.LocationID);
                $("input[id=hf_location_id]").parsley().reset();
                $("#tb_ref_no").focus();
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

function Setup_LocationPopUp() {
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

/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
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
                console.log("return_data", data.d);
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
                if (current_search_location_text_control == "lookup_location") {
                    $("input[id=hf_location_id]").parsley().reset();
                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxAutocomplete("instance").option('value', data.LocationName);
                    $("#tb_ref_no").focus();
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
        placeholder: "Search the Item(Brand) Name",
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
    }).dxAutocomplete("instance");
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

//New Item Group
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
$("#tb_ref_no").keypress(function (event) {
    if (event.keyCode === 13) {
        $('#lookup_ref_type').dxLookup("instance").focus();
    }
});

function ReceiveAllItems() {
    if ($("#chkAllItems").prop("checked") == true) {
        ReceiveAllItemsConfirmation();
    }
}
function ReceiveAllItemsConfirmation() {
    ShowConfirmationMessage("Are you sure you want to receive all selected items?", "ReceiveAllSelectedItems");
}

function ShowConfirmationMessage(message) {
    $('#confirmation_messages').html(message);
    $('#div_confirmations').modal('show');
    $('#btn_confirmation_yess').on("click", function () {
        ReceiveAllSelectedItems();
        $('#div_confirmations').modal('hide');
    });
    $('#btn_confirmation_no').on("click", function () {
        $("#chkAllItems").prop("checked", false);
        $('#div_confirmations').modal('hide');
    });
}


function ReceiveAllSelectedItems() {
    $("#Item_Show_form").loading('start');

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceiptItem.asmx/ReceiveAllItems",
        data: "{ " +
            "'receipt_id':'" + $("#tb_id").val() + "' " +
            ",'request_id':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString() == "Success") {
                UpdateStockBalance($("#tb_id").val());
                BindReceiptItem($("#tb_id").val());
                NewReceiveItem();
                $("#chkAllItems").prop("checked", false);
                $("#Item_Show_form").loading('stop');
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString());
                $("#Item_Show_form").loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
function DoReceiveAllSelectedItems(datas) {
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Order information First ");
    else
        for (var i = 0; i < datas.length; i++) {
            Save_Item(datas[i].ReceiptItemID, datas[i].GenericID, datas[i].ItemID, datas[i].UnitID, datas[i].RefQty, datas[i].RefQty, datas[i].DefaultUnitQty, datas[i].TotalReceiptQty, datas[i].Remark, true);
        }
    ShowSuccessMessage("Saved All.");
}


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
                $("#total_qty").val($("#tb_total_receive").val());
                $("#panel_list_background2").dxLoadPanel("hide");
                BindTable_Expire_SearchList(data.d);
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
            dataField: "InQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            cssClass: 'cls',
            allowEditing: false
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
            ",'Ref_type':'" + "store_receive" + "' " +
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
                $("#save_item_btn").prop("disabled", false);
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
            ",'ref_id':'" + receipt_item_id + "' " +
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

function DeleteAllExpire() {
    DoLog("<-- Delete Expire :: Start");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/DeleteAllExpireIn",
        data: "{ " +
            "'transactionID':'" + receipt_item_id + "' " +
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

var tb_customer_Name;
var tb_customer_Phone;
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
    if (($("#hf_location_id").val() == "" || $("#hf_location_id").val() == null) && isfillLocation == "") {
        ShowErrorBoxMessage("Please fill Location");
        return;
    }
    else if (isfillLocation == "" || $("#hf_location_id").val() == "") {
        ShowErrorBoxMessage("Please Save Receive Form.");
        return;
    }
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.show();
    if ($("#hf_status").val() != "New") {
        $("#saveExpireBtn").prop("disabled", true);
    } else {
        $("#saveExpireBtn").prop("disabled", false);
    }
}
//Clear Value

var ref_id = "";
var isReload = false;
var ischeck_expire = false;
function CheckExpireForm() {
    if (parseFloat($("#hf_qty_id").val()) > parseFloat($("#tb_qty").val())) {
        ShowErrorBoxMessage("Receive qty is greater than ref qty. ");
        return;
    }
    isReload = true;
    if ($("#tb_item_id").val() == "")
        Save_Receive_item();
    ref_id = $("#tb_item_id").val();
    search_expire_from();
    Load_search_expire_List($("#tb_item_id").val());
}

function SaveExpireData() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    var inqty = $("#in_qty").val().toString().split("/")[0];
    var in_qty = inqty.toString().split(',').join('');
    var total = $("#tb_total_receive").val().toString().split(',').join('');
    if (parseFloat(in_qty) < parseFloat(total)) {
        $("#lbl_error").text("Need to fill In Qty.");
        return;
    }
    else if (parseFloat(in_qty) > parseFloat(total)) {
        $("#lbl_error").text("Qty is greater than Receive Qty.");
        return;
    }
    popup_expire_form.hide();
    if ($("#tb_item_id").val() != "")
        Save_Receive_item();
    NewReceiveItem();

}

function search_expire_from_clear_value() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.hide();
    isReload = false;
    if (isNewItemRecord == true) {
        DeleteAllExpire(ref_id);
        Delete_item(ref_id);
    }
}

function Add() {
    var detailGrid = $("#gridContainer_expireSearch").dxDataGrid("instance");
    detailGrid.addRow();
}

function CheckTotal() {
    var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
        $("#check_expire").css("display", "block");
        $("#btn_item_expire").addClass("btn-dark");
        $("#btn_item_expire").removeClass("btn-success");
        $("#save_item_btn").prop("disabled", true);
    }
    else if (newtotal == total && ischeck_expire == true && $("#hf_status").val() == "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#save_item_btn").prop("disabled", false);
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
            ",'refType':'" + "StoreReceipt" + "' " +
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

function BindTable_ExpireData(data) {
    Build_ColumnHeader_expireData();
    var dt = new Date();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_expire_data").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: false,
        showRowLines: true,
        //height: GetHeightOfWindow(),
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "ExpireInID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Store Receive Expire Data List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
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
        columnChooser: {
            enabled: true,
            mode: "select"
        },


        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: true
        },
        editing: {
            mode: 'row'
        },
        summary: {
            totalItems: [
                {
                    column: "ExpireDate",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                //GoReceiptDetail(data.ExpireInID);
                //dataGrid.clearSelection();
            }
        },
    }).dxDataGrid("instance");

}

/*Build Column Show the Receipt Data */
var Columns = [];
function Build_ColumnHeader_expireData() {
    Columns = [
        {
            dataField: "ExpireDate",
            caption: "Expire Date",
            dataType: "datetime",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Item (Brand)Name",
            cssClass: 'cls'
        },
        {
            dataField: "InQty",
            caption: "Qty",
            cssClass: 'cls',
            dataType: 'number',
            format: '#,##0'
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "asc"
        },
        
    ];
}

function Load_ExpireData_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreReceipt.asmx/GetAllReceiptExpireDataJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'receipt_id':'" + $("#tb_id").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.indexOf("Error") != -1) {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                else {
                    BindTable_ExpireData(data.d);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

//End Region