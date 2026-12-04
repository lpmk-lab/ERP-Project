$('title').html(get_current_organization_title() + "Stock In Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_luckcollects').addClass('active-link');
//#region /* Declaration variables for generic*/
var Generic_DXPopup = "";
var Generic_DXTxtBox = "";
var SearchGeneric_DXTxtBox = "";
var Generic_DXDataGrid = "";
var Item_List = "";
var $genericTxtBox = $("#lookup_generic_name");
var $genericPopUp = $("#popup_generic_search");
var $searchgenericTxtBox = $("#tb_item_generic_search");
var $genericID = $("#hf_generic_name_id");
var $genericDataGrid = $("#gridContainer_genericSearch");
var $genericPanel = $("#panel_list_background");
var $loadgeneric_btn = $('#loadgenericList_btn');
var $requestNewGeneric_btn = $('#requestNewGeneric_btn');
var $clearSelectedGenericName_btn = $('#clearSelectedGenericName_btn');
//#endregion
delcDxForGeneric();
loadGenericList();
$('#hf_itemgrouptype').val("Pharmacy");
var isSaveEvtDisable = false;
var searchKey = "";
 
lookup_location();
Load_AutoComplete_Location_List();
 
Setup_Location_PopUp();
 
function Setup_Location_PopUp() {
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
                BindTable_Location_SearchList("[]");
                Load_search_location_List();
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();
            }
        });
}
 

$("#tab-main").tabs();
$("#hf_status_id").hide();
$("#hf_item").hide();
$('#hf_country_id').hide();
$('#hf_manufacture_id').hide();
$('#hf_location_id').hide();
$("#hf_manufacture_id").val("");
$('#hf_currency_id').hide();
$("#gv_item").find(".modal-title").html("Stock In");
var $siNumber = $("#tb_sinumber");
var $bredcrud = $("#tb_sinumber_bredcrud");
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






//#region Date format change
var stockIn_date = ConvertDateTime(new Date());
$("#dtp_stockIn_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        stockIn_date = ConvertDateTime($("#dtp_stockIn_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

//#region Get URL
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetStockInDetail(GetURLData('id'));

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
//#endregion//#region Load Status
var item_id = "";

function Load_Item() {

    var selectedItem = $("#hf_item").val();

    $("#lookup_item").dxLookup({
        items: Item_List,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,
        valueExpr: "ItemID",
        displayExpr: function (item) {
            if (!item) {
                return "";
            }
            return item.ItemName;
        },
        placeholder: "Select Item",

        onValueChanged: function (e) {

            if (e.value == null || e.value === "") {
                $("#hf_item").val("");
            }
            else {
                $("#hf_item").val(e.value);
            }
        }
    });

    // Set selected item after lookup is created
    if (selectedItem != null && selectedItem !== "") {
        $("#lookup_item")
            .dxLookup("instance")
            .option("value", selectedItem);
    }
}
//#endregion

/* Declaration dev express functions for generic*/
function delcDxForGeneric() {

    Generic_DXTxtBox = $genericTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Search the Catagory",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 27,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    searchGeneric();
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
                    requestNewGeneric();
                }
            }
        },
        ]
    }).dxTextBox("instance");

    Generic_DXPopup = $genericPopUp.dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Catagories",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    SearchGeneric_DXTxtBox = $searchgenericTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Type Item Catagories.",
        onEnterKey: function (data) {
            searchGeneric();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var genericDataColumns = [
        {
            dataField: "GenericName",
            caption: "Catagory",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];

    Generic_DXDataGrid = $genericDataGrid.dxDataGrid({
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
            fileName: "Item Catagories List",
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
                            requestNewGeneric();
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
                            clearSelectedGenericName();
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
        searchPanel: {
            visible: true,
            placeholder: "Search Generic"
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: genericDataColumns,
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
                Generic_DXPopup.hide();
                if (CurrentSearchPopupControl == "lookup_generic_1") {
                    $genericID.val(data.GenericID);
                    Generic_DXTxtBox.option('value', data.GenericName);
                    loadItemList()
                    //$itemGroupID.val("");
                    //ItemGroup_DxTxtBox.option('value', "");
                }
                Generic_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadgeneric_btn.on('click', loadGenericList);
    $requestNewGeneric_btn.on('click', requestNewGeneric);
    $clearSelectedGenericName_btn.on('click', clearSelectedGenericName);

}

/* Generic List by search text in generic popup form */
function loadGenericList() {
    DoLog("<-- Search Generic  :: Start");
    $genericPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SearchGenericDetailJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: SearchGeneric_DXTxtBox.option('value'),
            item_group: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $genericPanel.loading('stop');
            if (data.d != null) {
                Generic_DXDataGrid.option('dataSource', JSON.parse(data.d));

            }
            DoLog("<-- Search Generic  :: End");
        },
        error: function (xhr, msg) {
            $genericPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Search generic */
function searchGeneric() {
    CurrentSearchPopupControl = "lookup_generic_1"; //Search engine change
    Generic_DXPopup.show();
}

/* Clear value for selected generic */
function clearSelectedGenericName() {
    if (CurrentSearchPopupControl === "lookup_generic_1") {
        $genericID.val("");
        loadItemList();
        Generic_DXTxtBox.option('value', "");
    }
    Generic_DXPopup.hide();
}

/* Request new generic */
function requestNewGeneric() {
    GotoPageNewTab("portal/item_group");
}

//#endregion

//#region New
function LoadNew() {

 

    Pace.start();
    $('title').html(get_current_organization_title() + "LuckCollect Detail");
    Load_Status();
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#hf_status").val("New");
    $("#tb_no").val("");
    $("#tb_invoice_no").val("");
    $("#tb_ref_no").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxAutocomplete("instance").option('value', "");
    $("#hf_stock_in_supplier_id").val("");
    Item_List = "";
  
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    CheckStockInStatus();
    $("#dtp_stockIn_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    isSaveEvtDisable = false;
 
    Load_Status();
 
    var data = '';
    rebuild__stockIn_item_table(data);
    $('.parsley-errors-list').hide();
    $("#hf_location_id").focus();
    $siNumber.html("");
    $bredcrud.css("display", "none");
    $('#lookup_location').dxAutocomplete("instance").focus();
    $genericID.val("");
    Generic_DXTxtBox.option('value', "");
    window.history.replaceState({}, document.title, "luckcollect");
}
//#endregion
function LoadNewItem() {
    $("#hf_item").val("");
    $("#hf_invitem").val("");

    $("#txt_qty").val(0);
    $("#txt_foc_qty").val(0);
    $("#txt_percentage").val(0);
    $("#txt_percentage_amt").val(0);

    Load_Item();
}
function GetItemDetail(id) {
    $("#panel_list_background").loading();
    DoLog("<-- Get_stockIn :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/GetLuckCollectItemDetail",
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

                $("#hf_item").val(data.d["ItemID"]);
                $("#hf_invitem").val(data.d["LuckCollecttemID"]);
                console.log(data.d["ItemID"])
                $("#txt_qty").val(data.d["GetQty"]);
                $("#txt_foc_qty").val(data.d["FOCQty"]);
                $("#txt_percentage").val(data.d["Percentage"]);
                $("#txt_percentage_amt").val(data.d["PercentageValue"]);

                Load_Item();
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

function SaveStockIn(isSIItemSave) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        DoLog("<-- Save_StockIn :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/SaveLuckCollect",
            data: "{ " +
                "'move_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'move_no':'" + $("#tb_no").val() + "' " +
             
     
                ",'move_on':'" + stockIn_date + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'generic_id':'" + String($genericID.val()) + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Saved.");
                /*    UpdateStockBalance($("#tb_id").val());*/
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);
                    $siNumber.html(data.d.toString().split('~')[2]);
                    $bredcrud.css("display", "block");
                    GetStockInDetail(data.d.toString().split('~')[1])
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    //if (isSIItemSave) {
                    //    Save_stockIn_item();
                    //}
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                    //$("#lookup_item_no").dxAutocomplete("instance").focus();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
                CheckStockInStatus();
            /*    $("#lookup_item_no").dxAutocomplete('instance').focus();*/
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Save_StockIn :: End ");
    }
}
//#endregion
function SaveStockInItem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
  
        $("#panel_list_background").loading();
        DoLog("<-- Save_StockIn :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/SaveCollectId",
            data: "{ " +
                "'id':'" + $("#hf_invitem").val() + "' " +
            
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'NewItemID':'" + $("#hf_item").val() + "' " +
                ",'qty':'" + $("#txt_qty").val() + "' " +
              
                ",'foc':'" + $("#txt_foc_qty").val() + "' " +
                ",'per':'" + $("#txt_percentage").val() + "' " +
            
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Saved.");
                    loadNewItem();
                    GetStockInDetail($("#tb_id").val());
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
                CheckStockInStatus();
                /*    $("#lookup_item_no").dxAutocomplete('instance').focus();*/
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Save_StockIn :: End ");
    }
}
//#region Load Record
function GetStockInDetail(id) {
    $("#panel_list_background").loading();
    DoLog("<-- Get_stockIn :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/GetLuckCollectDetail",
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
                $("#tb_id").val(data.d["LucyCollectId"]);
                $("#hf_status").val(data.d["Status"]);
                $("#tb_no").val(data.d["LucyCollectNo"]);
                $("#tb_Total").val(data.d["TotalCost"]);
                $('title').html(data.d["LucyCollectNo"] + " |Luck draw Detail");

                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);
                $genericID.val(data.d["GenericID"]);
                Generic_DXTxtBox.option('value', data.d["GenericName"]);
                loadItemList();
                $bredcrud.css("display", "block");
              
                Load_Status();
                
                var stockIn_date = new Date(JsonDateToFormat(data.d["LucyCollectDate"]));
                if (data.d["LucyCollectDate"] == null) {
                    $("#dtp_stockIn_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_stockIn_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: stockIn_date
                    });
                }
               
                BindStockInItem(data.d["LucyCollectId"]);
                Load_LuckDraw_List();
              
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                ShowSuccessMessage("Loaded.");
                CheckStockInStatus();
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
    ShowConfirmation("Are you sure you want to Cancel this voucher?", "DeleteStockIn");
}
function DeleteStockIn() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        DoLog("<-- Delete_StockIn :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/DeleteLuckCollect",
            data: "{ " +
                "'stockIn_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                 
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
        DoLog("-->Delete_StockIn :: End ");
    }
}

//#endregion

//#region Close
checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/luckcollects');
    }
    else {
        window.close();
    }

}
//#endregion

 

//#region CheckStockInStatus
function CheckStockInStatus() {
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

 
function SaveLuckyDraw(lucky_id, title, qty, price, amount, percentage) {
    
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Payment :: Start");
        $("#panel_list_background5").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_LuckDraws.asmx/SaveLuckyDrawForCollect",
            data: "{ " +
                "'LuckyDraw_id':'" + lucky_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'title':'" + title + "' " +
                ",'amount':'" + amount + "' " +
                ",'qty':'" + qty + "' " +
                ",'price':'" + price + "' " +
                ",'percentage':'" + percentage + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background5").loading('stop');
                    ShowSuccessMessage("Saved.");
                    GetInvoiceDetail($("#tb_id").val());
                    Load_LuckDraw_List();
                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    GetInvoiceDetail($("#tb_id").val());
                }
                DoLog("--> Save Payment :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background5").loading('stop');
    }
}
function DeleteLuckDraw(LuckDraw_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Payment :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_LuckDraws.asmx/DeleteLuckyDraw",
            data: "{ " +
                "'LuckyDraw_id':'" + LuckDraw_id + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background2").loading('stop');
                    GetInvoiceDetail($("#tb_id").val());
                    Load_LuckDraw_List();

                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    GetInvoiceDetail($("#tb_id").val());
                }
                DoLog("--> Delete Payment :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}


//#region Bind StockIn Item
function BindStockInItem(stockIn_id) {
    DoLog("<-- Bind_StockIn_Item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/GetAllLuckCollectItemDataJSON",
        data: "{ " +
            "'colectId':'" + stockIn_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                rebuild__stockIn_item_table(data.d);
                poitemListCount = JSON.parse(data.d);

                if (poitemListCount.length > 0) {
                    innerText = "Stock In - " + "(" + poitemListCount.length + ")";
                } else {
                    innerText = "Stock In";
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
    DoLog("-->Bind_StockIn_Item :: End ");
}
 
function loadItemList() {
    DoLog("<-Get UOM : Start ");
   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSONByGeneric_forAutoComplete",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            genericId: $genericID.val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {        
                Item_List = JSON.parse(data.d);   
                Load_Item();
            }

            
            DoLog("<-Get UOM : End ");

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        
        }
    });
}

function refreshUOMList() {
    loadUOMList();
}
var Columns = [];
function Build_ColumnHeader() {

      Columns = [
      
 
        {
              dataField: "ItemName",
              caption: "Item Name",
 
          },
          {
              dataField: "Qty",
              caption: "Ref Qty",
              dataType: "number",
              format: "#,##0.##",

          },
           {
              dataField: "FOCQty",
              caption: "FOC Qty",
              dataType: "number",
              format: "#,##0.##",

          },
          {
              dataField: "GetQty",
              caption: "Receive Qty",
              dataType: "number",
              format: "#,##0.##",

          },
     
        {
            dataField: "UnitId",
            caption: "Unit",
            cssClass: "cls",
            allowHeaderFiltering: true,
            allowEditing: false,
        },
        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: "#,##0.00",
            allowEditing: false,
          },
          {
              dataField: "Percentage",
              caption: " Per",
              dataType: "number",
              format: "#,##0.##",

          },   {
              dataField: "PercentageValue",
              caption: " Per  Value",
              dataType: "number",
              format: "#,##0.##",

          },
        //{
        //    dataField: "DefaultUnitQty",
        //    caption: "Default Qty",
        //    dataType: "number",
        //    format: "#,##0.##",
        //    allowEditing: false,
 
        //},
        //{
        //    dataField: "TotalQty",
        //    caption: "Total Qty",
        //    dataType: "number",
        //    format: "#,##0.##",
        //    allowEditing: false,
 
        //},
   
        {
            dataField: "Cost",
            caption: "Cost",
            dataType: "number",
            format: "#,##0.00",
            allowEditing: false,
      
        }
    ];

}
function rebuild__stockIn_item_table(data) {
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
        keyExpr: "LuckCollecttemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "StockIn Item  List",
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
          
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.StockInItemID);
        },
        groupPanel: {
            visible: false
        },
        onEditorPreparing: function (e) {
            if (e.dataField === "ItemId" && e.parentType === "dataRow") {
                e.editorOptions.onValueChanged = function (args) {
                    tempSelectedItemId = args.value;
                };
            }
        },
        onRowUpdating: function (e) {

            var FOCQty = e.oldData["FOCQty"]; if (e.newData["FOCQty"] != null) FOCQty = e.newData["FOCQty"];
            var ItemId = e.oldData["ItemDId"]; if (e.newData["ItemDId"] != null) FOCQty = e.newData["ItemDId"];
            //var ItemId = "ItemDId" in e.newData ? e.newData["ItemId"] : e.oldData["ItemId"];//var ItemId = "ItemDId" in e.newData ? e.newData["ItemId"] : e.oldData["ItemId"];//var ItemId = "ItemDId" in e.newData ? e.newData["ItemId"] : e.oldData["ItemId"];


            SaveLuckyDrawQTY(e.oldData["LuckCollecttemID"], FOCQty, ItemId);
        },

        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                GetItemDetail(data);
            }
        },
    }).dxDataGrid("instance");
     
} function SaveLuckyDrawQTY(lucky_id, FOCQty, ItemId) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Payment :: Start");
        $("#panel_list_background5").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_LuckCollect.asmx/AddFocQty",
            data: "{ " +
                "'luckCollecttemID':'" + lucky_id + "' " +
                ",'focqty':'" + FOCQty + "' " +
          
 
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background5").loading('stop');
                    ShowSuccessMessage("Saved.");
                    GetStockInDetail($("#tb_id").val());
                 
                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    GetStockInDetail($("#tb_id").val());
                }
                DoLog("--> Save Payment :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background5").loading('stop');
    }
}


 

 

function Load_LuckDraw_List() {
    DoLog("<-- Load LuckDraw List :: Start");
    $('#panel_list_background').loading();
    Pace.start();
    if ($("#tb_id").val() != null && $("#tb_id").val() != "") {
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_LuckDraws.asmx/GetAllLuckyDraw",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +
                ",'invoice_id':'" + $("#tb_id").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    reburebuild_invoice_LuckyDraw_table(data.d);
                    $('#panel_list_background').loading('stop');
                }
                DoLog("--> Load LuckDraw List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
    else {
        reburebuild_invoice_LuckyDraw_table('');
        $('#panel_list_background').loading('stop');
    }
}

var Columns_LuckDraw = [];
function Build_LuckDrawColumnHeader() {

    Columns_LuckDraw = [

        {
            dataField: "Title",
            caption: "Title",
            formItem: {
                //colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 50
                }
            },
            cssClass: 'cls'
        },
        {
            dataField: "TotalQty",
            caption: "TotalQty",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 100,
            validationRules: [{ type: "required" }],
            visible: true,
        },
        {
            dataField: "Price",
            caption: "Price",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 100,
            validationRules: [{ type: "required" }],
            visible: true,
        },
        {
            dataField: "Percentage",
            caption: "Percentage",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 100,
            validationRules: [{ type: "required" }],
            visible: true,
        },
        {
            dataField: "TotalCost",
            caption: "Total",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,
            width: 100,

            visible: true,
        },


    ];
}

function reburebuild_invoice_LuckyDraw_table(data) {

    Build_LuckDrawColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    var dataGrid = $("#gridContainerLuckDaw").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "LuckDrawID",
        selection: {
            mode: "single"
        },
        //"export": {
        //    enabled: true,
        //    fileName: "LuckDraw Payment List",
        //    allowExportSelectedData: false

        //},
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: false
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
        showColumnLines: false,

        //searchPanel: {
        //    visible: true
        //},
        groupPanel: {
            visible: false
        },
        columns: Columns_LuckDraw,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: true
            ,
            allowDeleting: true,
            confirmDelete: true
        }, focusedRowEnabled: true,
        focusedRowIndex: 2,
        onContentReady: function (options) {
            var $dataGridElement = options.element;
            $dataGridElement.selectedRowindex = 2;
            //$dataGridElement.focusedRowIndex = 2;
        },

        onEditingStart: function (e) {
            editRowKey = e.key;
        }
        , onRowInserting: function (e) {
            if (e.data["TotalCost"] <= 0 || e.data["TotalCost"] > 1000000) {
                ShowErrorBoxMessage("Oops. " + "Amount must be between  0 and 1000000 ");
                Load_LuckDraw_List();
            } else {
                var title = e.data["Title"];
                var totalQty = Number(e.data["TotalQty"]);
                var price = Number(e.data["Price"]);
                var percentage = Number(e.data["Percentage"]);

                // If Percentage is a discount percentage
                var totalCost = (totalQty * price) * (1 - (percentage / 100));

                // Or if Percentage is a fixed amount per unit, use:
                // var totalCost = (totalQty * price) - (percentage * price);

                SaveLuckyDraw(
                    '',
                    title,
                    totalQty,
                    price,
                    totalCost,
                    percentage
                );
            }
        }
        , onRowUpdating: function (e) {

            var _Title = e.oldData["Title"];
            if (e.newData["Title"] != null)
                _Title = e.newData["Title"];

            var _TotalQty = e.oldData["TotalQty"];
            if (e.newData["TotalQty"] != null)
                _TotalQty = e.newData["TotalQty"];

            var _Price = e.oldData["Price"];
            if (e.newData["Price"] != null)
                _Price = e.newData["Price"];

            var _Percentage = e.oldData["Percentage"];
            if (e.newData["Percentage"] != null)
                _Percentage = e.newData["Percentage"];

            // Convert to numbers
            _TotalQty = Number(_TotalQty);
            _Price = Number(_Price);
            _Percentage = Number(_Percentage);

            // Calculate amount
            var _amount = (_TotalQty * _Price) - (_Percentage * _Price);

            if (_amount <= 0 || _amount > 1000000) {
                ShowErrorBoxMessage("Oops. " + "Amount must be between  0 and 1000000 ");
                Load_LuckDraw_List();
            } else {
                SaveLuckyDraw(e.oldData["LuckDrawID"], _Title, _TotalQty, _Price, _amount, _Percentage);
            }
        },
        onRowRemoved: function (e) {
            DeleteLuckDraw(e.data.LuckDrawID);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

        }
    }).dxDataGrid("instance");

}
 
//#region Single Search
function do_single_search() {
    DoLog("<-- do_single_search :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStockIn.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetStockInDetail(data.d.toString().split('~')[1]);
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
        SaveStockIn(false);
}

function KeyBoardRefreshEvent() {
    GetStockInDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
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
            SaveStockIn(false);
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

                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxAutocomplete("instance").option('value', data.LocationName);
                    $("input[id=hf_location_id]").parsley().reset();
                    $("#lookup_location").find("ul.parsley-errors-list").css("display", "none");
                    $("#tb_invoice_no").focus();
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

     
 

 
//#endregion
 
//Region Update Stock Balance
 

//End Region