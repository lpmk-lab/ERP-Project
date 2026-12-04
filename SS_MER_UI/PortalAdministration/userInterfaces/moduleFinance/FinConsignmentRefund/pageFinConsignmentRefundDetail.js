/* Variables for Status*/
var Status_DxLookup = "";
var $statusLookup = $("#lookup_status");
var $statusID = $('#hf_status');

/* Variables for Supplier*/
var $supplierID = $("#hf_supplier_id");
var $supplierAutoComplete = $("#lookup_supplier");
var $supplierPopup = $("#popup_supplier_search");
var $supplierPanel = $("#panel_list_background2");
var $supplierDataGrid = $("#gridContainer_supplierSearch");
var isSaveEvtDisable = false;
/* Variables for Consignment Refund*/
var $conRefundForm = $('#Form_detail');
var $conRefundFormPanel = $("#panel_list_background");
var $bredcrud = $("#tb_con_refund_bredcrud");
var $conRefundNumber = $("#tb_con_refund_number");
var $conRefundID = $("#tb_consignment_refund_id");
var $conRefundNo = $("#tb_no");
var $remark = $("#tb_remark");
var start_date = ConvertDate(new Date());
var end_date = ConvertDate(new Date());
var voucher_date = ConvertDate(new Date());
var $amountNumberBox = $("#tb_amount");
var $amount = $('#hf_amount');
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $saveBtn = $("#save_btn");
var $newBtn = $("#new_btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deleteBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");

$(function () {
    $('title').html(get_current_organization_title() + "Consignment Refund Detail");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_consignment_refund').addClass('active-link');
    AutoScrollToGroupMenu('menu_consignment_refund');

    checkedSinglePage();

    delcDxForSupplier();
    loadSupplierList();
    delcDxForStatus();
    delcDxNumberbox();

    $("#dtp_start_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            start_date = ConvertDate($("#dtp_start_day").dxDateBox('instance').option('value'));
        }
    });

    $("#dtp_end_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            end_date = ConvertDate($("#dtp_end_day").dxDateBox('instance').option('value'));
        }
    });

    $("#dtp_voucher_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            voucher_date = ConvertDate($("#dtp_voucher_day").dxDateBox('instance').option('value'));
        }
    });

    if (GetURLData('id') != null && GetURLData('id') != "") {
        GetConsignmentRefund(GetURLData('id'));
    }
    else {
        LoadNew();
    }

    $saveBtn.on('click', saveConsignmentRefund);
    $newBtn.on('click', LoadNew);
    $closeURLBtn.on('click', closeURL);
    $deleteBtn.on('click', deleteConRefundRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
});

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

//#region New Record
function LoadNew() {
    Pace.start();
    $('.parsley-errors-list').hide();

    $("#dtp_start_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    $("#dtp_end_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    $("#dtp_voucher_day").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });
    $("#tb_con_refund_number").html("");
    $("#tb_con_refund_bredcrud").css("display", "none");
    isSaveEvtDisable = false;
    $conRefundID.val("");
    $conRefundNo.val("");
    $supplierID.val("");
    Supplier_DxAutoComplete.option('value', "");
    $supplierAutoComplete.dxAutocomplete('instance').focus();
    $statusID.val("New");
    $statusLookup.dxLookup('instance').option('value', $statusID.val());
    $amount.val("0");
    amount_DxNumberBox.option('value', "0");
    $remark.val("");

    $recordCreatedInfo.text("");
    $recordModifiedInfo.text("");
    $saveBtn.removeAttr('disabled');
    $deleteBtn.removeAttr('disabled');
    window.history.replaceState({}, document.title, "consignment_refund");
}
//#endregion

function closeURL() {
    GotoPage('Portal/consignment_refunds');
}

//#region Search Supplier Panel
//Creating  look up box 
function delcDxForSupplier() {
    Supplier_DxAutoComplete = $supplierAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the supplier",
        onEnterKey: function (data) {
            //saveConsignmentRefund();
            amount_DxNumberBox.focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $supplierID.val(data.selectedItem.SupplierID);
                $supplierAutoComplete.val(data.selectedItem.SupplierName);
                $("input[id=hf_supplier_id]").parsley().reset();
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
                    searchSupplierPopUp();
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
            DoLog("<-- Load Supplier List:: End");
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

//#region Numberbox Function
function delcDxNumberbox() {
    if ($amount.val() == "") { $amount.val(0) }
    if ($amount.val() == "") { $amount.val(0) }
    amount_DxNumberBox = $amountNumberBox.dxNumberBox({
        placeholder: "Enter Amount",
        format: '#,##0',
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            var test = NumberWithCommas(data.value);
            $amount.val(test);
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

/* Description : Saving data of Consignment Refund Form
 * Return      : Return saving result string , Consignment Refund ID and No. */
function saveRecordValidationConFefundForm() {

    var parsleyForm = $conRefundForm.parsley();
    parsleyForm.validate();
    if ($("#hf_supplier_id").val() == "" || $("#hf_supplier_id").val() == null) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

function saveConsignmentRefund() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Consignment Refund Form :: Start");
        if (saveRecordValidationConFefundForm() == false)
            return;
        $conRefundFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Consignment_Refund.asmx/SaveConsignmentRefund",
            data: JSON.stringify({
                con_refund_id: $conRefundID.val(),
                start_day: start_date,
                end_day: end_date, 
                voucher_date: voucher_date, 
                supplier_id: $("#hf_supplier_id").val(),
                amt: $amount.val(),
                remark: $remark.val(),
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
                    $conRefundID.val(data.d.toString().split('~')[1]);
                    $conRefundNo.val(data.d.toString().split('~')[2]);
                    $conRefundNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");

                    $deleteBtn.removeAttr('disabled');
                    GetConsignmentRefund($conRefundID.val());
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("ul.parsley-errors-list").css("display", "none");
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                //CheckPaidStatus();
                $conRefundFormPanel.loading('stop');
                DoLog("<-- Save Consignment Refund Form :: End");
            },
            error: function (xhr, msg) {
                $conRefundFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function GetConsignmentRefund(con_refund_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Load Consignment Refund Detail :: Start");
        $conRefundFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Consignment_Refund.asmx/GetConRefund",
            data: JSON.stringify({
                con_refund_id: con_refund_id,
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    $conRefundID.val(data.d["ConRefundID"]);
                    $conRefundNo.val(data.d["ConRefundNo"]);
                    $('title').html(data.d["ConRefundNo"] + " | ConRefund Detail");
                    $conRefundNumber.html(data.d["ConRefundNo"]);
                    $bredcrud.css("display", "block");

                    $supplierID.val(data.d["SupplierID"]);
                    Supplier_DxAutoComplete.option('value', data.d["SupplierName"]);
                    $supplierAutoComplete.dxAutocomplete('instance').focus();
                    $statusID.val(data.d["Status"]);
                    $statusLookup.dxLookup('instance').option('value', $statusID.val());
                    $amount.val(data.d["Amount"]);
                    amount_DxNumberBox.option('value', data.d["Amount"]);
                    $remark.val(data.d["Remark"]);

                    var start_date = new Date(JsonDateToFormat(data.d["StartDate"]));
                    if (data.d["StartDate"] == null) {
                        $("#dtp_start_day").dxDateBox({
                            value: new Date()
                        });
                    }
                    else {
                        $("#dtp_start_day").dxDateBox({
                            value: start_date
                        });
                    }
                    var end_date = new Date(JsonDateToFormat(data.d["EndDate"]));
                    if (data.d["EndDate"] == null) {
                        $("#dtp_end_day").dxDateBox({
                            value: new Date()
                        });
                    }
                    else {
                        $("#dtp_end_day").dxDateBox({
                            value: end_date
                        });
                    }
                    var voucher_date = new Date(JsonDateToFormat(data.d["VoucherDate"]));
                    if (data.d["VoucherDate"] == null) {
                        $("#dtp_voucher_day").dxDateBox({
                            value: new Date()
                        });
                    }
                    else {
                        $("#dtp_voucher_day").dxDateBox({
                            value: voucher_date
                        });
                    }
                    
                    $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                    $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                    if ($statusID.val() == "Completed") {
                        $saveBtn.attr('disabled', 'disabled');
                        $deleteBtn.attr('disabled', 'disabled');
                        isSaveEvtDisable = true;

                    }

                    ShowSuccessMessage("Loaded.");
                }
                else {
                    ShowBoxMessage("Oops, we can't find the record. ");
                }
                $conRefundFormPanel.loading('stop');
                DoLog("<-- Load Consignment Refund Detail :: End");
            },
            error: function (xhr, msg) {
                $conRefundFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Consignment Refund 
 * Return      : Return deleting result string */
function deleteConRefundRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteConRefund");
}
function deleteConRefund() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete ConRefund Record :: Start");
        $conRefundFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Consignment_Refund.asmx/DeleteConRefund",
            data: JSON.stringify({
                con_refund_id: $conRefundID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    LoadNew();
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $conRefundFormPanel.loading('stop');
                DoLog("<-- Delete ConRefund Record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Viewing changing log of selected consignment refund Record  */
function goToLog() {
    if ($conRefundID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $conRefundID.val(), '_blank');
    }
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Consignment Refund of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Consignment_Refund.asmx/do_single_search",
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
                    GetConsignmentRefund(data.d.toString().split('~')[1]);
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

//shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    saveConsignmentRefund();
}

function KeyBoardRefreshEvent() {
    GetConsignmentRefund($("#tb_id").val());
}

function KeyBoardNewEvent() {
    LoadNew();
}
//end
function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "ConsignmentRefund" + "' " +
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