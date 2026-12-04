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

$(function () {
    $('title').html(get_current_organization_title() + "Item List");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_item').addClass('active-link');

    $("#tab-main").tabs();
    $("#tab-main").tabs("option", "active", 0);
    $(".tab-menu").removeClass("active");
    $("#tab_list_menu").addClass("active");

    checkedSinglePage();
    delcDxAndEventsForItem();
    loadItemList();

});

//#region Functions about item

/* Declaration dev express functions for item*/
var dt = new Date();
function delcDxAndEventsForItem() {
    var columnsHeader = [
        {
            dataField: "GenericName",
            caption: "Item Type Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            groupIndex: 1
        },
        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },

        {
            dataField: "ItemGroupName",
            caption: "Item Category",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            groupIndex: 0
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "UOMandPriceLabels",
            caption: "UOM and Price ",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false,
        },
        {
            dataField: "UOMCombineLabels",
            caption: "UOM Labels",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            visible: false,
        }
    ];
    Items_DXDataGrid = $itemDataGrid.dxDataGrid({
        showBorders: true,
        height: 700,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Item List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "ItemName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: columnsHeader,

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                goItemDetail(data.ItemID);
                dataGrid.clearSelection();
            }
        },
        onCellPrepared: function (e) {
            if (e.rowType === "data" && e.column.dataField === "ItemName") {
                e.cellElement.mouseover(function (arg) {
                    tooltipInstance.option("contentTemplate", function (contentElement) {
                        if (e.data.ImageURL == null) {
                            contentElement.html(`<div class='tooltipContent'><img src=http://43.228.125.24:2036/PortalAdministration/img/profile-photos/MyDream_Logo.jpg style="width:200px;height:200px;">`);
                        } else {
                            contentElement.html(`<div class='tooltipContent'><img src=http://${e.data.ImageURL} style="width:200px;height:200px;">`);
                        }

                    });

                    tooltipInstance.show(arg.target);
                });

                e.cellElement.mouseout(function (arg) {
                    tooltipInstance.hide();
                });
            }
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
    $refresh_btn.on('click', loadItemList);
    $excelImport_btn.on('click', ImportExcel);
    $searchText_box.on('keyup', loadItemList);
}

/*  Description : To get the list of items
    Return      : Json data object string for items records */
function loadItemList() {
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

/*  Description : To go the Item detail page when click each row of the item list */
function goItemDetail(id) {
    GotoPage('portal/item_detail?id=' + id);
}

/*  Description : To create new item */
function newRequest() {
    GotoPage('portal/item_detail');
}

/*  Description : To Import item data by excel file*/
function ImportExcel() {
    GotoPage('portal/itemExcel');
}

//#endregion

//#region Functions about keyboard shortcut

function KeyBoardRefreshEvent() {
    loadItemList();
}
function KeyBoardNewEvent() {
    newRequest();
}

    //#endregion


