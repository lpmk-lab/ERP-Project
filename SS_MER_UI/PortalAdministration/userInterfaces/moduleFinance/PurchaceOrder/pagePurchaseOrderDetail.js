//#region Module Description
/*
  *Module Name         : Purchase Order Form
  *Date of creation    :
  *Author              :

  *Summary of module
  

  *Functions in module
    <!--  Functions for Purchase Order Date --!>
    1.delcDxForMRDate()

    <!--  Functions for Status --!>
    2.delcDxForStatus()

    <!--  Functions for Station --!>
    3.delcDxForStation()
    4.loadStationList()
    5.searchStationPopup()
    6.clearSelectedStationValue()
    7.newRequestStation()

    <!--  Functions for  Approved By and Super Approved By --!>
    8.delcDxForApprovedBy()
    9.delcDxForSuperApprovedBy()
    10.loadUserListForApprovedAndSuperApproved()
    11.loadApprovedByList(result)
    12.loadSuperApprovedByList(result)

    <!--  Functions for Purchase Order Form --!>
    13.delcDxAndEventsForMR()
    14.loadNewMRForm()
    15.getMaterialRequest(id)
    16.saveRecordValidationMRForm()
    17.saveMaterialRequest()
    18.deleteMRRecordComfirmation()
    19. deleteMaterialRequest()
    20.goToLog()
    21.closeURL()
    22. doSingleSearch()

    <!--  Functions for  update stock balance --!>
    23.updateStockRequestBalance(mr_id)

    <!--  Functions for Item --!>
    24.delcDxForItem()
    25.searchItemPopup()
    26.clearSelectedItem()
    27.loadItemList()
    28.newRequestItem()

    <!--  Functions for Generic  --!>
    29.delcDxForItemGeneric()
    30.loadGenericList()
    31.searchItemGenericPopup()
    32.newRequestGeneric()
    33.clearSelectedGeneric()

    <!--  Functions for Item Unit  --!>
    34.delcDxForItemUnit()
    35.loadItemUnitListByItemID(itemID)
    36.loadItemUnitListByItemUOMCombines(uom_Combine_IDs, uom_Combine_Lables, default_UOM_ID)
    
    <!--  Functions for Purchase Order Item  --!>
    37.delcDxAndEventForMRItem()
    38.loadMRItemListByMRId(mr_id)
    39.getMRItemsDetail(id)
    40.saveRecordValidationMRItemForm()
    41.saveMRItem()
    42.deleteMRItemConfirmation()
    43.deleteMRItem()
    44.loadNewMRItemForm()

    <!--  Common Function  --!>
    45.convertDateTime(sdate)

    <!--  Functions for key shortcut  --!>
    46.KeyBoardSaveEvent()
    47.KeyBoardRefreshEvent()
    48.KeyBoardNewEvent()


  *History of modification
   1. Date  : 27 / Dec / 2021
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion 
var global_ttl_cost = 0;

var isSaveEvtDisable = false;
var CurrentSearchPopupControl = '';

/* Variables for Purchase Order Date*/
var PO_DxDateBox = "";
var PO_Date = convertDateTime(new Date());
var $poDateBox = $("#dtp_po_on");
var date = new Date();

/* Variables for Purchase Order Date*/
var Due_DxDateBox = "";
var Due_Date = convertDateTime(new Date());
var $dueDateBox = $("#dtp_due_date");
var duedate = new Date();


/* Variables for Credit Due Date*/
var Credit_DxDateBox = "";
var Credit_Date = convertDateTime(new Date());
var $creditDateBox = $("#dtp_credit_on");

/* Variables for Status*/
var Status_DxLookup = "";
var $statusLookup = $("#lookup_status");
var $statusID = $('#hf_status');

/* Variables for Type*/
var Type_DxLookup = "";
var $typeLookup = $("#lookup_type");
var $typeID = $('#hf_type');

/* Variables for Payment Status*/
var PaymentStatus_DxLookup = "";
var $paymentStatusLookup = $("#lookup_payment_status");
var $paymentStatusID = $('#hf_payment_status');

/* Variables for Currency*/
var Currency_DxLookup = "";
var $currencyLookup = $("#lookup_currency");
var $currencyID = $('#hf_currency_id');

/* Variables for Item Currency*/
var CurrencyItem_DxLookup = "";
var $currencyItemLookup = $("#lookup_currency_item");
var $currencyItemID = $('#hf_currency_item_id');

/* Variables for Supplier*/
var Supplier_DxLookup = "";
var $supplierLookup = $("#lookup_supplier");
var $supplierID = $('#hf_supplier_id');
var supplierData;

/* Variables for Approved By*/
var ApprovedBy_DxLookup = "";
var $approvedByLookup = $("#lookup_approvedby");
var $approvedByID = $('#hf_approvedby_id');
var approvedByData;

/* Variables for Purchase Order*/
var $poID = $("#tb_id");
var $poNo = $("#tb_no");
var $totalItemCost = $("#tb_total_item_cost");
var $internalNo = $("#tb_internal_no");
var $other1Title = $("#tb_other1_title");
var $other1AmountNumberBox = $("#tb_other1_amount");
var $other1Amount = $('#hf_other1_amount');
var $other2Title = $("#tb_other2_title");
var $other2AmountNumberBox = $("#tb_other2_amount");
var $other2Amount = $('#hf_other2_amount');
var $totalCost = $("#tb_total_cost");

var $commercialTaxPercentNumberBox = $("#tb_commercial_tax_percent");
var $commercialTaxPercent = $("#hf_commercial_tax_percent");
var $commercialTax = $("#hf_commercial_tax");
var $commercialTaxNumberBox = $("#tb_commercial_tax");

var $totalDiscountPercentNumberBox = $("#tb_total_discount_percent");
var $totalDiscountPercent = $("#hf_total_discount_percent");
var $totalDiscount = $("#hf_total_discount");
var $totalDiscountNumberBox = $("#tb_total_discount");

var $poBalance = $("#tb_balance");
var $voucherAmountNumberBox = $("#tb_voucher_amount");
var $voucherAmount = $("#hf_voucher_amount");
var $creditAmount = $("#tb_credit_amount");
var $poRemark = $("#tb_remark");
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $poForm = $('#PO_Form_detail');
var $poFormPanel = $("#PO_Form_Panel");
var $savePOBtn = $("#savePO_Btn");
var $newPOBtn = $("#newPO_Btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deletePOBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");
var $poNumber = $("#tb_ponumber");
var $bredcrud = $("#tb_ponumber_bredcrud");
var $print = $("#Print_voucher");

/* Variables for Item */
var Item_DxPopup = "";
var Item_DxAutoComplete = "";
var Item_DataGrid = "";
var $itemID = $("#hf_item_id");
var $itemAutoComplete = $("#lookup_item_no");
var $itemPopup = $("#popup_item_search");
var $itemPanel = $("#item_list_panel");
var $itemDataGrid = $("#gridContainer_ItemSearch");


/* Variables for Item Generic */
var Generic_DxPopup = "";
var Generic_DxDataGrid = "";
var Generic_DxAutoComplete = "";
var $genericID = $("#hf_generic_name_id");
var $genericAutoComplete = $('#lookup_generic_name');
var $genericPopup = $("#popup_item_generic_search");
var $genericDataGrid = $("#gridContainer_itemgenericSearch");
var $genericPanel = $("#generic_panel_list");

/* Variables for Item Unit */
var ItemUnit_DxLookup = "";
var $itemUnitLookup = $("#lookup_itemunit");
var $itemUnitID = $("#hf_itemunit_id");

/* Variables for Purchase Order Item*/
var Qty_DxNumberBox = "";
var $poQtyNumberBox = $('#tb_qty');
var FOC_DxNumberBox = "";
var $focQtyNumberBox = $('#tb_foc');
var Price_DxNumberBox = "";
var $priceNumberBox = $('#tb_price');
var Disc_DxNumberBox = "";
var $discNumberBox = $('#tb_discount');
var DiscPercent_DxNumberBox = "";
var $discPercentNumberBox = $('#tb_discount_percent');
var $poQty = $('#hf_qty_id');
var $focQty = $('#hf_foc_id');
var $defaultQty = $('#tb_def_qty');
var $totalQty = $('#tb_total_qty');
var $price = $('#hf_price_id');
var $totalCostItem = $('#tb_total_cost_item');
var $itemgroupID = $('#hf_itemgrouptype');
var $discount = $('#hf_discount');
var $discountPercent = $('#hf_discount_percent');
var $balanceItem = $('#tb_balance_item');
var $finalPrice = $('#tb_final_price');
var $savePOItemBtn = $("#btn_item_save");
var $newPOItemBtn = $("#btn_item_new");
var $deletePOItemBtn = $("#btn_item_delete");
var POItem_DxDataGrid = "";
var $poItemDataGrid = $("#gv_item");
var $poItemPanel = $("#PO_Item_Panal");
var $poItemID = $("#tb_item_id");
var $poItemRemark = $("#tb_remark2");
var $poItemRecordInfo = $("#lbl_addon");
var $poItemForm = $("#POItem_form");
var $poItemBtns = $("#poItem_Btns");
var isReload = true;

$(function () {
    $('title').html(get_current_organization_title() + "Purchase Order Detail");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_po').addClass('active-link');
    AutoScrollToGroupMenu('menu_po');

    $itemgroupID.val("Pharmacy");
    checkedSinglePage();

    delcDxForPODate();
    delcDxForDueDate();
    delcDxForCreditDate();
    delcDxForStatus();
    delcDxForType();
    delcDxForApprovedBy();
    delcDxForPaymentStatus();
    delcDxForCurrency();
    delcDxForCurrencyItem();
    delcDxForSupplier();
    delcDxAndEventsForPO();
    loadCurrencyList();
    loadSupplierList();
    delcDxNumberbox();
    loadUserListForApprovedBy();
    lookup_customer();
    Setup_Customer_PopUp();
    delcDxForItem();
    delcDxForItemGeneric();
    delcDxForItemUnit();
    delcDxAndEventForPOItem();
    loadItemList();
    loadGenericList();

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getPurchaseOrder(GetURLData('id'));
        loadPOItemListByPOId(GetURLData('id'));
    }
    else {
        $statusID.val("New");
        //$typeID.val("Purchase Order");

        Status_DxLookup.option('value', 'New');
        //Type_DxLookup.option('value', 'Purchase Order');
        $paymentStatusID.val("Credit Voucher");
        PaymentStatus_DxLookup.option('value', 'Credit Voucher');
        loadNewPOForm();
    }
});

//#region Functions for Purchase Order

//#region Functions for Purchase Order Date

/* Description : Declaration dev express function for Purchase Order(PO) date */
function delcDxForPODate() {
    PO_DxDateBox = $poDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        max: date.setHours(date.getHours() + 1),
        onValueChanged: function (data) {
            PO_Date = convertDateTime(PO_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

function delcDxForDueDate() {
    Due_DxDateBox = $dueDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        //max: date.setHours(date.getHours() + 1),
        onValueChanged: function (data) {
            Due_Date = convertDateTime(Due_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}
//#endregion

//#region Functions for Purchase Credit Date
/* Description : Declaration dev express function for Credit Due date */
function delcDxForCreditDate() {
    Credit_DxDateBox = $creditDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            Credit_Date = convertDateTime(Credit_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

//#endregion

//#region Functions for Status

/* Description : Declaration dev express functions for Status */
function delcDxForStatus() {
    var status_data = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
    },
    {
        "StatusID": "Cancel",
        "StatusName": "Cancelled"
    }
    ];
    Status_DxLookup = $statusLookup.dxLookup({
        items: status_data,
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
                $statusID.val("New");
            }
            else {
                $statusID.val(e.value);
            }

            if ($('#hf_status').val() != "New") {
                $('#hf_approvedby_id').attr('required', '');
                $('#approve_by_validation_symbol').show();
            }
            else {
                $('#hf_approvedby_id').removeAttr('required');
                $('#approve_by_validation_symbol').hide();
            }
        }
    }).dxLookup('instance');
}

//#endregion

/* Description : Declaration dev express functions for Type */
function delcDxForType() {
    var type_data = [{
        "TypeID": "Sale Order",
        "TypeName": "Sale Order"
    },
    {
        "TypeID": "Purchase Order",
        "TypeName": "Purchase Order"
    }
    ];
    Type_DxLookup = $typeLookup.dxLookup({
        items: type_data,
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
        placeholder: "Select Type",
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $typeID.val("Purchase Order");
            }
            else {
                $typeID.val(e.value);
                if (e.value == "Sale Order") {
                    $("#hf_supplier_id").removeAttr('required');
                    $("#hf_customer_id").attr("required", "");
                    $("#fg_supplier").css("display", "none");
                    $("#fg_customer").css("display", "block");
                } else {
                    //$("#hf_customer_id").removeAttr('required');
                    $("#hf_supplier_id").attr("required", "");
                    //$("#fg_customer").css("display", "none");
                    $("#fg_supplier").css("display", "block");
                }
            }
        }
    }).dxLookup('instance');
}

//#endregion

//#region Functions for Payment Status

/* Description : Declaration dev express functions for Payment Status */
function delcDxForPaymentStatus() {
    var status_data = [{
        "StatusID": "Credit Voucher",
        "StatusName": "Credit Voucher"
    },
    {
        "StatusID": "Cash Voucher",
        "StatusName": "Cash Voucher"
    }
    ];
    PaymentStatus_DxLookup = $paymentStatusLookup.dxLookup({
        items: status_data,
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
                $paymentStatusID.val("Credit Voucher");
            }
            else {
                $paymentStatusID.val(e.value);
            }
        }
    }).dxLookup('instance');
}

//#endregion

//#region Functions for Currency

/* Description : Declaration dev express functions for Currency */
function delcDxForCurrency() {
    Currency_DxLookup = $currencyLookup.dxLookup({
        items: null,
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
                $currencyID.val("");
            }
            else {
                $currencyID.val(e.value);
                Currency_DxLookup.option('value', e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Declaration dev express functions for Currency Item */
function delcDxForCurrencyItem() {
    CurrencyItem_DxLookup = $currencyItemLookup.dxLookup({
        items: null,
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
                $currencyItemID.val("");
            }
            else {
                $currencyItemID.val(e.value);
                CurrencyItem_DxLookup.option('value', e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Getting Currency list */
function loadCurrencyList() {
    DoLog("<-- Load Currency list :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/GetAllCurrencyExchangeJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                loadCurrency(data.d);
                loadCurrencyItem(data.d);
            }
            DoLog("<-- Load Currency list :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Binding data to the Currency by lookup */
function loadCurrency(result) {
    Currency_DxLookup.option('items', JSON.parse(result));
    if ($currencyID.val() != null || $currencyID.val() != "") {
        Currency_DxLookup.option('value', $currencyID.val());
    }
}
/* Description : Binding data to the Currency Item by lookup */
function loadCurrencyItem(result) {
    CurrencyItem_DxLookup.option('items', JSON.parse(result));
    if ($currencyItemID.val() != null || $currencyItemID.val() != "") {
        CurrencyItem_DxLookup.option('value', $currencyItemID.val());
    }
}

//#endregion

//#region Functions for Approved By and Super Approved By
/* Description : Declaration dev express functions for Approved By */
function delcDxForApprovedBy() {
    ApprovedBy_DxLookup = $approvedByLookup.dxLookup({
        items: approvedByData,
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
                $approvedByID.val("");
            }
            else {
                $approvedByID.val(e.value);
            }
            $("input[id=hf_approvedby_id]").parsley().reset();
        }
    }).dxLookup("instance");

}
//#endregion

/* Description : Getting user list for apprved by and super approved by */
function loadUserListForApprovedBy() {
    DoLog("<-- Load user list for approved by and super approved by :: Start");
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
                approvedByData = JSON.parse(data.d);
                delcDxForApprovedBy();
            }

            DoLog("<-- Load user list for approved by and super approved by :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Binding data to the approve by lookup */
//function loadApprovedByList(result) {
//    ApprovedBy_DxLookup.option('items', JSON.parse(result));
//    if ($approvedByID.val() != null || $approvedByID.val() != "") {
//        ApprovedBy_DxLookup.option('value', $approvedByID.val());
//    }
//}

//#region Functions for Supplier

/* Description : Declaration dev express functions for Supplier */
function delcDxForSupplier() {
    Supplier_DxLookup = $supplierLookup.dxSelectBox({
        dataSource: supplierData,
        showClearButton: true,
        searchEnabled: true,
        searchExpr: "SupplierName",
        searchMode: "contains",
        showCancelButton: false,
        acceptCustomValue: false,
        valueExpr: "SupplierID",
        displayExpr: "SupplierName",
        placeholder: "Please Select Supplier",

        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $supplierID.val("");
            }
            else {
                $supplierID.val(e.value);
            }

            $("input[id=hf_supplier_id]").parsley().reset();
        }, onEnterKey: function (e) {
            var instance = e.component;

            var value = (instance.option("text") || "")
                .trim()
                .toLowerCase();

            var items = instance.option("dataSource");

            // Get supplier data
            var supplier = supplierData.find(x =>
                x.SupplierName.trim().toLowerCase() === value
            );

            if (supplier) {

                instance.option("value", supplier.SupplierID);

                $supplierID.val(supplier.SupplierID);

                // Add your supplier-related actions here
                // Example:
                // GetSupplierBalance(supplier.SupplierID);

            } else {
                DevExpress.ui.notify(
                    "Supplier not found",
                    "warning",
                    2000
                );
            }
        }

    }).dxSelectBox("instance");
}
/* Description : Getting Supplier list */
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

/* Description : Binding data to the Supplier by lookup */
//function loadSupplier(result) {
//    Supplier_DxLookup.option('items', JSON.parse(result));
//    if ($supplierID.val() != null || $supplierID.val() != "") {
//        Supplier_DxLookup.option('value', $supplierID.val());
//    }
//}


//#endregion

//#region Functions for Purchase Order Form

/* Description : Declaration dev express functions for Purchase Order Form */
function delcDxAndEventsForPO() {

    $savePOBtn.on('click', function () {
        savePurchaseOrder(false);
    });
    $newPOBtn.on('click', loadNewPOForm);
    $closeURLBtn.on('click', closeURL);
    $deletePOBtn.on('click', deletePORecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new Purchase Order(PO) Form */
function loadNewPOForm() {
    Pace.start();
    $('.parsley-errors-list').hide();
    isSaveEvtDisable = false;
    $totalItemCost.focus();
    loadNewPOItemForm();
    $poID.val("");
    $poNo.val("");
    $internalNo.val("");
    $approvedByID.val("");
    ApprovedBy_DxLookup.option('value', '');
    $other1Title.val("");
    $other1Amount.val("0");
    Other1_DxNumberBox.option('value', "0");
    $other2Title.val("");
    $other2Amount.val("0");
    Other2_DxNumberBox.option('value', "0");

    $print.attr('disabled', 'disabled');

    $commercialTaxPercent.val(0);
    ComPercent_DxNumberBox.option('value', 0);
    $commercialTax.val(0);
    Com_DxNumberBox.option('value',0);

    $totalDiscount.val(0);
    TotalDiscount_DxNumberBox.option('value', 0);
    $totalDiscountPercent.val(0);
    TotalDiscountPercent_DxNumberBox.option('value', 0);

    $voucherAmount.val("0");
    VoucherPay_DxNumberBox.option('value', "0");
    $creditAmount.val("");
    $poRemark.val("");
    $currencyID.val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    Currency_DxLookup.option('value', 'b2162f4c-1b0b-4f94-aef9-51bf95057e22');
    $totalItemCost.val("0");
    $totalCost.val("0");
    $poBalance.val("0");
    $('#lookup_customer').dxTextBox("instance").option('value', "");
    $("#hf_customer_id").val("");
    $poDateBox.dxDateBox({
        value: new Date()
    });
    $creditDateBox.dxDateBox({
        value: new Date()
    });

    $statusID.val("New");
    $typeID.val("Purchase Order");

    var status_data = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
    },
    {
        "StatusID": "Cancel",
        "StatusName": "Cancelled"
    }
    ];

    Status_DxLookup.option('items', status_data);
    Status_DxLookup.option('value', 'New');
    Type_DxLookup.option('value', 'Purchase Order');

    $paymentStatusID.val("Credit Voucher");
    PaymentStatus_DxLookup.option('value', 'Credit Voucher');
    $supplierID.val("");
    Supplier_DxLookup.option('value', '');

    $recordCreatedInfo.text("");
    $recordModifiedInfo.text("");
    CheckPOStatus();
    POItem_DxDataGrid.option('dataSource', null);
    $("#gv_item").find(".modal-title").html("Item");
    $('#hf_approvedby_id').removeAttr('required');
    $('#approve_by_validation_symbol').hide();
    $('#tb_internal_no').focus();
    $("input[id=hf_approvedby_id]").parsley().reset();
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }
    window.history.replaceState({}, document.title, "purchase_order");
}

/* Description : Getting detail information of selected Purchase Order ID
 * Parameter   : id (Purchase Order ID)
 * Return      : Json object of selected Purchase Order Record */
function getPurchaseOrder(id) {
    DoLog("<--Get Purchase Order Info :: Start");
    $poFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/GetPO",
        data: JSON.stringify({
            po_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $poID.val(data.d["POID"]);
                $poNo.val(data.d["PONo"]);
                $poNumber.html(data.d["PONo"]);
                $bredcrud.css("display", "block");

                $totalItemCost.val(NumberWithCommas(data.d["TotalItemCost"]));
                global_ttl_cost = data.d["TotalItemCost"];
                $internalNo.val(data.d["InternalPONo"]);
                $other1Title.val(data.d["Other1Title"]);
                $other1Amount.val(data.d["Other1Amount"]);
                Other1_DxNumberBox.option('value', data.d["Other1Amount"]);
                $other2Title.val(data.d["Other2Title"]);
                $other2Amount.val(data.d["Other2Amount"]);
                Other2_DxNumberBox.option('value', data.d["Other2Amount"]);

                

                $commercialTaxPercent.val(data.d["CommercialTaxPercent"]);
                ComPercent_DxNumberBox.option('value', data.d["CommercialTaxPercent"]);
                $commercialTax.val(data.d["CommercialTax"]);
                Com_DxNumberBox.option('value', data.d["CommercialTax"]);

                $totalDiscountPercent.val(data.d["TotalDiscountPercent"]);
                TotalDiscountPercent_DxNumberBox.option('value', data.d["TotalDiscountPercent"]);
                $totalDiscount.val(data.d["TotalDiscount"]);
                TotalDiscount_DxNumberBox.option('value', data.d["TotalDiscount"]);

                let totalCost = parseFloat(data.d["TotalCost"]) || 0;
                let creditAmount = parseFloat(data.d["CreditPaidAmount"]) || 0;
                let voucherAmount = parseFloat(data.d["VoucherPayAmount"]) || 0;

                $totalCost.val(NumberWithCommas(totalCost));
                $creditAmount.val(creditAmount);
                $voucherAmount.val(voucherAmount);

                let balance = totalCost - (creditAmount + voucherAmount);
                $poBalance.val(NumberWithCommas(balance));

                VoucherPay_DxNumberBox.option('value', data.d["VoucherPayAmount"]);

                $poRemark.val(data.d["Remark"]);
                $approvedByID.val(data.d["ApprovedBy"]);
                ApprovedBy_DxLookup.option('value', data.d["ApprovedBy"]);

                var po_date = new Date(JsonDateToFormat(data.d["PODate"]));
                if (data.d["PODate"] == null) {
                    $poDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $poDateBox.dxDateBox({
                        value: po_date
                    });
                }

                var due_date = new Date(JsonDateToFormat(data.d["DueDate"]));
                if (data.d["DueDate"] == null) {
                    $dueDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $dueDateBox.dxDateBox({
                        value: due_date
                    });
                }

                var credit_date = new Date(JsonDateToFormat(data.d["CreditDueDate"]));
                if (data.d["CreditDueDate"] == null) {
                    $creditDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $creditDateBox.dxDateBox({
                        value: credit_date
                    });
                }
                if (data.d["Status"] == "Partially Received" || data.d["Status"] == "Fully Received") {
                    var status_data = [{
                        "StatusID": "New",
                        "StatusName": "New"
                    },
                    {
                        "StatusID": "Completed",
                        "StatusName": "Completed"
                    },
                    {
                        "StatusID": "Partially Received",
                        "StatusName": "Partially Received"
                    },
                    {
                        "StatusID": "Fully Received",
                        "StatusName": "Fully Received"
                    },
                    {
                        "StatusID": "Cancel",
                        "StatusName": "Cancelled"
                    }
                    ];

                    Status_DxLookup.option('items', status_data);
                }
                $statusID.val(data.d["Status"]);
                $typeID.val(data.d["Type"]);

                Status_DxLookup.option('value', data.d["Status"]);
                Type_DxLookup.option('value', data.d["Type"]);
                $("#hf_customer_id").val(data.d["CustomerID"]);
                $('#lookup_customer').dxTextBox("instance").option('value', data.d["CustomerName"]);
                $paymentStatusID.val(data.d["PaymentStatus"]);
                PaymentStatus_DxLookup.option('value', data.d["PaymentStatus"]);
                $currencyID.val(data.d["Currency"]);
                Currency_DxLookup.option('value', data.d["Currency"]);
                $supplierID.val(data.d["SupplierID"]);
                Supplier_DxLookup.option('value', data.d["SupplierID"]);
                //loadNewPOItemForm();
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                $("ul.parsley-errors-list").css("display", "none");
                CheckPOStatus();
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
                ShowSuccessMessage("Loaded.");

            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $poFormPanel.loading('stop');
            DoLog("<--Get Purchase Order Info :: End");
        },
        error: function (xhr, msg) {
            $poFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Purchase Order Form
 * Return      : Return saving result string , Purchase Order ID and No. */
function saveRecordValidationPOForm() {
    //var parsleyForm = $poForm.parsley();
    //parsleyForm.validate();
    //if (!parsleyForm.isValid()) {
    //    $('.parsley-errors-list').show();
    //    return false;
    //}
    //else {
    //    return true;
    //}
    var parsleyForm = $poForm.parsley();
    parsleyForm.validate();
    if ($supplierID.val() == "" || $supplierID.val() == null) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function savePurchaseOrder(isPOItemSave) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Purchase Order Form :: Start");
        if (saveRecordValidationPOForm() == false)
            return;
        if ($statusID.val() == "Completed" && $paymentStatusID.val() == "Cash Voucher" && parseInt($voucherAmount.val()) < parseInt($totalCost.val().replace(',', ''))) {
            ShowErrorBoxMessage("Paid can't be lower than Total Cost while Status is Completed.");
            return;
        }
        if ($statusID.val() == "Completed" &&  $totalItemCost.val() == 0) {
            ShowErrorBoxMessage("Do not mark the status as Completed if the item is not available.");
            return;
        }
        $poFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/SavePO",
            data: JSON.stringify({
                po_id: $poID.val(),
                po_date: PO_Date,
                CreditDueDate: Credit_Date,
                DueDate: Due_Date,
                supplier_id: $supplierID.val(),
                InternalPONo: $internalNo.val(),
                Status: $statusID.val(),
                Type: $typeID.val(),
                TotalItemCost: $totalItemCost.val(),
                Other1Title: $other1Title.val(),
                Other1Amount: $other1Amount.val(),
                Other2Title: $other2Title.val(),
                Other2Amount: $other2Amount.val(),
                Currency: $currencyID.val(),
                TotalCost: $totalCost.val(),
                CommercialTaxPercent: $commercialTaxPercent.val(),
                CommercialTax: $commercialTax.val(),
                TotalDiscountPercent: $totalDiscountPercent.val(),
                TotalDiscount: $totalDiscount.val(),
                VoucherPayAmount: $voucherAmount.val(),
                CreditPaidAmount: $creditAmount.val(),
                Balance: $poBalance.val(),
                PaymentStatus: $paymentStatusID.val(),
                remark: $poRemark.val(),
                approve_by: $approvedByID.val(),
                customer_id: $("#hf_customer_id").val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            asyn: false,
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    //UpdateStockBalance($("#tb_id").val());
                    //updateStockRequestBalance($mrID.val());
                    $poID.val(data.d.toString().split('~')[1]);
                    $poNo.val(data.d.toString().split('~')[2]);
                    $poNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");
                    getPurchaseOrder(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("ul.parsley-errors-list").css("display", "none");
                    $("#lookup_item_no").dxAutocomplete("instance").focus();

                    if (isPOItemSave) {
                        savePOItemToDb();
                    }
                   
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                CheckPOStatus();
                $poFormPanel.loading('stop');
                DoLog("<-- Save Purchase Order Form :: End");
            },
            error: function (xhr, msg) {
                $poFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

/* Description : Deleting data of selected Purchase Order 
 * Return      : Return deleting result string */
function deletePORecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deletePurchaseOrder");
}
function deletePurchaseOrder() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Purchase Order Record :: Start");
        $poFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/DeletePO",
            data: JSON.stringify({
                po_id: $poID.val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewPOForm();
                    //updateStockRequestBalance($mrID.val());
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $poFormPanel.loading('stop');
                DoLog("<-- Delete Purchase Order Record :: End");
            },
            error: function (xhr, msg) {
                $poFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

/* Description : Viewing changing log of selected Purchase Order Record  */
function goToLog() {
    if ($poID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $poID.val(), '_blank');
    }
}

function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Purchase Order first.");
    }
    else
        window.open('report_po_voucher?id=' + $('#tb_id').val());
   
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/purchase_orders');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Purchase Order of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/do_single_search",
            data: JSON.stringify({
                search_text: $searchSingleInput.val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    getPurchaseOrder(data.d.toString().split('~')[1]);
                    ShowSuccessMessage("Found.");
                }
                else {
                    ShowErrorMessage(data.d.toString().split('~')[1]);
                }
                DoLog("<-- Search single record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });


    }
}

//#endregion

//#endregion

//#region Functions for Purchase Order Item

//#region Functions for Item

/* Description : Declaration dev express for Item */
function delcDxForItem() {
    Item_DxAutoComplete = $itemAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
            var currentValue = data.component.option("value");

            // If an item ID is already set, just focus quantity
       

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

                               

                            

                                // 6. Focus Quantity box after auto-populating
                                $("#tb_qty").dxNumberBox("instance").focus();
                                $("#tb_qty").dxNumberBox("instance").element().find("input").select();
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
            if ((data.value == null || data.value == "") && isReload == true) {
                $("#lookup_itemunit").dxLookup("instance").option("items", "");
                $("#lookup_itemunit").dxLookup("instance").option("value", "");
                $poQty.val("0");
                Qty_DxNumberBox.option('value', "0");
                $focQty.val("0");
                FOC_DxNumberBox.option('value', "");
                $price.val("");
                Price_DxNumberBox.option('value', "");
                $defaultQty.val('1');
                $totalQty.val("");
                $totalCostItem.val("");
                $discount.val("0");
                Disc_DxNumberBox.option('value', "0");
                $discountPercent.val("0");
                DiscPercent_DxNumberBox.option('value', "0");
                $balanceItem.val("");
                $finalPrice.val("");
                $poItemRemark.val("");
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $itemID.val(data.selectedItem.ItemID);

                $genericID.val(data.selectedItem.GenericID);
                Generic_DxAutoComplete.option('value', data.selectedItem.GenericName);

                loadItemUnitListByItemID(data.selectedItem.ItemID);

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
                    searchItemPopup();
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
                    newRequestItem();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");


    Item_DxPopup = $itemPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    $itemPanel.dxLoadPanel({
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

    var columnHeaderItems = [

        {
            dataField: "ItemNo",
            caption: "Item No(Brand)",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Item Name(Brand)",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            //allowHeaderFiltering: true,
            visible: false
        },
       
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];
    Item_DataGrid = $itemDataGrid.dxDataGrid({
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
            visible: true,
            placeholder: "Search Item...",
            highlightSearchText: false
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
                            newRequestItem();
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
                            clearSelectedItem();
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
                            loadItemList();
                        }
                    }
                }
            );
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },

        columns: columnHeaderItems,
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
                if (CurrentSearchPopupControl == "lookup_item_no") {
                    Item_DxPopup.hide();
                }

                $itemID.val(data.ItemID);
                Item_DxAutoComplete.option('value', data.ItemName);

                $genericID.val(data.GenericID);
                Generic_DxAutoComplete.option('value', data.GenericName);
                $("input[id=hf_item_id]").parsley().reset();
                loadItemUnitListByItemID(data.ItemID);
                $poQty.val("0");
                Qty_DxNumberBox.option('value', "0");
                $focQty.val("0");
                FOC_DxNumberBox.option('value', "");
                $price.val("");
                Price_DxNumberBox.option('value', "");
                $defaultQty.val('1');
                $totalQty.val("");
                $totalCostItem.val("");
                $discount.val("0");
                Disc_DxNumberBox.option('value', "0");
                $discountPercent.val("0");
                DiscPercent_DxNumberBox.option('value', "0");
                $balanceItem.val("");
                $finalPrice.val("");
                $poItemRemark.val("");
                Item_DataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $genericPanel.dxLoadPanel({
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
}

/* Description : Showing item popup form when click search icon in the item text box */
function searchItemPopup() {
    CurrentSearchPopupControl = "lookup_item_no";
    $itemgroupID.val("Pharmacy");
    Item_DxPopup.show();
}

/* Description : Clear selected ID and name of item and close popup form of item */
function clearSelectedItem() {
    if (CurrentSearchPopupControl == "lookup_item_no") {
        $itemID.val("");
        Item_DxAutoComplete.option('value', "");
    }

    Item_DxPopup.hide();
}

/* Description : Getting item list
   Return      : Json object string of item list */
function loadItemList() {
    DoLog("<-- Load Item List:: Start");
    $itemPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            search_text: "",
            item_group_type: $itemgroupID.val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Item_DataGrid.option('dataSource', JSON.parse(data.d));
                Item_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'ItemNameAndItemNo'
                });


            }
            $itemPanel.dxLoadPanel("hide");
            DoLog("<-- Load Item List:: End");
        },
        error: function (xhr, msg) {
            $itemPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

/* Description : Requesting new item record */
function newRequestItem() {
    GotoPageNewTab("portal/item");
}

//#endregion

//#region Functions for  Generic

/* Description : Declaration dev express for Generic*/
function delcDxForItemGeneric() {
    Generic_DxAutoComplete = $genericAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Grouping",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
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
                    searchItemGenericPopup();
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
                    newRequestGeneric();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");

    Generic_DxPopup = $genericPopup.dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Grouping",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    var colunmHeaderGeneric = [
        {
            dataField: "GenericName",
            caption: "Grouping",
            visible: false,
            cssClass: 'cls'
            //allowHeaderFiltering: true,

        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];
    Generic_DxDataGrid = $genericDataGrid.dxDataGrid({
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
                summaryType: "count"
            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        searchPanel: {
            visible: true,
            placeholder: "Type here to search",
            highlightSearchText: false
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
                            newRequestGeneric();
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
                            return '<button type="button" class="btn btn-danger btn-block btnAvsearch">Clear<i class="ion-close"></i></button>';
                        },
                        onClick: function () {
                            clearSelectedGeneric();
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
                            loadGenericList();
                        }
                    }
                });
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: colunmHeaderGeneric,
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
                Generic_DxPopup.hide();
                if (CurrentSearchPopupControl == "lookup_generic_name") {
                    $genericID.val(data.GenericID);
                    Generic_DxAutoComplete.option('value', data.GenericName);
                }
                Generic_DxDataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

/* Description : Getting item generic list
   Return      : Json object string of generic list */
function loadGenericList() {
    DoLog("<-- Load item generic list :: Start");
    $genericPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SearchGenericDetailJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Generic_DxDataGrid.option('dataSource', JSON.parse(data.d));
                Generic_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'GenericName'
                });

            }
            $genericPanel.dxLoadPanel("hide");
            DoLog("<-- Load item generic list :: End");
        },
        error: function (xhr, msg) {
            $genericPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Showing generic popup form when click search icon in the generic text box */
function searchItemGenericPopup() {
    CurrentSearchPopupControl = "lookup_generic_name"; //Search engine change
    Generic_DxPopup.show();
}

/* Description : Requesting new generic record */
function newRequestGeneric() {
    GotoPageNewTab("portal/item_group");
}

/* Description : Clear selected ID and name of generic and close popup form of generic */
function clearSelectedGeneric() {
    if (CurrentSearchPopupControl == "lookup_generic_name") {
        $genericID.val("");
        Generic_DxAutoComplete.option('value', "");
    }
    Generic_DxPopup.hide();
}

//#endregion

//#region Functions for Item Unit

/* Description : Declaration dev express for Item  Unit*/
function delcDxForItemUnit() {
    ItemUnit_DxLookup = $itemUnitLookup.dxLookup({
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
                $itemUnitID.val("");
                getPrice(ItemUnit_DxLookup.option('value'));
                //getCovQty(ItemUnit_DxLookup.option('value'));
            }
            else {
                $itemUnitID.val(e.value);
                getPrice(ItemUnit_DxLookup.option('value'));
                //getCovQty(ItemUnit_DxLookup.option('value'));
            }
        }
    }).dxLookup('instance');
}

/* Description : Getting item unit list
   Return      : Json object string of unit list */
function loadItemUnitListByItemID(itemID) {
    DoLog("<-- Load Item Unit List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: itemID
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            ItemUnit_DxLookup.option({
                items: result,
                value: result[0].ItemUOMID
            });
            DoLog("--> Load Item Unit List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Binding unit list to unit lookup from data of selected Purchase Order item ID
   Parameter   : uom_Combine_IDs (UOMCombileIDs field value) , 
                 uom_Combine_Lables (UOMCombileLabels field value) , 
                 default_UOM_ID ( UnitID field value ) */
function loadItemUnitListByItemUOMCombines(uom_Combine_IDs, uom_Combine_Lables, default_UOM_ID) {

    var uomID_list;
    var uomName_list;
    var uomObject_list = [];

    if (uom_Combine_IDs != null && uom_Combine_Lables != null) {
        uom_Combine_IDs = uom_Combine_IDs.split(' ').join('');
        default_UOM_ID = default_UOM_ID.split(' ').join('');

        uomID_list = uom_Combine_IDs.split('/');
        uomName_list = uom_Combine_Lables.split('/');

        if (default_UOM_ID == null)
            default_UOM_ID = uomID_list[0];

        for (i = 0; i < uomName_list.length; i++) {
            var uomObject = {};
            uomObject['ItemUOMID'] = uomID_list[i];
            uomObject['UomLabel'] = uomName_list[i];
            uomObject_list.push(uomObject);
        }
    }
    ItemUnit_DxLookup.option({
        items: uomObject_list,
        value: default_UOM_ID
    });


}

//#endregion

//#region Functions for Purchase Order Item

/* Description : Declaration dev express functions for Purchase Order Item Form */
function delcDxAndEventForPOItem() {
    var columnHeaderPOItem = [
        //{
        //    caption: "Created On",
        //    dataField: "CreatedOn",
        //    dataType: "datetime",
        //    format: "dd/MM/yyyy hh:mm:ss a",
        //    cssClass: 'cls',
        //    sortOrder: "asc",
        //    visible: false
        //},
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
            visible: false,
            width: 120
        },

        {
            dataField: "ItemNo",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: 100,
            visible: false
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"

        },
        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            //format: 'decimal fixedPoint(2)',
            format: {
                type: "fixedPoint",
                precision: 0
            } ,
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "10%"
        },

        {
            dataField: "TotalPOQty",
            caption: "Qty ",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "ReceivedQty",
            caption: "Proceed",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"

        },
        {
            dataField: "Balance",
            caption: "Balance ",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        }
        //},
        //{
        //    dataField: "Balance",
        //    caption: "Unit Cost",
        //    dataType: "number",
        //    format: 'decimal fixedPoint(2)',
        //    allowHeaderFiltering: false,
        //    allowEditing: false,
        //    width: 30
        //},
        //{
        //    dataField: "CurrencyExchangeCode",
        //    caption: "Currency",
        //    allowHeaderFiltering: false,
        //    width: 70,
        //    visible: false
        //}

    ];
    POItem_DxDataGrid = $poItemDataGrid.dxDataGrid({
        showBorders: true,
        width: '100%',
        rowAlternationEnabled: true,
        keyExpr: "POItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "PO Item  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
 
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Item");
                }
            });
        },
        scrolling: {
            mode: "virtual"
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,
        showRowLines: true,

        columns: columnHeaderPOItem,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: false
        },      
        summary: {
            totalItems: [
                {
                    column: "Balance",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: "{0}"
                }]
        },
        //onExporting: function (e) {
        //    e.component.beginUpdate();
        //    e.component.columnOption("MRNo", "visible", true);
        //    e.component.columnOption("StationName", "visible", true);
        //    e.component.columnOption("MRDate", "visible", true);
        //    e.component.columnOption("MRType", "visible", true);
        //},
        //onExported: function (e) {
        //    e.component.columnOption("MRNo", "visible", false);
        //    e.component.columnOption("StationName", "visible", false);
        //    e.component.columnOption("MRDate", "visible", false);
        //    e.component.columnOption("MRType", "visible", false);
        //    e.component.endUpdate();
        //},
        //onInitNewRow: function (e) {
        //    e.data.IssueQty = 0;
        //    e.data.TotalRemainQty = 0;
        //},
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        groupPanel: {
            visible: false
        },
        searchPanel: {
            visible: true
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                getPOItemsDetail(data);
            }
        }
    }).dxDataGrid("instance");

    $savePOItemBtn.on('click', savePOItem);
    $deletePOItemBtn.on('click', deletePOItemConfirmation);
    $newPOItemBtn.on('click', loadNewPOItemForm);
}

/* Description : Load request item list by Purchase Order ID
 * Parameter   : mr_id (Purchase Order ID)
 * Return      : Json object string of selected Purchase Order */
function loadPOItemListByPOId(po_id) {
    DoLog("<-- Purchase Order item list  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_POItem.asmx/GetAllPOItemDataJSON",
        data: JSON.stringify({
            po_id: po_id
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var innerText, poitemListCount;
                POItem_DxDataGrid.option('dataSource', JSON.parse(data.d));
                poitemListCount = JSON.parse(data.d);

                if (poitemListCount.length > 0) {
                    innerText = "Item - " + "(" + poitemListCount.length + ")";
                } else {
                    innerText = "Item";
                }

                $("#gv_item").find(".modal-title").html(innerText);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-- Purchase Order item list  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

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
/* Description : Getting detail information of selected Purchase Order item
 * Parameter   : id (Purchase Order item ID)
 * Return      : Json object of selected Purchase Order item */
function getPOItemsDetail(id) {
    DoLog("<-- Get PO Item :: Start");
    $poItemPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_POItem.asmx/GetPOItem",
        data: JSON.stringify({
            po_item_id: id,
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $poItemPanel.loading('stop');
            if (data.d != null) {
                isReload = false;
                $poItemID.val(data.d["POItemID"]);
                $poQty.val(data.d["POQty"]);
                Qty_DxNumberBox.option('value', data.d["POQty"]);
                $focQty.val(data.d["FOCQty"]);
                FOC_DxNumberBox.option('value', data.d["FOCQty"]);

                $defaultQty.val(data.d["DefaultUnitQty"]);
                $totalQty.val(NumberWithCommas(data.d["TotalPOQty"]));
                $totalCostItem.val(NumberWithCommas(data.d["TotalCost"]));
                $price.val(data.d["Price"]);
                Price_DxNumberBox.option('value', data.d["Price"]);
                $discount.val(data.d["TotalDiscount"]);
                $discountPercent.val(data.d["DiscountPercentage"]);
                DiscPercent_DxNumberBox.option('value', data.d["DiscountPercentage"]);
                Disc_DxNumberBox.option('value', data.d["TotalDiscount"]);
                $balanceItem.val(NumberWithCommas(data.d["Balance"]));
                $finalPrice.val(NumberWithCommas(data.d["FinalPrice"]));
                $poItemRemark.val(data.d["Remark"]);

                $itemID.val(data.d["ItemID"]);
                Item_DxAutoComplete.option('value', data.d["ItemName"]);

                $genericID.val(data.d["GenericID"]);
                Generic_DxAutoComplete.option('value', data.d["GenericName"]);
                $currencyItemID.val(data.d["CurrencyExchangeID"]);
                CurrencyItem_DxLookup.option('value', data.d["CurrencyExchangeID"]);

                loadItemUnitListByItemUOMCombines(data.d["UOMCombineIDs"], data.d["UOMCombineLabels"], data.d["UnitID"]);
                $poItemRecordInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");

                if ($statusID.val() != "New") {
                    $savePOItemBtn.attr('disabled', 'disabled');
                    $newPOItemBtn.attr('disabled', 'disabled');
                    $deletePOItemBtn.attr('disabled', 'disabled');
                }
                else {
                    $savePOItemBtn.removeAttr('disabled');
                    $newPOItemBtn.removeAttr('disabled');
                    $deletePOItemBtn.removeAttr('disabled');
                }
                isReload = true;
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get PO Item :: End ");
        },
        error: function (xhr, msg) {
            $poItemPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Purchase Order Item Form
 * Return      : Return saving result string */
function saveRecordValidationPOItemForm() {
    if ($itemID.val() == "" && $genericID.val() == "") {
        ShowErrorBoxMessage("Please fill Item Name .");
        return false;
    }
    //if ($itemID.val() != "" || $poID != undefined) {
    //    $itemUnitID.attr('required', 'required');
    //}
    if ($poQty.val() == 0) {
        ShowErrorBoxMessage("Please fill qty. ");
        return false;
    }

    //var parsleyForm = $poItemForm.parsley();
    //parsleyForm.validate();
    //if (!parsleyForm.isValid()) {
    //    $('.parsley-errors-list').show();
    //    return false;
    //}
    //else {
    //    return true;
    //}
    return true;
}
$("#tb_qty").keyup(function (event) {
    if (event.keyCode === 13 && $("#hf_status").val() == "New") {
        //if (ischeck_expire == true)
        //    CheckExpireForm();
        //else
        savePOItem();
    }
});
$("#tb_price").keyup(function (event) {
    if (event.keyCode === 13 && $("#hf_status").val() == "New") {
        //if (ischeck_expire == true)
        //    CheckExpireForm();
        //else
        savePOItem();
    }
});
function savePOItem() {
    if ($poID.val() == '' || $poID == undefined) {
        //ShowErrorBoxMessage("Save the Purchase Order information first. ");
        //return;
        savePurchaseOrder(true);
        //setTimeout(function () {
        //    savePOItemToDb();
        //}, 900);
        //savePOItemToDb();
    } else {
        savePOItemToDb();
    }
}

function savePOItemToDb() {
    if (!saveRecordValidationPOItemForm())
        return;
    if ($totalQty.val() == 0) {
        ShowErrorBoxMessage("Total quantity of item cannot be 0. Please recheck. ");
        return;
    }
    DoLog("<-- Save Purchase Order Item :: Start");
    $poItemForm.loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_POItem.asmx/SavePOItem",
        data: JSON.stringify({
            po_item_id: $poItemID.val(),
            user_id: get_current_user_id(),
            po_id: $poID.val(),
            generic_id: $genericID.val(),
            item_id: $itemID.val(),
            po_qty: $poQty.val(),
            unit: $itemUnitID.val(),
            unit_qty: $defaultQty.val(),
            total_qty: $totalQty.val(),
            price: $price.val(),
            currency: $currencyItemID.val(),
            total_cost: $totalCostItem.val(),
            remark: $poItemRemark.val(),
            foc_qty: $focQty.val(),
            discount: $discount.val(),
            discount_percent: $discountPercent.val(),
            balance_item: $balanceItem.val(),
            final_price: $finalPrice.val(),
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        asyn: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                loadPOItemListByPOId($poID.val());
                loadNewPOItemForm();
                getPurchaseOrder($poID.val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            $poItemForm.loading('stop');
            DoLog("<-- Save Purchase Order Item :: End");
        },
        error: function (xhr, msg) {
            $poItemForm.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Description : Deleting data of selected Purchase Order Item
 * Return      : Return deleting result string */
function deletePOItemConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deletePOItem");
}
function deletePOItem() {
    DoLog("<-- Delete_Item :: Start");
    $poItemForm.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_POItem.asmx/DeletePOItem",
        data: JSON.stringify({
            po_item_id: $poItemID.val(),
            user_id: get_current_user_id(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d.toString().split('~')[0] == "Success") {
                loadNewPOItemForm();
                ShowSuccessMessage("Deleted.");
                getPurchaseOrder($poID.val());
                loadPOItemListByPOId($poID.val());
            }
            else if (data.d.indexOf("Permission") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }

            $poItemForm.loading('stop');
            DoLog("-->Delete_Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Loading new Purchase Order(PO) Item Form */
function loadNewPOItemForm() {
    $poItemID.val("");
    $poQty.val("0");
    Qty_DxNumberBox.option('value', "0");
    $focQty.val("0");
    FOC_DxNumberBox.option('value', "0");
    $price.val("");
    Price_DxNumberBox.option('value', "");
    $defaultQty.val('1');
    $totalQty.val("");
    $totalCostItem.val("");
    $discount.val("0");
    Disc_DxNumberBox.option('value', "0");
    $discountPercent.val("0");
    DiscPercent_DxNumberBox.option('value', "0");
    $balanceItem.val("0");
    $finalPrice.val(0);
    $poItemRemark.val("");

    $itemID.val("");
    Item_DxAutoComplete.option('value', "");

    $genericID.val("");

    Generic_DxAutoComplete.option('value', "");
    GenericName = "";

    $poNumber.html("");
    $bredcrud.css("display", "none");

    $itemUnitID.val("");
    ItemUnit_DxLookup.option('value', "");
    $currencyItemID.val("b2162f4c-1b0b-4f94-aef9-51bf95057e22");
    CurrencyItem_DxLookup.option('value', 'b2162f4c-1b0b-4f94-aef9-51bf95057e22');
    $poItemRecordInfo.text("");
    $("ul.parsley-errors-list").css("display", "none");
    // Item_DxAutoComplete.focus();

    if ($statusID.val() != "New") {
        $savePOItemBtn.attr('disabled', 'disabled');
        $newPOItemBtn.attr('disabled', 'disabled');
        $deletePOItemBtn.attr('disabled', 'disabled');
    }
    else {
        $savePOItemBtn.removeAttr('disabled');
        $newPOItemBtn.removeAttr('disabled');
        $deletePOItemBtn.attr('disabled', 'disabled');
    }

    Item_DxAutoComplete.focus();

}
//#endregion

//#endregion

//#region Item Price
var quantity = 1;
function getPrice(uom_id) {
    if (isReload) {
        DoLog("<-- Load Item Price List :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetBuyPriceByUOM",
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
}
//#endregion
//#region Load_Unit_Conversion
function getCovQty(uom_id) {
    DoLog("<-- Load_Unit_Conversion :: Start");
    $poItemForm.loading();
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
            $poItemForm.loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Unit_Conversion :: End ");
}
//#endregion
//#region Numberbox Function

function delcDxNumberbox() {
    if ($poQty.val() == "") { $poQty.val(0) }
    if ($focQty.val() == "") { $focQty.val(0) }
    if ($other1Amount.val() == "") { $other1Amount.val(0) }
    if ($other2Amount.val() == "") { $other2Amount.val(0) }
    if ($totalItemCost.val() == "") { $totalItemCost.val(0) }
    if ($commercialTaxPercent.val() == "") { $commercialTaxPercent.val(0) }
    Other1_DxNumberBox = $other1AmountNumberBox.dxNumberBox({
        placeholder: "Enter Extra Cost",
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        format: " #,###,##0",
        onValueChanged: function (data) {
            var other1_amount = data.value;
            var other2_amount = $other2Amount.val().split(',').join('');
            var ttl_item_cost = $totalItemCost.val().split(',').join('');
            var com_tax_percent = $commercialTaxPercent.val().split(',').join('');
            var ttl_disc_percent = $totalDiscountPercent.val().split(',').join('');
            var voucher_amount = $voucherAmount.val().split(',').join('');
            var credit_paid = $creditAmount.val().split(',').join('');

            var ttl_cost, ttl_discount, final_cost_with_disc, ttl_cost_with_comTax, com_tax, balance;

            $other1Amount.val(other1_amount);
            Other1_DxNumberBox.option('value', other1_amount);

            other1_amount == null || other1_amount == "" || isNaN(other1_amount) ? other1_amount = 0 : other1_amount = other1_amount;
            other2_amount == null || other2_amount == "" || isNaN(other2_amount) ? other2_amount = 0 : other2_amount = other2_amount;
            ttl_item_cost == null || ttl_item_cost == "" || isNaN(ttl_item_cost) ? ttl_item_cost = 0 : ttl_item_cost = ttl_item_cost;
            com_tax_percent == null || com_tax_percent == "" || isNaN(com_tax_percent) ? com_tax_percent = 0 : com_tax_percent = com_tax_percent;
            ttl_disc_percent == null || ttl_disc_percent == "" || isNaN(ttl_disc_percent) ? ttl_disc_percent = 0 : ttl_disc_percent = ttl_disc_percent;
            voucher_amount == null || voucher_amount == "" || isNaN(voucher_amount) ? voucher_amount = 0 : voucher_amount = voucher_amount;
            credit_paid == null || credit_paid == "" || isNaN(credit_paid) ? credit_paid = 0 : credit_paid = credit_paid;

            ttl_cost = parseFloat(ttl_item_cost) + parseFloat(other1_amount) + parseFloat(other2_amount);
            com_tax = parseFloat(ttl_cost) * (parseFloat(com_tax_percent) / 100);
            ttl_cost_with_comTax = parseFloat(ttl_cost) + parseFloat(com_tax);
            ttl_discount = parseFloat(ttl_cost_with_comTax) * (parseFloat(ttl_disc_percent) / 100);
            final_cost_with_disc = parseFloat(ttl_cost_with_comTax) - parseFloat(ttl_discount);

            balance = parseFloat(final_cost_with_disc) - parseFloat(voucher_amount) - parseFloat(credit_paid);

            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));

            $commercialTax.val(com_tax);
            Com_DxNumberBox.option('value', com_tax);

            $totalDiscount.val(NumberWithCommas(ttl_discount));
            TotalDiscount_DxNumberBox.option('value', ttl_discount);
        },
        onInput: function (e) {
            //var inputElement = e.jQueryEvent.target;
            ////if (inputElement.value.length > 6)
            ////    inputElement.value = inputElement.value.slice(0, 6);

            //if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
            //    inputElement.value = 0;
            //}

            //$other1Amount.val(inputElement.value);
            //Other1_DxNumberBox.option('value', inputElement.value);

        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");

    Other2_DxNumberBox = $other2AmountNumberBox.dxNumberBox({
        placeholder: "Enter Other Amount",
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        format: " #,###,##0",
        onValueChanged: function (data) {
            var other2_amount = data.value;
            var other1_amount = $other1Amount.val().split(',').join('');
            var ttl_item_cost = $totalItemCost.val().split(',').join('');
            var com_tax_percent = $commercialTaxPercent.val().split(',').join('');
            var ttl_disc_percent = $totalDiscountPercent.val().split(',').join('');
            var voucher_amount = $voucherAmount.val().split(',').join('');
            var credit_paid = $creditAmount.val().split(',').join('');

            var ttl_cost, ttl_discount, final_cost_with_disc, ttl_cost_with_comTax, com_tax, balance;

            $other2Amount.val(other2_amount);
            Other2_DxNumberBox.option('value', other2_amount);

            other2_amount == null || other2_amount == "" || isNaN(other2_amount) ? other2_amount = 0 : other2_amount = other2_amount;
            other1_amount == null || other1_amount == "" || isNaN(other1_amount) ? other1_amount = 0 : other1_amount = other1_amount;
            ttl_item_cost == null || ttl_item_cost == "" || isNaN(ttl_item_cost) ? ttl_item_cost = 0 : ttl_item_cost = ttl_item_cost;
            com_tax_percent == null || com_tax_percent == "" || isNaN(com_tax_percent) ? com_tax_percent = 0 : com_tax_percent = com_tax_percent;
            ttl_disc_percent == null || ttl_disc_percent == "" || isNaN(ttl_disc_percent) ? ttl_disc_percent = 0 : ttl_disc_percent = ttl_disc_percent;
            voucher_amount == null || voucher_amount == "" || isNaN(voucher_amount) ? voucher_amount = 0 : voucher_amount = voucher_amount;
            credit_paid == null || credit_paid == "" || isNaN(credit_paid) ? credit_paid = 0 : credit_paid = credit_paid;

            ttl_cost = parseFloat(ttl_item_cost) + parseFloat(other1_amount) + parseFloat(other2_amount);
            com_tax = parseFloat(ttl_cost) * (parseFloat(com_tax_percent) / 100);
            ttl_cost_with_comTax = parseFloat(ttl_cost) + parseFloat(com_tax);
            ttl_discount = parseFloat(ttl_cost_with_comTax) * (parseFloat(ttl_disc_percent) / 100);
            final_cost_with_disc = parseFloat(ttl_cost_with_comTax) - parseFloat(ttl_discount);

            balance = parseFloat(final_cost_with_disc) - parseFloat(voucher_amount) - parseFloat(credit_paid);

            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));

            $commercialTax.val(com_tax);
            Com_DxNumberBox.option('value', com_tax);

            $totalDiscount.val(NumberWithCommas(ttl_discount));
            TotalDiscount_DxNumberBox.option('value', ttl_discount);
        },
        onInput: function (e) {
            //var inputElement = e.jQueryEvent.target;
            ////if (inputElement.value.length > 6)
            ////    inputElement.value = inputElement.value.slice(0, 6);

            //if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
            //    inputElement.value = 0;
            //}

            //$other2Amount.val(inputElement.value);
            //Other2_DxNumberBox.option('value', inputElement.value);

        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");

    // Handling Discount Percentage
    ComPercent_DxNumberBox = $commercialTaxPercentNumberBox.dxNumberBox({
        placeholder: "Tax %",
        min: 0,
        max: 100,
        step: 0,
        valueChangeEvent: "keyup",
        format: "#0.00", // 2 decimal places
        onValueChanged: function (data) {
            var com_tax_percent = data.value;

            var other1_amount = parseFloat($other1Amount.val().replace(/,/g, '')) || 0;
            var other2_amount = parseFloat($other2Amount.val().replace(/,/g, '')) || 0;
            var ttl_item_cost = parseFloat($totalItemCost.val().replace(/,/g, '')) || 0;
            var ttl_disc_percent = parseFloat($totalDiscountPercent.val().replace(/,/g, '')) || 0;
            var voucher_amount = parseFloat($voucherAmount.val().replace(/,/g, '')) || 0;
            var credit_paid = parseFloat($creditAmount.val().replace(/,/g, '')) || 0;

            // Ensure valid numbers
            ttl_item_cost = ttl_item_cost || 0;

            // Total cost including other amounts
            var ttl_cost = ttl_item_cost + other1_amount + other2_amount;
            // Calculate the commercial tax
            var com_tax = ttl_cost * (com_tax_percent / 100);

            // Now calculate the final cost
            var ttl_cost_with_comTax = ttl_cost + com_tax;
            var ttl_discount = ttl_cost_with_comTax * (ttl_disc_percent / 100);
            var final_cost_with_disc = ttl_cost_with_comTax - ttl_discount;

            // Balance after voucher and credit paid
            var balance = final_cost_with_disc - voucher_amount - credit_paid;

            // Update values in fields
            $commercialTaxPercent.val(com_tax_percent);
            ComPercent_DxNumberBox.option('value', com_tax_percent);
            $commercialTax.val(com_tax);
            Com_DxNumberBox.option('value', com_tax);

            // Update final cost and balance
            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));

            // Update total discount
            $totalDiscount.val(NumberWithCommas(ttl_discount));
            TotalDiscount_DxNumberBox.option('value', ttl_discount);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            // Reset if value is outside valid range or invalid
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") !== -1 || inputElement.value > 100) {
                inputElement.value = 100;
            }

            $commercialTaxPercent.val(inputElement.value);
            ComPercent_DxNumberBox.option('value', inputElement.value);
        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");

    // Handling Discount Amount
    Com_DxNumberBox = $commercialTaxNumberBox.dxNumberBox({
        placeholder: "Enter Commercial Tax",
        min: 0,
        step: 0, //disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        format: " #,###,##0.00",
        onValueChanged: function (data) {
            var com_tax = parseFloat(data.value) || 0;

            var other1_amount = parseFloat($other1Amount.val().replace(/,/g, '')) || 0;
            var other2_amount = parseFloat($other2Amount.val().replace(/,/g, '')) || 0;
            var ttl_item_cost = parseFloat($totalItemCost.val().replace(/,/g, '')) || 0;
            var ttl_disc_percent = parseFloat($totalDiscountPercent.val().replace(/,/g, '')) || 0;
            var voucher_amount = parseFloat($voucherAmount.val().replace(/,/g, '')) || 0;
            var credit_paid = parseFloat($creditAmount.val().replace(/,/g, '')) || 0;

            // Calculate the total cost
             global_ttl_cost = ttl_item_cost + other1_amount + other2_amount;

            // Ensure com_tax is valid and within the range
            if (global_ttl_cost > 0 && com_tax > global_ttl_cost) { //have to make ttl_cost to global para because of conflict for tax percentage in Getting PO
                com_tax = global_ttl_cost;
                Com_DxNumberBox.option('value', com_tax); // Set to max value
            }

            // Calculate the commercial tax percentage
            var com_tax_percent = global_ttl_cost === 0 ? 0 : (100 * com_tax / global_ttl_cost);

            // Now calculate the final cost
            var global_ttl_cost_with_comTax = global_ttl_cost + com_tax;
            var ttl_discount = global_ttl_cost_with_comTax * (ttl_disc_percent / 100);

            // ✅ Round discount to 2 decimal places
            ttl_discount = parseFloat(ttl_discount.toFixed(2));

            var final_cost_with_disc = global_ttl_cost_with_comTax - ttl_discount;

            // Balance after voucher and credit paid
            var balance = final_cost_with_disc - voucher_amount - credit_paid;

            // Update the commercial tax values
            if (global_ttl_cost > 0) {
                $commercialTax.val(com_tax);
                $commercialTaxPercent.val(com_tax_percent);
                ComPercent_DxNumberBox.option('value', com_tax_percent);
            }
           

            // Update final cost and balance
            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));

            // ✅ Set rounded discount value into the fields
            $totalDiscount.val(ttl_discount.toFixed(2));
            TotalDiscount_DxNumberBox.option('value', ttl_discount);
        },
        onInput: function (e) {
            var val = e.jQueryEvent.target.value;
            // Reset if value is invalid
            if (val <= 0 || val.toString().includes("e")) {
                e.jQueryEvent.target.value = 0;
            }
            if (inputVal > global_ttl_cost) {
                inputVal = global_ttl_cost;
                inputEl.value = inputVal.toFixed(2);
                Com_DxNumberBox.option('value', inputVal);
            }
            if (inputEl.value.toString().includes("e")) {
                inputEl.value = "0.00";
                Com_DxNumberBox.option('value', 0);
            }
        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");




    TotalDiscountPercent_DxNumberBox = $totalDiscountPercentNumberBox.dxNumberBox({
        placeholder: "Discount %",
        min: 0,
        max: 100,
        step: 0.01, // Allow decimals
        format: "#0.00", // 2 decimal places
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            var ttl_disc_percent = parseFloat(data.value) || 0;
            var ttl_item_cost = parseFloat($totalItemCost.val().replace(/,/g, '')) || 0;
            var other_1 = parseFloat($other1Amount.val().replace(/,/g, '')) || 0;
            var other_2 = parseFloat($other2Amount.val().replace(/,/g, '')) || 0;
            var com_tax_percent = parseFloat($commercialTaxPercent.val().replace(/,/g, '')) || 0;
            var voucher_amount = parseFloat($voucherAmount.val().replace(/,/g, '')) || 0;
            var credit_paid = parseFloat($creditAmount.val().replace(/,/g, '')) || 0;

            var ttl_cost = ttl_item_cost + other_1 + other_2;
            var com_tax = ttl_cost * (com_tax_percent / 100);
            var ttl_cost_with_comTax = ttl_cost + com_tax;
            var ttl_discount = ttl_cost_with_comTax * (ttl_disc_percent / 100);
            var final_cost_with_disc = ttl_cost_with_comTax - ttl_discount;

            var balance = final_cost_with_disc - voucher_amount - credit_paid;

            $totalDiscount.val(NumberWithCommas(ttl_discount));
            TotalDiscount_DxNumberBox.option('value', ttl_discount);

            $commercialTax.val(com_tax);
            Com_DxNumberBox.option('value', com_tax);

            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));
        },
          onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            // Reset if value is outside valid range or invalid
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") !== -1 || inputElement.value > 100) {
                inputElement.value = 100;
            }

              $totalDiscountPercent.val(inputElement.value);
              DiscPercent_DxNumberBox.option('value', inputElement.value);
        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");




    //TotalDiscountPercent_DxNumberBox = $totalDiscountPercentNumberBox.dxNumberBox({
    //    placeholder: "Discount %",
    //    min: 0,
    //    max: 100,
    //    step: 0, //disable mouse scrolling for number fields
    //    valueChangeEvent: "keyup",
    //    format: "#0.00", // 2 decimal places
    //    onValueChanged: function (data) {
    //        var ttl_disc_percent = data.value;
    //        var ttl_item_cost = $totalItemCost.val().split(',').join('');
    //        var other_1 = $other1Amount.val().split(',').join('');
    //        var other_2 = $other2Amount.val().split(',').join('');
    //        var com_tax_percent = $commercialTaxPercent.val().split(',').join('');
    //        var voucher_amount = $voucherAmount.val().split(',').join('');
    //        var credit_paid = $creditAmount.val().split(',').join('');

    //        ttl_disc_percent = ttl_disc_percent || 0;
    //        ttl_item_cost = ttl_item_cost || 0;
    //        other_1 = other_1 || 0;
    //        other_2 = other_2 || 0;
    //        com_tax_percent = com_tax_percent || 0;
    //        voucher_amount = voucher_amount || 0;
    //        credit_paid = credit_paid || 0;

    //        var ttl_cost = parseFloat(ttl_item_cost) + parseFloat(other_1) + parseFloat(other_2);
    //        var com_tax = parseFloat(ttl_cost) * (parseFloat(com_tax_percent) / 100);
    //        var ttl_cost_with_comTax = parseFloat(ttl_cost) + parseFloat(com_tax);
    //        var ttl_discount = parseFloat(ttl_cost_with_comTax) * (parseFloat(ttl_disc_percent) / 100);
    //        var final_cost_with_disc = parseFloat(ttl_cost_with_comTax) - parseFloat(ttl_discount);

    //        var balance = parseFloat(final_cost_with_disc) - parseFloat(voucher_amount) - parseFloat(credit_paid);

    //        $totalDiscount.val(NumberWithCommas(ttl_discount));
    //        TotalDiscount_DxNumberBox.option('value', ttl_discount);

    //        $commercialTax.val(com_tax);
    //        Com_DxNumberBox.option('value', com_tax);

    //        $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
    //        $poBalance.val(NumberWithCommas(balance.toFixed(0)));
    //    },
    //    onInput: function (e) {
    //        var inputElement = e.jQueryEvent.target;
    //        if (inputElement.value.trim().length > 4)
    //            inputElement.value = inputElement.value.slice(0, 4);

    //        if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
    //            inputElement.value = 0;
    //        }

    //        $totalDiscountPercent.val(inputElement.value);
    //        TotalDiscountPercent_DxNumberBox.option('value', inputElement.value);

    //        var ttl_disc_percent = parseFloat(inputElement.value);
    //        var ttl_item_cost = $totalItemCost.val().split(',').join('');
    //        var other_1 = $other1Amount.val().split(',').join('');
    //        var other_2 = $other2Amount.val().split(',').join('');
    //        var com_tax_percent = $commercialTaxPercent.val().split(',').join('');

    //        ttl_item_cost = ttl_item_cost || 0;
    //        other_1 = other_1 || 0;
    //        other_2 = other_2 || 0;
    //        com_tax_percent = com_tax_percent || 0;

    //        var ttl_cost = parseFloat(ttl_item_cost) + parseFloat(other_1) + parseFloat(other_2);
    //        var com_tax = parseFloat(ttl_cost) * (parseFloat(com_tax_percent) / 100);
    //        var ttl_cost_with_comTax = parseFloat(ttl_cost) + parseFloat(com_tax);
    //        var ttl_discount = parseFloat(ttl_cost_with_comTax) * (parseFloat(ttl_disc_percent) / 100);

    //        $totalDiscount.val(NumberWithCommas(ttl_discount));
    //        TotalDiscount_DxNumberBox.option('value', ttl_discount);
    //    },
    //    onKeyUp: function (e) {
    //        if (e.event.keyCode == 8 && e.component.option("value") == 0) {
    //            e.component.reset();
    //        }
    //    }
    //}).dxNumberBox("instance");




    TotalDiscount_DxNumberBox = $totalDiscountNumberBox.dxNumberBox({
        min: 0,
        step: 0, // disable mouse scrolling
        valueChangeEvent: "keyup",
        format: "#,##0.00", // ✅ Ensure 2 decimals displayed
        onValueChanged: function (data) {
            var ttl_discount = parseFloat(data.value) || 0;

            // Round to 2 decimal places
            ttl_discount = parseFloat(ttl_discount.toFixed(2));

            var ttl_item_cost = parseFloat($totalItemCost.val().replace(/,/g, '')) || 0;
            var other_1 = parseFloat($other1Amount.val().replace(/,/g, '')) || 0;
            var other_2 = parseFloat($other2Amount.val().replace(/,/g, '')) || 0;
            var com_tax_percent = parseFloat($commercialTaxPercent.val().replace(/,/g, '')) || 0;
            var voucher_amount = parseFloat($voucherAmount.val().replace(/,/g, '')) || 0;
            var credit_paid = parseFloat($creditAmount.val().replace(/,/g, '')) || 0;

            var ttl_cost = ttl_item_cost + other_1 + other_2;
            var com_tax = ttl_cost * (com_tax_percent / 100);
            var ttl_cost_with_comTax = ttl_cost + com_tax;

            if (ttl_discount > ttl_cost_with_comTax) {
                ttl_discount = ttl_cost_with_comTax;
            }

            var ttl_discount_percent = (100 * ttl_discount / ttl_cost_with_comTax) || 0;
            var final_cost_with_disc = ttl_cost_with_comTax - ttl_discount;
            var balance = final_cost_with_disc - voucher_amount - credit_paid;

            $totalDiscount.val(ttl_discount.toFixed(2)); 
            $totalDiscountPercent.val(ttl_discount_percent.toFixed(2));
            TotalDiscountPercent_DxNumberBox.option('value', ttl_discount_percent);
            $totalCost.val(NumberWithCommas(final_cost_with_disc.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));

            TotalDiscount_DxNumberBox.option('value', ttl_discount);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var val = parseFloat(inputElement.value.replace(/,/g, '') || 0);
            val = parseFloat(val.toFixed(2));

            $totalDiscount.val(val);
            TotalDiscount_DxNumberBox.option('value', val);

            var ttl_item_cost = parseFloat($totalItemCost.val().replace(/,/g, '')) || 0;
            var other_1 = parseFloat($other1Amount.val().replace(/,/g, '')) || 0;
            var other_2 = parseFloat($other2Amount.val().replace(/,/g, '')) || 0;
            var com_tax_percent = parseFloat($commercialTaxPercent.val().replace(/,/g, '')) || 0;

            var ttl_cost = ttl_item_cost + other_1 + other_2;
            var com_tax = ttl_cost * (com_tax_percent / 100);
            var ttl_cost_with_comTax = ttl_cost + com_tax;

            if (val > ttl_cost_with_comTax) {
                val = ttl_cost_with_comTax;
            }

            var ttl_discount_percent = (100 * val / ttl_cost_with_comTax) || 0;

            $totalDiscountPercent.val(ttl_discount_percent.toFixed(2));
            TotalDiscountPercent_DxNumberBox.option('value', ttl_discount_percent);
        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");


    VoucherPay_DxNumberBox = $voucherAmountNumberBox.dxNumberBox({
        placeholder: "Enter Voucher Pay",
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        format: " #,###,##0",
        maxLength: 10,
        onValueChanged: function (data) {
            var voucheramount = data.value;
            var other1amount = $other1Amount.val().split(',').join('');
            var other2amount = $other2Amount.val().split(',').join('');
            var totalitemcost = $totalItemCost.val().split(',').join('');
            var commercialtax = $commercialTax.val().split(',').join('');
            var totaldiscount = $totalDiscount.val().split(',').join('');
            var credit_paid = $creditAmount.val().split(',').join('');

            var totalcost, finalcost, balance;
            voucheramount == null || voucheramount == "" || isNaN(voucheramount) ? voucheramount = 0 : voucheramount = voucheramount;
            other1amount == null || other1amount == "" || isNaN(other1amount) ? other1amount = 0 : other1amount = other1amount;
            other2amount == null || other2amount == "" || isNaN(other2amount) ? other2amount = 0 : other2amount = other2amount;
            totalitemcost == null || totalitemcost == "" || isNaN(totalitemcost) ? totalitemcost = 0 : totalitemcost = totalitemcost;
            commercialtax == null || commercialtax == "" || isNaN(commercialtax) ? commercialtax = 0 : commercialtax = commercialtax;
            totaldiscount == null || totaldiscount == "" || isNaN(totaldiscount) ? totaldiscount = 0 : totaldiscount = totaldiscount;
            credit_paid == null || credit_paid == "" || isNaN(credit_paid) ? credit_paid = 0 : credit_paid = credit_paid;

            $voucherAmount.val(voucheramount);
            VoucherPay_DxNumberBox.option('value', voucheramount);

            totalcost = Math.round(parseFloat(other1amount) + parseFloat(other2amount) + parseFloat(totalitemcost) + parseFloat(commercialtax));

            /* finalcost = parseFloat(totalcost) - parseFloat(totaldiscount);*/
            finalcost = Math.round(parseFloat(totalcost) - parseFloat(totaldiscount));

            balance = parseFloat(finalcost) - parseFloat(voucheramount) - parseFloat(credit_paid);

            $totalCost.val(NumberWithCommas(finalcost.toFixed(0)));
            $poBalance.val(NumberWithCommas(balance.toFixed(0)));
        },
        onInput: function (e) {
            //var inputElement = e.jQueryEvent.target;
            //inputElement.value = inputElement.value.toString().split(',').join('');
            //var total_cost = $totalCost.val().split(',').join('');

            ////if (inputElement.value.length > 10)
            ////    inputElement.value = inputElement.value.slice(0, 10);

            ////if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
            ////    inputElement.value = 0;
            ////}

            //if (inputElement.value > parseFloat(total_cost)) {
            //    inputElement.value = 0;
            //}

            //$voucherAmount.val(inputElement.value);
            //VoucherPay_DxNumberBox.option('value', inputElement.value);

        },
        onKeyUp: function (e) {
            if (e.event.keyCode == 8 && e.component.option("value") == 0) {
                e.component.reset();
            }
        }
    }).dxNumberBox("instance");

    Qty_DxNumberBox = $poQtyNumberBox.dxNumberBox({

        placeholder: "Enter Qty",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $poQty.val(data.value);

            var total = parseInt(parseInt($poQty.val()) + parseInt($focQty.val()));
            $totalQty.val(NumberWithCommas(total));

            var amount = parseFloat($poQty.val() * $price.val());
            //$totalCostItem.val(amount.toFixed(2));
            $totalCostItem.val(NumberWithCommas(amount));

            var balance = parseFloat(($poQty.val() * $price.val()) - $discount.val());
            //$balanceItem.val(balance.toFixed(2));
            $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

            var final = 0;
            var total_qty = $totalQty.val().split(',').join('');
            if (total_qty == '0') {
                final = 0;
            } else {
                final = parseFloat(balance) / parseInt(total_qty);
            }

            $finalPrice.val(NumberWithCommas(final.toFixed(0)));
            //$finalPrice.val(final);
            if ($focQty.val() == "" || $focQty.val() == null) {
                FOC_DxNumberBox.option('value', "0");
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");

    FOC_DxNumberBox = $focQtyNumberBox.dxNumberBox({
        //placeholder: "FOC",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $focQty.val(data.value);
            var total = parseInt(parseInt($poQty.val()) + parseInt($focQty.val()));
            $totalQty.val(NumberWithCommas(total));

            var amount = parseFloat($poQty.val() * $price.val());
            //$totalCostItem.val(amount.toFixed(2));
            $totalCostItem.val(NumberWithCommas(amount));

            var balance = parseFloat(($poQty.val() * $price.val()) - $discount.val());
            //$balanceItem.val(balance.toFixed(2));
            $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

            var total_qty = $totalQty.val().split(',').join('');
            var final = parseFloat(balance / total_qty);
            if (isNaN(final)) {
                $finalPrice.val(NumberWithCommas(0));
            } else {
                $finalPrice.val(NumberWithCommas(final.toFixed(0)));
            }
     
            //$finalPrice.val(final);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");

    Price_DxNumberBox = $priceNumberBox.dxNumberBox({
        //placeholder: "Unit Price",
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $price.val(data.value);
            var amount = parseFloat($poQty.val() * $price.val());
            //$totalCostItem.val(amount.toFixed(2));
            $totalCostItem.val(NumberWithCommas(amount));

            var balance = parseFloat(($poQty.val() * $price.val().split(',').join('')) - $discount.val());
            //$balanceItem.val(balance.toFixed(2));
            $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

            var total_qty = $totalQty.val().split(',').join('');
            total_qty == "" || total_qty == null || isNaN(total_qty) ? total_qty = 0 : total_qty = total_qty;
            var final = parseFloat(balance) / parseFloat(total_qty);
            isNaN(final) ? final = 0 : final = final;
            $finalPrice.val(NumberWithCommas(final.toFixed(0)));
            //$finalPrice.val(final);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
            inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            } 
        }
    }).dxNumberBox("instance");

    let isUpdatingDiscount = false;

    Disc_DxNumberBox = $discNumberBox.dxNumberBox({
        placeholder: "Enter Discount Amount",
        step: 0,
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (isUpdatingDiscount) return;
            isUpdatingDiscount = true;

            let totaldiscount = parseFloat(data.value) || 0;
            let poqty = parseFloat($poQty.val()?.replace(/,/g, '')) || 0;
            let price = parseFloat($price.val()?.replace(/,/g, '')) || 0;

            let totalCost = poqty * price;
            if (totaldiscount > totalCost) totaldiscount = totalCost;

            // Set discount amount
            $discount.val(NumberWithCommas(totaldiscount));
            Disc_DxNumberBox.option('value', totaldiscount);

            // ✅ Calculate and update percentage
            let discountPercent = totalCost > 0 ? (totaldiscount / totalCost) * 100 : 0;
            discountPercent = Math.min(100, discountPercent);

            $discountPercent.val(discountPercent.toFixed(0));
            DiscPercent_DxNumberBox.option('value', discountPercent); 

            // Update balance and final price
            let balance = totalCost - totaldiscount;
            $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

            let total_qty = parseFloat($totalQty.val()?.replace(/,/g, '')) || 0;
            let final = total_qty > 0 ? balance / total_qty : 0;
            $finalPrice.val(NumberWithCommas(final.toFixed(0)));

            isUpdatingDiscount = false;
        }
    }).dxNumberBox("instance");


    DiscPercent_DxNumberBox = $discPercentNumberBox.dxNumberBox({
        placeholder: "Enter % Discount",
        min: 0,
        max: 100,
        step: 0,
        valueChangeEvent: "keyup",
        format: "#0.00", // 2 decimal places
        onValueChanged: function (data) {
            if (isUpdatingDiscount) return;

            isUpdatingDiscount = true;

            let discountPercent = parseFloat(data.value) || 0;

            if (discountPercent > 100) {
                discountPercent = 100;
                DiscPercent_DxNumberBox.option('value', 100); // Safe here
            }

            $discountPercent.val(discountPercent);

            let poqty = parseFloat($poQty.val().replace(/,/g, '')) || 0;
            let price = parseFloat($price.val().replace(/,/g, '')) || 0;

            let totalCost = poqty * price;
            let discountAmount = (totalCost * discountPercent) / 100;

            $discount.val(NumberWithCommas(discountAmount.toFixed(0)));
            Disc_DxNumberBox.option('value', discountAmount.toFixed(0));

            let balance = totalCost - discountAmount;
            $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

            let total_qty = parseFloat($totalQty.val().replace(/,/g, '')) || 0;
            let final = total_qty > 0 ? balance / total_qty : 0;
            $finalPrice.val(NumberWithCommas(final.toFixed(0)));

            isUpdatingDiscount = false;
        },

        onInput: function (e) {
            let val = e.jQueryEvent.target.value;


            if (val.toString().includes("e") || val < 0) {
                e.jQueryEvent.target.value = "";
            }


            if (val.length > 5) {
                e.jQueryEvent.target.value = val.slice(0, 5);
            }
        }
    }).dxNumberBox("instance");


    //DiscPercent_DxNumberBox = $discPercentNumberBox.dxNumberBox({
    //    placeholder: "Enter % Discount",
    //    min: 0,
    //    max: 100,
    //    step: 0,
    //    valueChangeEvent: "keyup",
    //    format: "#0.00", // 2 decimal places
    //    onValueChanged: function (data) {
    //        if (isUpdatingDiscount) return;

    //        isUpdatingDiscount = true;

    //        let discountPercent = parseFloat(data.value) || 0;
    //        $discountPercent.val(discountPercent);

    //        let poqty = parseFloat($poQty.val().replace(/,/g, '')) || 0;
    //        let price = parseFloat($price.val().replace(/,/g, '')) || 0;

    //        let totalCost = poqty * price;
    //        let discountAmount = (totalCost * discountPercent) / 100;

    //        $discount.val(NumberWithCommas(discountAmount.toFixed(0)));
    //        Disc_DxNumberBox.option('value', discountAmount.toFixed(0));

    //        let balance = totalCost - discountAmount;
    //        $balanceItem.val(NumberWithCommas(balance.toFixed(0)));

    //        let total_qty = parseFloat($totalQty.val().replace(/,/g, '')) || 0;
    //        let final = total_qty > 0 ? balance / total_qty : 0;
    //        $finalPrice.val(NumberWithCommas(final.toFixed(0)));

    //        isUpdatingDiscount = false;
    //    },
    //    onInput: function (e) {
    //        let inputElement = e.jQueryEvent.target;
    //        if (inputElement.value.length > 3)
    //            inputElement.value = inputElement.value.slice(0, 3);

    //        if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") !== -1 || inputElement.value > 100) {
    //            inputElement.value = 0;
    //        }
    //    }
    //}).dxNumberBox("instance");

}
//#endregion
//#region Common Function

function convertDateTime(sdate) {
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

//#endregion

//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    savePurchaseOrder(false);
}

function KeyBoardRefreshEvent() {
    getPurchaseOrder($poID.val());
}

function KeyBoardNewEvent() {
    loadNewPOForm();
}

//#endregion

//#region Functions for Check Status
function CheckPOStatus() {
    if ($('#hf_status').val() != 'New') {
        $savePOBtn.attr('disabled', 'disabled');
        $deletePOBtn.attr('disabled', 'disabled');
        $savePOItemBtn.attr('disabled', 'disabled');
        $newPOItemBtn.attr('disabled', 'disabled');
        $deletePOItemBtn.attr('disabled', 'disabled');
        $print.removeAttr('disabled');
        isSaveEvtDisable = true;
    }
    else {
        $savePOBtn.removeAttr('disabled');
        $deletePOBtn.removeAttr('disabled');
        $savePOItemBtn.removeAttr('disabled');
        $newPOItemBtn.removeAttr('disabled');
        $deletePOItemBtn.removeAttr('disabled');
        $print.attr('disabled', 'disabled');
        isSaveEvtDisable = false;
    }
}

//#endregion

//#region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    DoLog("<-- Update_Stock_Balance :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "po" + "' " +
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

function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "PO" + "' " +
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