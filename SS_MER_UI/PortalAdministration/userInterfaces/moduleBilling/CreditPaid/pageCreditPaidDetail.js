//#region Module Description
/*
  *Module Name         : Credit Paid Form
  *Date of creation    : 02/02/2022
  *Author              : khin theint

  *Summary of module
  

  *Functions in module
    <!--  Functions for Credit Paid Date --!>
    1.delcDxForPaidDate()
        
    <!--  Functions for Supplier --!>
    2.delcDxForSupplier()
    3.loadSupplierList()
    4.searchSupplierPopUp()

    <!--  Functions for Credit Paid Form --!>
    7.delcDxAndEventsForPaid()
    8.loadNewPaidForm()
    9.getCreditPaid(id)
    10.saveRecordValidationPaidForm()
    11.saveCreditPaid()
    13. deleteCreditPaid()
    14.goToLog()
    15.closeURL()
    16. doSingleSearch()

    <!--  Functions for Item --!>
    17.delcDxForItem()
    18.searchItemPopup()
    19.clearSelectedItem()
    20.loadVoucherList()
    21.newVoucherItem()

    
    <!--  Functions for Purchase Order Item  --!>
    22.delcDxAndEventForPaidItem()
    25.saveRecordValidationPaidItemForm()
    26.savePaidItem()
    27.deletePaidItemConfirmation()
    28.deletePaidItem()
    29.loadNewPaidItemForm()

    <!--  Common Function  --!>
    30.convertDateTime(sdate)

    <!--  Functions for key shortcut  --!>
    31.KeyBoardSaveEvent()
    32.KeyBoardRefreshEvent()
    33.KeyBoardNewEvent()
    
  <!--  Functions for Status --!>
    34.delcDxForStatus()
//#endregion 

var CurrentSearchPopupControl = '';

/* Variables for Credit Paid Date*/
var Paid_DxDateBox = "";
var Paid_Date = convertDateTime(new Date());
var $paidDateBox = $("#dtp_paid_on");
var date = new Date();

/* Variables for Status*/
var Status_DxLookup = "";
var $statusLookup = $("#lookup_status");
var $statusID = $('#hf_status');

/* Variables for Purchase Order*/
var $paidID = $("#tb_id");
var $paidNo = $("#tb_no");
var $supplierID = $("#hf_supplier_id");
var $supplierAutoComplete = $("#lookup_supplier");
var $supplierPopup = $("#popup_supplier_search");
var $supplierPanel = $("#panel_list_background2");
var $supplierDataGrid = $("#gridContainer_supplierSearch");
var $totalAmount = $("#tb_total_amount");
var $other1Title = $("#tb_other1_title");
var $other1AmountNumberBox = $("#tb_other1_amount");
var $other1Amount = $('#hf_other1_amount');
var $paidAmount = $("#tb_paid_amount");
var $paidRemark = $("#tb_remark");
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $paidForm = $('#Paid_Form_detail');
var $paidFormPanel = $("#Paid_Form_Panel");
var $savePaidBtn = $("#savePaid_Btn");
var $newPaidBtn = $("#newPaid_Btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deletePaidBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");
var $paidNumber = $("#tb_paidnumber");
var $bredcrud = $("#tb_paidnumber_bredcrud");
var isSaveEvtDisable = false;


/* Variables for Credit Paid Item*/
var $paidItemID = $("#tb_item_id");
var VoucherItem_DxPopup = "";
var VoucherItem_DxAutoComplete = "";
var VoucherItem_DataGrid = "";
var $voucherID = $("#hf_voucher_id");
var $voucherAutoComplete = $("#lookup_voucher_no");
var $voucherPopup = $("#popup_voucher_search");
var $voucherPanel = $("#voucher_list_panel");
var $voucherDataGrid = $("#gridContainer_VoucherSearch");
var $voucherPaidAmount = $('#hf_paid_amt_id');
var $voucherRemainAmount = $('#tb_remain_amount');
var $voucherPaidNumberBox = $('#tb_item_paid_amt');
var $savePaidItemBtn = $("#btn_item_save");
var $newPaidItemBtn = $("#btn_item_new");
var PaidItem_DxDataGrid = "";
var $paidItemDataGrid = $("#gv_voucherItem");
//var $receiveItemRecordInfo = $("#lbl_addon");
var $paidItemForm = $("#PaidItem_form");
//var $receiveItemBtns = $("#receiveItem_Btns");
var isReload = true;

$(function () {
    $('title').html(get_current_organization_title() + "Payable Note");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_creditpaid').addClass('active-link');
     AutoScrollToGroupMenu('menu_creditpaid');
    checkedSinglePage();

    delcDxForPaidDate();
    delcDxForSupplier();
    loadSupplierList();
    delcDxForStatus();
    delcDxAndEventsForPaid();
    delcDxNumberbox();
    delcDxForItem();
    delcDxAndEventForPaidItem();

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getCreditPaid(GetURLData('id'));
        loadPaidItemListById(GetURLData('id'));
    }
    else {
        loadNewPaidForm();
    }

    Load_AutoComplete_Voucher_List();

});

//#region Functions for Credit Paid


//#region Search Supplier Panel
//Creating  look up box 
function getCode(value) {
    var match = value.match(/\((.*?)\)/);
    return match ? match[1] : "";
}
function delcDxForSupplier() {
    Supplier_DxAutoComplete = $supplierAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the supplier",
        

        onEnterKey: function (e) {
            var instance = $supplierAutoComplete.dxAutocomplete("instance");
            var value = (instance.option("value") || "").trim().toLowerCase();

            var items = instance.option("dataSource") || [];

            var supplier = items.find(x =>
                getCode(x.SupplierName).toLowerCase() === value
            );

            if (supplier) {
                $supplierID.val(supplier.SupplierID);

                $("input[id=hf_supplier_id]").parsley().reset();

                loadVoucherList();
                Load_AutoComplete_Voucher_List();

                saveCreditPaid();

            } else {
                DevExpress.ui.notify("Supplier not found", "warning", 2000);
            }
        },


      
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $supplierID.val(data.selectedItem.SupplierID);
                $supplierAutoComplete.val(data.selectedItem.SupplierName);
                $("input[id=hf_supplier_id]").parsley().reset();
                loadVoucherList();
                Load_AutoComplete_Voucher_List();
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
                    searchSupplierPopUp();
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
                    newSupplier();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");

    Supplier_DxPopup = $supplierPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Supplier",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    $supplierPanel.dxLoadPanel({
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
            dataField: "SupplierName",
            caption: "Supplier Name",
            cssClass: 'cls'
        },
        {
            dataField: "SupplierCode",
            caption: "Supplier Code",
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
    Supplier_DataGrid = $supplierDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "SupplierID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Supplier List",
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
                column: "SupplierName",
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
            placeholder: "Search Voucher...",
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
                            newSupplier();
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
                            clearSelectedSupplier();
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
                            loadSupplierList();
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
                if (CurrentSearchPopupControl == "lookup_supplier") {
                    Supplier_DxPopup.hide();
                }
                $supplierID.val(data.SupplierID);
                Supplier_DxAutoComplete.option('value', data.SupplierName);
                $("input[id=hf_supplier_id]").parsley().reset();
                Supplier_DataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");
}
//Search the information

function searchSupplierPopUp() {
    CurrentSearchPopupControl = "lookup_supplier";
    Supplier_DxPopup.show();
}
//Clear Value

function clearSelectedSupplier() {
    if (CurrentSearchPopupControl == "lookup_supplier") {
        $supplierID.val("");
        Supplier_DxAutoComplete.option('value', "");
    }
    Supplier_DxPopup.hide();
}

function loadSupplierList() {
    DoLog("<-- Load Supplier List:: Start");
    $supplierPanel.dxLoadPanel("show");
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
                Supplier_DataGrid.option('dataSource', JSON.parse(data.d));
                Supplier_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'SupplierName'
                });
            }
            $supplierPanel.dxLoadPanel("hide");
            DoLog("<-- Load Customer List:: End");
        },
        error: function (xhr, msg) {
            $voucherPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//New Supplier
function newSupplier() {
    GotoPageNewTab("portal/stock_in_supplier");
}
//#endregion Search Supplier Panel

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
        //{
        //    "StatusID": "Cancel",
        //    "StatusName": "Cancel"
        //}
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
            if (e.value === "null" || e.value == null || e.value == "") {
                $statusID.val("New");
            }
            else {
                $statusID.val(e.value);
            }
        }
    }).dxLookup('instance');
}

//#endregion

//#region Functions for Credit Paid Date

/* Description : Declaration dev express function for Credit Paid date */
function delcDxForPaidDate() {
    Paid_DxDateBox = $paidDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        max: date.setHours(date.getHours() + 1),
        onValueChanged: function (data) {
            Paid_Date = convertDateTime(Paid_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

//#endregion

//#region Functions for Credit Paid Form

/* Description : Declaration dev express functions for Credit Paid Form */
function delcDxAndEventsForPaid() {

    $savePaidBtn.on('click', function () {
        saveCreditPaid(false);
    });
    $newPaidBtn.on('click', loadNewPaidForm);
    $closeURLBtn.on('click', closeURL);
    $deletePaidBtn.on('click', deletePaidRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new Credit Paid Form */
function loadNewPaidForm() {
    Pace.start();
    $('.parsley-errors-list').hide();
    loadNewPaidItemForm();
    $totalAmount.focus();
    isSaveEvtDisable = false;

    $paidID.val("");
    $paidNo.val("");
    $other1Title.val("");
    $other1Amount.val("0");
    Other1_DxNumberBox.option('value', "0");
    $paidRemark.val("");
    $totalAmount.val("0");
    $paidAmount.val("0");
    $supplierID.val("");
    Supplier_DxAutoComplete.option('value', "");
    $supplierAutoComplete.dxAutocomplete('instance').focus();
    $paidDateBox.dxDateBox({
        value: new Date()
    });
    $statusID.val("New");
    $statusLookup.dxLookup('instance').option('value', $statusID.val());
    CheckPaidStatus();

    $("#tb_paidnumber").html("");
    $("#tb_paidnumber_bredcrud").css("display", "none");

    PaidItem_DxDataGrid.option('dataSource', null);
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }
    window.history.replaceState({}, document.title, "payable_note");
}

/* Description : Getting detail information of selected Credit Paid ID
 * Parameter   : id (Credit Paid ID)
 * Return      : Json object of selected Credit Paid Record */
function getCreditPaid(id) {
    DoLog("<--Get Credit Paid Info :: Start");
    $paidFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaid.asmx/GetCreditPaid",
        data: JSON.stringify({
            paid_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $paidID.val(data.d["CreditPaidID"]);
                $paidNo.val(data.d["CreditPaidNo"]);
                $paidNumber.html(data.d["CreditPaidNo"]);
                $bredcrud.css("display", "block");

                $totalAmount.val(NumberWithCommas(data.d["VouncherAmount"]));
                $other1Title.val(data.d["OtherTitle1"]);
                $other1Amount.val(data.d["OtherAmount1"]);
                Other1_DxNumberBox.option('value', data.d["OtherAmount1"]);
                $paidAmount.val(NumberWithCommas(data.d["PaidAmount"]));
                $paidRemark.val(data.d["Remark"]);
                var Paid_Date = new Date(JsonDateToFormat(data.d["PaidDate"]));
                if (data.d["PaidDate"] == null) {
                    $paidDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $paidDateBox.dxDateBox({
                        value: Paid_Date
                    });
                }
                $statusID.val(data.d["Status"]);
                $statusLookup.dxLookup('instance').option('value', data.d["Status"]);
                $("#hf_supplier_id").val(data.d["SupplierID"]);
                $('#lookup_supplier').dxAutocomplete("instance").option('value', data.d["SupplierName"]);
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                CheckPaidStatus();
                loadVoucherList();
                Load_AutoComplete_Voucher_List();
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $paidFormPanel.loading('stop');
            DoLog("<--Get Credit Paid :: End");
        },
        error: function (xhr, msg) {
            $paidFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Credit Paid Form
 * Return      : Return saving result string , Credit Paid ID and No. */
function saveRecordValidationPaidForm() {

    var parsleyForm = $paidForm.parsley();
    parsleyForm.validate();
    if ($("#hf_supplier_id").val() == "" || $("#hf_supplier_id").val() == null) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function saveCreditPaid(isPaidItemSave) {
    var date = Paid_Date;
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Credit Paid Form :: Start");
        if (saveRecordValidationPaidForm() == false)
            return;
        $paidFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaid.asmx/SaveCreditPaid",
            data: JSON.stringify({
                paid_id: $paidID.val(),
                paid_date: Paid_Date,
                supplier_id: $("#hf_supplier_id").val(),
                voucher_amt: $totalAmount.val(),
                other1: $other1Title.val(),
                other1_amt: $other1Amount.val(),
                paid_amt: $paidAmount.val(),
                remark: $paidRemark.val(),
                status: $statusID.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            asyn: false,
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $paidID.val(data.d.toString().split('~')[1]);
                    $paidNo.val(data.d.toString().split('~')[2]);
                    $paidNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("ul.parsley-errors-list").css("display", "none");
                    $voucherAutoComplete.dxAutocomplete('instance').focus();
                    if (isPaidItemSave) {
                        savePaidItemToDb();
                    }

                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                CheckPaidStatus();
                Load_AutoComplete_Voucher_List();
                $paidFormPanel.loading('stop');
                DoLog("<-- Save Purchase Order Form :: End");
            },
            error: function (xhr, msg) {
                $paidFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

/* Description : Deleting data of selected Purchase Order 
 * Return      : Return deleting result string */
function deletePaidRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteCreditPaid");
}
function deleteCreditPaid() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Credit Paid Record :: Start");
        $paidFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaid.asmx/DeleteCreditPaid",
            data: JSON.stringify({
                paid_id: $paidID.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewPaidForm();
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                Load_AutoComplete_Voucher_List();

                $paidFormPanel.loading('stop');
                DoLog("<-- Delete Credit Paid Record :: End");
            },
            error: function (xhr, msg) {
                $paidFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

//#region Functions for Check Status
function CheckPaidStatus() {
    if ($statusID.val() != 'New') {
        $savePaidBtn.attr('disabled', 'disabled');
        $deletePaidBtn.attr('disabled', 'disabled');
        $savePaidItemBtn.attr('disabled', 'disabled');
        $newPaidItemBtn.attr('disabled', 'disabled');
        isSaveEvtDisable = true;

    }
    else {
        $savePaidBtn.removeAttr('disabled');
        $deletePaidBtn.removeAttr('disabled');
        $savePaidItemBtn.removeAttr('disabled');
        $newPaidItemBtn.removeAttr('disabled');
        isSaveEvtDisable = false;
    }
    if ($statusID.val() != "New") {
        $("#gv_voucherItem").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false
            }
        }).dxDataGrid("instance");
    }
    else {
        $("#gv_voucherItem").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true
            }
        }).dxDataGrid("instance");
    }
}

//#endregion

/* Description : Viewing changing log of selected Purchase Order Record  */
function goToLog() {
    if ($paidID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $paidID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/payable_notes');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Purchase Order of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaid.asmx/do_single_search",
            data: JSON.stringify({
                search_text: $searchSingleInput.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    getCreditPaid(data.d.toString().split('~')[1]);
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

//#region Numberbox Function

function delcDxNumberbox() {
    if ($other1Amount.val() == "") { $other1Amount.val(0) }
    if ($totalAmount.val() == "") { $totalAmount.val(0) }
    Other1_DxNumberBox = $other1AmountNumberBox.dxNumberBox({
        placeholder: "Enter Other1 Amount",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            var test = NumberWithCommas(data.value);
            $other1Amount.val(test);
            var item_cost = $totalAmount.val().split(',').join('');
            var other_1 = $other1Amount.val().split(',').join('');
            var total = parseInt(item_cost) + parseInt(other_1);
            $paidAmount.val(NumberWithCommas(total));
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }

        }
    }).dxNumberBox("instance");

    VoucherPaid_DxNumberBox = $voucherPaidNumberBox.dxNumberBox({
        placeholder: "Enter Paid Amount",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onEnterKey: function (data) {
            savePaidItemToDb();
        },
        onValueChanged: function (data) {
            $voucherPaidAmount.val(data.value);
            VoucherPaid_DxNumberBox.option('value', data.value);

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }

        }
    }).dxNumberBox("instance");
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

//#region Functions for Credit Paid Item

/* Description : Declaration dev express functions for Credit Paid Item Form */
function delcDxAndEventForPaidItem() {
    var columnHeaderPaidItem = [
        {
            caption: "Voucher",
            dataField: "PONo",
            allowHeaderFiltering: true,
            width: "50%"
        },

        {
            dataField: "ItemAmount",
            caption: "Paid Amount",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "10%"
        }

    ];
    PaidItem_DxDataGrid = $paidItemDataGrid.dxDataGrid({
        showBorders: true,
        width: '100%',
        rowAlternationEnabled: true,
        keyExpr: "CreditPaidItemID",
        selection: {
            mode: "single"
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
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
        showRowLines: true,

        columns: columnHeaderPaidItem,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        summary: {
            totalItems: [
                {
                    column: "PONo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "ItemAmount",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: " total: {0}"
                }]
        },
        groupPanel: {
            visible: false
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                $("#tb_item_id").val(selectedItems.data["CreditPaidItemID"]);
                $("#hf_voucher_id").val(selectedItems.data["Remark"]);
                $('#lookup_voucher_no').dxAutocomplete("instance").option('value', selectedItems.data["PONo"]);
                VoucherItem_DxAutoComplete.option('value', selectedItems.data["PONo"]);
                $voucherRemainAmount.val(selectedItems.data["RemainAmount"]);
                VoucherPaid_DxNumberBox.option('value', selectedItems.data["ItemAmount"]);
                $voucherPaidAmount.val(selectedItems.data["ItemAmount"]);
                CheckPaidStatus();
            }
        },
        onRowRemoved: function (e) {
            deletePaidItem(e.data.CreditPaidItemID);
        }
    }).dxDataGrid("instance");

    $savePaidItemBtn.on('click', savePaidItem);
    $newPaidItemBtn.on('click', loadNewPaidItemForm);
}

/* Description : Load request item list by Purchase Order ID
 * Parameter   : mr_id (Purchase Order ID)
 * Return      : Json object string of selected Purchase Order */
function loadPaidItemListById(paid_id) {
    DoLog("<-- Credit Receive item list  :: Start");

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaidItem.asmx/GetCreditPaidItem",
        data: JSON.stringify({
            paid_id: paid_id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                PaidItem_DxDataGrid.option('dataSource', JSON.parse(data.d));
                var reslut = JSON.parse(data.d);
                $(".acceptCount").text(reslut.length);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-- Credit Paid item list  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}


//#region Functions for Voucher

/* Description : Declaration dev express for Item */
function delcDxForItem() {
    VoucherItem_DxAutoComplete = $voucherAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
            if ($voucherID.val() != null && $voucherID.val() != "")
            VoucherPaid_DxNumberBox.focus();
        },
        onValueChanged: function (data) {
            if ($("#hf_supplier_id").val() == "" || $("#hf_supplier_id").val() == null) {
                saveCreditPaid();
                $supplierAutoComplete.dxAutocomplete('instance').focus();
                $voucherID.val("");
                VoucherItem_DxAutoComplete.option('value', "");
            }
            Load_AutoComplete_Voucher_List();

        },

        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $voucherID.val(data.selectedItem.POID);
                if ($voucherPaidAmount.val() == "" || $voucherPaidAmount.val() == null || $voucherPaidAmount.val() == 0) {
                    $voucherPaidAmount.val(data.selectedItem.Balance);
                    VoucherPaid_DxNumberBox.option('value', data.selectedItem.Balance);
                }
                $voucherRemainAmount.val(data.selectedItem.Balance);
                loadPaidItemListById($paidID.val());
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
                    if ($("#hf_supplier_id").val() == "" || $("#hf_supplier_id").val() == null) {
                        saveCreditPaid();
                        $supplierAutoComplete.dxAutocomplete('instance').focus();
                    }
                    else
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
                    newVoucherItem();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");


    VoucherItem_DxPopup = $voucherPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Voucher",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    $voucherPanel.dxLoadPanel({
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
            dataField: "PONo",
            caption: "PO No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }, {
            dataField: "PODate",
            caption: "PO Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            sortOrder: "desc"
        },
        {
            dataField: "DueDate",
            caption: "Due Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls'
        },
        {
            dataField: "SupplierName",
            caption: "Supplier Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "Balance",
            caption: "Credit Paid Remain",
            cssClass: 'cls'
        }
    ];
    VoucherItem_DataGrid = $voucherDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "POID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Voucher No List",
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
                column: "PONo",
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
            placeholder: "Search Voucher...",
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
                            newVoucherItem();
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
                            loadVoucherList();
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
                if (CurrentSearchPopupControl == "lookup_voucher_no") {
                    VoucherItem_DxPopup.hide();
                }

                $voucherID.val(data.POID);
                VoucherItem_DxAutoComplete.option('value', data.PONo);

                $("input[id=hf_voucher_id]").parsley().reset();
                $voucherPaidAmount.val(data.Balance);
                VoucherPaid_DxNumberBox.option('value', data.Balance);
                VoucherItem_DataGrid.clearSelection();
                VoucherPaid_DxNumberBox.focus();
            }
        }

    }).dxDataGrid("instance");
}

/* Description : Showing item popup form when click search icon in the item text box */
function searchItemPopup() {
    CurrentSearchPopupControl = "lookup_voucher_no";
    VoucherItem_DxPopup.show();
}

/* Description : Clear selected ID and name of item and close popup form of item */
function clearSelectedItem() {
    if (CurrentSearchPopupControl == "lookup_voucher_no") {
        $voucherID.val("");
        $voucherPaidAmount.val("0");
        VoucherPaid_DxNumberBox.option('value', 0);
        VoucherItem_DxAutoComplete.option('value', "");
    }

    VoucherItem_DxPopup.hide();
}

/* Description : Getting item list
   Return      : Json object string of item list */
function loadVoucherList() {
    DoLog("<-- Load Voucher List:: Start");
    $voucherPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/SearchAllCreditPaidJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: "",
            supplier_id: $("#hf_supplier_id").val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                VoucherItem_DataGrid.option('dataSource', JSON.parse(data.d));
                VoucherItem_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'VoucherNoAndAmount'
                });
            }
            $voucherPanel.dxLoadPanel("hide");
            DoLog("<-- Load Voucher List:: End");
        },
        error: function (xhr, msg) {
            $voucherPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

/* Description : Requesting new item record */
function newVoucherItem() {
    GotoPageNewTab("portal/purchase_order");
}

//#endregion

//#region Save Paid Item
/* Description : Saving data of Credit Paid Item Form
 * Return      : Return saving result string */
function saveRecordValidationPaidItemForm() {
    if ($voucherID.val() == "") {
        ShowErrorBoxMessage("Please fill Voucher No .");
        return false;
    }
    return true;
}
function savePaidItem() {
    if ($paidID.val() == '' || $paidID == undefined) {
        saveCreditPaid(true);
    } else {
        savePaidItemToDb();
    }
}

function savePaidItemToDb() {
    if (!saveRecordValidationPaidItemForm())
        return;

    DoLog("<-- Save Credit Paid Item :: Start");
    $paidItemForm.loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaidItem.asmx/SaveCreditPaidItem",
        data: JSON.stringify({
            paiditem_id: $paidItemID.val(),
            paid_id: $paidID.val(),
            ref_id: $voucherID.val(),
            remain_amt: $voucherRemainAmount.val(),
            voucher_amt: $voucherPaidAmount.val(),
            remark: $voucherID.val(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        asyn: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                loadPaidItemListById($paidID.val());
                loadNewPaidItemForm();
                getCreditPaid($paidID.val());
                Load_AutoComplete_Voucher_List();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            $paidItemForm.loading('stop');
            DoLog("<-- Save Credit Paid Item :: End");
        },
        error: function (xhr, msg) {
            $paidItemForm.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
//#endregion

function Load_AutoComplete_Voucher_List() {

    DoLog("<-- Load_AutoComplete_Voucher_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_PO.asmx/GetAllPONoJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'supplier_id':'" + $("#hf_supplier_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $voucherAutoComplete.dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'PONo'
                });
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Voucher_List : End");
}

/* Description : Deleting data of Credit Paid Item
 * Return      : Return deleting result string */
function deletePaidItemConfirmation(PaidItemID) {
    ShowConfirmation("Are you sure you want to delete?", "deletePaidItem", PaidItemID);
}
function deletePaidItem(id) {
    DoLog("<-- Delete_Item :: Start");
    $paidItemForm.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditPaidItem.asmx/DeleteCreditPaidItem",
        data: JSON.stringify({
            paiditem_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d.toString().split('~')[0] == "Success") {
                loadNewPaidItemForm();
                ShowSuccessMessage("Deleted.");
                getCreditPaid($paidID.val());
                loadPaidItemListById($paidID.val());
            }
            else if (data.d.indexOf("Permission") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            $paidItemForm.loading('stop');
            DoLog("-->Delete_Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Loading new Purchase Order(PO) Item Form */
function loadNewPaidItemForm() {
    $paidItemID.val("");
    $voucherID.val("");
    VoucherItem_DxAutoComplete.option('value', "");
    $voucherPaidAmount.val("0");
    VoucherPaid_DxNumberBox.option('value', "0");
    $voucherAutoComplete.dxAutocomplete(('instance')).focus();
    $("ul.parsley-errors-list").css("display", "none");

}
//#endregion

//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    saveCreditPaid(false);
}

function KeyBoardRefreshEvent() {
    getCreditPaid($paidID.val());
}

function KeyBoardNewEvent() {
    loadNewPaidForm();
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
            ",'refType':'" + "CreditPaid" + "' " +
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

