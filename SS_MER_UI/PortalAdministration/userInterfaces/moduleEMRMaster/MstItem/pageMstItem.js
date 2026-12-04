//#region Module Description
/*
  *Module Name        : Item List Form
  *Date of creation    : 
  *Author                  : 

  *Summary of module
   Can see the list of item data by billing category group
   And can also create new record by clicking "New" button and reload the list.

  *Functions in module
    <--  Functions about item list form -->
    1.delcDxAndEventsForItem()
    2.loadItemList()
    3.goItemDetail()
    4.newRequest()
    5. ImportExcel()

    <--   Functions for date period -->
    5.KeyBoardRefreshEvent()
    6.KeyBoardNewEvent()

  *History of modification
   1. Date  : 06 / 09 / 2021
      Author: Htwe Htwe Hlaing ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion

/* Declaration variable for item list*/
var Items_DXDataGrid = "";
var $itemPanel = $('#panel_list_background');
var $itemDataGrid = $("#gridContainer");
var $requestNew_btn = $("#requestNew_btn");
var $refresh_btn = $("#refresh_btn");
var $excelImport_btn = $("#excelImport_btn");
var $searchText_box = $('#tb_search_text');
var gridSearchText;
$(function () {
    $('title').html(get_current_organization_title() + "Items (Brand)");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_item').addClass('active-link');
    AutoScrollToGroupMenu('menu_item');

    $("#tab-main").tabs();
    $("#tab-main").tabs("option", "active", 0);
    $(".tab-menu").removeClass("active");
    $("#tab_list_menu").addClass("active");

    checkedSinglePage();
    delcDxAndEventsForItem();
    //loadItemList();
    loadTopHundredItems();
    $("#tb_percent").on("input", function () {
        let value = parseInt($(this).val(), 10);

        if (value > 100) {
            $(this).val(100);
        }
        else if (value < 0) {
            $(this).val(0);
        }
    });
    $("#tb_percentDecrease").on("input", function () {
        let value = parseInt($(this).val(), 10);

        if (value > 100) {
            $(this).val(100);
        }
        else if (value < 0) {
            $(this).val(0);
        }
    });
    $("#gridContainer").find(".dx-toolbar-after").append('<div class="form-control" id="tb_search_text" style="width:160px;height:36px;margin-left:5px;"></div>');

    gridSearchText = $("#tb_search_text").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder:"Search...",
        onEnterKey: function (data) {
            load_search_item_list();
        },
        onValueChanged: function (data) {
        },
        //onKeyDown: function (e) {
        //    load_search_item_list();
        //}
    }).dxTextBox("instance");

    $("#gridContainer .dx-icon-clear").on("click", function () {
        ShowAllItems();
    });
});

//#region Functions about item

/* Declaration dev express functions for item*/
var dt = new Date();
function delcDxAndEventsForItem() {
    var columnsHeader = [
        {
            dataField: "GenericName",
            caption: "Generic",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            groupIndex: 1
        },
        {
            dataField: "ItemNo",
            caption: "Item (Brand) No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Item (Brand) Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },   
        {
            dataField: "ManualCode",
            caption: "Item (Brand) Manual Code",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "OldPrice",
            caption: "Old Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            cssClass: 'cls',
            allowHeaderFiltering: true,
            visible: false
        },
        {
            dataField: "Price",
            caption: "New Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            cssClass: 'cls',
            allowHeaderFiltering: true,
            visible: false
        },
        {
            dataField: "WarningLevelQuantity",
            caption: " Minimum Alert Qty",
            cssClass: 'cls'
        }, {
            dataField: "ItemSupplierName",
            caption: "Supplier Name",
            cssClass: 'cls'
        }, {
            dataField: "isCheckExpire",
            caption: "Expire",
            cssClass: 'cls'
        },

        //{
        //    dataField: "SupplierName",
        //    caption: "Search Code",
        //    cssClass: 'cls'
        //},
        {
            dataField: "ShortCode",
            caption: "Search Keyword",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        //{
        //    dataField: "UOMandPriceLabels",
        //    caption: "UOM and Price ",
        //    allowHeaderFiltering: true,
        //    cssClass: 'cls',
        //    visible: false,
        //},
        {
            dataField: "UOMCombineLabels",
            caption: "UOM Labels",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false,
        },
               {
            alignment: 'center',
            fixed: true,
            fixedPosition: 'right',
            cellTemplate: function (container, options) {
                AddQuickViewToList(container, "itembarcode_report", options.data.ItemID, false, false, true);

            },

            width: 60,
        }
    ];
    Items_DXDataGrid = $itemDataGrid.dxDataGrid({
        showBorders: true,
        height: GetHeightOfWindow(),
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Item(Brand) List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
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
        onExporting: function (e) {
            e.component.beginUpdate();
            e.component.columnOption("UOMCombineLabels", "visible", true);
            e.component.columnOption("UOMandPriceLabels", "visible", true);

        },
        onExported: function (e) {
            e.component.columnOption("UOMCombineLabels", "visible", false);
            e.component.columnOption("UOMandPriceLabels", "visible", false);
            e.component.endUpdate();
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
            visible: false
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
                    column: "ItemNo",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: columnsHeader,

        onRowDblClick: function (selectedItems) {
            var data = selectedItems.data;
            if (data) {
                goItemDetail(data.ItemID);
                dataGrid.clearSelection();
            }
        },
        onCellPrepared: function (e) {
          
        }
        , onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
            var columnChooserView = options.component.getView("columnChooserView");
            if (!columnChooserView._popupContainer) {
                columnChooserView._initializePopupContainer();
                columnChooserView.render();
                columnChooserView._popupContainer.option("position", { of: options.element, my: "right top", at: "right top", offset: "0 50" });
            }
        }
    }).dxDataGrid("instance");

    var tooltipInstance = $("#tooltipContainer").dxTooltip({
        position: "right"
    }).dxTooltip("instance");

    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);
        }
    });

    $requestNew_btn.on('click', newRequest);
    $refresh_btn.on('click', loadTopHundredItems);
    $excelImport_btn.on('click', ImportExcel);
    //$searchText_box.on('keyup', loadItemList);
}

/*  Description : To get the list of items
    Return      : Json data object string for items records */
function loadItemList() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("--> load Item List :: Start ");
        $itemPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItem",
            data: JSON.stringify({
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    //delcDxAndEventsForItem();
                    //Items_DXDataGrid.option('dataSource', data.d);
                    var dataGrid = $("#gridContainer").dxDataGrid("instance");
                    dataGrid.hideColumnChooser();
                    Items_DXDataGrid.option('dataSource', data.d);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
                }
                $itemPanel.loading('stop');
                DoLog("--> load Item List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function loadTopHundredItems() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("--> load Item List :: Start ");
        $itemPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItem",
            data: JSON.stringify({
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    //delcDxAndEventsForItem();
                    //Items_DXDataGrid.option('dataSource', data.d);
                    $("#showallitems").prop("checked", false);
                    var dataGrid = $("#gridContainer").dxDataGrid("instance");
                    dataGrid.hideColumnChooser();
                    Items_DXDataGrid.option('dataSource', data.d);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
                }
                $itemPanel.loading('stop');
                DoLog("--> load Item List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/*  Description : To go the Item detail page when click each row of the item list */
    function goItemDetail(id) {

        GotoPage('portal/item?id=' + id);
    }


/*  Description : To create new item */
function newRequest() {

    GotoPage('portal/item');

}

/*  Description : To Import item data by excel file*/
function ImportExcel() {

    GotoPage('portal/itemExcel');

}

//#endregion

function ShowAllItems() {
    if ($("#showallitems").prop("checked") == true) {
        loadItemList();
    } else {
        loadTopHundredItems();
    }
}

function load_search_item_list() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("--> load search Item List :: Start ");
        $itemPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllSearchItems",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                SearchText: gridSearchText.option('value')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    var dataGrid = $("#gridContainer").dxDataGrid("instance");
                    dataGrid.hideColumnChooser();
                    Items_DXDataGrid.option('dataSource', data.d);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
                }
                $itemPanel.loading('stop');
                DoLog("--> load Item List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function Increase_AllItemPrice() {
    let percentValue = $("#tb_percent").val().trim(); // Trim to remove extra spaces

    console.log("Raw input:", $("#tb_percent").val());
    console.log("Trimmed value:", percentValue);

    if (percentValue !== "") {
        let percent = parseFloat(percentValue);

        console.log("Parsed percent:", percent); // Debugging

        if (!isNaN(percent) && percent > 0) {
            ShowConfirmation("ပစ္စည်းအားလုံးအတွက် ရောင်းဈေးကို တိုးမြှင့်ဖို့ သေချာပါ သလား။ <br/> တိုးမြှင့်မည့် Percentage (%) သေချာပြန်စစ်ပါ။<br/> တကယ်လို့ တိုးမြှင့်ပြီးသွားရင် အရင် လက်ဟောင်းစျေးပြန်မရနိုင်တော့ပါ။<br/>ရောင်းစျေးတိုးမြှင့်ဖို့ သေချာရင် ဆက်လုပ်ပါ။", "IncreaseItemSellingPrice");
        } else {
            ShowErrorBoxMessage("တိုးလိုသော % သည် 0ထက်ကြီးရမည်။");
            return false;
        }
    } else {
        ShowErrorBoxMessage("တိုးလိုသော % ထည့်ပါ");
        return false;
    }

}
function IncreaseItemSellingPrice() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/IncreaseAllItemPrice",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            increase_Percent: $("#tb_percent").val(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                ShowErrorBoxMessage("Success !! All sale item price increased to " + $("#tb_percent").val() + "%");
            }
            else {
                ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
            }
            $itemPanel.loading('stop');
            DoLog("--> load Item List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
function Decrease_AllItemPrice() {
    let percentValue = $("#tb_percentDecrease").val().trim(); // Trim to remove extra spaces

    console.log("Raw input:", $("#tb_percentDecrease").val());
    console.log("Trimmed value:", percentValue);

    if (percentValue !== "") {
        let percent = parseFloat(percentValue);

        console.log("Parsed percent:", percent); // Debugging

        if (!isNaN(percent) && percent > 0) {
            ShowConfirmation("ပစ္စည်းအားလုံးအတွက် ရောင်းဈေးကို လျော့ချဖို့ သေချာပါ သလား။ <br/> လျော့ချမည့် Percentage (%) သေချာပြန်စစ်ပါ။<br/> တကယ်လို့ လျော့ချပြီးသွားရင် အရင် လက်ဟောင်းစျေးပြန်မရနိုင်တော့ပါ။<br/>ရောင်းစျေးလျော့ချဖို့ သေချာရင် ဆက်လုပ်ပါ။", "DecreaseItemSellingPrice");
        } else {
            ShowErrorBoxMessage("လျော့လိုသော % သည် 0ထက်ကြီးရမည်။");
            return false;
        }
    } else {
        ShowErrorBoxMessage("လျော့လိုသော % ထည့်ပါ");
        return false;
    }
}
function DecreaseItemSellingPrice() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/DecreaseAllItemPrice",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            decrease_Percent: $("#tb_percentDecrease").val(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                ShowErrorBoxMessage("Success !! All sale item price decrease to " + $("#tb_percentDecrease").val() + "%");
            }
            else {
                ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
            }
            $itemPanel.loading('stop');
            DoLog("--> load Item List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}



//#region Functions about keyboard shortcut

function KeyBoardRefreshEvent() {
    loadTopHundredItems();
}
function KeyBoardNewEvent() {
    newRequest();
}



    //#endregion


