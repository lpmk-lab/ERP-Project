$('title').html(get_current_organization_title() + "Stock Adjustment Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_adjustment').addClass('active-link');
ScrollToGroupMenu('menu_adjustment');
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
lookup_location();
$("#tab-main").tabs();
$('#hf_location_id').hide();

lookup_location();
Load_AutoComplete_Location_List();
//#region Convert Date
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

var stockAdjust_date = ConvertDateTime(new Date());
$("#dtp_stockAdjust_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),

    onValueChanged: function (data) {
        stockAdjust_date = ConvertDateTime($("#dtp_stockAdjust_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

//#region Get URL
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetStockAdjustmentDetail(GetURLData('id'));
}
else {
    LoadNew();
}
//#endregion

//#region Load New
function LoadNew() {
    Pace.start();
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#tb_no").val("");
    $('title').html(get_current_organization_title() + "Stock Adjustment Detail");
    $("#tb_sanumber").html("");
    $("#tb_sanumber_bredcrud").css("display", "none");

    $("#hf_location_id").val("");
    $('#lookup_location').dxAutocomplete("instance").option('value', "");
    $("#tb_remark").val("");

    $("#gv_item").find(".modal-title").html("Stock Adjustment");

    if ($("#hf_location_id").val() != "") {
        $("#dtp_stockAdjust_on").dxDateBox({ disabled: true });
        $("#lookup_location").dxAutocomplete({ disabled: true });
    }
    else {
        $("#dtp_stockAdjust_on").dxDateBox({ disabled: false });
        $("#lookup_location").dxAutocomplete({ disabled: false });
    }
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");    
    $("#dtp_stockAdjust_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    var data = '';
    $('.parsley-errors-list').hide();

    $("#hf_location_id").focus();
    BindAdjustmentItem("");
    window.history.replaceState({}, document.title, "stock_adjustment");
    $('#lookup_location').dxAutocomplete("instance").focus();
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

function SaveStockAdjustment() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Stock_Adjustment :: Start");
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustment.asmx/SaveAdjustment",
            data: "{ " +
                "'adjustment_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id()  + "' " +
                ",'adjustment_no':'" + $("#tb_no").val() + "' " +
                ",'adjustment_on':'" + stockAdjust_date + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'RequestID':'" + get_current_user_id()  + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    BindAdjustmentItem($("#tb_id").val());
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    var url = "";
                    if (GetURLData('id') !== null && GetURLData('id') !== "") {
                        url = document.location.href;
                        var urlSplit = url.split("#");
                        document.location = urlSplit[0];
                    }

                    else {
                        url = document.location.href;
                        var urlSplit2 = url.split("#");
                        var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                        document.location = link;
                    }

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
        DoLog("-->Save_Stock_Adjustment :: End ");
    }
}
//#endregion

//#region Load Record
function GetStockAdjustmentDetail(id) {
    DoLog("<-- Get_Stock_stock_adjustment :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustment.asmx/GetAdjustmentDetail",
        data: "{ " +
            "'adjustment_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["AdjustmentID"]);
                $('title').html(data.d["AdjustmentNo"]+ " | Stock Adjustment Detail");
                $("#tb_no").val(data.d["AdjustmentNo"]);
                $("#tb_sanumber").html(data.d["AdjustmentNo"]);
                $("#tb_sanumber_bredcrud").css("display", "block");

                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);

                var stockAdjust_date = new Date(JsonDateToFormat(data.d["AdjustmentDate"]));
                if (data.d["AdjustmentDate"] == null) {
                    $("#dtp_stockAdjust_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_stockAdjust_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: stockAdjust_date
                    });
                }
                $("#tb_remark").val(data.d["Remark"]);

                BindAdjustmentItem(data.d["AdjustmentID"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                if ($("#hf_location_id").val() != "") {
                    $("#dtp_stockAdjust_on").dxDateBox({ disabled: true });
                    $("#lookup_location").dxAutocomplete({ disabled: true });
                }

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops. " + "You don't have permission to view this Record");            
            }     
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Get_Stock_stock_adjustment :: End ");
}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteAdjustment");
}
function DeleteAdjustment() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Adjustment :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustment.asmx/DeleteAdjustment",
            data: "{ " +
                "'adjustment_id':'" + $("#tb_id").val() + "' " +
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
        DoLog("-->Delete_Adjustment :: End ");
    }
}
//#endregion

//#region Load Adjustment Item
function BindAdjustmentItem(adjustment_id) {
    DoLog("<-- Load_item_list :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustment.asmx/Load_Adjustment_item_list",
        data: "{ " +
            "'adjustment_id':'" + adjustment_id + "' " +
            ",'show_adjusted_stock':'" + $("#chk_adjust_only").is(":checked") + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                rebuild__adjustment_item_table(data.d);

                var innerText, productListCount;

                productListCount = JSON.parse(data.d);

                if (productListCount.length > 0) {
                    innerText = "Stock Adjustment - " + "(" + productListCount.length + ")";
                } else {
                    innerText = "Stock Adjustment";
                }

                $("#gv_item").find(".modal-title").html(innerText);
            }
            else {
                ShowBoxMessage("Oops. " + "You don't have permission to view this Record");
            }   
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_item_list :: End ");
}
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "Item(Brand) Name",
            dataField: "ItemName",
            allowHeaderFiltering: true,
            allowEditing: false,
            width: "45%",
            sortOrder: "asc"
        },
        {
            dataField: "ItemNo",
            caption: "Item(Brand) No",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width:"20%"
        },
        {
            dataField: "SystemQty",
            caption: "System Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width:"15%"
        },

        {
            dataField: "ActualQty",
            caption: "Actual Qty ",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width:"10%"
        },

        {
            dataField: "AdjustQty",
            caption: "Adjust Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width:"10%"
        },

        {
            caption: "Remark",
            dataField: "Remark",
            allowHeaderFiltering: false,
            visible: false,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }

    ];


}
function rebuild__adjustment_item_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    var dt = new Date();
    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "AdjustmentItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Adjustment Item  List (" + $("#tb_no").val() + ") " + dt.getDate().toString() + "/" + (dt.getMonth()+1).toString() + "/" + dt.getFullYear().toString(),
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
                        .text("Stock Adjustment");
                }
            });
        },
        scrolling: {
            mode: "virtual"
        },
        rowAlternationEnabled: true,
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,
        showRowLines: true,

        searchPanel: {
            visible: true
        }, columns: Columns
        , editing: {
            mode: "cell",
            useIcons: false,
            allowUpdating: true,
            allowAdding: false
        },
        //summary: {
        //    totalItems: [
        //        {
        //            column: "ItemName",
        //            summaryType: "count",
        //            valueFormat: " #,###,##0",
        //            displayFormat: " {0} Records"
        //        }
        //    ]
        //},
        onEditingStart: function (e) {
            editRowKey = e.key;

        },

        onRowUpdating: function (e) {

            var _ItemID = e.oldData["ItemID"]; if (e.newData["ItemID"] != null) _ItemID = e.newData["ItemID"];
            var _SystemQty = e.oldData["SystemQty"]; if (e.newData["SystemQty"] != null) _SystemQty = e.newData["SystemQty"];
            var _ActualQty = e.oldData["ActualQty"]; if (e.newData["ActualQty"] != null) _ActualQty = e.newData["ActualQty"];
            var _AdjustQty = e.oldData["AdjustQty"]; if (e.newData["AdjustQty"] != null) _AdjustQty = e.newData["AdjustQty"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _Remark = e.newData["Remark"];

            Save_Item(e.oldData["AdjustmentItemID"], _ItemID, _SystemQty, _ActualQty, _AdjustQty, _Remark);
        },

        groupPanel: {
            visible: false
        }
          
    }).dxDataGrid("instance");
}

function ShowAdjustStockOnly() {
    BindAdjustmentItem($("#tb_id").val());
}
//#endregion

//#region Save Item
checkedSinglePage();
function Save_Item(adjust_item_id, item_id, system_qty, actual_qty, adjust_qty, remark) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save_Item :: Start");
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustmentItem.asmx/SaveAdjustmentItem",
            data: "{ " +
                "'adjustment_item_id':'" + adjust_item_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'adjustment_id':'" + $("#tb_id").val() + "' " +
                ",'item_id':'" + item_id + "' " +
                ",'actual_qty':'" + actual_qty + "' " +
                ",'system_qty':'" + system_qty + "' " +
                ",'adjust_qty':'" + adjust_qty + "' " +
                ",'remark':'" + remark + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    BindAdjustmentItem($("#tb_id").val());
                    UpdateStockBalance(adjust_item_id);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    BindAdjustmentItem($("#tb_id").val());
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

//#region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    DoLog("<-- Update_Stock_Balance :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "stock_adjust" + "' " +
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

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/stock_adjustments');
    }
    else {
        window.close();
    }
}

function do_single_search() {
    DoLog("<-- do_single_search :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVAdjustment.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetStockAdjustmentDetail(data.d.toString().split('~')[1]);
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

//#region shortcut
function KeyBoardSaveEvent() {
    SaveStockAdjustment();
}

function KeyBoardRefreshEvent() {
    GetStockAdjustmentDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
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
                //$("#hf_location_id").val("");
                //$('#lookup_location').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
//#region Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            //search_location(); 
            $("#tb_remark").focus();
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

Setup_LocationPopUp();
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
                $("#tb_location_search").val("");
                $("#tb_location_search").focus();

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
        //position: { of: "#employee" },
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
