//#region Module Description
/*
  *Module Name         : Credit Receive Form
  *Date of creation    : 02/02/2022
  *Author              : nang nilar htun

  *Summary of module
  

  *Functions in module
    <!--  Functions for Credit Receive Date --!>
    1.delcDxForReceiveDate()
        
    <!--  Functions for Customer --!>
    2.delcDxForCustomer()
    3.loadCustomerList()
    4.searchCustomerPopup()
    5.clearSelectedCustomerValue()
    6.newRequestCustomer()

    <!--  Functions for Credit Receive Form --!>
    7.delcDxAndEventsForReceive()
    8.loadNewReceiveForm()
    9.getCreditReceive(id)
    10.saveRecordValidationReceiveForm()
    11.saveCreditReceive()
    12.deleteCRRecordComfirmation()
    13. deleteCreditReceive()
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
    22.delcDxAndEventForReceiveItem()
    23.loadCreditReceiveListbyId(receive_id)
    24.getReceiveItemsDetail(id)
    25.saveRecordValidationReceiveItemForm()
    26.saveReceiveItem()
    27.deleteReceiveItemConfirmation()
    28.deleteReceiveItem()
    29.loadNewReceiveItemForm()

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

/* Variables for Credit Receive Date*/
var Receive_DxDateBox = "";
var Receive_Date = convertDateTime(new Date());
var $receiveDateBox = $("#dtp_receive_on");
var date = new Date();
var isSaveEvtDisable = false;
var vochersItemsList = "";
/* Variables for Status*/
var Status_DxLookup = "";
var $statusLookup = $("#lookup_status");
var $statusID = $('#hf_status');
$("#lbl_creditbalance").html("");
/* Variables for Purchase Order*/
var $receiveID = $("#tb_id");
var $receiveNo = $("#tb_no");
var $customerID = $("#hf_customer_id");
var $customerAutoComplete = $("#lookup_customer");
var $customerPopup = $("#popup_customer_search");
var $customerPanel = $("#panel_list_background2");
var $customerDataGrid = $("#gridContainer_customerSearch");
var $totalAmount = $("#tb_total_amount");
var $other1Title = $("#tb_other1_title");
var $other1AmountNumberBox = $("#tb_other1_amount");
var $other1Amount = $('#hf_other1_amount');
var $receiveAmount = $("#tb_receive_amount");
var $receiveRemark = $("#tb_remark");
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $receiveForm = $('#Receive_Form_detail');
var $receiveFormPanel = $("#Receive_Form_Panel");
var $saveReceiveBtn = $("#saveReceive_Btn");
var $saveTotalReceive_Btn = $("#saveTotalReceive_Btn");
var $newReceiveBtn = $("#newReceive_Btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deleteReceiveBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");
var $receiveNumber = $("#tb_receivenumber");
var $bredcrud = $("#tb_receivenumber_bredcrud");



/* Variables for Credit Receive Item*/
var $receiveItemID = $("#tb_item_id");
var VoucherItem_DxPopup = "";
var VoucherItem_DxAutoComplete = "";
var VoucherItem_DataGrid = "";
var $voucherID = $("#hf_voucher_id");
var $voucherAutoComplete = $("#lookup_voucher_no");
var $voucherPopup = $("#popup_voucher_search");
var $voucherPanel = $("#voucher_list_panel");
var $voucherDataGrid = $("#gridContainer_VoucherSearch");
var $voucherReceiveAmount = $('#hf_receive_amt_id');
var $voucherDisAmount = $('#hf_dis_amt_id');
var $voucherRemainAmount = $('#tb_remain_amount');
var $voucherReceiveNumberBox = $('#tb_item_receive_amt');
var $voucherDiscountNumberBox = $('#tb_item_dis_amt');
var $saveReceiveItemBtn = $("#btn_item_save");
var $newReceiveItemBtn = $("#btn_item_new");
var ReceiveItem_DxDataGrid = "";
var $receiveItemDataGrid = $("#gv_voucherItem");
var $receiveItemRecordInfo = $("#lbl_addon");
var $receiveItemForm = $("#ReceiveItem_form");
var $receiveItemBtns = $("#receiveItem_Btns");
var isReload = true;

$(function () {
    $('title').html(get_current_organization_title() + "Credit Note");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_creditrereceive').addClass('active-link');
    AutoScrollToGroupMenu('menu_creditrereceive');
    checkedSinglePage();

    delcDxForReceiveDate();
    delcDxForCustomer();
    loadCustomerList();
    delcDxForStatus();
    delcDxAndEventsForReceive();
    delcDxNumberbox();
    delcDxForItem();
    delcDxAndEventForReceiveItem();
    if (GetURLData('id') != null && GetURLData('id') != "") {
        getCreditReceive(GetURLData('id'));
        loadReceiveItemListById(GetURLData('id'));
    }
    else {
        loadNewReceiveForm();
    }
});

//#region Functions for Credit Receive
function getCode(value) {
    var match = value.match(/\((.*?)\)/);
    return match ? match[1] : "";
}

//#region Search Customer Panel
//Creating  look up box 
var searchValue = "";
function delcDxForCustomer() {
    Customer_DxAutoComplete = $customerAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Customer",
        onEnterKey: function (e) {
            var instance = $("#lookup_customer").dxAutocomplete("instance");
            var value = (instance.option("value") || "").trim().toLowerCase();

            var items = instance.option("dataSource");

            var customer = items.find(x =>
                getCode(x.CustomerName_Code).toLowerCase() === value.trim().toLowerCase()
            );

            if (customer) {
                $("#hf_customer_id").val(customer.CustomerID);
                saveCreditReceive();   

               
            } else {
                DevExpress.ui.notify("Customer not found", "warning", 2000);
            }
        },
    
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $customerID.val(data.selectedItem.CustomerID);
                $customerAutoComplete.val(data.selectedItem.CustomerName);
                GetPatientCreditBalanceStatus(data.selectedItem.CustomerID);
                $("input[id=hf_customer_id]").parsley().reset();
                loadVoucherList();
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
                    searchCustomerPopUp();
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
                    newCustomer();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");

    Customer_DxPopup = $customerPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    $customerPanel.dxLoadPanel({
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
    Customer_DataGrid = $customerDataGrid.dxDataGrid({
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
            fileName: "Customer List",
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
                            newCustomer();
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
                            clearSelectedCustomer();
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
                            searchValue = Customer_DataGrid.option("searchPanel.text");
                            loadCustomerList();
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
                if (CurrentSearchPopupControl == "lookup_customer") {
                    Customer_DxPopup.hide();
                }
                $customerID.val(data.CustomerID);
                GetPatientCreditBalanceStatus(data.CustomerID);
                Customer_DxAutoComplete.option('value', data.CustomerName);
                loadVoucherList();
                $("input[id=hf_customer_id]").parsley().reset();
                Customer_DataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");
}
//Search the information

function searchCustomerPopUp() {
    CurrentSearchPopupControl = "lookup_customer";
    Customer_DxPopup.show();
}
//Clear Value

function clearSelectedCustomer() {
    if (CurrentSearchPopupControl == "lookup_customer") {
        $customerID.val("");
        $("#lbl_creditbalance").html("");
        Customer_DxAutoComplete.option('value', "");
    }
    Customer_DxPopup.hide();
}
function GetPatientCreditBalanceStatus(id) {
    DoLog("<--Get Customer Info :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetPatientCreditBalanceStatus",
        data: JSON.stringify({
            customerId: id,

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $.each(result, function (key, value) {
                    $("#lbl_creditbalance").html("Credit Limit :" + value["RemainingBalance"]);
                });
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

            DoLog("<--Get Customer Info :: End");
        },
        error: function (xhr, msg) {

            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}
function loadCustomerList() {
    DoLog("<-- Load Customer List:: Start");
    $customerPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SearchAllCustomerDetailJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: searchValue
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Customer_DataGrid.option('dataSource', JSON.parse(data.d));
                Customer_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'CustomerName_Code'
                });
            }
            $customerPanel.dxLoadPanel("hide");
            DoLog("<-- Load Customer List:: End");
        },
        error: function (xhr, msg) {
            $voucherPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//New Customer
function newCustomer() {
    GotoPageNewTab("portal/mst_patient");
}
//#endregion Search Customer Panel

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

//#region Functions for Credit Receive Date

/* Description : Declaration dev express function for Credit Receive date */
function delcDxForReceiveDate() {
    Receive_DxDateBox = $receiveDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        max: date.setHours(date.getHours() + 1),
        onValueChanged: function (data) {
            Receive_Date = convertDateTime(Receive_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

//#endregion

//#region Functions for Credit Receive Form

/* Description : Declaration dev express functions for Credit Receive Form */
function delcDxAndEventsForReceive() {

    $saveReceiveBtn.on('click', function () {
        saveCreditReceive(false);
    });
    $newReceiveBtn.on('click', loadNewReceiveForm);
    $saveTotalReceive_Btn.on('click', SaveBtnTotalReceive);
    $closeURLBtn.on('click', closeURL);
    $deleteReceiveBtn.on('click', deleteReceiveRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}
function SaveBtnTotalReceive() {
    let creditBalance = Math.abs(
        parseFloat($("#lbl_creditbalance").text().toString().split("-")[1]) || 0
    );

    let receiveTotal = parseFloat($("#tb_receiveTotal_amount").val()) || 0;

    if (receiveTotal > creditBalance) {
        ShowErrorBoxMessage("Oops," + "Balance is less than Receive Amount");
    }
    else
    {
        saveReceiveMultipleItemToDb(vochersItemsList);
        alert(receiveTotal)
    }
  
}
/* Description : Loading new Credit Receive Form */
function loadNewReceiveForm() {
    Pace.start();
    $('.parsley-errors-list').hide();
    loadNewReceiveItemForm();
    $totalAmount.focus();
    isSaveEvtDisable = false;
    $receiveID.val("");
    $("#lbl_creditbalance").html("");
    $receiveNo.val("");
    $other1Title.val("");
    $other1Amount.val("0");
    Other1_DxNumberBox.option('value', "0");
    $receiveRemark.val("");
    $totalAmount.val("0");
    $receiveAmount.val("0");
    $customerID.val("");
    Customer_DxAutoComplete.option('value', "");
    $customerAutoComplete.dxAutocomplete(('instance')).focus();
    $receiveDateBox.dxDateBox({
        value: new Date()
    });
    $statusID.val("New");
    $statusLookup.dxLookup('instance').option('value', $statusID.val());
    CheckReceiveStatus();

    $("#tb_receivenumber").html("");
    $("#tb_receivenumber_bredcrud").css("display", "none");
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }
    ReceiveItem_DxDataGrid.option('dataSource', null);
    window.history.replaceState({}, document.title, "credit_note");
}

/* Description : Getting detail information of selected Credit Receive ID
 * Parameter   : id (Credit Receive ID)
 * Return      : Json object of selected Credit Receive Record */
function getCreditReceive(id) {
    DoLog("<--Get Credit Receive Info :: Start");
    $receiveFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceive.asmx/GetCreditReceive",
        data: JSON.stringify({
            receive_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $receiveID.val(data.d["CreditReceivedID"]);
                $receiveNo.val(data.d["CreditReceivedNo"]);
                $receiveNumber.html(data.d["CreditReceivedNo"]);
                $bredcrud.css("display", "block");

                $totalAmount.val(NumberWithCommas(data.d["VouncherAmount"]));
                $other1Title.val(data.d["OtherTitle1"]);
                $other1Amount.val(data.d["OtherAmount1"]);
                Other1_DxNumberBox.option('value', data.d["OtherAmount1"]);
                $receiveAmount.val(NumberWithCommas(data.d["ReceivedAmount"]));
                $receiveRemark.val(data.d["Remark"]);
                var Receive_Date = new Date(JsonDateToFormat(data.d["ReceivedDate"]));
                if (data.d["ReceivedDate"] == null) {
                    $receiveDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $receiveDateBox.dxDateBox({
                        value: Receive_Date
                    });
                }
                $statusID.val(data.d["Status"]);
                $statusLookup.dxLookup('instance').option('value', data.d["Status"]);
                $("#hf_customer_id").val(data.d["CustomerID"]);
                $('#lookup_customer').dxAutocomplete("instance").option('value', data.d["CustomerName"]);
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                CheckReceiveStatus();
                loadVoucherList();
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
                GetPatientCreditBalanceStatus(data.d["CustomerID"]);
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $receiveFormPanel.loading('stop');
            DoLog("<--Get Credit Receive :: End");
        },
        error: function (xhr, msg) {
            $receiveFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Credit Receive Form
 * Return      : Return saving result string , Credit Receive ID and No. */
function saveRecordValidationReceiveForm() {

    var parsleyForm = $receiveForm.parsley();
    parsleyForm.validate();
    if ($("#hf_customer_id").val() == "" || $("#hf_customer_id").val() == null) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function saveCreditReceive(isReceiveItemSave) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Credit Receive Form :: Start");
        if (saveRecordValidationReceiveForm() == false)
            return;
        $receiveFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceive.asmx/SaveCreditReceive",
            data: JSON.stringify({
                receive_id: $receiveID.val(),
                receive_date: Receive_Date,
                customer_id: $("#hf_customer_id").val(),
                voucher_amt: $totalAmount.val(),
                other1: $other1Title.val(),
                other1_amt: $other1Amount.val(),
                receive_amt: $receiveAmount.val(),
                remark: $receiveRemark.val(),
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
                    $receiveID.val(data.d.toString().split('~')[1]);
                    $receiveNo.val(data.d.toString().split('~')[2]);
                    $receiveNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("ul.parsley-errors-list").css("display", "none");
                    $voucherAutoComplete.dxAutocomplete(('instance')).focus();
                    if (isReceiveItemSave) {
                        saveReceiveItemToDb();
                    }
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                CheckReceiveStatus();
                $receiveFormPanel.loading('stop');
                DoLog("<-- Save Purchase Order Form :: End");
            },
            error: function (xhr, msg) {
                $receiveFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

/* Description : Deleting data of selected Purchase Order 
 * Return      : Return deleting result string */
function deleteReceiveRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteCreditReceive");
}
function deleteCreditReceive() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Credit Receive Record :: Start");
        $receiveFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceive.asmx/DeleteCreditReceive",
            data: JSON.stringify({
                receive_id: $receiveID.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewReceiveForm();
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $receiveFormPanel.loading('stop');
                DoLog("<-- Delete Credit Receive Record :: End");
            },
            error: function (xhr, msg) {
                $receiveFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

//#region Functions for Check Status
function CheckReceiveStatus() {
    if ($statusID.val() != 'New') {
        $saveReceiveBtn.attr('disabled', 'disabled');
        $saveTotalReceive_Btn.attr('disabled', 'disabled');
        $deleteReceiveBtn.attr('disabled', 'disabled');
        $saveReceiveItemBtn.attr('disabled', 'disabled');
        $newReceiveItemBtn.attr('disabled', 'disabled');
        isSaveEvtDisable = true;
    }
    else {
        $saveReceiveBtn.removeAttr('disabled');
        $saveTotalReceive_Btn.removeAttr('disabled');
        $deleteReceiveBtn.removeAttr('disabled');
        $saveReceiveItemBtn.removeAttr('disabled');
        $newReceiveItemBtn.removeAttr('disabled');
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
    if ($receiveID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $receiveID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/credit_notes');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Purchase Order of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceive.asmx/do_single_search",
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
                    getCreditReceive(data.d.toString().split('~')[1]);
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
            $receiveAmount.val(NumberWithCommas(total));
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }

        }
    }).dxNumberBox("instance");

    VoucherReceive_DxNumberBox = $voucherReceiveNumberBox.dxNumberBox({
        placeholder: "Enter Receive Amount",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onEnterKey: function (data) {
            saveReceiveItemToDb();
        },
        onValueChanged: function (data) {
            $voucherReceiveAmount.val(data.value);
            VoucherReceive_DxNumberBox.option('value', data.value);

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 0;
            }

        }
    }).dxNumberBox("instance");
    VoucherDis_DxNumberBox = $voucherDiscountNumberBox.dxNumberBox({
        placeholder: "Enter Dis Amount",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onEnterKey: function (data) {
            saveReceiveItemToDb();
        },
        onValueChanged: function (data) {
            $voucherDisAmount.val(data.value);
            VoucherDis_DxNumberBox.option('value', data.value);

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

//#region Functions for Credit Receive Item

/* Description : Declaration dev express functions for Credit Receive Item Form */
function delcDxAndEventForReceiveItem() {
    var columnHeaderReceiveItem = [
        {
            caption: "Voucher",
            dataField: "InvoiceNo",
            allowHeaderFiltering: true,
            width: "30%"
        },

        {
            dataField: "ItemAmount",
            caption: "Receive Amount",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "30%"
        }  ,{
            dataField: "DepositAmount",
            caption: "Discount Amount",
            dataType: "number",
            format: {
                type: "fixedPoint",
                precision: 0
            },
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "20%"
        }

    ];
    ReceiveItem_DxDataGrid = $receiveItemDataGrid.dxDataGrid({
        showBorders: true,
        width: '100%',
        rowAlternationEnabled: true,
        keyExpr: "CreditReceivedItemID",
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
        showRowLines:true,

        columns: columnHeaderReceiveItem,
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
                    column: "ItemAmount",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: "{0}"
                }]
        },
        groupPanel: {
            visible: false
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                $("#tb_item_id").val(selectedItems.data["CreditReceivedItemID"]);
                $("#hf_voucher_id").val(selectedItems.data["Remark"]);
                $('#lookup_voucher_no').dxAutocomplete("instance").option('value', selectedItems.data["InvoiceNo"]);
                $voucherReceiveAmount.val(selectedItems.data["ItemAmount"]);
                $voucherDisAmount.val(selectedItems.data["DepositAmount"]);
                $voucherRemainAmount.val(selectedItems.data["RemainAmount"]);
                VoucherReceive_DxNumberBox.option('value', selectedItems.data["ItemAmount"]);
                VoucherDis_DxNumberBox.option('value', selectedItems.data["DepositAmount"]);
                CheckReceiveStatus();
                //VoucherReceive_DxNumberBox.focus();
            }
        },
        onRowRemoved: function (e) {
            deleteReceiveItem(e.data.CreditReceivedItemID);
        }
    }).dxDataGrid("instance");

    $saveReceiveItemBtn.on('click', saveReceiveItem);
    $newReceiveItemBtn.on('click', loadNewReceiveItemForm);
}

/* Description : Load request item list by Purchase Order ID
 * Parameter   : mr_id (Purchase Order ID)
 * Return      : Json object string of selected Purchase Order */
function loadReceiveItemListById(receive_id) {
    DoLog("<-- Credit Receive item list  :: Start");
   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceiveItem.asmx/GetCreditReceiveItem",
        data: JSON.stringify({
            receive_id: receive_id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                ReceiveItem_DxDataGrid.option('dataSource', JSON.parse(data.d));    
                var reslut = JSON.parse(data.d);
                $(".acceptCount").text(reslut.length);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-- Credit Receive item list  :: End");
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
            VoucherReceive_DxNumberBox.focus();
        },
        onValueChanged: function (data) {
            if ($("#hf_customer_id").val() == "" || $("#hf_customer_id").val() == null) {
                saveCreditReceive();

                $customerAutoComplete.dxAutocomplete(('instance')).focus();             
                $voucherID.val("");
                VoucherItem_DxAutoComplete.option('value', "");                
            }
        },
    
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $voucherID.val(data.selectedItem.InvoiceID);
                $voucherReceiveAmount.val(data.selectedItem.Balance);
                VoucherReceive_DxNumberBox.option('value', data.selectedItem.Balance);
                loadReceiveItemListById($receiveID.val());
                $voucherRemainAmount.val(data.selectedItem.Balance);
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
                    if ($("#hf_customer_id").val() == "" || $("#hf_customer_id").val() == null) {
                        saveCreditReceive();
                        $customerAutoComplete.dxAutocomplete(('instance')).focus();                      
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
            dataField: "InvoiceNo",
            caption: "Invoice No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "Balance",
            caption: "Credit Remain",
            cssClass: 'cls'
        }
    ];
    VoucherItem_DataGrid = $voucherDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "InvoiceID",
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
                column: "InvoiceNo",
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

                $voucherID.val(data.InvoiceID);
                VoucherItem_DxAutoComplete.option('value', data.InvoiceNo);

                $("input[id=hf_voucher_id]").parsley().reset();
                $voucherReceiveAmount.val(data.Balance);
                $voucherRemainAmount.val(data.Balance);
                VoucherReceive_DxNumberBox.option('value', data.Balance);
                VoucherItem_DataGrid.clearSelection();
                VoucherReceive_DxNumberBox.focus();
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
        $voucherReceiveAmount.val("0");
        VoucherReceive_DxNumberBox.option('value', 0);
        $voucherDisAmount.val("0");
        VoucherDis_DxNumberBox.option('value', 0);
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

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/SearchAllCreditInvoiceJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: "",
            customer_id: $("#hf_customer_id").val()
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
                vochersItemsList = JSON.parse(data.d);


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
    GotoPageNewTab("portal/lab_invoice");
}

//#endregion

//#region Save Receive Item
/* Description : Saving data of Credit Receive Item Form
 * Return      : Return saving result string */
function saveRecordValidationReceiveItemForm() {
    if ($voucherID.val() == "") {
        ShowErrorBoxMessage("Please fill Voucher No .");
        return false;
    }
    return true;
}
function saveReceiveItem() {
    if ($receiveID.val() == '' || $receiveID == undefined) {
        saveCreditReceive(true);
    } else {
        saveReceiveItemToDb();
    }
}

function saveReceiveItemToDb() {
    if (!saveRecordValidationReceiveItemForm())
        return;
    if (parseInt($voucherRemainAmount.val().split(',').join('')) < (parseInt($voucherReceiveAmount.val().split(',').join('')) + parseInt($voucherDisAmount.val().split(',').join('')))) {
        ShowErrorBoxMessage("Discount and Voucher Amount must be less than Remain Amount ");
        //$("#panel_list_background_New_order_Item").loading('stop');
        return

    }
    DoLog("<-- Save Credit Receive Item :: Start");
    $receiveItemForm.loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceiveItem.asmx/SaveCreditReceiveItem",
        data: JSON.stringify({
            receiveitem_id: $receiveItemID.val(),
            receive_id: $receiveID.val(),
            ref_id: $voucherID.val(),
            remain_amt: $voucherRemainAmount.val(),
            voucher_amt: $voucherReceiveAmount.val(),
            deposit_amt: $voucherDisAmount.val(),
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
                loadReceiveItemListById($receiveID.val());
                loadNewReceiveItemForm();
                getCreditReceive($receiveID.val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            $receiveItemForm.loading('stop');
            DoLog("<-- Save Credit Receive Item :: End");
        },
        error: function (xhr, msg) {
            $receiveItemForm.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
//#endregion
function saveReceiveMultipleItemToDb(invoices) {

    //if (!saveRecordValidationReceiveItemForm())
    //    return;

    var receiveAmount = parseFloat(
        $("#tb_receiveTotal_amount").val().replace(/,/g, '')
    ) || 0;

    var discountAmount = parseFloat(
        $voucherDisAmount.val().replace(/,/g, '')
    ) || 0;

    var result = calculateReceiveAllocation(invoices, receiveAmount);

    if (result.remainingAmount > 0) {
        ShowErrorBoxMessage(
            "Receive amount is greater than the total remaining balance."
        );
        return;
    }

    DoLog("<-- Save Credit Receive Item :: Start");
    $receiveItemForm.loading();
    for (var i = 0; i < result.allocation.length; i++) {

        var item = result.allocation[i];

        saveMultiReceiveItem(
            item.InvoiceID,
            item.ReceiveAmount
        );
        getCreditReceive($receiveID.val());
    }
}

function saveMultiReceiveItem(invoiceId, receiveAmount) {

    $.ajax({
        url: baseUrl() +
            "Modules/EMR/WebServices/WebService_Fin_CreditReceiveItem.asmx/SaveCreditReceiveItem",

        data: JSON.stringify({
            receiveitem_id: $receiveItemID.val(),
            receive_id: $receiveID.val(),
            ref_id: invoiceId,

            remain_amt: receiveAmount,
            voucher_amt: receiveAmount,
            deposit_amt: 0,
            remark: invoiceId,
            RequestID: get_current_user_id()
        }),

        dataType: 'json',
        type: "POST",
        async: false,
        contentType: "application/json; charset=utf-8",

        success: function (data) {

            if (data.d.toString().split('~')[0] != "Success") {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
        },

        error: function (xhr, msg) {
            LogJSError(
                'Web Service Fail: ' +
                msg +
                '\n' +
                xhr.responseText
            );
        }
    });
}
function calculateReceiveAllocation(invoices, receiveAmount) {

    receiveAmount = parseFloat(receiveAmount) || 0;

    var remainingAmount = receiveAmount;
    var allocation = [];

    invoices.sort(function (a, b) {
        return new Date(a.CreatedOn) - new Date(b.CreatedOn);
    });

    for (var i = 0; i < invoices.length; i++) {

        if (remainingAmount <= 0)
            break;

        var balance = parseFloat(invoices[i].Balance) || 0;

        if (balance <= 0)
            continue;

        var allocatedAmount = Math.min(balance, remainingAmount);

        allocation.push({
            InvoiceID: invoices[i].InvoiceID,
            InvoiceNo: invoices[i].InvoiceNo,
            Balance: balance,
            ReceiveAmount: allocatedAmount
        });

        remainingAmount -= allocatedAmount;
    }

    return {
        allocation: allocation,
        remainingAmount: remainingAmount
    };
}
/* Description : Deleting data of Credit Receive Item
 * Return      : Return deleting result string */
function deleteReceiveItemConfirmation(ReceiveItemID) {
    ShowConfirmation("Are you sure you want to delete?", "deleteReceiveItem", ReceiveItemID);
}
function deleteReceiveItem(id) {
    DoLog("<-- Delete_Item :: Start");
    $receiveItemForm.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_CreditReceiveItem.asmx/DeleteCreditReceiveItem",
        data: JSON.stringify({
            receiveitem_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d.toString().split('~')[0] == "Success") {
                loadNewReceiveItemForm();
                ShowSuccessMessage("Deleted.");
                getCreditReceive($receiveID.val());
                loadReceiveItemListById($receiveID.val());
            }
            else if (data.d.indexOf("Permission") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }

            $receiveItemForm.loading('stop');
            DoLog("-->Delete_Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Loading new Purchase Order(PO) Item Form */
function loadNewReceiveItemForm() {
    $receiveItemID.val("");
    $voucherID.val("");
    VoucherItem_DxAutoComplete.option('value', "");
    $voucherReceiveAmount.val("0");
    VoucherReceive_DxNumberBox.option('value', "0");
    $voucherDisAmount.val("0");
    VoucherDis_DxNumberBox.option('value', "0");
    $voucherAutoComplete.dxAutocomplete(('instance')).focus();
    $("ul.parsley-errors-list").css("display", "none");

}
//#endregion

//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    saveCreditReceive(false);
}

function KeyBoardRefreshEvent() {
    getCreditReceive($receiveID.val());
}

function KeyBoardNewEvent() {
    loadNewReceiveForm();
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
            ",'refType':'" + "CreditReceive" + "' " +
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