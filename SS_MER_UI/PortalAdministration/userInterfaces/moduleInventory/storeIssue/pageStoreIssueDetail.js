//#region Module Description
/*
  *Module Name         : Material Request Form
  *Date of creation    :
  *Author              :

  *Summary of module
  

  *Functions in module
   

  *History of modification
   1. Date  : 06 / 09 / 2021
      Author: Kyu Kyu Thinn ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion 

//(function () {
var CurrentSearchPopupControl = '';

/* Variables for Stock Issue Date*/
var Issue_DxDateBox = "";
var Issue_Date = convertDateTime(new Date());
var $issueDateBox = $("#dtp_issue_on");

/* Variables for Status*/
var Status_DxLookup = "";
var $statusID = $('#hf_status_id');
var $statusLookup = $("#lookup_status");

/* Variables for Station*/
var Station_DxPopup = "";
var Station_DxDataGrid = "";
var Station_DxTxtBox = "";
var $stationID = $("#hf_station_id");
var $stationTxtBox = $("#textBox_station");
var $stationPopup = $("#popup_station_search");
var $stationDataGrid = $("#gridContainer_StationSearch");
var $stationPanel = $("#station_list_panel");

/* Variables for Location*/
var Location_DxPopup = "";
var Location_DxDataGrid = "";
var Location_DxTxtBox = "";
var $locationID = $("#hf_location_id");
var $locationTxtBox = $("#textBox_location");
var $locationPopup = $("#popup_location_search");
var $locationDataGrid = $("#gridContainer_LocationSearch");
var $locationPanel = $("#location_list_panel");

/* Variables for Issue By*/
var IssueBy_DxLookup = "";
var $issueByID = $('#hf_issue_by_id');
var $issueByLookup = $("#lookup_issue_by");

/* Variables for Stock Issue Form*/
var $issuePanel = $('#storeIssue_panel');
var $issueForm = $('#StoreIssue_Form');
var $issueID = $('#tb_id');
var $issueNo = $('#tb_no');
var $mrID = $("#tb_mr_id");
var $mrNo = $("#tb_mr_no");
var $issueRemark = $('#tb_remark');
var $recordCreatedInfo = $('#lbl_created');
var $recordModifiedInfo = $('#lbl_modified');
var $saveIssueBtn = $('#save_btn');
var $deleteIssueBtn = $('#delete_btn');
var $closeURLBtn = $('#closeUrl_btn');
var $viewLogBtn = $('#viewLog_btn');
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $('#singleSearch_btn');


/* Variables for Item */
var Item_DxAutoComplete = "";
var Item_DxPopup = "";
var Item_DxDataGrid = "";
var $itemID = $("#hf_item_id");
var $itemAutoComplete = $("#lookup_item_no");
var $itemPopup = $("#popup_item_search");
var $itemDataGrid = $("#gridContainer_ItemSearch");
var $itemPanel = $("#item_list_panel");
var $itemgroupIDInput = $('#hf_itemgrouptype');

/* Variables for Item Generic */
var Generic_DxAutoComplete = "";
var Generic_DxPopup = "";
var Generic_DxDataGrid = "";
var $genericID = $("#hf_generic_name_id");
var $genericAutoComplete = $('#lookup_generic_name');
var $genericPopup = $("#popup_item_generic_search");
var $genericDataGrid = $("#gridContainer_itemgenericSearch");
var $genericPanel = $("#generic_panel_list");

/* Variables for Item Unit (UOM) */
var ItemUnit_DxLookup = "";
var $itemUnitLookup = $("#lookup_itemunit");
var $itemUnitID = $("#hf_itemunit_id");

/* Variables for Issue Item Qty */
var $issueItemQty = $("#hf_qty_id");
var $issueItemQtyNumBox = $("#tb_issue_qty");
var $issueItemtotalQty = $("#tb_total_issue");
var TotalStockBalance = 0;
var $itemDefaultQty = $("#tb_def_qty");
var $itemStockBalanceQty = $("#lbl_balance");

/* Variables for Store Issue Item List*/
var IssueItem_DxDataGrid = "";
var $issueItemDataGrid = $("#StockIssueItem_gridContainer");

/* Variables for Store Issue Item Form*/
var RefID = "";
var IssueBarcode = "";
var $issueItemForm = $("#issueItem_Form");
var $issueItemID = $("#tb_issueItem_id");
var $issueItemRemainedQty = $("#tb_remained_qty");
var $issueItemRemark = $("#tb_IssueItem_remark");
var $saveIssueItemBtn = $("#save_item_btn");
var $newIssueItemBtn = $("#new_item_btn");
var $refreshIssueItemBtn = $("#refresh_item_btn");

$(function () {
    $('title').html(get_current_organization_title() + "Issue Detail");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_issue').addClass('active-link');
    AutoScrollToGroupMenu('menu_issue');
    $itemgroupIDInput.val("Pharmacy");
    checkedSinglePage();

    delcDxForStoreIssueDate();
    delcDxForStatus();
    delcDxForStation();
    delcDxForIssueBy();
    delcDxForLocation();
    delcDxAndEventsForStoreIssue();

    loadStationList();
    loadLocationList();
    loadUserListForIssueBy();

    delcDxForItem();
    delcDxForItemGeneric();
    delcDxForItemUnit();
    delcDxForItemIssueQty();
    delcDxAndEventForStockIssueItem();
    loadItemList();
    loadGenericList();

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getStoreIssue(GetURLData('id'));
    }
    else {
        loadNewStoreIssueForm();
    }

});

//#region Functions for Store Issue

//#region Functions for Store Issue Date

/* Description : Declaration dev express function for Store Issue date */
function delcDxForStoreIssueDate() {
    Issue_DxDateBox = $issueDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            Issue_Date = convertDateTime(Issue_DxDateBox.option('value'));
        }
    }).dxDateBox('instance');
}

//#endregion

//#region Functions for Status

/* Description : Declaration dev express functions for Status */
function delcDxForStatus() {
    var status_data = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Issued",
        "StatusName": "Issued"
    },
    {
        "StatusID": "Rejected",
        "StatusName": "Rejected"
    }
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
            if (e.value === "null" || e.value == null) {
                $statusID.val("New");
            }
            else {
                $statusID.val(e.value);
            }
        }
    }).dxLookup('instance');

    if ($statusID.val() != null || $statusID.val() != "") {
        $statusID.val('New');
        Status_DxLookup.option('value', 'New');
    }
}

//#endregion

//#region Functions for Station

/* Description : Declaration dev express functions for Station */
function delcDxForStation() {

    Station_DxTxtBox = $stationTxtBox.dxTextBox({
        value: "",
        disabled: false,
        showClearButton: true,
        placeholder: "Search the Station",
        onEnterKey: function (data) {
            search_location();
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
                    searchStationPopup();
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
                    newRequestStation();
                }
            }
        }
        ]
    }).dxTextBox("instance");

    Station_DxPopup = $stationPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the station",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            },

        }).dxPopup("instance");

    var stationColumnHeader = [

        {
            dataField: "StationName",
            caption: "Station Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            sortOrder: "asc"
        },
        {
            dataField: "StationCode",
            caption: "Station Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Address",
            caption: "Address",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];
    Station_DxDataGrid = $stationDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "StationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Station List",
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
                column: "StationName",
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
            placeholder: "Search station ...",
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
                            newRequestStation();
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
                            clearSelectedStationValue();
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
                            loadStationList();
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
        columns: stationColumnHeader,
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
                Station_DxPopup.hide();
                if (CurrentSearchPopupControl == "station_popup") {
                    $("input[id=hf_station_id]").parsley().reset();
                    $stationID.val(data.StationID);
                    Station_DxTxtBox.option('value', data.StationName);
                }
                Station_DxDataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

    $stationPanel.dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");

}

/*  Description : Getting station list
    Return      : Json object string of station list */
function loadStationList() {
    DoLog("<-- Load Station List :: Start");
    $stationPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/SearchAllStationDetailJSON",
        data:  JSON.stringify({
            RequestID :  get_current_user_id() ,
           searchText : ""
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Station_DxDataGrid.option('dataSource', JSON.parse(data.d));
            }
            $stationPanel.dxLoadPanel("hide");
            DoLog("<-- Load Station List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Description : Showing station popup form when click search icon in the station text box */
function searchStationPopup() {
    CurrentSearchPopupControl = "station_popup";//Search engine change
    Station_DxPopup.show();
}

/* Description : Clear selected ID and name of station and close popup form of station */
function clearSelectedStationValue() {
    if (CurrentSearchPopupControl == "station_popup") {
        $stationID.val("");
        Station_DxTxtBox.option('value', "");
    }

    Station_DxPopup.hide();
}

/* Description : Requesting new station record */
function newRequestStation() {
    GotoPageNewTab("portal/station");
}

//#endregion

//#region Functions for Issue By

/* Description : Declaration dev express functions for Issue By */
function delcDxForIssueBy() {
    IssueBy_DxLookup = $issueByLookup.dxLookup({
        items: null,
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
                $issueByID.val(get_current_user_id());
            }
            else {
                $issueByID.val(e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Getting user list for issue by */
function loadUserListForIssueBy() {
    DoLog("<-- Load user list for issue by :: Start");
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
                IssueBy_DxLookup.option('items', JSON.parse(data.d));
                if ($issueByID.val() != null || $issueByID.val() != "") {
                    IssueBy_DxLookup.option('value', get_current_user_id());
                }
            }
            DoLog("<-- Load user list for issue by :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

//#endregion

//#region Functions for Location

/* Description : Declaration dev express functions for Location */
function delcDxForLocation() {

    Location_DxTxtBox = $locationTxtBox.dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Search the location",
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
                    searchLocationPopup();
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
                    newRequestLocation();
                }
            }
        }
        ]
    }).dxTextBox("instance");

    Location_DxPopup = $locationPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            },

        }).dxPopup("instance");

    var locationColumnHeader = [
        {
            dataField: "LocationName",
            caption: "Location Name",
            sortIndex: 0,
            sortOrder: "asc",
            cssClass: 'cls',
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

    Location_DxDataGrid = $locationDataGrid.dxDataGrid({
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
            visible: true,
            placeholder: "Search location ... "
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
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
                            newRequestLocation();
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
                            clearSelectedLocationValue();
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
                            loadLocationList();
                        }
                    }
                }
            );
        },
        columns: locationColumnHeader,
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

                if (CurrentSearchPopupControl == "lookup_location") {
                    Location_DxPopup.hide();
                    $("input[id=hf_location_id]").parsley().reset();
                    $locationID.val(data.LocationID);
                    Location_DxTxtBox.option('value', data.LocationName);

                }
                Location_DxDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $locationPanel.dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");

}

/*  Description : Getting location list
    Return      : Json object string of location list */
function loadLocationList() {
    DoLog("<-- Load location List :: Start");
    $locationPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data:  JSON.stringify({
            RequestID :  get_current_user_id() ,
           searchText : ""
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Location_DxDataGrid.option('dataSource', JSON.parse(data.d));
            }
            $locationPanel.dxLoadPanel("hide");
            DoLog("<-- Load location List :: End");
        },
        error: function (xhr, msg) {
            $locationPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Showing location popup form when click search icon in the location text box */
function searchLocationPopup() {
    CurrentSearchPopupControl = "lookup_location";//Search engine change
    Location_DxPopup.show();
}

/* Description : Clear selected ID and name of location and close popup form of location */
function clearSelectedLocationValue() {
    if (CurrentSearchPopupControl == "lookup_location") {
        $locationID.val("");
        Location_DxTxtBox.option('value', "");
    }

    Location_DxPopup.hide();
}

/* Description : Requesting new location record */
function newRequestLocation() {
    GotoPageNewTab("portal/location");
}

//#endregion

//#region Functions for Store Issue Form

/* Description : Declaration dev express functions for Store Issue Form */
function delcDxAndEventsForStoreIssue() {
    $saveIssueBtn.on('click', saveStoreIssue);
    $closeURLBtn.on('click', closeURL);
    $deleteIssueBtn.on('click', deleteStoreIssueRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new store issue Form */
function loadNewStoreIssueForm() {
    Pace.start();
    $('.parsley-errors-list').hide();
    $('title').html(get_current_organization_title() + "Issue Detail");
    $issueID.val("");
    $issueNo.val("");
    $mrID.val("");
    $mrNo.val("");
    $issueRemark.val("");
    Issue_DxDateBox.option('value', new Date());
    $statusID.val("New");
    Status_DxLookup.option('value', 'New');
    $stationID.val("");
    Station_DxTxtBox.option('value', "");
    $locationID.val("");
    Location_DxTxtBox.option('value', "");
    $issueByID.val(get_current_user_id);
    IssueBy_DxLookup.option('value', get_current_user_id());
    $recordCreatedInfo.text("");
    $recordModifiedInfo.text("");
    IssueItem_DxDataGrid.option('dataSource', null);
    $("#Item_Show_form").find(".modal-title").html("Store Issue");
    if ((GetURLData('mr_id') != null && GetURLData('mr_id') != "") &&
        (GetURLData('mr_no') != null && GetURLData('mr_no') != "") &&
        (GetURLData('station_id') != null && GetURLData('station_id') != "") &&
        (GetURLData('station_name') != null && GetURLData('station_name') != "")) {
        $mrID.val(GetURLData('mr_id'));
        $mrNo.val(GetURLData('mr_no'));
        $stationID.val(GetURLData('station_id'));
        Station_DxTxtBox.option('value', GetURLData('station_name'));

        //SaveIssue();

    }
    //loadNewMRItemForm();
    //MRItem_DataGrid.option('dataSource', null);

    window.history.replaceState({}, document.title, "issue_detail");
}

/* Description : Getting detail information of selected store issue ID
 * Parameter   : id (Store issue ID)
 * Return      : Json object of selected selected store issue Record */
function getStoreIssue(id) {
    DoLog("<--Get Store Issue Info :: Start");
    $issuePanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/GetIssueDetail",
        data:  JSON.stringify({
            issue_id :  id ,
           RequestID :  get_current_user_id() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $issuePanel.loading('stop');
            if (data.d != null) {
                $issueID.val(data.d["IssueID"]);
                $issueNo.val(data.d["IssueNo"]);
                $("#tb_isuNo").html(data.d["IssueNo"]);
                $('title').html(data.d["IssueNo"] + " | Issue Detail");
                $("#tb_isuNo_bredcrud").css("display", "block");
                $mrID.val(data.d["MRID"]);
                $mrNo.val(data.d["MRNo"]);
                $issueRemark.val(data.d["Remark"]);

                if (data.d["IssueOn"] == null) {
                    Issue_DxDateBox.option('value', new Date());
                }
                else {
                    Issue_DxDateBox.option('value', new Date(JsonDateToFormat(data.d["IssueOn"])));
                }

                $statusID.val(data.d["IssueStatus"]);
                Status_DxLookup.option('value', data.d["IssueStatus"]);
                $stationID.val(data.d["StationID"]);
                Station_DxTxtBox.option('value', data.d["StationName"]);
                $locationID.val(data.d["LocationID"]);
                Location_DxTxtBox.option('value', data.d["LocationName"]);
                Location_DxTxtBox.option('disabled', true);
                $issueByID.val(data.d["IssueBy"]);
                IssueBy_DxLookup.option('value', data.d["IssueBy"]);
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                disableBtnActionByIssueStatus();
                loadIssueItemList();
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            $issuePanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<--Get Store Issue Info :: End");
}

/* Description : Saving data of Store Issue Form
 * Return      : Return saving result string , store issue ID and No. */
function saveRecordValidationStoreIssueForm() {
    var parsleyForm = $issueForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function saveStoreIssue() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save store issue Form :: Start");
        if (saveRecordValidationStoreIssueForm() == false)
            return;
        $issuePanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/SaveIssue",
            data: JSON.stringify({
                issue_id: $issueID.val(),
                user_id: get_current_user_id(),
                issue_no: $issueNo.val(),
                mr_id: $mrID.val(),
                issue_on: Issue_Date,
                status: $statusID.val(),
                issue_by: $issueByID.val(),
                location_id: $locationID.val(),
                station: $stationID.val(),
                remark: $issueRemark.val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    updateStockBalance($issueID.val());
                    $issueID.val(data.d.toString().split('~')[1]);
                    $issueNo.val(data.d.toString().split('~')[2]);
                    $("#tb_isuNo").html(data.d.toString().split('~')[2]);
                    $("#tb_isuNo_bredcrud").css("display", "block");
                    Location_DxTxtBox.option('disabled', true);
                    disableBtnActionByIssueStatus();
                    //loadIssueItemList();
                    window.history.replaceState({}, document.title, "issue_detail?id=" + data.d.toString().split('~')[1]);
                    getStoreIssue(data.d.toString().split('~')[1]);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $issuePanel.loading('stop');
                DoLog("<-- Save store issue Form :: End");
            },
            error: function (xhr, msg) {
                $mrFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Store Issue
 * Return      : Return deleting result string */
function deleteStoreIssueRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteStoreIssue");
}
function deleteStoreIssue() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Store Issue Record :: Start");
        $issuePanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/DeleteIssue",
            data: JSON.stringify({
                issue_id: $issueID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    updateStockBalance($issueID.val());
                    loadNewStoreIssueForm();
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $issuePanel.loading('stop');
                DoLog("<-- Delete Store Issue Record :: End");
            },
            error: function (xhr, msg) {
                $mrFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Viewing changing log of selected Store Issue */
function goToLog() {
    if ($issueID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $issueID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/issue_list');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Store Issue of searching text */
function doSingleSearch() {
    DoLog("<-- Search single record :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/do_single_search",
        data:  JSON.stringify({
            search_text :  $searchSingleInput.val() ,
           RequestID :  get_current_user_id() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                getStoreIssue(data.d.toString().split('~')[1]);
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

    DoLog("<-- Search single record :: End");
}

function disableBtnActionByIssueStatus() {
    if ($statusID.val() == "Issued" || $statusID.val() == "Rejected") {
        Status_DxLookup.option('disabled', true);
        $saveIssueBtn.attr('disabled', 'disabled');
        $deleteIssueBtn.attr('disabled', 'disabled');
        $saveIssueItemBtn.attr('disabled', 'disabled');
        $refreshIssueItemBtn.attr('disabled', 'disabled');
    }
}
//#endregion


//#endregion

//#region Functions for Stock Issue Item

//#region Functions for Item

/* Description : Declaration dev express for Item */
function delcDxForItem() {
    Item_DxAutoComplete = $itemAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search item...",
        onEnterKey: function (data) {
            $itemsQtyInput.focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $itemID.val(data.selectedItem.ItemID);

                $genericID.val(data.selectedItem.GenericID);
                Generic_DxAutoComplete.option('value', data.selectedItem.GenericName);

                loadItemUnitListByItemID(data.selectedItem.ItemID);
                checkStockBalanceByItemIDAndLocation(data.selectedItem.ItemID);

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
                    newRequestItem();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");

    Item_DxPopup = $itemPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");;

    $itemPanel.dxLoadPanel({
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
            dataField: "ItemName",
            caption: "Product Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
    
        {
            dataField: "ItemNo",
            caption: "Product No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemGroupName",
            caption: "Category ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];
    Item_DxDataGrid = $itemDataGrid.dxDataGrid({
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
            visible: true,
            placeholder: "Search Item...",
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
                            newRequestItem();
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
                    },
                }, {
                        location: "after",
                        widget: "dxButton",
                        options: {
                            stylingMode: "text",
                            type: "normal",
                            icon: "refresh",
                            hoverStateEnabled: false,
                            onClick: function () {
                                loadItemList();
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
                if (CurrentSearchPopupControl == "lookup_item_no") {
                    Item_DxPopup.hide();
                }

                $itemID.val(data.ItemID);
                Item_DxAutoComplete.option('value', data.ItemName);

                $genericID.val(data.GenericID);
                Generic_DxAutoComplete.option('value', data.GenericName);

                loadItemUnitListByItemID(data.ItemID);
                checkStockBalanceByItemIDAndLocation(data.ItemID);
                Item_DxDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $genericPanel.dxLoadPanel({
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
}

/* Description : Showing item popup form when click search icon in the item text box */
function searchItemPopup() {
    CurrentSearchPopupControl = "lookup_item_no";
    $itemgroupIDInput.val("Pharmacy");
    Item_DxPopup.show();
}

/* Description : Clear selected ID and name of item and close popup form of item */
function clearSelectedItem() {
    if (CurrentSearchPopupControl == "lookup_item_no") {
        $itemID.val("");
        Item_DxAutoComplete.option('value', "");
    }

    Item_DxPopup.hide();
}

/* Description : Getting item list
   Return      : Json object string of item list */
function loadItemList() {
    DoLog("<-- Load Item List:: Start");
    $itemPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data:  JSON.stringify({
            RequestID :  get_current_user_id() ,
           search_text : "",
           item_group_type :  $itemgroupIDInput.val() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Item_DxDataGrid.option('dataSource', JSON.parse(data.d));
                Item_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'ItemName'
                });


            }
            $itemPanel.dxLoadPanel("hide");
            DoLog("<-- Load Item List:: End");
        },
        error: function (xhr, msg) {
            $itemPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

/* Description : Requesting new item record */
function newRequestItem() {
    GotoPageNewTab("portal/item");
}

//#endregion

//#region Functions for Item Generic

/* Description : Declaration dev express for Item  Generic*/
function delcDxForItemGeneric() {
    Generic_DxAutoComplete = $genericAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search generic name ...",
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
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    searchItemGenericPopup();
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
                    newRequestGeneric();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");

    Generic_DxPopup = $genericPopup.dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Item Generic",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");;

    var colunmHeaderGeneric = [
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];
    Generic_DxDataGrid = $genericDataGrid.dxDataGrid({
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
            visible: true,
            placeholder: "Search Item...",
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
                            newRequestGeneric();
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
                            clearSelectedGeneric();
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
                }
            );
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: colunmHeaderGeneric,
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
                Generic_DxPopup.hide();
                if (CurrentSearchPopupControl == "lookup_generic_name") {
                    $genericID.val(data.GenericID);
                    Generic_DxAutoComplete.option('value', data.GenericName);
                }
                Generic_DxDataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

/* Description : Getting item generic list
   Return      : Json object string of generic list */
function loadGenericList() {
    DoLog("<-- Load item generic list :: Start");
    $genericPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SearchGenericDetailJSON",
        data:  JSON.stringify({
            RequestID :  get_current_user_id() ,
           searchText : ""
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Generic_DxDataGrid.option('dataSource', JSON.parse(data.d));
                Generic_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'GenericName'
                });

            }
            $genericPanel.dxLoadPanel("hide");
            DoLog("<-- Load item generic list :: End");
        },
        error: function (xhr, msg) {
            $genericPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Showing generic popup form when click search icon in the generic text box */
function searchItemGenericPopup() {
    CurrentSearchPopupControl = "lookup_generic_name"; //Search engine change
    Generic_DxPopup.show();
}

/* Description : Requesting new generic record */
function newRequestGeneric() {
    GotoPageNewTab("portal/item_group");
}

/* Description : Clear selected ID and name of generic and close popup form of generic */
function clearSelectedGeneric() {
    if (CurrentSearchPopupControl == "lookup_generic_name") {
        $genericID.val("");
        Generic_DxAutoComplete.option('value', "");
    }
    Generic_DxPopup.hide();
}

//#endregion

//#region Functions for Item Unit

/* Description : Declaration dev express for Item  Unit*/
function delcDxForItemUnit() {
    ItemUnit_DxLookup = $itemUnitLookup.dxLookup({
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
                $itemUnitID.val("");
            }
            else {
                $itemUnitID.val(e.value);
            }
            getDefaultQtyByItemUnitID(e.value);
        }
    }).dxLookup('instance');
}

/* Description : Getting item untit list
   Return      : Json object string of unit list */
function loadItemUnitListByItemID(itemID) {
    DoLog("<-- Load Item Unit List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: itemID
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            ItemUnit_DxLookup.option({
                items: result,
                value: result[0].ItemUOMID
            });
            DoLog("--> Load Item Unit List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Description : Binding unit list to unit lookup from data of selected material request item ID
   Parameter   : uom_Combine_IDs (UOMCombileIDs field value) , 
                 uom_Combine_Lables (UOMCombileLabels field value) , 
                 default_UOM_ID ( UnitID field value ) */
function loadItemUnitListByItemUOMCombines(uom_Combine_IDs, uom_Combine_Lables, default_UOM_ID) {

    var uomID_list;
    var uomName_list;
    var uomObject_list = [];

    if (uom_Combine_IDs != null && uom_Combine_Lables != null) {
        uom_Combine_IDs = uom_Combine_IDs.split(' ').join('');
        default_UOM_ID = default_UOM_ID.split(' ').join('');

        uomID_list = uom_Combine_IDs.split('/');
        uomName_list = uom_Combine_Lables.split('/');

        if (default_UOM_ID == null)
            default_UOM_ID = uomID_list[0];

        for (i = 0; i < uomName_list.length; i++) {
            var uomObject = {};
            uomObject['ItemUOMID'] = uomID_list[i];
            uomObject['UomLabel'] = uomName_list[i];
            uomObject_list.push(uomObject);
        }
    }
    ItemUnit_DxLookup.option({
        items: uomObject_list,
        value: default_UOM_ID
    });


}

function getDefaultQtyByItemUnitID(uom_id) {
    if (uom_id == "" || uom_id != null) {
        $itemDefaultQty.val("0");
        $issueItemtotalQty.val("0");
    }
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetUOMCovByUOM",
        data:  JSON.stringify({
            uom_id :  uom_id ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var default_qty = 1;
            if (data.d != "") {
                default_qty = parseInt(data.d);
            }
            $itemDefaultQty.val(default_qty);
            var total = parseInt(default_qty * $issueItemQty.val());
            $issueItemtotalQty.val(total);

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Load Item Price List :: End ");
}
//#endregion

//#region Functions for Issue Qty

/* Description : Declaration dev express for Issue Qty */
function delcDxForItemIssueQty() {
    $issueItemQtyNumBox.dxNumberBox({
        placeholder: "Enter Qty",
        min: 0,
        step: 0,//disable mouse scrolling for number fields
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $issueItemQty.val(data.value);
            var total = parseInt($itemDefaultQty.val()) * parseInt($issueItemQty.val());
            $issueItemtotalQty.val(total);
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

function checkIssueQty() {

    if (parseInt($issueItemQty.val()) > 0) {
        $saveIssueItemBtn.attr('disabled', '');
    }
    else {
        $saveIssueItemBtn.removeAttr('disabled');
    }
}

//#endregion

//#region Functions for Stock Balance

function checkStockBalanceByItemIDAndLocation(itemID) {
    DoLog("<--Check Stock Balance by Item Id and location :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data:  JSON.stringify({
            date :  Issue_Date ,
           item_id :  itemID ,
           location_id :  $locationID.val() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $itemStockBalanceQty.text(parseInt(data.d));
                TotalStockBalance = parseInt(data.d);
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("<--Check Stock Balance by Item Id and location:: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

function updateStockBalance(transaction_id) {
    DoLog("<-- Update Stock Balance  :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data:  JSON.stringify({
            transactionType :  "store_issue" ,
           transactionID :  transaction_id 
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                loadNewIssueItemForm();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("<-- Update Stock Balance  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

//#endregion

//#region Functions for Stock Issue Item
/* Description : Declaration dev express functions for Stock Issue Item */
var dt = new Date();
function delcDxAndEventForStockIssueItem() {
    var columnHeaderStockIssueItem = [
        {
            caption: "Issue No",
            dataField: "IssueNo",
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Issue Date",
            dataField: "IssueOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Location Name",
            dataField: "LocationName",
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Requested MR No",
            dataField: "MRNo",
            allowHeaderFiltering: false,
            width: 150,
            visible: false
        },
        {
            dataField: "ItemName",
            caption: "Product Name",
            allowHeaderFiltering: false,
            width: "40%"
        },
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            width: "10%",
            visible:false
        },
        {
            dataField: "ItemNo",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "15%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            allowEditing: false,
            width:"10%"
        },
        {
            dataField: "RequestQty",
            caption: "Request",
            cssClass: 'cls',
            allowEditing: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "IssuedQty",
            caption: "Issued",
            cssClass: 'cls',
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "RemainQty",
            caption: "Remain",
            cssClass: 'cls',
            allowEditing: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "IssueRemarks",
            caption: "Remarks",
            cssClass: 'cls',
            visible: false
        }
    ];
    IssueItem_DxDataGrid = $issueItemDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        keyExpr: "IssueItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Issue Item  List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        wordWrapEnabled: true,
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
        searchPanel: {
            visible: true,
            placeholder: "Search Item...",
            highlightSearchText: false
        },
        scrolling: {
            mode: "virtual"
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;

            e.toolbarOptions.items.unshift({

                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Store Issue");
                }
            });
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
        columns: columnHeaderStockIssueItem,
        editing: {
            mode: "form",
            useIcons: false,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: false
        },
        onExporting: function (e) {
            e.component.beginUpdate();
            e.component.columnOption("IssueNo", "visible", true);
            e.component.columnOption("IssueOn", "visible", true);
            e.component.columnOption("LocationName", "visible", true);
            e.component.columnOption("MRNo", "visible", true);
        },
        onExported: function (e) {
            e.component.columnOption("IssueNo", "visible", false);
            e.component.columnOption("IssueOn", "visible", false);
            e.component.columnOption("LocationName", "visible", false);
            e.component.columnOption("MRNo", "visible", false);
            e.component.endUpdate();
        },
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onRowClick: function (e) {         
                getIssueItemsDetail(e.key, e.data["RefID"]);           
        }
     
    }).dxDataGrid("instance");

    $saveIssueItemBtn.on('click', saveIssueItem);
    $newIssueItemBtn.on('click', loadNewIssueItemForm);
    $refreshIssueItemBtn.on('click', refreshStoreIssueitem);
}

/* Description : Load issue item list by Store Issue ID
 * Return      : Json object string of issue item list of selected issue ID */
function loadIssueItemList() {
    DoLog("<-- Stock Issue item list  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/GetAllIssueItemDataJSON",
        data:  JSON.stringify({
            issue_id :  $issueID.val() ,
           RequestID :  get_current_user_id() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                IssueItem_DxDataGrid.option('dataSource', JSON.parse(data.d));
                // $(".acceptCount").text(JSON.parse(data).length);
                var innerText, issueitemListCount;

                issueitemListCount = JSON.parse(data.d);

                if (issueitemListCount.length > 0) {
                    innerText = "Store Issue - " + "(" + issueitemListCount.length + ")";
                } else {
                    innerText = "Store Issue";
                }

                $("#Item_Show_form").find(".modal-title").html(innerText);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-- Stock Issue item list  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Getting detail information of selected store issue item ID
 * Parameter   : id (store issue item ID), refid
 * Return      : Json object of selected material request item */
function getIssueItemsDetail(id, refid) {
    DoLog("<-- Get Store Issue Item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/GetItem",
        data:  JSON.stringify({
            item_id :  id ,
           ref_id :  refid ,
           RequestID :  get_current_user_id() ,
             }),       
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $issueItemID.val(data.d["IssueItemID"]);

                $issueItemRemainedQty.val(NumberWithCommas(data.d["RemainQty"]));
                $issueItemQty.val(data.d["IssuedQty"]);
                $issueItemQtyNumBox.dxNumberBox(('instance')).option('value', data.d["IssuedQty"]);
                $itemDefaultQty.val(NumberWithCommas(data.d["DefaultUnitQty"]));
                $issueItemtotalQty.val(NumberWithCommas(data.d["TotalIssueQty"]));
                $issueItemRemark.val(data.d["IssueRemarks"]);

                $itemID.val(data.d["ItemID"]);
                Item_DxAutoComplete.option('value', data.d["ItemName"]);

                $genericID.val(data.d["GenericID"]);
                Generic_DxAutoComplete.option('value', data.d["GenericName"]);

                loadItemUnitListByItemUOMCombines(data.d["UOMCombineIDs"], data.d["UOMCombineLabels"], data.d["UnitID"]);
                checkIssueQty();
                checkStockBalanceByItemIDAndLocation(data.d["ItemID"]);

                RefID = data.d["RefID"];
                IssueBarcode = data.d["IssueBarcodes"];
                $refreshIssueItemBtn.css("display", "block");
                $issueItemQtyNumBox.dxNumberBox('instance').focus();
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));

                $("ul.parsley-errors-list").css("display", "none");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Store Issue Item :: End ");
        },
        error: function (xhr, msg) {
            $mrItemPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}


/* Description : Saving data of store issue Item Form
 * Return      : Return saving result string */
function saveRecordValidationIssueItemForm() {
    var remain_qty = $issueItemRemainedQty.val().replace(",", "");
    var parsleyForm = $issueItemForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        if (RefID == "" || RefID == null) {
            ShowErrorBoxMessage("This item has no request. ");
            return false;
        }
        if (parseInt(TotalStockBalance) == 0) {
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            return false;
        }
        if (parseInt($issueItemQty.val()) > parseInt(remain_qty)) {
            ShowErrorBoxMessage("Issue qty is greater than remain qty. ");
            return false;
        }
        if (parseInt($issueItemtotalQty.val()) > parseInt(TotalStockBalance)) {
            ShowErrorBoxMessage("Issue qty is greater than balance qty. ");
            return false;
        }
        return true;
    }
}
function saveIssueItem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if ($issueID.val() == "") {
            ShowErrorBoxMessage("Save the  Issue Information First ");
            return;
        }

        if (!saveRecordValidationIssueItemForm())
            return;

        DoLog("<-- Save Store Issue Item :: Start");
        $issueItemForm.loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/SaveIssueItem",
            data: JSON.stringify({
                issue_item_id: $issueItemID.val(),
                refId: RefID,
                user_id: get_current_user_id(),
                issue_id: $issueID.val(),
                generic_id: $genericID.val(),
                item_id: $itemID.val(),
                issue_qty: $issueItemQty.val(),
                issue_barcode: IssueBarcode,
                issue_uom: $itemUnitID.val(),
                location_id: $locationID.val(),
                unit_qty: $itemDefaultQty.val(),
                total_qty: $issueItemtotalQty.val(),
                remark: $issueItemRemark.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadNewIssueItemForm();
                    loadIssueItemList();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $issueItemForm.loading('stop');
                DoLog("<-- Save Material Request Item :: End");
            },
            error: function (xhr, msg) {
                $mrItemForm.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });

    }
}

/* Description : Loading new Store issue Item Form */
function loadNewIssueItemForm() {
    $issueItemID.val("");

    $itemID.val("");
    Item_DxAutoComplete.option('value', "");

    $genericID.val("");
    Generic_DxAutoComplete.option('value', "");

    $itemUnitID.val("");
    ItemUnit_DxLookup.option('value', "");

    $issueItemRemainedQty.val("");
    $issueItemQty.val("");
    $issueItemQtyNumBox.dxNumberBox(('instance')).option('value', "");
    $itemDefaultQty.val("");
    $issueItemtotalQty.val("");
    $issueItemRemark.val("");
    $itemStockBalanceQty.text("");
    $("#lbl_addon").text("");
    RefID = "";
    IssueBarcode = "";
    $('.parsley-errors-list').hide();

}
//#endregion

/*region Refresh new issue Item Form (It reset MR Balnce and Issue Blanance to Original)*/

function refreshStoreIssueitem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Refresh Issue Item :: Start");
        $("#panel_list_background").loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/ResetIssueItemAndMrItem",
            data: JSON.stringify({
                issue_id: $issueID.val(),
                Issue_item_id: $issueItemID.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Refresh.");
                    loadNewIssueItemForm();
                    loadIssueItemList();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
                DoLog("<-- Refresh Issue Item :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        $("#panel_list_background").loading('stop');
    }

}
//#endregion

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

//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    saveMaterialRequest();
}

function KeyBoardRefreshEvent() {
    getMaterialRequest($mrID.val());
}

function KeyBoardNewEvent() {
    loadNewMRForm();
}

    //#endregion

//}());
