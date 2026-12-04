$('title').html(get_current_organization_title() + "Stock Move Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_stockMove').addClass('active-link');
ScrollToGroupMenu('menu_stockMove');
function ScrollToGroupMenu(elementId) {
    var targetElement = document.getElementById(elementId);

    if (!targetElement) {
        console.warn("ScrollToGroupMenu: Element with ID '" + elementId + "' not found.");
        return;
    }

    // Optionally, scroll the window
    targetElement.scrollIntoView({
        behavior: 'smooth',   // can be 'auto' or 'smooth'
        block: 'start',       // 'start', 'center', 'end', or 'nearest'
        inline: 'nearest'
    });

    console.log("ScrollToGroupMenu: Scrolled to #" + elementId);
}
$('#hf_itemgrouptype').val("Pharmacy");
var $print = $("#Print_voucher");
//#region Look up and Select box Set up
var searchKey = "";
lookup_from_location();
lookup_to_location();
Load_AutoComplete_LocationFrom_List();
Load_AutoComplete_LocationTo_List();
Setup_Expire_from_PopUp();
Setup_LocationToPopUp();
Setup_LocationFromPopUp();
Setup_itemPopUp();
lookup_genericname();
numberbox();
$("#tab-main").tabs();
$("#hf_status_id").hide();
$('#hf_from_location_id').hide();
$('#hf_to_location_id').hide();
$("#hf_from_location_id").val("");
$("#hf_to_location_id").val("");
var isSaveEvtDisable = false;
lookup_item();
lookup_itemUnit();
Load_ItemGroupType();
Load_ItemGroupType();
Load_Item_List();
//#endregion

//#region CheckStockMoveStatus
function CheckStockMoveStatus() {
    if ($('#hf_status').val() == "Completed") {
        $('#save_btn').attr('disabled', 'disabled');
        $("#lookup_status").dxLookup({ disabled: true }).dxLookup("instance");
        $("#btn_item_save").attr('disabled', 'disabled');
        $("#btn_item_new").attr('disabled', 'disabled');
        $print.removeAttr('disabled');
        isSaveEvtDisable = true;
    }
    else {
        $('#save_btn').removeAttr('disabled');
        //$('#delete_btn').removeAttr('disabled');
        $("#lookup_status").dxLookup({ disabled: false }).dxLookup("instance");
        $("#btn_item_save").removeAttr('disabled');
        $("#btn_item_new").removeAttr('disabled');
        isSaveEvtDisable = false;
    }
    if ($('#hf_status').val() == "Cancelled") {
        $('#save_btn').attr('disabled', 'disabled');
        $('#delete_btn').attr('disabled', 'disabled');
        $('#btn_item_save').attr('disabled', 'disabled');
        $('#btn_item_new').attr('disabled', 'disabled');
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

//#region Unit set Up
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

//#region get CovQty
function getCovQty(uom_id) {
    DoLog("<-- Load Item Price List :: Start");
    $("#panel_list_background_New_move_Item").loading();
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
                $("#tb_total_qty").val(total);
            }
            else {
                $("#tb_def_qty").val(1);
                total = parseInt($("#tb_def_qty").val() * $("#hf_qty_id").val());
                $("#tb_total_qty").val(total);
            }
            // region for expire form
            CheckTotal();
            $("#panel_list_background_New_move_Item").loading('stop');

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load Item Price List :: End ");
}
//#endregion

//#region Date Picker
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

var stockMove_date = ConvertDateTime(new Date());
$("#dtp_stockMove_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        stockMove_date = ConvertDateTime($("#dtp_stockMove_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetStockMoveDetail(GetURLData('id'));
}
else {
    LoadNew();
}

//#region Status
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

function GoFromlocationDetail() {
    window.open('location_detail?id=' + $("#hf_from_location_id").val());
}
function GoTolocationDetail() {
    window.open('location_detail?id=' + $("#hf_to_location_id").val());
}

//#region Load Item Group Type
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

//#region Load New MR
function LoadNew() {
    Pace.start();
    $print.attr('disabled', 'disabled');
    NewStockMoveItem();
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#hf_status").val("New");
    $("#tb_no").val("");
    $("#tb_remark").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $("#btn_item_save").prop('disabled', false);
    $("#btn_item_new").prop('disabled', false);
    $("#btn__save").prop('disabled', false);
    $("#delete").prop("disabled", false);
    $("#dtp_stockMove_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    $('title').html(get_current_organization_title() + "Stock Move Detail");
    $("#tb_smNo").html("");
    $("#tb_smNo_bredcrud").css("display", "none");
    isSaveEvtDisable = false;
    $("#gv_item").find(".modal-title").html("Stock Move");
    CheckStockMoveStatus();
    $("#hf_from_location_id").val("");
    $('#lookup_from_location').dxAutocomplete("instance").option('value', "");
    $("#hf_to_location_id").val("");
    $('#lookup_to_location').dxAutocomplete("instance").option('value', "");
    Load_Status();
    var data = '';
    rebuild__stockMove_item_table(data);
    $('.parsley-errors-list').hide();
    $("#hf_from_location_id").focus();

    //#region for expire form
    $("#total_qty").val("");
    $("#check_expire").css("display", "none");
    Total_Qty = 0;
    //#endregion
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }
    $('#lookup_from_location').dxAutocomplete("instance").focus();
    window.history.replaceState({}, document.title, "stockMove");
}
//#endregion

//#region Save Stock Move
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
function SaveStockMove() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Stock Move :: Start");
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/SaveLocationMove",
            data: "{ " +
                "'move_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'move_no':'" + $("#tb_no").val() + "' " +
                ",'move_on':'" + stockMove_date + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'from_location_id':'" + $("#hf_from_location_id").val() + "' " +
                ",'to_location_id':'" + $("#hf_to_location_id").val() + "' " +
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
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);

                    $("#tb_smNo").html(data.d.toString().split('~')[2]);
                    $("#tb_smNo_bredcrud").css("display", "block");

                    $("#lookup_from_location").find("ul.parsley-errors-list").css("display", "none");
                    $("#lookup_to_location").find("ul.parsley-errors-list").css("display", "none");
                  
                    scrollToDiv('#tab-main');
                    var url = "";
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    $("#panel_list_background").loading('stop');
                    CheckStockMoveStatus();
                   
                    $("#lookup_item_no").dxAutocomplete("instance").focus();
                    GetStockMoveDetail(data.d.toString().split('~')[1]);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
                CheckStockMoveStatus();



            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-- Save Stock Move :: End");
    }
}
//#endregion

//#region Load Move Record
function GetStockMoveDetail(id) {
    DoLog("<-- Get  Stock Move Detail:: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/GetLocationMoveDetail",
        data: "{ " +
            "'move_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["LocationMoveID"]);

                $("#hf_status").val(data.d["Status"]);
                if (data.d["Status"] == "Completed" || data.d["Status"] == "Cancelled") {
                    //$("#delete").prop("disabled", true);
                    // k
                    $("#btn_tem_save").prop('disabled', true);
                    $("#btn__save").prop('disabled', true);

                }
                if (data.d["Status"] == "Cancelled") {
                    $("#btn__save").prop('disabled', true);
                    $("#delete").prop("disabled", true);
                    $("#btn_tem_save").prop('disabled', true);
                   
                }
                $("#tb_no").val(data.d["MoveNo"]);
                $('title').html(data.d["MoveNo"] + " | Stock Move Detail");
                $("#tb_smNo").html(data.d["MoveNo"]);
                $("#tb_smNo_bredcrud").css("display", "block");

                $("#hf_from_location_id").val(data.d["LocationIDFrom"]);
                $("#hf_to_location_id").val(data.d["LocationIDTo"]);

                $('#lookup_from_location').dxAutocomplete("instance").option('value', data.d["FromLocationName"]);
                $('#lookup_to_location').dxAutocomplete("instance").option('value', data.d["ToLocationName"]);

                Load_Status();
                var stockMove_date = new Date(JsonDateToFormat(data.d["MoveDate"]));
                if (data.d["MoveDate"] == null) {
                    $("#dtp_stockMove_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_stockMove_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: stockMove_date
                    });
                }
                $("#tb_remark").val(data.d["Remark"]);

                BindStockMoveItem(data.d["LocationMoveID"]);
                lookup_genericname();
                CheckStockMoveStatus();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Get  Stock Move Detail:: End");
}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this voucher?", "DeleteLocationMove");
}
function DeleteLocationMove() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete  Stock Move :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/DeleteLocationMove",
            data: "{ " +
                "'move_id':'" + $("#tb_id").val() + "' " +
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
                    ShowSuccessMessage("Cancelled.");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    KeyBoardRefreshEvent();
                }
                else if (data.d.toString().split(':')[0] == "Error ") {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    $("#panel_list_background").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

        DoLog("<-- Delete  Stock Move :: End");
    }
}
//#endregion

checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/stockMoves');
    }
    else {
        window.close();
    }

}
//#region Stock Move Item Load List
function BindStockMoveItem(locationMove_id) {
    DoLog("<-- Load  Stock Move Item List  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMoveItem.asmx/GetAllLocationMoveItemDataJSON",
        data: "{ " +
            "'locationMove_id':'" + locationMove_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__stockMove_item_table(data.d);

                var innerText, stockMoveItemListCount;

                stockMoveItemListCount = JSON.parse(data.d);

                if (stockMoveItemListCount.length > 0) {
                    innerText = "Stock Move - " + "(" + stockMoveItemListCount.length + ")";
                } else {
                    innerText = "Stock Move";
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
    DoLog("<-- Load  Stock Move Item List  :: End");
}
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "Item(Brand) Name",
            dataField: "ItemName",
            allowHeaderFiltering: true,
            width: "50%"
        },
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            width: 150,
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
            dataField: "MoveQuantity",
            caption: "Move Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "15%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            caption: "Remark",
            dataField: "Remark",
            allowHeaderFiltering: false,
            width: 120,
            visible: false

        },
        {
            dataField: "CreatedOn",
            caption: "CreatedOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            visible: false,
            sortIndex: 0,
            sortOrder: "asc",
            cssClass: 'cls'
        }
    ];
}
function rebuild__stockMove_item_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        width: "100%",
        rowAlternationEnabled: true,
        dataSource: result,
        showBorders: true,
        keyExpr: "LocationMoveItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "StockMove Item  List",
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
                        .text("Stove Move");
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
        }, columns: Columns
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                GetStockMoveItemDetail(data);
            }
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.LocationMoveItemID);
        },
        onCellPrepared: function (e) {
            var status = $('#hf_status').val();
            if (status == "Completed") {
                $(".dx-link-delete").remove();
            };
        }
    }).dxDataGrid("instance");
}

function numberbox() {
    var pressed = false; //prevent enter key press for multipla times
    $("#tb_qty").dxNumberBox({
        placeholder: "Enter Qty",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#hf_qty_id").val(data.value);

            var total = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
            $("#tb_total_qty").val(total);

            //#region for expire form
            //if (total != Total_Qty && ischeck_expire == true) {
            //    $("#check_expire").css("display", "block");
            //    $("#btn_item_expire").addClass("btn-dark");
            //    $("#btn_item_expire").removeClass("btn-success");
            //    $("#btn_item_save").attr('disabled', 'disabled');
            //}

            //else if (total == Total_Qty && ischeck_expire == true && invoice_item_id == $("#hf_item_id").val()) {
            //    $("#check_expire").css("display", "block");
            //    $("#btn_item_expire").removeClass("btn-dark");
            //    $("#btn_item_expire").addClass("btn-success");
            //    $("#btn_item_save").removeAttr('disabled');
            //}
            //#endregion
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0) {
                inputElement.value = 0;
            }
        },
        onEnterKey: function (e) {
            //if (!pressed) {
            //    pressed = true;
            //    return setTimeout(function () {
            //        if (ischeck_expire == true)
            //            CheckExpireForm();
            //        else
            //            Save_stockMove_item();
            //        pressed = false;
            //    }, 1000);
            //}
        }
    });
}
//#endregion

//#region get  MR item detail
var def_qty = 0;
var total = 0;

function GetStockMoveItemDetail(id) {

    DoLog("<-- Get Stock Move Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMoveItem.asmx/GetItem",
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
                $("#tb_item_id").val(data.d["LocationMoveItemID"]);
                $("#hf_qty_id").val(data.d["MoveQuantity"]);
                $("#tb_qty").dxNumberBox(('instance')).option('value', data.d["MoveQuantity"]);
                def_qty = data.d["DefaultUnitQty"];
                $("#tb_def_qty").val(NumberWithCommas(def_qty));
                $("#hf_itemunit_id").val(data.d["UnitID"]); var uomName_list; var uomID_list;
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

                //#region for expire form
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
                //#endregion

                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);
                CheckStockBalance(data.d["ItemID"]);
                $("#hf_generic_name_id").val(data.d["GenericID"]);

                $('#lookup_generic_name').dxTextBox("instance").option('value', data.d["GenericName"]);
                generic_name = data.d["GenericName"];
                $("#tb_remark2").val(data.d["Remark"]);

                total = data.d["TotalMoveQty"];
                $("#tb_total_qty").val(NumberWithCommas(total));
                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);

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
                
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                $("#tb_qty").dxNumberBox(('instance')).focus();
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Get Stock Move Item:: End ");
}
//#endregion

//#region load new item
function NewStockMoveItem() {
    DoLog("<-- New Move Item :: Start");
    $("#tb_item_id").val("");
    $("#hf_qty_id").val('');
    $("#tb_qty").dxNumberBox(('instance')).option('value', "");
    $("#tb_def_qty").val('');
    $("#tb_total_qty").val('');
    $("#hf_itemunit_id").val("");
    $("#tb_remark2").val("");
    $("#lbl_balance").text("");
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxTextBox("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#lbl_addon").text("");

    //#region for expire form
    //invoice_item_id = "";
    //$("#total_qty").val("");
    //$("#check_expire").css("display", "none");
    //Total_Qty = 0;
    CheckExpireForm();
    $("#demo-container").css("display", "none");
    //#endregion

    $("#lookup_item_no").dxAutocomplete(('instance')).focus();
    DoLog("--> New Move Item :: End ");
}
//#endregion

//#region Check Stock Balance
var bal = 0;
var IsCheckStock;
function CheckStockBalance(item_id) {
    DoLog("<-- Check  Stock Balance :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data: "{ " +
            "'date':'" + stockMove_date + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'location_id':'" + $("#hf_from_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#panel_list_background2").loading('stop');
                $("#lbl_balance").text(parseInt(data.d));
                bal = parseInt(data.d);
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Check  Stock Balance :: End");
}
//#endregion

//#region  Save Item
function Save_stockMove_item() {
    DoLog("<-- Save Stock Move Item :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Stock Move Information First ");
    else
        Save_Item($("#tb_item_id").val(), $("#hf_generic_name_id").val(), $("#hf_item_id").val(), $("#hf_qty_id").val(), $("#hf_itemunit_id").val(), $("#tb_def_qty").val(), $("#tb_total_qty").val(), $("#tb_remark2").val());
    DoLog("-->Save Move Item  :: End ");
}
function Save_Item(stockMove_item_id, generic_id, item_id, move_qty, unit, unit_qty, total_qty, remark) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background_New_move_Item").loading();

        if (item_id == "" && generic_id == "") {
            ShowErrorBoxMessage("Please fill Item (Brand) Name or Generic.");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
        }
        else if (parseInt(bal) == 0) {
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
        }
        if (parseInt(total_qty) > parseInt(bal)) {
            ShowErrorBoxMessage("Move qty is greater than balance qty. ");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
        }

        if (parseInt(total_qty) == 0) {
            ShowErrorBoxMessage("Total quantity of item cannot be 0. Please recheck. ");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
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
            if (parseInt(total_qty) != total_Ex_out) {
                ShowErrorBoxMessage("Total  Qty must be same with Expire Out Qty. ");
                $("#panel_list_background_New_move_Item").loading('stop');
                return
            }
        }
        
        var ex_data= JSON.stringify(resultData);
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMoveItem.asmx/SaveLocationMoveItem",
            data: "{ " +
                "'stockMove_item_id':'" + stockMove_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'locationMove_id':'" + $("#tb_id").val() + "' " +
                ",'generic_id':'" + generic_id + "' " +
                ",'item_id':'" + item_id + "' " +
                ",'move_qty':'" + move_qty + "' " +
                ",'unit':'" + unit + "' " +
                ",'unit_qty':'" + unit_qty + "' " +
                ",'total_qty':'" + total_qty + "' " +
                ",'remark':'" + remark + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'itemExpireSavePackage':'" + ex_data + "' " +

                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background_New_move_Item").loading('stop');
                    ShowSuccessMessage("Saved.");
                    BindStockMoveItem($("#tb_id").val());
                    NewStockMoveItem();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background_New_move_Item").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-- Save Stock Move Item :: End");
    }
}
//#endregion

//#region  Delete Move Item
function Delete_item(stockMove_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Stock Move Item :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMoveItem.asmx/DeleteLocationMoveItem",
            data: "{ " +
                "'stockMove_item_id':'" + stockMove_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background2").loading('stop');
                    BindStockMoveItem($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindStockMoveItem($("#tb_id").val());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-- Delete Stock Move Item :: End");
    }

}
//#endregion

//#region Single Search
function do_single_search() {
    Pace.start();
    DoLog("<-- Load Single Search :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVLocationMove.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetStockMoveDetail(data.d.toString().split('~')[1]);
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
    DoLog("<-- Load Single Search :: End");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Stock Move first.");
    }
    else
        window.open('report_stockmove_voucher?id=' + $('#tb_id').val());

}
//#endregion

//#region shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveStockMove();
}

function KeyBoardRefreshEvent() {
    GetStockMoveDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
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
        onSelectionChanged: function (data) {

            if (data.selectedItem != null) {

                $("#hf_item_id").val(data.selectedItem.ItemID);

                //#region for expire form
                //if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#btn_item_save").attr('disabled', 'disabled');
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && data.selectedItem.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#btn_item_save").attr('disabled', 'disabled');
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.isCheckExpire == true) {
                //        ischeck_expire = true;
                //        $("#check_expire").css("display", "block");
                //      
                //        $("#btn_item_save").attr('disabled', 'disabled');
                //    }
                //    else {
                //        ischeck_expire = false;
                //        $("#check_expire").css("display", "none");
                //        $("#btn_item_save").removeAttr('disabled');
                //        itemExpireSavePackage = "";
                //        $("#tb_item_expire").val(itemExpireSavePackage);
                //    }
                //}
                //#endregion

                $("#hf_generic_name_id").val(data.selectedItem.GenericID);
                $('#lookup_generic_name').dxTextBox("instance").option('value', data.selectedItem.GenericName);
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
                //#region for expire formupdate
                if (data.selectedItem.isCheckExpire == true) {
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
        },
        ]
    }).dxAutocomplete("instance");
}
function Setup_itemPopUp() {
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


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */

function Load_Item_List() {
    console.log("<-- Load Stock Move Item List :: Start");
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
                DoLog("<-- Load_Item_List :: Got Result");
                var result = JSON.parse(data.d);
                $("#lookup_item_no").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'ItemName'
                });
                DoLog("<-- Load_Item_List :: auto completed binded.");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    console.log("<-- Load Stock Move Item List :: End");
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
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_itemgrouptype").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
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
            caption: "Item(Brand) Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            sortIndex: 0,
            sortOrder: "asc",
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
            visible: false,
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

                //#region for expire form
                //if (ischeck_expire == false && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#btn_item_save").attr('disabled', 'disabled');
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#btn_item_save").attr('disabled', 'disabled');
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.isCheckExpire == true) {
                //        ischeck_expire = true;
                //        $("#check_expire").css("display", "block");
                //        $("#btn_item_save").attr('disabled', 'disabled');
                //    }
                //    else {
                //        ischeck_expire = false;
                //        $("#check_expire").css("display", "none");
                //        $("#btn_item_save").removeAttr('disabled');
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
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    CheckStockBalance(data.ItemID);
                    if ($('#hf_generic_name_id').val() == "") {
                        $("#tb_qty").dxNumberBox(('instance')).option('value', 1);
                        $('#tb_def_qty').val(1);
                        $('#tb_total_qty').val(1);
                    }

                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxTextBox("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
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
    DoLog("--> Update Stock Balance :: Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "stock_move" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                NewStockMoveItem();
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Update Stock Balance :: End ");
}
//#endregion

//#region Search From Location Panel
var tb_fromLocation_search_text;
function lookup_from_location() {
    $("#lookup_from_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            $("#lookup_to_location").dxAutocomplete('instance').focus();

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
    }).dxAutocomplete("instance");
}
function Load_AutoComplete_LocationTo_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocationToJSON_forAutoComplete",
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
function Load_AutoComplete_LocationFrom_List() {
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
        $('#lookup_from_location').dxAutocomplete("instance").option('value', "");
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
                    $('#lookup_from_location').dxAutocomplete("instance").option('value', data.LocationName);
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
    $("#lookup_to_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            $("#tb_remark").focus();

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_to_location_id").val(data.selectedItem.LocationID);
                $("input[id=hf_to_location_id]").parsley().reset();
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
        $('#lookup_to_location').dxAutocomplete("instance").option('value', "");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationToDetailJSON",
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

//#region Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxTextBox({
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
    DoLog("--> Load Item Generic List :: Start ");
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

        }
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
    DoLog("--> Load Item Generic List :: End ");
}

var Column_itemgeneric = [];
function Build_ColumnHeader_Itemgeneric_search() {
    Column_itemgeneric = [
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "asc",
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
                    $('#lookup_generic_name').dxTextBox("instance").option('value', data.GenericName);
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

$(document).ready(function () {
    $("#gv_item").find(".dx-icon-trash").css("display", "none");
})
//#endregion

//#region Expire Feature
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
  

    Load_search_expire_List(stockMove_date.split(' ')[0], $("#hf_item_id").val(), $("#hf_from_location_id").val());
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


    //$("#panel_list_background2").dxLoadPanel("show");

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
        //allowSelection: false,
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
        selectedRowKeys: IsCheckArray,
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
          onRowUpdating: function (e) {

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
            ////selectedItems.component.getSelectedRowsData().then((rowData) => {
            //let Total_qty = 0;

            ////    if (itemSort.length > rowData.length) {
            ////        for (let i = 0; i < itemSort.length; i += 1) {
            ////            var isDelete = false;
            ////            for (let j = 0; j < rowData.length; j += 1) {
            ////                if (itemSort[i] == itemSort[j]) {
            ////                    isDelete == true;
            ////                } 
            ////            }
            ////            if (isDelete == false) {
            ////                itemSort.slice(i, 1)
            ////            }
            ////        }
            ////    } else {
            ////        alert("check");
            ////    }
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

function SaveExpireData() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    var in_qty = $("#out_qty").val().toString().split(',').join('');
    var total_qty = $("#total_qty").val().toString().split("/")[1];
    var total = total_qty.toString().split(',').join('');
    if (parseFloat(in_qty) < parseFloat(total)) {
        $("#lbl_error").text("Need to fill In Qty.");
        return;
    }
    else if (parseFloat(in_qty) > parseFloat(total)) {
        $("#lbl_error").text("Qty is greater than Move Qty.");
        return;
    }
    popup_expire_form.hide();
    Save_stockMove_item();
}

function CheckTotal() {
    var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
        $("#check_expire").css("display", "block");
        $("#btn_item_expire").addClass("btn-dark");
        $("#btn_item_expire").removeClass("btn-success");
        $("#btn_item_save").attr('disabled', 'disabled');
    }
    else if (newtotal == total && ischeck_expire == true && invoice_item_id == $("#hf_item_id").val() && $("#hf_status").val() == "New") {
        $("#btn_item_expire").removeClass("btn-dark");
        $("#btn_item_expire").addClass("btn-success");
        $("#btn_item_save").removeAttr('disabled');
    }
    else if ($("#hf_status").val() != "New") {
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

function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "locationMove" + "' " +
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