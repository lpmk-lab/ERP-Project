//#region Module Description
/*
  *Module Name         : Product Detail Form
  *Date of creation    :
  *Author              :

  *Summary of module

  *Functions in module
    1.loadNew
    2.saveItem
    3.deleteItem
    4.save_UOM
    5.deleteItemUOM
    6.addUOM
    7.loadUOMList
    8.loadBarCode
    9.addBarcode
    10.save_UOM_Barcode
    11.deleteUOMBarcode
    12.loadGenericList()
    13.loadItemGroupList()
    14.loadItemPrice
    15.addPrice
    16.loadbrandList()

  *History of modification
   1. Date  : 09 / 09 / 2021
      Author: Htwe Htwe Hlaing ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion

var CurrentSearchPopupControl = "";
var $panelListBackgroud = $("#panel_list_background");
var $panelListBackgroud2 = $("#panel_list_background2");

//#region /* Declaration variables for brand*/
var brand_DXPopup = "";
var brand_DXTxtBox = "";
var Searchbrand_DXTxtBox = "";
var brand_DXDataGrid = "";

var $brandTxtBox = $("#lookup_brand_name");
var $brandPopUp = $("#popup_brand_search");
var $searchbrandTxtBox = $("#tb_item_brand_search");
var $brandID = $("#hf_brand_name_id");
var $brandDataGrid = $("#gridContainer_brandSearch");
var $brandPanel = $("#panel_list_background");
var $loadbrand_btn = $('#loadbrandList_btn');
var $requestNewbrand_btn = $('#requestNewbrand_btn');
var $clearSelectedbrandName_btn = $('#clearSelectedbrandName_btn');

//#region /* Declaration variables for generic*/
var Generic_DXPopup = "";
var Generic_DXTxtBox = "";
var SearchGeneric_DXTxtBox = "";
var Generic_DXDataGrid = "";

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

//#region /* Declaration variables for supplier*/
var Supplier_DXPopup = "";
var Supplier_DXTxtBox = "";
var SearchSupplier_DXTxtBox = "";
var Supplier_DXDataGrid = "";

var $supplierTxtBox = $("#lookup_supplier_name");
var $supplierPopUp = $("#popup_supplier_search");
var $searchsupplierTxtBox = $("#tb_item_supplier_search");
var $supplierID = $("#hf_supplier_name_id");
var $supplierDataGrid = $("#gridContainer_supplierSearch");
var $supplierPanel = $("#panel_list_background");
var $loadsupplier_btn = $('#loadsupplierList_btn');
var $requestNewSupplier_btn = $('#requestNewSupplier_btn');
var $clearSelectedSupplierName_btn = $('#clearSelectedSupplierName_btn');
//#endregion

//#region /* Declaration variables for item group*/
var ItemGroup_DXPopup = "";
var ItemGroup_DxTxtBox = "";
var SearchItemGroup_DXTxtBox = "";
var ItemGroup_DXDataGrid = "";

var $itemGroupTxtBox = $("#lookup_itemGroup_name");
var $itemGroupPopUp = $("#popup_itemGroup_search");
var $searchItemGroupTxtBox = $("#tb_item_group_search");
var $itemGroupID = $("#hf_itemgroup_id");
var $itemGroupDataGrid = $("#gridContainer_itemGroupSearch");
var $itemGroupPanel = $("#panel_list_background");
var $loadItemGroup_btn = $('#loadStationList_btn');
var $requestNewItemGroup_btn = $('#requestNewStation_btn');
var $clearSelectedItemGroupName_btn = $('#clearSelectedStationName_btn');
//#endregion

//#region  /* Variables for Item*/

var $singlePage_chkBox = $("#chk_single_page");
var $save_btn = $('#save_btn');
var $new_btn = $('#new_btn');
var $delete_btn = $('#delete_btn');
var $urlClose_btn = $("#urlClose_btn");
var $created_Info = $("#lbl_created");
var $modified_Info = $("#lbl_modified");
var $itemDetailID = $("#tb_id");
var $name = $("#tb_name");
var $manual_code = $("#tb_manualcode")
var $price = $("#tb_price");
var $note = $("#tb_note");
var $remark = $("#tb_remark");
var $itemNo = $("#tb_itemno");
var $searchName = $("#tb_searchname");
var $seq = $("#tb_seq");
var $warningQty = $("#tb_warning_qty");
var $searchSingleBtn = $("#tb_single_search");
var $search_btn = $("#btn_Research");

//#endregion  

//#region /* Declaration variables for status*/
var Status_DXLookup = "";
var $lookupStatus = $("#lookup_status");
var $statusID = $("#hf_status");
//#endregion

//#region Declaration variables for Item UOM

var UOM_List = '';
var UOM_DXDataGrid = "";
var $uomID = $("#hf_uom_id");
var $acceptCount = $('.acceptCount');
var $uomDataGrid = $("#gv_itemUom");
var $addUOM_btn = $("#addUOM_btn");


//#endregion    

//#region  /* Declaration variables for BarCode*/
var BarCode_DXDataGrid = "";
var $barCodeDataGrid = $("#gv_itemuom_barcode");
var $addBarCode_btn = $("#addBarCode_btn");
var $barCodeCount = $(".barcodeCount");
//#endregion

//#region /* Declaration variables for item UOM convertion*/

var UOMConvertion_DXDataGrid = "";
var $uomConvertionDataGrid = $("#gv_itemuom_conver");
var $addConVer_btn = $("#addConVer_btn");
var $convertionCount = $(".convertionCount");

//#endregion     

//#region /*Declaration variables for Item Price */
var ItemPrice_DXDataGrid = "";
var $addPrice_btn = $("#addPrice_btn");
var $itempriceDataGrid = $("#gv_item_price");
var $itemPrice = $(".PriceCount");
//#endregion
var isSaveEvtDisable = false;
$(function () {

    $('title').html(get_current_organization_title() + "Item Detail");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_item').addClass('active-link');
    AutoScrollToGroupMenu('menu_item');

    loadStatus();
    checkedSinglePage();
    delcDxForGeneric();
    delcDxForbrand();
    delcDxForSupplier();
    delcDxForItemGroup();
    delcEventForDetailForm();
    delcDxForStatus();
    delcDxUOMDataGrid();
    loadGenericList();
    loadSupplierList();
    loadbrandList();
    loadItemGroupList();
    delcDxBarCodeDataGrid();
    delcDxItemPriceDataGrid();
    delcDxUOMConvertionDataGrid();

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getItem(GetURLData('id'));
    }
    else {
        loadNew();
    }

});

//UploadGallery
function UploadGallery() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please firstly , click Save button.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "mst_item";
        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=mst_item');
    }
}

//UploadCoverPhoto
function UploadCoverPhoto() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please firstly , click Save button.");
    else {
        request_attachment_id1 = $("#tb_id").val();
        request_attachment_type1 = "mst_item_cover";
        showCoverUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=mst_item_cover');
    }
}

/* Declaration dev express functions for brand*/
function delcDxForbrand() {

    brand_DXTxtBox = $brandTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Search the FDA",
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
                    searchbrand();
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
                    requestNewbrand();
                }
            }
        },
        ]
    }).dxTextBox("instance");

    brand_DXPopup = $brandPopUp.dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the FDA",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    Searchbrand_DXTxtBox = $searchbrandTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Type Item FDA.",
        onEnterKey: function (data) {
            searchbrand();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var brandDataColumns = [
        {
            dataField: "BrandName",
            caption: "FDA",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];

    brand_DXDataGrid = $brandDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "BrandID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item FDA List",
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
                column: "BrandName",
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
                            requestNewbrand();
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
                            clearSelectedbrandName();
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
                            loadbrandList();
                        }
                    }
                });
        },
        searchPanel: {
            visible: true,
            placeholder: "Search Brand"
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: brandDataColumns,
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
                brand_DXPopup.hide();
                if (CurrentSearchPopupControl == "lookup_brand_1") {
                    $brandID.val(data.BrandID);
                    brand_DXTxtBox.option('value', data.BrandName);
                    //$itemGroupID.val("");
                    //ItemGroup_DxTxtBox.option('value', "");
                }
                brand_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadbrand_btn.on('click', loadbrandList);
    $requestNewbrand_btn.on('click', requestNewbrand);
    $clearSelectedbrandName_btn.on('click', clearSelectedbrandName);

}

/* brand List by search text in brand popup form */
function loadbrandList() {
    DoLog("<-- Search brand  :: Start");
    $brandPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/SearchBrandDetailJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: Searchbrand_DXTxtBox.option('value')
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $brandPanel.loading('stop');
            if (data.d != null) {
                brand_DXDataGrid.option('dataSource', JSON.parse(data.d));

            }
            DoLog("<-- Search brand  :: End");
        },
        error: function (xhr, msg) {
            $brandPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Search brand */
function searchbrand() {
    CurrentSearchPopupControl = "lookup_brand_1"; //Search engine change
    brand_DXPopup.show();
}

/* Clear value for selected brand */
function clearSelectedbrandName() {
    if (CurrentSearchPopupControl === "lookup_brand_1") {
        $brandID.val("");
        brand_DXTxtBox.option('value', "");
    }
    brand_DXPopup.hide();
}

/* Request new brand */
function requestNewbrand() {
    GotoPageNewTab("portal/mstBrand_detail");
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
        Generic_DXTxtBox.option('value', "");
    }
    Generic_DXPopup.hide();
}

/* Request new generic */
function requestNewGeneric() {
    GotoPageNewTab("portal/item_group");
}

//#endregion

/* Declaration dev express functions for supplier*/
function delcDxForSupplier() {
    Supplier_DXTxtBox = $supplierTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Search the Supplier",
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
                    searchSupplier();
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
                    requestNewSupplier();
                }
            }
        },
        ]
    }).dxTextBox("instance");

    Supplier_DXPopup = $supplierPopUp.dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Supplier",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    SearchSupplier_DXTxtBox = $searchsupplierTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Type Item Supplier.",
        onEnterKey: function (data) {
            searchSupplier();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var supplierDataColumns = [
        {
            dataField: "SupplierName",
            caption: "Supplier",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];

    Supplier_DXDataGrid = $supplierDataGrid.dxDataGrid({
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
            fileName: "Item supplier List",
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
                column: "ItemSupplierName",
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
                            requestNewSupplier();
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
                            clearSelectedSupplierName();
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
                });
        },
        searchPanel: {
            visible: true,
            placeholder: "Search Supplier"
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: supplierDataColumns,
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
                Supplier_DXPopup.hide();
                if (CurrentSearchPopupControl == "lookup_supplier_1") {
                    $supplierID.val(data.SupplierID);
                    Supplier_DXTxtBox.option('value', data.SupplierName);
                    //$itemGroupID.val("");
                    //ItemGroup_DxTxtBox.option('value', "");
                }
                Supplier_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadsupplier_btn.on('click', loadSupplierList);
    $requestNewSupplier_btn.on('click', requestNewSupplier);
    $clearSelectedSupplierName_btn.on('click', clearSelectedSupplierName);
}

/* Supplier List by search text in supplier popup form */
function loadSupplierList() {
    DoLog("<-- Search Supplier  :: Start");
    $supplierPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: SearchSupplier_DXTxtBox.option('value'),
            item_group: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $supplierPanel.loading('stop');
            if (data.d != null) {
                Supplier_DXDataGrid.option('dataSource', JSON.parse(data.d));

            }
            DoLog("<-- Search Supplier  :: End");
        },
        error: function (xhr, msg) {
            $supplierPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Search supplier */
function searchSupplier() {
    CurrentSearchPopupControl = "lookup_supplier_1"; //Search engine change
    Supplier_DXPopup.show();
}

/* Clear value for selected supplier */
function clearSelectedSupplierName() {
    if (CurrentSearchPopupControl === "lookup_supplier_1") {
        $supplierID.val("");
        Supplier_DXTxtBox.option('value', "");
    }
    Supplier_DXPopup.hide();
}

/* Request new supplier */
function requestNewSupplier() {
    GotoPageNewTab("portal/stock_in_supplier_detail");
}


//#region Functions for Item Group Lookup Search

/* Declaration dev express functions for station*/
function delcDxForItemGroup() {

    ItemGroup_DxTxtBox = $itemGroupTxtBox.dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Search the Category",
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
                width: 27,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    searchItemGroup();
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
                    requestNewItemGroup();
                }
            }
        },
        ]
    }).dxTextBox("instance");

    ItemGroup_DXPopup = $itemGroupPopUp.dxPopup(
        {
            showTitle: true,
            height: 600,
            //width: 800,
            title: "Search the Category",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    SearchItemGroup_DXTxtBox = $searchItemGroupTxtBox.dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item Group.",
        onEnterKey: function (data) {
            loadItemGroupList();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var itemGroupDataColumns = [
        {
            dataField: "ItemGroupName",
            caption: "Category Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        //{
        //    dataField: "itemGroupType",
        //    caption: "Billing Category Group",
        //    cssClass: 'cls',
        //    allowHeaderFiltering: true
        //},
        {
            dataField: "ItemGroupCode",
            caption: "Category Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Seq",
            caption: "Display order ",
            allowHeaderFiltering: false,
            cssClass: 'cls',

        },
        //{
        //    dataField: "StockType",
        //    caption: "Stock Type",
        //    allowHeaderFiltering: true,
        //    cssClass: 'cls'
        //},
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }

    ];

    ItemGroup_DXDataGrid = $itemGroupDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item Category List",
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
                column: "ItemGroupName",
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
                            requestNewItemGroup();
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
                            clearSelectedItemGroupName();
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
                            loadItemGroupList();
                        }
                    }
                });
        },
        searchPanel: {
            visible: true,
            placeholder: "Search Category..."
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: itemGroupDataColumns,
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
                ItemGroup_DXPopup.hide();
                if (CurrentSearchPopupControl === "lookup_itemGroup_1") {
                    $itemGroupID.val(data.ItemGroupID);
                    ItemGroup_DxTxtBox.option('value', data.ItemGroupName);
                }
                ItemGroup_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadItemGroup_btn.on('click', loadItemGroupList);
    $requestNewItemGroup_btn.on('click', requestNewItemGroup);
    $clearSelectedItemGroupName_btn.on('click', clearSelectedItemGroupName);

}

/* Item Group List popup form */
function loadItemGroupList() {
    DoLog("<-- Search Item Group  :: Start");
    $itemGroupPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllGroupDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: SearchItemGroup_DXTxtBox.option('value')
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $itemGroupPanel.loading('stop');
            if (data.d !== null) {
                ItemGroup_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            DoLog("<-- Search Item Group  :: End");
        },
        error: function (xhr, msg) {
            $itemGroupPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Search Item Group */
function searchItemGroup() {
    CurrentSearchPopupControl = "lookup_itemGroup_1"; //Search engine change
    ItemGroup_DXPopup.show();
}

/* Clear value for selected item group */
function clearSelectedItemGroupName() {
    if (CurrentSearchPopupControl === "lookup_itemGroup_1") {
        $itemGroupID.val("");
        ItemGroup_DxTxtBox.option('value', "");
    }
    ItemGroup_DXPopup.hide();
}

/* Request new item group */
function requestNewItemGroup() {
    GotoPageNewTab("portal/item_category_detial");
}

//#endregion   

//#region Functions for Item Detail

/* Declaration event functions for detail form */
function delcEventForDetailForm() {

    $save_btn.on('click', saveItem);
    $new_btn.on('click', loadNew);
    $urlClose_btn.on('click', urlClose);
    $addConVer_btn.on('click', addConVer);
    $addPrice_btn.on('click', addItemPrice);
    $addBarCode_btn.on('click', addBarcode);
    $addUOM_btn.on('click', addUOM);
    $delete_btn.on('click', deleteRecordConfirmation);
    $search_btn.on('click', do_single_search);
    //$log_btn.on('click', goToLog);        
}
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
        saveItem("Save");
}

function KeyBoardRefreshEvent() {
    getItem($("#tb_id").val());
}
function KeyBoardNewEvent() {
    loadNew();
}
/* Description : Getting detail information of selected Item ID
* Parameter   : id (Item ID)
* Return      : Json object of selected Item Record */
function getItem(id) {
    DoLog("<-Get Item: Start ");
    $panelListBackgroud.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetItem",
        data: JSON.stringify({
            item_id: String(id),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                request_attachment_id = data.d["ItemID"];
                request_attachment_type = "mst_item";
                request_attachment_id1 = data.d["ItemID"];
                request_attachment_type1 = "mst_item_cover";
                $itemDetailID.val(data.d["ItemID"]);
                //$("#UOMID").val(data.d["UOMCombineIDs"]);
                refreshUOMList();
                refreshPrice();
              
                isSaveEvtDisable = true;
               
                $name.val(data.d["ItemName"]);
                $manual_code.val(data.d["ManualCode"]);
                $price.val(data.d["DefaultItemPrice"] == null || data.d["DefaultItemPrice"] == "") ? 1 : NumberWithCommas(data.d["DefaultItemPrice"]);
                $note.val(data.d["AlertNote"]);
                $remark.val(data.d["Remark"]);

                $itemNo.val(data.d["ItemNo"]);

                $("#tb_productno").html(data.d["ItemNo"]);
                $('title').html(data.d["ItemNo"] + " | Item Detail");
                $("#tb_productno_bredcrud").css("display", "block");

                $searchName.val(data.d["ShortCode"]);
                $seq.val(data.d["ShowSeq"]);
                $warningQty.val(data.d["WarningLevelQuantity"]);
                $uomID.val(data.d["InventUOMID"]);
                $statusID.val(data.d["Status"]);
                $lookupStatus.dxLookup('instance').option('value', $statusID.val());
                if (data.d["isMaterial"] == true) {
                    $("#cb_is_Material").prop("checked", true);
                }
                else {
                    $("#cb_is_Material").prop("checked", false);
                }      
                if (data.d["isStockCount"] == true) {
                    $("#cb_is_stockcount").prop("checked", true);
                }
                else {
                    $("#cb_is_stockcount").prop("checked", false);
                }         
                if (data.d["isCheckExpire"] == true) {
                    $("#cb_is_checkExpire").prop("checked", true);
                }
                else {
                    $("#cb_is_checkExpire").prop("checked", false);
                }
                if (data.d["isLuckyDraw"] == true) {
                    $("#cb_is_luckdraw").prop("checked", true);
                }
                else {
                    $("#cb_is_luckdraw").prop("checked", false);
                }

                $genericID.val(data.d["GenericID"]);
                Generic_DXTxtBox.option('value', data.d["GenericName"]);

                $brandID.val(data.d["BrandID"]);
                brand_DXTxtBox.option('value', data.d["BrandName"]);

                $supplierID.val(data.d["SupplierID"]);
                Supplier_DXTxtBox.option('value', data.d["ItemSupplierName"]);

                $itemGroupID.val(data.d["ItemGroupID"]);
                ItemGroup_DxTxtBox.option('value', data.d["ItemGroupName"]);

                $created_Info.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $modified_Info.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                LoadGallery();
                LoadCoverPhoto();
              

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-Get Item: End ");
            $panelListBackgroud.loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Get Item: End ");
}

/* Description : Loading new request(Item Detail) Form */
function loadNew() {
    $('title').html(get_current_organization_title() + "Product Detail");
    new_Attachment();
    new_Attachment1();
    RefreshCoverPhoto();
    RefreshGallery();
    $("#cb_is_Material").prop("checked", false);
    $("#cb_is_stockcount").prop("checked", false);
    $("#cb_is_checkExpire").prop("checked", false);
    $("#cb_is_luckdraw").prop("checked", false);
    $itemDetailID.val("");
    $name.val("");
    $manual_code.val("");
    $name.focus();
    $price.val("1");
    $note.val("");
    $remark.val("");
    $itemNo.html("");

    $("#tb_productno").html("");
    $("#tb_productno_bredcrud").css("display", "none");
    $searchName.val("");
    $seq.val("");
    $warningQty.val("");
    $uomID.val("");
    $statusID.val("");
    $statusID.val("Active");
    $lookupStatus.dxLookup('instance').option('value', "Active");
    $brandID.val("");
    brand_DXTxtBox.option('value', "");
    $genericID.val("");
    Generic_DXTxtBox.option('value', "");
    $supplierID.val("");
    Supplier_DXTxtBox.option('value', "");
    $itemGroupID.val("");
    ItemGroup_DxTxtBox.option('value', "");
    //ItemGroup_DxTxtBox.option('value', "Pharmacy");
    $created_Info.val("");
    $modified_Info.val("");
    $acceptCount.html("0");
    $convertionCount.html("0");
    $barCodeCount.html("0");
    $itemPrice.html("0");
    isSaveEvtDisable = false;
    UOM_List = '';
    UOM_DXDataGrid.option('dataSource', null);
    BarCode_DXDataGrid.option('dataSource', null);
    ItemPrice_DXDataGrid.option('dataSource', null);
    UOMConvertion_DXDataGrid.option('dataSource', null);
    $("#UOMID").val("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "item");
}


function saveRecordVerification() {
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

/* Description : Saving data of Item
* Return      : Return saving result string */
function saveItem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
    if (saveRecordVerification() == false)
        return;
    $panelListBackgroud.loading();
        Pace.start();
        _isMaterial = "false";
        if ($("#cb_is_Material").is(":checked")) _isMaterial = "true";
        else _isMaterial = "false";
        _isStockOut = "false";
        if ($("#cb_is_stockcount").is(":checked")) _isStockOut = "true";
        else _isStockOut = "false";
        _isCheckExpire = "false";
        if ($("#cb_is_checkExpire").is(":checked")) _isCheckExpire = "true";
        else _isCheckExpire = "false";
        _isLuckDraw = "false";
        if ($("#cb_is_luckdraw").is(":checked")) _isLuckDraw = "true";
        else _isLuckDraw = "false";
    DoLog("<-Save Item: Start ");

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/SaveItem",
            data: JSON.stringify({
                item_id: $itemDetailID.val(),
                //item_no: $itemNo.val(),
                user_id: get_current_user_id(),
                item_name: String(esc_quot($name.val())),
                manual_code: String($manual_code.val()),
                item_group_id: String($itemGroupID.val()),
                generic_id: String($genericID.val()),
                status: String($statusID.val()),
                uon_id: String($uomID.val()),
                price: String($price.val()),
                note: String(esc_quot($note.val())),
                remark: String($remark.val()),
                shortcode: String(esc_quot($searchName.val())),
                seq: String($seq.val()),
                warning_qty: String(esc_quot($warningQty.val())),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID'),
                isMaterial: _isMaterial,
                isStockCount: _isStockOut,
                isCheckExpire: _isCheckExpire,
                isLuckyDraw: _isLuckDraw,
                brand_id: String($brandID.val()),
                supplier_id: String($supplierID.val()),
                //supplier_id: ""
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    var uomid = $("#UOMID").val();
                    ShowSuccessMessage("Saved.");
                    $itemDetailID.val(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "item?id=" + data.d.toString().split('~')[1]);
                    getItem(data.d.toString().split('~')[1]);                
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                DoLog("<-Save Item: End ");
                $panelListBackgroud.loading('stop');
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Item
* Return      : Return deleting result string */
function deleteItem() {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
    DoLog("<-Delete Item: Start ");

    $panelListBackgroud.loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/DeleteItem",
            data: JSON.stringify({
                item_id: $itemDetailID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    loadNew();
                    ShowSuccessMessage("Deleted.");
                } 
                else if (data.d.indexOf("Permission") != -1) {

                    ShowErrorBoxMessage("Oops. " + data.d.toString());

                }
                $panelListBackgroud.loading('stop');
                DoLog("<-Delete Item: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("<-Delete Item: End ");

    }
}

function urlClose() {
    if ($singlePage_chkBox.is(":checked")) {
        GotoPage('Portal/items');
    }
    else {
        window.close();
    }
}

/* Description : Searching data with text in searching text box
* Return      : Return Item Data of the searching text */
function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();
        DoLog("<-Single  Search: Start ");

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/do_single_search",
            data: JSON.stringify({
                search_text: $searchSingleBtn.val(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    getItem(data.d.toString().split('~')[1]);
                    ShowSuccessMessage("Found.");
                } 
                else {
                    ShowErrorMessage(data.d.toString().split('~')[1]);
                }
                DoLog("<-Single  Search: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-Single  Search: End ");

    }
}

/* Description : Viewing changing log of selected Item Record  */
function goToLog() {

    if ($itemDetailID.val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $itemDetailID.val(), '_blank');
    }
}

//#endregion   

//#region Function about Status Lookup 

function loadStatus() {

    Status_DXLookup = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Inactive",
        "StatusName": "Inactive"
    }
    ];

}

function delcDxForStatus() {

    LookUpStatusList = $lookupStatus.dxLookup({
        items: Status_DXLookup,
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
                $statusID.val("Active");
            }
            else {
                $statusID.val(e.value);
            }
        }
    }).dxLookup('instance');
}
//endregion     

//#endregion

//#region Function for UOM    

/* Declaration  functions for  UOM DataGrid */
function delcDxUOMDataGrid() {

    var uom_Columns = [
        {
            caption: "UOM Label",
            dataField: "UomLabel",
            allowHeaderFiltering: true,
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "ShowSeq",
            caption: "Display Order",
            dataType: "number",
            width:200,
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "isReportUnit",
            caption: "Report Unit",
            dataType: "boolean",
            width:100,
            allowHeaderFiltering: false,
            formItem: {
                colSpan: 3,
            }
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            lookup: {
                dataSource: Status_DXLookup,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            visible: false
            ,
            formItem: {
                colSpan: 2,
            }

        }
    ];

    UOM_DXDataGrid = $uomDataGrid.dxDataGrid({
        showBorders: true,
        keyExpr: "ItemUOMID",
        selection: {
            mode: "single"
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        showColumnLines: false,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        editing: {
            mode: "form",
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
            useIcons: true
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onRowInserting: function (e) {
            save_UOM('', e.data["UomLabel"], e.data["ShowSeq"], e.data["Status"], e.data["isReportUnit"]);
        }, onRowUpdating: function (e) {
            var _UOMName = e.oldData["UomLabel"]; if (e.newData["UomLabel"] != null) _UOMName = e.newData["UomLabel"];
            var _Sequence = e.oldData["ShowSeq"]; if (e.newData["ShowSeq"] != null) _Sequence = e.newData["ShowSeq"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _isReportUnit = e.oldData["isReportUnit"]; if (e.newData["isReportUnit"] != null) _isReportUnit = e.newData["isReportUnit"];
            save_UOM(e.oldData["ItemUOMID"], _UOMName, _Sequence, _Status, _isReportUnit);
        },
        onRowRemoved: function (e) {
            deleteItemUOM(e.data.ItemUOMID);
        },
        groupPanel: {
            visible: false
        },
        columns: uom_Columns,
        onCellClick: function (e) {
            if (e.column.dataField != 'ItemUOMID') {
                //if (data) {
                //    //GoItemUOMDetail(data);
                //}
            }
        }

    }).dxDataGrid("instance");

}

/* Description : Saving data of UOM 
* Return      : Return saving result string */

function save_UOM(uom_id, uom_label, seq, status, isReportUnit) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Save UOM: Start ");

        if (seq === undefined) {
            ShowErrorBoxMessage("Please Fill the Display Order.")
            loadUOMList();
            return;
        }
            
        if (seq === 0) {
            ShowErrorBoxMessage(" Display Order cannot be 0.")
            loadUOMList();
            return;
        }
           
    $panelListBackgroud2.loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/SaveUOM",
            data: JSON.stringify({
                uom_id: uom_id,
                user_id: get_current_user_id(),
                uom_label: uom_label,
                status: status,
                seq: seq,
                item_id: $itemDetailID.val(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID'),
                //isReportUnit: isReportUnit
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadUOMList();
                } 
                else {
                    loadUOMList();
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $panelListBackgroud2.loading('stop');
                DoLog("<-Save UOM: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected UOM
 * Return      : Return deleting result string */
function deleteItemUOM(itemUOMID) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Delete UOM : Start ");

    $panelListBackgroud.loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/DeleteUOM",
            data: JSON.stringify({
                uom_id: String(itemUOMID),
                user_id: String(get_current_user_id()),
                RequestID: String(get_current_user_id()),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted Item UOM.");
                    loadUOMList();
                }
                else {
                    loadUOMList();
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $panelListBackgroud.loading('stop');
                DoLog("<-Delete UOM : End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                $panelListBackgroud.loading('stop');
            }
        });
    }
}

function addUOM() {
    if ($itemDetailID.val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        UOM_DXDataGrid = $uomDataGrid.dxDataGrid("instance");
        UOM_DXDataGrid.addRow();
    }
}

/* Description : Getting List information of UOM
* Parameter   : id (Item ID)
* Return      : Json object of UOM list */
function loadUOMList() {
    DoLog("<-Get UOM : Start ");
    $panelListBackgroud.loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: $itemDetailID.val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                var objLength = JSON.parse(data.d).length;
                $acceptCount.html(objLength);
                UOM_DXDataGrid.option('dataSource', JSON.parse(data.d));
                UOM_List = JSON.parse(data.d);
                loadUOMConvertion();
                loadBarCode();
                
                loadItemPrice();
            }

            $panelListBackgroud.loading('stop');
            DoLog("<-Get UOM : End ");

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            $panelListBackgroud.loading('stop');
        }
    });
}

function refreshUOMList() {
    loadUOMList();
}

//#endregion  

//#region Function for  BarCode
/* Declaration  functions for  BarCode DataGrid */
function delcDxBarCodeDataGrid() {
    var columns_BarCode = [
        {
            dataField: "UOMID",
            caption: "Unit",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,
                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            },
            formItem: {
                colSpan: 2,
            },
            validationRules: [{ type: "required" }]
        },
        {
            caption: "Bar-No",
            dataField: "BarcodeNo",
            allowHeaderFiltering: false,
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2,
            }
        },
        {
            caption: " Status",
            dataField: "Status",
            allowHeaderFiltering: false,
            visible: false,
            lookup: {
                dataSource: Status_DXLookup,
                displayExpr: "StatusName",
                valueExpr: "StatusID",
            },
            formItem: {
                colSpan: 2,
            }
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
        },
    ];

    BarCode_DXDataGrid = $barCodeDataGrid.dxDataGrid({
        showBorders: true,
        keyExpr: "ItemBarcodeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "ItemUOM Barcode  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,
        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        columns: columns_BarCode,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }
        , onRowInserting: function (e) {
            save_UOM_Barcode('', e.data["BarcodeNo"], e.data["Remark"], e.data["Status"], e.data["UOMID"]);
        }
        , onRowUpdating: function (e) {
            var _BarcodeNo = e.oldData["BarcodeNo"]; if (e.newData["BarcodeNo"] != null) _BarcodeNo = e.newData["BarcodeNo"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _Remark = e.newData["Remark"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _UomLabel = e.oldData["UOMID"]; if (e.newData["UOMID"] != null) _UomLabel = e.newData["UOMID"];
            save_UOM_Barcode(e.oldData["ItemBarcodeID"], _BarcodeNo, _Remark, _Status, _UomLabel);
        },
        onRowRemoved: function (e) {
            deleteUOMBarcode(e.data.ItemBarcodeID);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {

            }
        }
    }).dxDataGrid("instance");

}

/* Description : Getting List information of BarCode
* Parameter   : id (Item ID)
* Return      : Json object of BarCode list */
function loadBarCode(itemUOMID) {
    DoLog("< Load Barcode : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetAllbarcodeDataJSONbyUOMID",
        data: JSON.stringify({
            uom_id: String(itemUOMID),
            item_id: $itemDetailID.val(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                delcDxBarCodeDataGrid();
                $barCodeCount.html(JSON.parse(data.d).length);
                BarCode_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("< Load Barcode : End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function refreshBarcode() {
    loadBarCode();
}

function addBarcode() {
    if ($itemDetailID.val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        BarCode_DXDataGrid = $barCodeDataGrid.dxDataGrid("instance");
        BarCode_DXDataGrid.addRow();
    }
}
function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}
/* Description : Saving data of BarCode
* Return      : Return saving result string */
function save_UOM_Barcode(barcode_id, Barcode_no, remark, status, uom_label) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Save  Barcode: Start ");

    $panelListBackgroud2.loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/SaveBarcode",
            data: JSON.stringify({
                barcode_id: String(barcode_id),
                user_id: get_current_user_id(),
                item_id: $itemDetailID.val(),
                barcode_no: String(Barcode_no),
                uom_id: String(uom_label),
                remark: String(remark),
                status: String(status),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadBarCode($itemDetailID.val(), $itemDetailID.val());
                }
                else {
                    loadBarCode($itemDetailID.val(), $itemDetailID.val());
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $panelListBackgroud2.loading('stop');
                DoLog("<-Save  Barcode: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected BarCode
* Return      : Return deleting result string */
function deleteUOMBarcode(itemUOMID) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("< Delete UOM  Barcode: Start ");

    $panelListBackgroud.loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/DeleteBarcode",
            data: JSON.stringify({
                barcode_id: String(itemUOMID),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted Item UOM.");
                    loadBarCode($itemDetailID.val(), $itemDetailID.val());
                } 
                else {
                    loadBarCode($itemDetailID.val(), $itemDetailID.val());
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }

                $panelListBackgroud.loading('stop');
                DoLog("< Delete UOM  Barcode: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

//#endregion       

//#region Function for UOM Conversion

/* Declaration  functions for  UOM Convertion DataGrid */
function delcDxUOMConvertionDataGrid() {

    var columns_Convertion = [
        {
            caption: "From",
            dataField: "FromUOM",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,
                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            },
            validationRules: [{ type: "required" }]
        },
        {
            caption: "To",
            dataField: "ToUOM",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,
                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            },
            validationRules: [{ type: "required" }]
        }, {

            caption: " Convert",
            dataField: "Conversion",
            allowHeaderFiltering: false,
            dataType: "number",
            width:80,
            precision: 3,
            validationRules: [{ type: "required" }]
        }, {
            caption: " Status",
            dataField: "Status",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: Status_DXLookup,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            visible: false,
        },
        {
            dataField: "ShowSeq",
            caption: "Display Order",
            width:200,
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            sortOrder: 'asc',

        }
    ];

    UOMConvertion_DXDataGrid = $uomConvertionDataGrid.dxDataGrid({
        showBorders: true,
        keyExpr: "ItemUOMCovID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "ItemUOM Coverstion  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: false
        },
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        }, onRowInserting: function (e) {
            save_UOM_Convertion('', e.data["Name"], e.data["FromUOM"], e.data["ToUOM"], e.data["Conversion"], e.data["Status"], e.data["ShowSeq"]);

        }, onRowUpdating: function (e) {

            var _Name = e.oldData["Name"]; if (e.newData["Name"] != null) _Name = e.newData["Name"];
            var _FromUOM = e.oldData["FromUOM"]; if (e.newData["FromUOM"] != null) _FromUOM = e.newData["FromUOM"];
            var _ToUOM = e.oldData["ToUOM"]; if (e.newData["ToUOM"] != null) _ToUOM = e.newData["ToUOM"];
            var _Conversion = e.oldData["Conversion"]; if (e.newData["Conversion"] != null) _Conversion = e.newData["Conversion"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _Sequence = e.oldData["ShowSeq"]; if (e.newData["ShowSeq"] != null) _Sequence = e.newData["ShowSeq"];
            save_UOM_Convertion(e.oldData["ItemUOMCovID"], _Name, _FromUOM, _ToUOM, _Conversion, _Status, _Sequence);
        },
        onRowRemoved: function (e) {
            deleteUOMConvertion(e.data.ItemUOMCovID);
        },
        groupPanel: {
            visible: false
        },
        columns: columns_Convertion,
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
            }
        }
    }).dxDataGrid("instance");

}

/* Description : Getting List information of UOM Convertion
   * Parameter   : id (Item ID)
   * Return      : Json object of UOM list */
function loadUOMConvertion(itemUOMID, Item_id) {
    DoLog("<-Load UOM Convertion : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetAllUOMCovDataJSONbyUOMID",
        data: JSON.stringify({
            uom_id: String(itemUOMID),
            item_id: $itemDetailID.val(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $convertionCount.html(JSON.parse(data.d).length);
                delcDxUOMConvertionDataGrid();
                UOMConvertion_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-Load UOM Convertion : End ");
}

function addConVer() {
    if ($itemDetailID.val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        UOMConvertion_DXDataGrid = $uomConvertionDataGrid.dxDataGrid("instance");
        UOMConvertion_DXDataGrid.addRow();
    }
}

/* Description : Saving data of UOM Convertion
* Return      : Return saving result string */
function save_UOM_Convertion(con_id, name, from_id, to_id, convert_amount, status, sequence) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<- Save UOM convertion : Start ");
    $panelListBackgroud2.loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/SaveUOMConverstion",
            data: JSON.stringify({
                uom_cov_id: String(con_id),
                user_id: get_current_user_id(),
                item_id: $itemDetailID.val(),
                fromuom: String(from_id),
                touom: String(to_id),
                conversion: String(convert_amount),
                status: String(status),
                seq: String(sequence),
                name: String(name),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadUOMConvertion($itemDetailID.val(), $itemDetailID.val());
                } 
                else {
                    loadUOMConvertion($itemDetailID.val(), $itemDetailID.val());
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $panelListBackgroud2.loading('stop');
                DoLog("<- Save UOM convertion : End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected UOM Convertion
* Return      : Return deleting result string */
function deleteUOMConvertion(itemUOMID) {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Delete UOM converstion: Start ");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/DeleteUOMConvertion",
            data: JSON.stringify({
                uom_cov_id: String(itemUOMID),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    loadUOMConvertion($itemDetailID.val(), ($itemDetailID.val()));
                } 
                else {
                    loadUOMConvertion($itemDetailID.val(), ($itemDetailID.val()));
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                DoLog("<-Delete UOM converstion: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function refreshUOMCon() {
    loadUOMConvertion();
}

//#endregion       

//#region Function for  Item Price

/* Declaration  functions for Item Price DataGrid */
function delcDxItemPriceDataGrid() {
    var columns_price = [
        {
            caption: "Unit",
            dataField: "UnitID",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,
                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            },
            validationRules: [{ type: "required" }]
        } , {
            caption: "Buy Price",
            dataField: "BuyPrice",
            allowHeaderFiltering: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            validationRules: [{ type: "required" }]
        },
        {
            caption: "Sell Price",
            dataField: "Price",
            allowHeaderFiltering: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            validationRules: [{ type: "required" }]
        }   
    ];

    ItemPrice_DXDataGrid = $itempriceDataGrid.dxDataGrid({
        showBorders: true,
        keyExpr: "ItemPriceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item Price  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: false
        },

        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onRowInserting: function (e) {
            save_ItemPrice('', e.data["UnitID"], e.data["Price"], e.data["BuyPrice"]);

        }, onRowUpdating: function (e) {
            var _Name = e.oldData["UnitID"]; if (e.newData["UnitID"] != null) _Name = e.newData["UnitID"];
            var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            var _BuyPrice = e.oldData["BuyPrice"]; if (e.newData["BuyPrice"] != null) _BuyPrice = e.newData["BuyPrice"];
            save_ItemPrice(e.oldData["ItemPriceID"], _Name, _Price, _BuyPrice);
        },
        onRowRemoved: function (e) {
            deleteItemPrice(e.data.ItemPriceID);
        },
        groupPanel: {
            visible: false
        },
        columns: columns_price,

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {



            }
        }
    }).dxDataGrid("instance");

}

function addItemPrice() {
    if ($itemDetailID.val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        ItemPrice_DXDataGrid = $itempriceDataGrid.dxDataGrid("instance");
        ItemPrice_DXDataGrid.addRow();
    }
}

/* Description : Saving data of Item Price
* Return      : Return saving result string */
function save_ItemPrice(price_id, uom_label, price,buyPrice) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<- Save Item  Price: Start ");

    $panelListBackgroud2.loading();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/SavePrice",
            data: JSON.stringify({
                price_id: String(price_id),
                user_id: get_current_user_id(),
                item_id: $itemDetailID.val(),
                unit_id: String(uom_label),
                price: String(price),
                buyPrice: String(buyPrice),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadItemPrice();
                } 
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    loadItemPrice();
                    RefreshPrice();
                }
                $panelListBackgroud2.loading('stop');
                DoLog("<- Save Item  Price: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Getting List information of Item Price
* Parameter   : id (Item ID)
* Return      : Json object of BarCode list */
function loadItemPrice() {
    DoLog("<- Load Item  Price: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetAllPriceDataJSON",
        data: JSON.stringify({
            item_id: $itemDetailID.val(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                delcDxItemPriceDataGrid();
                $itemPrice.html(JSON.parse(data.d).length);
                ItemPrice_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<- Load Item  Price: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Description : Deleting data of selected Item Price
* Return      : Return deleting result string */
function deleteItemPrice(price_id) {

    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<- Delete Item  Price: Start ");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/DeletePrice",
            data: JSON.stringify({
                price_id: price_id,
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
                device_id: $.cookie('deviceMyDreamID')
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    loadItemPrice($itemDetailID.val(), ($itemDetailID.val()));
                    ShowSuccessMessage("Deleted Item Price.");
                } 
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                }
                DoLog("<- Delete Item  Price: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

function refreshPrice() {
    loadItemPrice();
}

//#endregion

function deleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteItem");
}





