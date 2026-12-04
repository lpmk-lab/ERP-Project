/* URL and Title of Sale Return Page */
$('title').html(get_current_organization_title() + "Sale Return Detail");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_salereturn').addClass('active-link');

AutoScrollToGroupMenu('menu_salereturn');
$('#hf_itemgrouptype').val("Pharmacy");
Load_Status();
Load_Item_Status();
lookup_item();
lookup_location();
lookup_from_location();
lookup_to_location();
Setup_LocationToPopUp();
Setup_LocationFromPopUp();
Setup_Expire_from_PopUp();
lookup_genericname();
Setup_LocationPopUp();
Load_AutoComplete_Location_List();
Setup_itemPopUp();
numberbox();
pricebox();
discountbox();
lookup_itemUnit();
Load_ReceiptBy_List();
Load_AutoComplete_Item_List();
$("#tab-main").tabs();

//#region Hiding All id of look up combo box
$("#hf_status").hide();
$('#hf_receiptby_id').hide();
$('#hf_from_location_id').hide();
$('#hf_to_location_id').hide();
$("#hf_itemstatus").hide();
$("#hf_price").hide();
$("#hf_returnqty").hide();
$("#hf_discount").hide();
var return_item_id;
//#endregion 
var isSaveEvtDisable = false;

/* function Name -ConvertDateTime (sdate)
    Parameters :DateTime Fromat From devexpress DateTime box
    Return     :Date Time String Format(eg-2020/08/01 23:06 AM)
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
$("#dtp_return_date").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        receipt_date = ConvertDateTime($("#dtp_return_date").dxDateBox('instance').option('value'));
    }
});
//#endregion

//#region GetURL Data
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetSaleReturnDetail(GetURLData('id'));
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
        "StatusID": "Completed",
        "StatusName": "Completed"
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

//#region status item list
var item_status_id = "";
function Load_Item_Status() {
    var result = [{
        "StatusID": "Restored",
        "StatusName": "Restored"
    },
    {
        "StatusID": "Lost",
        "StatusName": "Lost"
    },
    {
        "StatusID": "Damage Change",
        "StatusName": "Damage Change"
    }
    ];
    $("#lookup_itemstatus").dxLookup({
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
                $('#hf_itemstatus').val("New");
            }
            else {
                $('#hf_itemstatus').val($("#lookup_itemstatus").dxLookup("instance").option('value'));
            }
        }
    });
    if ($("#hf_itemstatus").val() != null || $("#hf_itemstatus").val() != "") {
        $("#lookup_itemstatus").dxLookup('instance').option('value', $("#hf_itemstatus").val());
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

function GolocationDetail() {
    window.open('location_detail?id=' + $("#hf_location_id").val());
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
        async:false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var default_qty = parseFloat(data.d);
            $("#tb_def_qty").val(data.d);
            var total;
            if ($("#tb_def_qty").val() != "") {
                total = parseFloat(default_qty * $("#hf_returnqty").val());
                $("#tb_total_qty").val(total);
            }
            else {
                $("#tb_def_qty").val(1);
                total = parseFloat($("#tb_def_qty").val() * $("#hf_returnqty").val());
                $("#tb_total_qty").val(total);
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

//#region Load New Form
function LoadNew() {
    Pace.start();
    NewSaleReturnItem();
    $("#tab_detail_header").html('Create New Receipt');
    $("#tb_id").val("");
    $("#tb_ref_id").val("");
    $("#tb_no").val("");
    $("#tb_invoice_no").val("");
    $("#tb_reason").val("");
    $("#hf_status").val("New");
    $("#hf_receiptby_id").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxTextBox("instance").option('value', "");
    $("#hf_reason").val("");
    $("#hf_ref_type").val("");
    $("#hf_supplier_id").val("");
    $("#hf_country_id").val("");
    $("#tb_remark").val("");
    $("#tb_return_amount").val("");
    $("#tb_refund_amount").val("");
    $("#tb_discount").dxNumberBox('instance').option('value', '');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    isSaveEvtDisable = false;
    $("#tb_srnumber").html("");
    $("#tb_srnumber_bredcrud").css("display", "none");

    $("#dtp_return_date").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#gv_item").find(".modal-title").html("Return Item");

    CheckSaleReturnStatus();
    Load_ReceiptBy_List();
    Load_Supplier_List();
    //Load_Country_List();
    Load_Status();
    Load_Item_Status();
    var data = '';
    $("#hf_location_id").prop('required', false);
    rebuild_salereturn_item_table(data);
    $('.parsley-errors-list').hide();

    $("#hf_location_id").focus();
    $("#save").prop("disabled", false);
    $("#delete").prop("disabled", false);
    $("#save_item_btn").prop("disabled", false);
    $("#tb_invoice_no").attr('readonly', false);
    $("#gv_item").dxDataGrid({
        editing: {
            allowDeleting: true,
            confirmDelete: true,
        }
    }).dxDataGrid("instance");
    //$('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
    //    $(this).find('#hf_location_id').focus();
    //});
    $("#tb_invoice_no").focus();
    window.history.replaceState({}, document.title, "salereturn");
}
//#endregion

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
            caption: "Item Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: "30%"
        },
        {
            dataField: "ItemNo",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "15%"
        },
        {
            dataField: "TakenQty",
            caption: "Taken Qty",
            cssClass: 'cls',
            width: "15%",
            allowHeaderFiltering: false,
        },
        {
            dataField: "ReturnQty",
            caption: "Return Qty",
            cssClass: 'cls',
            width: "15%",
            allowHeaderFiltering: false,
        },
        {
            dataField: "Price",
            caption: "Price",
            cssClass: 'cls',
            width: "10%",
            allowHeaderFiltering: false,
        },
        {
            dataField: "TotalCost",
            caption: "Total Cost",
            cssClass: 'cls',
            width: "10%",
            allowHeaderFiltering: false,
        }
    ];
}

function rebuild_salereturn_item_table(data) {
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
        keyExpr: "ReturnItemID",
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
                        .text("Return Item");
                }
            });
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
            Load_ItemUnit_Name_List(e.data["ItemID"]);
        },
        onRowInserting: function (e) {
            Save_Item('', e.data["GenericID"], Item_ID, e.data["UnitID"], e.data["RefQty"], e.data["ReceiptQty"], e.data["Remark"], e.data["Price"], e.data["TotalCost"]);
            Load_ItemUnit_Name_List('All~');
        },
        onRowRemoved: function (e) {
            Delete_Item(e.data.ReturnItemID);
        },
        groupPanel: {
            visible: false
        },
        onEditorPrepared: function (options) {
            if (options.parentType == 'dataRow') {

                if (options.dataField == 'ItemID') {
                    Something = options.row.rowIndex;
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                        Load_ItemUnit_Name_List(e.value);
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
                GetReturnItemDetail(data);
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

function SaveItemRecordVerification() {
    if ($("#hf_returnqty").val() == 0) {
        ShowErrorBoxMessage("Please fill return qty. ");
        return;
    }
    if (parseInt($("#hf_returnqty").val()) > parseInt($("#tb_qty").val())) {
        ShowErrorBoxMessage("Return qty is greater than Taken qty. ");
        $("#panel_list_background_New_move_Item").loading('stop');
        return false;
    }
    var parsleyForm = $('#form_itemdetail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

function SaveSaleReturn(event) {
    var isConcurrent = IsAnotherUserLogin();
    var isNewRecord;
    if (!isConcurrent) {

        if (SaveRecordVerification() == false)
            return;

        if ($("#tb_id").val() == null || $("#tb_id").val() == "") {
            isNewRecord = true;
        }
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturn.asmx/SaveSaleReturn",
            data: "{ " +
                "'return_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'return_no':'" + $("#tb_no").val() + "' " +
                ",'return_date':'" + receipt_date + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'invoice_id':'" + $("#tb_ref_id").val() + "' " +
                ",'invoice_no':'" + $("#tb_invoice_no").val() + "' " +
                ",'reason':'" + $("#tb_reason").val() + "' " +
                ",'supplier_id':'" + $("#hf_supplier_id").val() + "' " +
                ",'receive_by':'" + $("#hf_receiptby_id").val() + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'return_amount':'" + $("#tb_return_amount").val() + "' " +
                ",'discount':'" + $("#hf_discount").val() + "' " +
                ",'refund_amount':'" + $("#tb_refund_amount").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    //UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_srnumber").html(data.d.toString().split('~')[2]);
                    $("#tb_srnumber_bredcrud").css("display", "block");
                    scrollToDiv('#tab-main');
                    var url = "";
                    GetSaleReturnDetail(data.d.toString().split('~')[1]);
                    if (event == 'GetData' && isNewRecord == true) GetDetailData();
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("#panel_list_background").loading('stop');
                    $("#lookup_item_no").dxAutocomplete('instance').focus();
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

        DoLog("-->Save_Receipt :: End ");
    }
}

function SaveSaleReturnItem() {
    DoLog("<-- Save Order Item :: Start");

    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Order information First ");
    else
        if (SaveItemRecordVerification() == false)
            return;
    Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#hf_itemstatus").val(), $("#tb_qty").val(), $("#hf_returnqty").val(), $("#tb_total_qty").val(), $("#tb_item_remark").val(), $("#hf_price").val(), $("#tb_total_cost").val());

    DoLog("-->Save Order Item  :: End ");
}

function Save_Item(return_item_id, item_id, _UOMLabel, status, take_qty, return_qty, total_qty, remark, price, total_cost) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Item :: Start");
        $("#panel_list_background2").loading();
        if (item_id == "" && generic_id == "") {
            ShowErrorBoxMessage("Please fill Item Name or Grouping.");
            return;
        }
        if ($("#hf_returnqty").val() == 0) {
            ShowErrorBoxMessage("Please fill return qty. ");
            return;
        }

        //if (parseFloat(return_qty) > parseFloat(take_qty)) {
        //    ShowErrorBoxMessage("Return qty is greater than Taken qty. ");
        //    return;
        //}
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturnItem.asmx/SaveSaleReturnItem",
            data: "{ " +
                "'return_item_id':'" + return_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'return_id':'" + $("#tb_id").val() + "' " +
                ",'item_id':'" + item_id + "' " +
                ",'unit_id':'" + _UOMLabel + "' " +
                ",'status':'" + status + "' " +
                ",'take_qty':'" + take_qty + "' " +
                ",'return_qty':'" + return_qty + "' " +
                ",'total_qty':'" + total_qty + "' " +
                ",'fromlocation_id':'" + $("#hf_from_location_id").val() + "' " +
                ",'tolocation_id':'" + $("#hf_to_location_id").val() + "' " +
                ",'remark':'" + remark + "' " +
                ",'price':'" + price + "' " +
                ",'total_cost':'" + total_cost + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background2").loading('stop');
                    //UpdateStockBalance($("#tb_id").val());
                    //ShowSuccessMessage("Saved.");
                    //BindReceiptItem($("#tb_id").val());
                    GetSaleReturnDetail($("#tb_id").val());
                    GetSaleReturnItemsDataJSON($("#tb_id").val());
                    NewSaleReturnItem();

                    //#region for expire form                
                    if (return_item_id == "") {
                        isNewItemRecord = true;
                        return_item_id = data.d.toString().split('~')[1];
                    }
                    ref_id = return_item_id;
                    Load_search_expire_List(return_item_id);
                    $("#in_qty").val(total_qty + " /");
                    $("#total_qty").val(total_qty);

                    if (ischeck_expire == false && isReload == false) {
                        DeleteAllExpire(return_item_id);
                    }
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

//#region Get
var def_qty = 0, total = 0;
function GetReturnItemDetail(id) {
    DoLog("<-- Get Receipt Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturnItem.asmx/GetReturnItemDetail",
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
                $("#tb_item_id").val(data.d["ReturnItemID"]);

                $("#hf_itemunit_id").val(data.d["UnitID"]);
                $("#hf_itemstatus").val(data.d["Status"]);
                $("#lookup_itemstatus").dxLookup('instance').option('value', data.d["Status"]);
                if(data.d["Status"] == null || data.d["Status"] == '')
                {
                    $("#hf_itemstatus").val('Restored');
                    $("#lookup_itemstatus").dxLookup('instance').option('value', 'Restored');
                }
                $("#tb_qty").val(data.d["TakenQty"]);
                $("#hf_returnqty").val(data.d["ReturnQty"]);
                $("#tb_return_qty").dxNumberBox(('instance')).option('value', data.d["ReturnQty"]);
                if (data.d["TotalQty"] != null)
                    total = data.d["TotalQty"];
                $("#tb_total_qty").val(total);               

                $("#hf_price").val(data.d["Price"]);
                $("#tb_price").dxNumberBox(('instance')).option('value', data.d["Price"]);
                $("#tb_total_cost").val(data.d["TotalCost"]);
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
                ref_id = data.d["ReturnItemID"];
                if (data.d["isCheckExpire"] == true) {
                    ischeck_expire = true;
                    $("#check_expire").css("display", "block");
                    $("#btn_item_expire").addClass("btn-success");
                    $("#btn_item_expire").removeClass("btn-dark");
                    $("#save_item_btn").removeAttr('disabled');
                }
                else {
                    ischeck_expire = false;
                    $("#check_expire").css("display", "none");
                }
                //#endregion

                $("#hf_from_location_id").val(data.d["FromLocationID"]);
                $("#hf_to_location_id").val(data.d["ToLocationID"]);

                $('#lookup_from_location').dxTextBox("instance").option('value', data.d["FromLocationName"]);
                $('#lookup_to_location').dxAutocomplete("instance").option('value', data.d["ToLocationName"]);

                $("#tb_item_remark").val(data.d["Remark"]);
                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);

                //#region for expire form
                Total_Qty = total;
                $("#in_qty").val(total + "/");
                $("#total_qty").val(total);
                isNewItemRecord = false;
                //#endregion

                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");

                $("#lookup_to_location").dxAutocomplete('instance').focus();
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

function GetDetailData() {
    var invoice_no = $("#tb_invoice_no").val();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturnItem.asmx/GetAllInvoiceItemDataJSONbyInvNo",
        data: "{ " +
            "'invoice_no':'" + invoice_no + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            ",'return_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_salereturn_item_table(data.d);
                var innerText, itemListCount;
                itemListCount = JSON.parse(data.d);

                if (itemListCount.length > 0) {
                    innerText = "Sale Return - " + "(" + itemListCount.length + ")";
                } else {
                    innerText = "Sale Return";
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

function GetSaleReturnItemsDataJSON(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturnItem.asmx/GetSaleReturnItemsDataJSON",
        data: "{ " +
            "'return_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild_salereturn_item_table(data.d);
                var innerText, itemListCount;
                itemListCount = JSON.parse(data.d);

                if (itemListCount.length > 0) {
                    innerText = "Sale Return - " + "(" + itemListCount.length + ")";
                } else {
                    innerText = "Sale Return";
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

function GetInvoiceItems() {
    //if ($("#tb_invoice_no").val() != null && $("#tb_invoice_no").val() != "") {
    SaveSaleReturn('GetData');
    //}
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
            var price;
            data.d == null ? price = 0 : price = parseInt(data.d);
            //$("#tb_price").val(price.toFixed());
            $("#tb_price").dxNumberBox('instance').option('value', parseInt(price));
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load Item Price List :: End ");
}

function GetSaleReturnDetail(id) {
    DoLog("<-- Get_store_receive :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturn.asmx/GetSaleReturnDetail",
        data: "{ " +
            "'return_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                $("#tb_id").val(data.d["ReturnID"]);
                $("#tb_no").val(data.d["ReturnNo"]);
                $("#tb_srnumber").html(data.d["ReturnNo"]);
                $("#tb_srnumber_bredcrud").css("display", "block");
                $("#hf_status").val(data.d["ReturnStatus"]);
                $("#tb_invoice_no").val(data.d["InvoiceNo"]);
                $("#tb_reason").val(data.d["Reason"]);
                $("#tb_return_amount").val(data.d["ReturnAmount"]);
                $("#tb_refund_amount").val(data.d["RefundAmount"]);
                $("#hf_discount").val();
                $("#tb_discount").dxNumberBox(('instance')).option('value', data.d["Discount"]);
                $("#hf_receiptby_id").val(data.d["ReceiptByID"]);
                $("#tb_remark").val(data.d["Remark"]);
                //status = data.d["ReturnStatus"];
                Load_ReceiptBy_List();
                Load_Status();
                Load_Item_Status();
                GetSaleReturnItemsDataJSON(data.d["ReturnID"]);
                var return_date = new Date(JsonDateToFormat(data.d["ReturnDate"]));
                if (data.d["ReturnDate"] == null) {
                    $("#dtp_return_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_return_date").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: return_date
                    });
                }
                //Load_item_Lists();
                //BindReceiptItem(data.d["ReceiptID"]);
                lookup_genericname();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#panel_list_background").loading('stop');
                CheckSaleReturnStatus();

                if (data.d["InvoiceNo"] != "" || data.d["InvoiceNo"] != null)
                    $("#tb_invoice_no").attr('readonly', true);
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

//#region numberbox
function numberbox() {
    $("#tb_return_qty").dxNumberBox({
        placeholder: "Return Qty",
        step: 0,
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_returnqty").val(data.value);
            var returnqty = data.value;
            var price = $("#hf_price").val();
            returnqty == null || returnqty == "" || isNaN(returnqty) ? returnqty = 0 : returnqty = returnqty;
            price == null || price == "" || isNaN(price) ? price = 0 : price = price;
            var total = parseFloat($("#tb_def_qty").val() * returnqty);

            //#region for expire form
            if (total != Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").addClass("btn-dark");
                $("#btn_item_expire").removeClass("btn-success");
                $("#save_item_btn").attr('disabled', 'disabled');
            }
            else if (total == Total_Qty && ischeck_expire == true) {
                $("#check_expire").css("display", "block");
                $("#btn_item_expire").removeClass("btn-dark");
                $("#btn_item_expire").addClass("btn-success");
                $("#save_item_btn").removeAttr('disabled');
            }
            //#endregion

            var total_cost = parseFloat(returnqty * price);
            $("#tb_total_qty").val(total);
            $("#tb_total_cost").val(total_cost);
            $("#tb_price").dxNumberBox('instance').option('value', price);
        },
        onEnterKey: function (data) {
            SaveSaleReturnItem();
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

//#region pricebox
function pricebox() {
    $("#tb_price").dxNumberBox({
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_price").val(data.value);
            var returnqty = $("#hf_returnqty").val();
            var price = data.value;
            returnqty == null || returnqty == "" || isNaN(returnqty) ? returnqty = 0 : returnqty = returnqty;
            price == null || price == "" || isNaN(price) ? price = 0 : price = price;

            var total_cost = parseFloat(returnqty * price);
            $("#tb_total_cost").val(total_cost);
            $("#tb_price").dxNumberBox('instance').option('value', price);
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

//#region discountbox
function discountbox() {
    $("#tb_discount").dxNumberBox({
        min: 0,
        step: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_discount").val(data.value);
            var return_amount = $("#tb_return_amount").val();
            if (return_amount != null && return_amount != "" && return_amount != 0) {
                var discount_amount = parseFloat(return_amount) * (parseFloat($("#hf_discount").val()) / 100);
                var refund_amount = parseFloat(return_amount) - discount_amount;
                $("#tb_refund_amount").val(refund_amount.toFixed());
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 6);
            if (inputElement.value <= 0 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    });
}
//#endregion

//#region Load New Item From
function NewSaleReturnItem() {
    DoLog("<-- New Receive Item :: Start");
    visit = "";
    Patient = "";
    Vital = "";
    Medical = "";
    Order = "";
    Invoice = "";

    $("#tb_item_id").val("");
    $("#hf_price").val("0");
    $("#tb_price").dxNumberBox('instance').option('value', "0");
    $("#tb_qty").val('0');
    $("#tb_item_remark").val("");
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $("#tb_def_qty").val('1');
    $("#tb_return_qty").dxNumberBox('instance').option('value', "");
    $("#hf_returnqty").val('');
    $("#hf_from_location_id").val("");
    $('#lookup_from_location').dxTextBox("instance").option('value', "");
    $("#hf_to_location_id").val("");
    $('#lookup_to_location').dxAutocomplete("instance").option('value', "");
    $("#hf_itemstatus").val("Restored");
    $("#lookup_itemstatus").dxLookup('instance').option('value', "Restored");
    $("#tb_total_qty").val('');
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    $("#hf_itemunit_id").val("");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#lbl_addon").text("");
    $("#lookup_item_no").dxAutocomplete('instance').focus();

    //#region for expire form
    Total_Qty = 0;
    ref_id = "";
    $("#total_qty").val("");
    isReload = false;
    isNewItemRecord = false;
    $("#check_expire").css("display", "none");
    $("#save_item_btn").removeAttr('disabled');
    //#endregion

    DoLog("--> New Receive Item :: End ");
}
//#endregion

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
                GetSaleReturnDetail(data.d.toString().split('~')[1]);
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
        SaveSaleReturn('GetData');
}

function KeyBoardRefreshEvent() {
    GetSaleReturnDetail($("#tb_id").val());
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
                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
            }
            else {
                $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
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
            if ($('#lookup_item_no').dxAutocomplete("instance").option('value') != null)
                $("#lookup_to_location").dxAutocomplete('instance').focus();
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
                    $("#save_item_btn").attr('disabled', 'disabled');
                    ischeck_expire = true;
                }
                else {
                    if (data.selectedItem.isCheckExpire == true && ref_id == "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $("#save_item_btn").attr('disabled', 'disabled');
                    }
                    else if (data.selectedItem.isCheckExpire == true && ref_id != "") {
                        ischeck_expire = true;
                        $("#check_expire").css("display", "block");
                        $("#save_item_btn").removeAttr('disabled');
                    }
                    else {
                        $("#check_expire").css("display", "none");
                        $("#save_item_btn").removeAttr('disabled');
                        ischeck_expire = false;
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
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Grouping",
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
        {
            dataField: "ReturnQty",
            caption: "Return Qty",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Price",
            caption: "Price",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "TotalCost",
            caption: "Total Cost",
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

                    //#region for expire form
                    if (ischeck_expire == false && data.isCheckExpire == true) {
                        $("#check_expire").css("display", "block");
                        $("#btn_item_expire").addClass("btn-dark");
                        $("#btn_item_expire").removeClass("btn-success");
                        $("#save_item_btn").attr('disabled', 'disabled');
                        ischeck_expire = true;
                    }
                    else {
                        if (data.isCheckExpire == true && ref_id == "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $("#save_item_btn").attr('disabled', 'disabled');
                        }
                        else if (data.isCheckExpire == true && ref_id != "") {
                            ischeck_expire = true;
                            $("#check_expire").css("display", "block");
                            $("#save_item_btn").removeAttr('disabled');
                        }
                        else {
                            ischeck_expire = false;
                            $("#check_expire").css("display", "none");
                            $("#save_item_btn").removeAttr('disabled');
                        }
                    }
                    //#endregion

                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
                    $('#tb_def_qty').val(1);
                    $('#tb_total_qty').val(0);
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
            "'transactionType':'" + "sale-return" + "' " +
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

var ColumnFromLocation = [];
function Build_ColumnHeader_FromLocation_search() {
    ColumnFromLocation = [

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
        columns: ColumnFromLocation,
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
                    $("input[id=hf_fromlocation_id]").parsley().reset();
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
                $("#lookup_to_location").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'LocationName'
                });
                $("#hf_to_location_id").val("");
                $('#lookup_to_location').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
var tb_toLocation_search_text;
function lookup_to_location() {
    $("#lookup_to_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            $("#tb_return_qty").dxNumberBox('instance').focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_to_location_id").val(data.selectedItem.LocationID);
                $("input[id=hf_to_location_id]").parsley().reset();
            }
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
    }).dxAutocomplete("instance");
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
                    $('#lookup_to_location').dxAutocomplete("instance").option('value', data.LocationName);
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

//#region Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Search the Location",
        onEnterKey: function (data) {
            search_location();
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
    }).dxTextBox("instance");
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
        $('#lookup_location').dxTextBox("instance").option('value', "");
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
                    $('#lookup_location').dxTextBox("instance").option('value', data.LocationName);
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

//#region Generic Panel
function lookup_genericname() {
    $(".itemgeneric_lookup").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Item Name",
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

//#region Delete
function deleteSRRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteSaleReturn");
}

function deleteSaleReturn() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Purchase Order Record :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturn.asmx/DeleteSaleReturn",
            data: JSON.stringify({
                return_id: $("#tb_id").val(),
                request_id: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                    LoadNew();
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

function Delete_Item(return_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Item :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinSaleReturnItem.asmx/DeleteSaleReturnItem",
            data: "{ " +
                "'return_item_id':'" + return_item_id + "' " +
                ",'request_id':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background2").loading('stop');
                    //BindReceiptItem($("#tb_id").val());
                    //UpdateStockBalance($("#tb_id").val());
                    GetSaleReturnItemsDataJSON($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    GetSaleReturnItemsDataJSON($("#tb_id").val());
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

//#region Check
function CheckSaleReturnStatus() {
    if ($('#hf_status').val() != 'New') {
        $("#saveSR_Btn").attr('disabled', 'disabled');
        $("#save_item_btn").attr('disabled', 'disabled');
        $("#new_item_btn").attr('disabled', 'disabled');
        $("#get_detail_data").attr('disabled', 'disabled');
        $("#delete_record").attr('disabled', 'disabled');
        isSaveEvtDisable = true;
    }
    else {
        $("#saveSR_Btn").removeAttr('disabled');
        $("#save_item_btn").removeAttr('disabled');
        $("#new_item_btn").removeAttr('disabled');
        $("#get_detail_data").removeAttr('disabled');
        $("#delete_record").removeAttr('disabled');
        isSaveEvtDisable = false;
    }
}
//#endregion
$("#tb_invoice_no").keypress(function (event) {
    if (event.keyCode === 13) {
        if (!isSaveEvtDisable)
            SaveSaleReturn('GetData');
    }
});
//#region Close
function closeURL() {
    GotoPage('Portal/salereturns');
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

var ref_id = "";
var isReload = false;
var ischeck_expire = false;
function CheckExpireForm() {
    isReload = true;
    if ($("#tb_item_id").val() == "")
        SaveSaleReturnItem();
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
            ",'Ref_type':'" + "sale_return" + "' " +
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
                $("#save_item_btn").removeAttr('disabled');
            }
            else if (data.d.toString().split('~')[0] == "Check") {
                var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
                popup_expire_form.hide();
                isReload = false;
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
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
            ",'ref_id':'" + return_item_id + "' " +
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
        Save_stockIn_item();
    NewStockInItem();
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

function CheckTotal() {
    var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
        $("#check_expire").css("display", "block");
        $("#btn_item_expire").addClass("btn-dark");
        $("#btn_item_expire").removeClass("btn-success");
        $("#save_item_btn").attr('disabled', 'disabled');
    }
    else if (newtotal == total && ischeck_expire == true && $("#hf_status").val() == "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#save_item_btn").removeAttr('disabled');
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
            ",'refType':'" + "SaleReturn" + "' " +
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