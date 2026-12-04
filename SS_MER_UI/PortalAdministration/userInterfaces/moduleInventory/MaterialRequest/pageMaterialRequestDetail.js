//#region Module Description
/*
  *Module Name         : Material Request Form
  *Date of creation    :
  *Author              :

  *Summary of module
  

  *Functions in module
    <!--  Functions for Material Request Date --!>
    1.delcDxForMRDate()

    <!--  Functions for Status --!>
    2.delcDxForStatus()

    <!--  Functions for Station --!>
    3.delcDxForStation()
    4.loadStationList()
    5.searchStationPopup()
    6.clearSelectedStationValue()
    7.newRequestStation()

    <!--  Functions for  Approved By and Super Approved By --!>
    8.delcDxForApprovedBy()
    9.delcDxForSuperApprovedBy()
    10.loadUserListForApprovedAndSuperApproved()
    11.loadApprovedByList(result)
    12.loadSuperApprovedByList(result)

    <!--  Functions for Material Request Form --!>
    13.delcDxAndEventsForMR()
    14.loadNewMRForm()
    15.getMaterialRequest(id)
    16.saveRecordValidationMRForm()
    17.saveMaterialRequest()
    18.deleteMRRecordComfirmation()
    19. deleteMaterialRequest()
    20.goToLog()
    21.closeURL()
    22. doSingleSearch()

    <!--  Functions for  update stock balance --!>
    23.updateStockRequestBalance(mr_id)

    <!--  Functions for Item --!>
    24.delcDxForItem()
    25.searchItemPopup()
    26.clearSelectedItem()
    27.loadItemList()
    28.newRequestItem()

    <!--  Functions for Generic  --!>
    29.delcDxForItemGeneric()
    30.loadGenericList()
    31.searchItemGenericPopup()
    32.newRequestGeneric()
    33.clearSelectedGeneric()

    <!--  Functions for Item Unit  --!>
    34.delcDxForItemUnit()
    35.loadItemUnitListByItemID(itemID)
    36.loadItemUnitListByItemUOMCombines(uom_Combine_IDs, uom_Combine_Lables, default_UOM_ID)
    
    <!--  Functions for Material Request Item  --!>
    37.delcDxAndEventForMRItem()
    38.loadMRItemListByMRId(mr_id)
    39.getMRItemsDetail(id)
    40.saveRecordValidationMRItemForm()
    41.saveMRItem()
    42.deleteMRItemConfirmation()
    43.deleteMRItem()
    44.loadNewMRItemForm()

    <!--  Common Function  --!>
    45.convertDateTime(sdate)

    <!--  Functions for key shortcut  --!>
    46.KeyBoardSaveEvent()
    47.KeyBoardRefreshEvent()
    48.KeyBoardNewEvent()


  *History of modification
   1. Date  : 06 / 09 / 2021
      Author: Kyu Kyu Thinn ( Systematic )
      Summary of modification
      - Edit code base with coding standard rules
      - Remove unused codes
*/
//#endregion 


var CurrentSearchPopupControl = '';

/* Variables for Material Request Date*/
var MR_DxDateBox = "";
var MR_Date = convertDateTime(new Date());
var $mrDateBox = $("#dtp_mr_on");

/* Variables for Status*/
var Status_DxLookup = "";
var $statusLookup = $("#lookup_status");
var $statusID = $('#hf_status');

/* Variables for Station*/
var Station_DxPopup = "";
var Station_DxDataGrid = "";
var Station_DxTxtBox = "";
var $stationTxtBox = $("#textBox_station");
var $stationPopup = $("#popup_station_search");
var $stationID = $("#hf_station_id");
var $stationDataGrid = $("#gridContainer_StationSearch");
var $stationPanel = $("#station_list_panel");

/* Variables for Approved By*/
var ApprovedBy_DxLookup = "";
var $approvedByLookup = $("#lookup_approvedby");
var $approvedByID = $('#hf_approvedby_id');

/* Variables for Super Approved By*/
var SuperApprovedBy_DxLookup = "";
var $superApprovedByLookup = $("#lookup_superApprovedby");
var $superApprovedByID = $('#hf_superApprovedby_id');

/* Variables for Material request*/
var $mrID = $("#tb_id");
var $mrType = $("#tb_MR_Type");
var $mrNo = $("#tb_no");
var $requestBy = $("#tb_request_by");
var $requestTo = $("#tb_request_to");
var $mrRemark = $("#tb_remark");
var $mrStatusRemark = $("#tb_sts_remark");
var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $mrForm = $('#MR_Form_detail');
var $mrFormPanel = $("#MR_Form_Panel");
var $saveMRBtn = $("#saveMR_Btn");
var $newMRBtn = $("#newMR_Btn");
var $closeURLBtn = $("#closeUrl_Btn");
var $deleteMRBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");

/* Variables for Item */
var Item_DxPopup = "";
var Item_DxAutoComplete = "";
var Item_DataGrid = "";
var $itemID = $("#hf_item_id");
var $itemAutoComplete = $("#lookup_item_no");
var $itemPopup = $("#popup_item_search");
var $itemPanel = $("#item_list_panel");
var $itemDataGrid = $("#gridContainer_ItemSearch");


/* Variables for Item Generic */
var Generic_DxPopup = "";
var Generic_DxDataGrid = "";
var Generic_DxAutoComplete = "";
var $genericID = $("#hf_generic_name_id");
var $genericAutoComplete = $('#lookup_generic_name');
var $genericPopup = $("#popup_item_generic_search");
var $genericDataGrid = $("#gridContainer_itemgenericSearch");
var $genericPanel = $("#generic_panel_list");

/* Variables for Item Unit */
var ItemUnit_DxLookup = "";
var $itemUnitLookup = $("#lookup_itemunit");
var $itemUnitID = $("#hf_itemunit_id");

/* Variables for Material request Item*/
var $itemQty = $("#tb_qty");
var $itemgroupID = $('#hf_itemgrouptype');
var $saveMRItemBtn = $("#btn_item_save");
var $newMRItemBtn = $("#btn_item_new");
var $deleteMRItemBtn = $("#btn_item_delete");
var MRItem_DxDataGrid = "";
var $mrItemDataGrid = $("#gv_item");
var $mrItemPanel = $("#MR_Item_Panal");
var $mrItemID = $("#tb_item_id");
var $mrItemRemark = $("#tb_remark2");
var $mrItemRecordInfo = $("#lbl_addon");
var $mrItemForm = $("#MRItem_form");
var $mrItemBtns = $("#mrItem_Btns");


$(function () {
    $('title').html(get_current_organization_title() + "Material Request Detail");
    $('#menu_inventory_data').addClass('active-sub');
    $('#menu_inventory_data_group').addClass('in');
    $('#menu_mr').addClass('active-link');
    AutoScrollToGroupMenu('menu_mr');

    $itemgroupID.val("Pharmacy");
    checkedSinglePage();

    delcDxForMRDate();

    delcDxForStatus();
    delcDxForStation();
    delcDxForApprovedBy();
    delcDxForSuperApprovedBy();
    delcDxAndEventsForMR();
    loadStationList();
    loadUserListForApprovedAndSuperApproved();

    delcDxForItem();
    delcDxForItemGeneric();
    delcDxForItemUnit();
    delcDxAndEventForMRItem();
    loadItemList();
    loadGenericList();

    if (GetURLData('id') != null && GetURLData('id') != "") {
        getMaterialRequest(GetURLData('id'));
        loadMRItemListByMRId(GetURLData('id'));
    }
    else {
        loadNewMRForm();
    }

});

//#region Functions for Material Request

//#region Functions for Material Request Date

/* Description : Declaration dev express function for Material Request(MR) date */
function delcDxForMRDate() {
    MR_DxDateBox = $mrDateBox.dxDateBox({
        displayFormat: "dd/MM/yyyy hh:mm:ss a",
        type: "datetime",
        value: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            MR_Date = convertDateTime(MR_DxDateBox.option('value'));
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
        "StatusID": "Checked",
        "StatusName": "Checked"
    },
    {
        "StatusID": "Requested",
        "StatusName": "Requested"
    },
    {
        "StatusID": "Partial Issued",
        "StatusName": "Partial Issued"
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
}

//#endregion

//#region Functions for Station

/* Description : Declaration dev express functions and events for Station */
function delcDxForStation() {

    Station_DxTxtBox = $stationTxtBox.dxTextBox({
        value: "",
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
            height: 600,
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
        data: JSON.stringify({
            searchText: "",
            RequestID: get_current_user_id()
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
            $stationPanel.dxLoadPanel("hide");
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

//#region Functions for Approved By and Super Approved By

/* Description : Declaration dev express functions for Approved By */
function delcDxForApprovedBy() {
    ApprovedBy_DxLookup = $approvedByLookup.dxLookup({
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
                $approvedByID.val("");
            }
            else {
                $approvedByID.val(e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Declaration dev express functions for Approved By */
function delcDxForSuperApprovedBy() {
    SuperApprovedBy_DxLookup = $superApprovedByLookup.dxLookup({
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
                $superApprovedByID.val("");
            }
            else {
                $superApprovedByID.val(e.value);
            }

        }
    }).dxLookup("instance");

}

/* Description : Getting user list for apprved by and super approved by */
function loadUserListForApprovedAndSuperApproved() {
    DoLog("<-- Load user list for approved by and super approved by :: Start");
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
                loadApprovedByList(data.d);
                loadSuperApprovedByList(data.d);
            }
            DoLog("<-- Load user list for approved by and super approved by :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Binding data to the approve by lookup */
function loadApprovedByList(result) {
    ApprovedBy_DxLookup.option('items', JSON.parse(result));
    if ($approvedByID.val() != null || $approvedByID.val() != "") {
        ApprovedBy_DxLookup.option('value', $approvedByID.val());
    }
}

/* Description : Binding data to the super approve by lookup */
function loadSuperApprovedByList(result) {
    SuperApprovedBy_DxLookup.option('items', JSON.parse(result));
    if ($superApprovedByID.val() != null || $superApprovedByID.val() != "") {
        SuperApprovedBy_DxLookup.option('value', $superApprovedByID.val());
    }
}

//#endregion

//#region Functions for Material Request Form

/* Description : Declaration dev express functions for Material Request Form */
function delcDxAndEventsForMR() {

    $saveMRBtn.on('click', saveMaterialRequest);
    $newMRBtn.on('click', loadNewMRForm);
    $closeURLBtn.on('click', closeURL);
    $deleteMRBtn.on('click', deleteMRRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new material request(MR) Form */
function loadNewMRForm() {
    Pace.start();
    $('.parsley-errors-list').hide();
    $mrType.focus();
    $('title').html(get_current_organization_title() + "Material Request Detail");
    $mrID.val("");
    $mrType.val("");
    $mrNo.val("");
    $("#tb_mrnumber").html("");
    $("#tb_mrnumber_bredcrud").css("display", "none");
    $("#gv_item").find(".modal-title").html("Material Request");

    $requestBy.val("");
    $requestTo.val("");
    $mrRemark.val("");
    $mrStatusRemark.val("");
    $mrDateBox.dxDateBox({
        value: new Date()
    });
    $statusID.val("New");
    Status_DxLookup.option('value', 'New');
    $stationID.val("");
    Station_DxTxtBox.option('value', "");
    $approvedByID.val("");
    ApprovedBy_DxLookup.option('value', '');
    $superApprovedByID.val("");
    SuperApprovedBy_DxLookup.option('value', '');
    $recordCreatedInfo.text("");
    $recordModifiedInfo.text("");
    $deleteMRBtn.attr('disabled', 'disabled');
    $saveMRBtn.removeAttr('disabled');
    $deleteMRBtn.removeAttr('disabled');
    delcDxForStatus();
    MRItem_DxDataGrid.option('dataSource', null);
    loadNewMRItemForm();
    window.history.replaceState({}, document.title, "mr_detail");
}

/* Description : Getting detail information of selected material request ID
 * Parameter   : id (Material Request ID)
 * Return      : Json object of selected Material Request Record */
function getMaterialRequest(id) {
    DoLog("<--Get Material Request Info :: Start");
    $mrFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/GetMR",
        data: JSON.stringify({
            mr_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $mrID.val(data.d["MRID"]);
                $mrType.val(data.d["MRType"]);
                $mrNo.val(data.d["MRNo"]);
                $("#tb_mrnumber").html(data.d["MRNo"]);
                $("#tb_mrnumber_bredcrud").css("display", "block");
                $('title').html(data.d["MRNo"]+ " | Material Request Detail");
                $requestBy.val(data.d["RequestByID"]);
                $requestTo.val(data.d["RequestToID"]);
                $mrRemark.val(data.d["ApprovedRemark"]);
                $mrStatusRemark.val(data.d["StatusRemark"]);

                var mr_date = new Date(JsonDateToFormat(data.d["MRDate"]));
                if (data.d["MRDate"] == null) {
                    $mrDateBox.dxDateBox({
                        value: new Date()
                    });
                }
                else {
                    $mrDateBox.dxDateBox({
                        value: mr_date
                    });
                }

                $statusID.val(data.d["MRStatus"]);
                if ($statusID.val() == "Partial Issued") {
                    var status_data = [
                        {
                            "StatusID": "Partial Issued",
                            "StatusName": "Partial Issued"
                        },
                        {
                            "StatusID": "Rejected",
                            "StatusName": "Rejected"
                        }
                    ];
                    Status_DxLookup.option('items', status_data);
                }

                Status_DxLookup.option('value', data.d["MRStatus"]);
                if (data.d["MRStatus"] == "Partial Issued") {
                    $deleteMRBtn.attr('disabled', 'disabled');
                    $saveMRItemBtn.attr('disabled', 'disabled');
                    $newMRItemBtn.attr('disabled', 'disabled');
                    $deleteMRItemBtn.attr('disabled', 'disabled');
                }
                else if (data.d["MRStatus"] != "New" && data.d["MRStatus"] != "Checked" && data.d["MRStatus"] != "Requested") {
                    $saveMRBtn.attr('disabled', 'disabled');
                    $deleteMRBtn.attr('disabled', 'disabled');
                    $saveMRItemBtn.attr('disabled', 'disabled');
                    $newMRItemBtn.attr('disabled', 'disabled');
                    $deleteMRItemBtn.attr('disabled', 'disabled');
                }
                loadNewMRItemForm();
                $stationID.val(data.d["StationID"]);
                Station_DxTxtBox.option('value', data.d["StationName"]);

                $approvedByID.val(data.d["ApprovedBy"]);
                ApprovedBy_DxLookup.option('value', data.d["ApprovedBy"]);

                $superApprovedByID.val(data.d["SuperApprovedBy"]);
                SuperApprovedBy_DxLookup.option('value', data.d["SuperApprovedBy"]);

                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $mrFormPanel.loading('stop');
            DoLog("<--Get Material Request Info :: End");
        },
        error: function (xhr, msg) {
            $mrFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Material Record Form
 * Return      : Return saving result string , material request ID and No. */
function saveRecordValidationMRForm() {
    var parsleyForm = $mrForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function saveMaterialRequest() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Save Material Request Form :: Start");
        if (saveRecordValidationMRForm() == false)
            return;
        $mrFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/SaveMR",
            data: JSON.stringify({
                mr_id: $mrID.val(),
                mr_date: MR_Date,
                mr_type: $mrType.val(),
                requestby_user: $requestBy.val(),
                requestto_user: $requestTo.val(),
                location: $stationID.val(),
                approvedby_user: $approvedByID.val(),
                superApprovedby_user: $superApprovedByID.val(),
                status: $statusID.val(),
                remark: $mrRemark.val(),
                stsremark: $mrStatusRemark.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    updateStockRequestBalance($mrID.val());
                    $mrID.val(data.d.toString().split('~')[1]);
                    //$mrNo.val(data.d.toString().split('~')[2]);
                    $("#tb_mrnumber").html(data.d.toString().split('~')[2]);
                    $("#tb_mrnumber_bredcrud").css("display", "block");

                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);

                    $deleteMRBtn.removeAttr('disabled');
                    getMaterialRequest($mrID.val());

                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                $mrFormPanel.loading('stop');
                DoLog("<-- Save Material Request Form :: End");
            },
            error: function (xhr, msg) {
                $mrFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Material Request 
 * Return      : Return deleting result string */
function deleteMRRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteMaterialRequest");
}
function deleteMaterialRequest() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Material Request Record :: Start");
        $mrFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/DeleteMR",
            data: JSON.stringify({
                mr_id: $mrID.val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewMRForm();
                    updateStockRequestBalance($mrID.val());
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $mrFormPanel.loading('stop');
                DoLog("<-- Delete Material Request Record :: End");
            },
            error: function (xhr, msg) {
                $mrFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }

}

/* Description : Viewing changing log of selected Material Record  */
function goToLog() {
    if ($mrID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $mrID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/mr_list');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of Material Request of searching text */
function doSingleSearch() {
    DoLog("<-- Search single record :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/do_single_search",
        data: JSON.stringify({
            search_text: $searchSingleInput.val(),
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                getMaterialRequest(data.d.toString().split('~')[1]);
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

//#endregion

//#endregion

//#region Functions for update stock balance

/* Description : Update stock request balance by material request ID
 * Parameter   : mr_id (material request ID)
 * Return      : Return updating result string */
function updateStockRequestBalance(mr_id) {
    DoLog("<-- Update Stock_Request Balance :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_StockRequest.asmx/update_stock_request",
        data: JSON.stringify({
            requestType: "material request",
            requestID: mr_id,
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                loadNewMRItemForm();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            DoLog("<-- Update Stock_Request Balance :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}
//#endregion

//#region Functions for Material Request Item

//#region Functions for Item

/* Description : Declaration dev express for Item */
function delcDxForItem() {
    Item_DxAutoComplete = $itemAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search product...",
        onEnterKey: function (data) {
            $itemQty.focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $itemID.val(data.selectedItem.ItemID);

                $genericID.val(data.selectedItem.GenericID);
                Generic_DxAutoComplete.option('value', data.selectedItem.GenericName);

                loadItemUnitListByItemID(data.selectedItem.ItemID);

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
            height: 600,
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
            visible:false
        },

        {
            dataField: "ItemNo",
            caption: "Code",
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
    Item_DataGrid = $itemDataGrid.dxDataGrid({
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
            placeholder: "Search Product...",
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

                Item_DataGrid.clearSelection();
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

//#region Save Item when enter qty box 
$itemQty.keyup(function (event) {
    if (event.keyCode === 13 && $statusID.val() == "New") {
        saveMRItem();
    }
});
//#endregion

/* Description : Showing item popup form when click search icon in the item text box */
function searchItemPopup() {
    CurrentSearchPopupControl = "lookup_item_no";
    $itemgroupID.val("Pharmacy");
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
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            search_text: "",
            item_group_type: $itemgroupID.val()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                Item_DataGrid.option('dataSource', JSON.parse(data.d));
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

//#region Functions for  Generic

/* Description : Declaration dev express for Generic*/
function delcDxForItemGeneric() {
    Generic_DxAutoComplete = $genericAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search grouping ...",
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
            height: 600,
            title: "Search the Item Generic",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    var colunmHeaderGeneric = [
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
            placeholder: "Search Grouping...",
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
                });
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
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: ""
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

//#endregion

//#region Functions for Material Request Item

/* Description : Declaration dev express functions for Material Request Item Form */
var dt = new Date();
function delcDxAndEventForMRItem() {
    var columnHeaderMRItem = [
        {
            caption: "MR No",
            dataField: "MRNo",
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "MR Date",
            dataField: "MRDate",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "MR Type",
            dataField: "MRType",
            allowHeaderFiltering: false,
            width: 250,
            visible: false
        },
        {
            caption: "Station Name",
            dataField: "StationName",
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "Product Name",
            dataField: "ItemName",
            allowHeaderFiltering: true,
            width: "45%"
        },
        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            visible: false
        },
        {
            dataField: "ItemNo",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width:"15%"
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "RequestQty",
            caption: "Request",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },

        {
            dataField: "IssueQty",
            caption: "Issue",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "10%"
        },
        {
            dataField: "RemainQty",
            caption: "Remain",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: "10%"
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: false,
            allowEditing: false,
            visible:false
        },
        {
            dataField: "CreatedOn",
            caption: "CreatedOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            visible: false,
            sortOrder: "asc"
        }
    ];
    MRItem_DxDataGrid = $mrItemDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        keyExpr: "MRItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Material Request Item List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                        .text("Material Request");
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

        columns: columnHeaderMRItem,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: false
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
        onExporting: function (e) {
            e.component.beginUpdate();
            e.component.columnOption("MRNo", "visible", true);
            e.component.columnOption("StationName", "visible", true);
            e.component.columnOption("MRDate", "visible", true);
            e.component.columnOption("MRType", "visible", true);
        },
        onExported: function (e) {
            e.component.columnOption("MRNo", "visible", false);
            e.component.columnOption("StationName", "visible", false);
            e.component.columnOption("MRDate", "visible", false);
            e.component.columnOption("MRType", "visible", false);
            e.component.endUpdate();
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.TotalRemainQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },
        groupPanel: {
            visible: false
        },
        searchPanel: {
            visible: true
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                getMRItemsDetail(data);
            }
        }
    }).dxDataGrid("instance");

    $saveMRItemBtn.on('click', saveMRItem);
    $deleteMRItemBtn.on('click', deleteMRItemConfirmation);
    $newMRItemBtn.on('click', loadNewMRItemForm);
}

/* Description : Load request item list by Material Request ID
 * Parameter   : mr_id (material request ID)
 * Return      : Json object string of selected material request */
function loadMRItemListByMRId(mr_id) {
    DoLog("<-- Material Request item list  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/GetAllMRItemDataJSON",
        data: JSON.stringify({
            mr_id: mr_id,
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                MRItem_DxDataGrid.option('dataSource', JSON.parse(data.d));

                var innerText, requestitemListCount;

                requestitemListCount = JSON.parse(data.d);

                if (requestitemListCount.length > 0) {
                    innerText = "Material Request - " + "(" + requestitemListCount.length + ")";
                } else {
                    innerText = "Material Request";
                }

                $("#gv_item").find(".modal-title").html(innerText);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("<-- Material Request item list  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Getting detail information of selected material request item
 * Parameter   : id (material request item ID)
 * Return      : Json object of selected material request item */
function getMRItemsDetail(id) {
    DoLog("<-- Get MR Item :: Start");
    $mrItemPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/GetItem",
        data: JSON.stringify({
            item_id: id,
            RequestID: get_current_user_id(),
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $mrItemPanel.loading('stop');
            if (data.d != null) {

                $mrItemID.val(data.d["MRItemID"]);
                $itemQty.val(data.d["RequestQty"]);
                //$itemQty.focus();
                Item_DxAutoComplete.focus();
                $mrItemRemark.val(data.d["Remark"]);

                $itemID.val(data.d["ItemID"]);
                Item_DxAutoComplete.option('value', data.d["ItemName"]);

                $genericID.val(data.d["GenericID"]);
                Generic_DxAutoComplete.option('value', data.d["GenericName"]);

                loadItemUnitListByItemUOMCombines(data.d["UOMCombineIDs"], data.d["UOMCombineLabels"], data.d["UnitID"]);

                $mrItemRecordInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");

                if ($statusID.val() != "New" && $statusID.val() != "Checked") {
                    $saveMRItemBtn.attr('disabled', 'disabled');
                    $newMRItemBtn.attr('disabled', 'disabled');
                    $deleteMRItemBtn.attr('disabled', 'disabled');
                }
                else {
                    $saveMRItemBtn.removeAttr('disabled');
                    $newMRItemBtn.removeAttr('disabled');
                    $deleteMRItemBtn.removeAttr('disabled');
                }
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get MR Item :: End ");
        },
        error: function (xhr, msg) {
            $mrItemPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Material Record Item Form
 * Return      : Return saving result string */
function saveRecordValidationMRItemForm() {
    if ($itemID.val() == "" && $genericID.val() == "") {
        ShowErrorBoxMessage("Please fill Product Name or Grouping.");
        return;
    }
    if ($itemID.val() != "" || $mrID != undefined) {
        $itemUnitID.attr('required', 'required');
    }
    var parsleyForm = $mrItemForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}
function saveMRItem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if ($mrID.val() == '' || $mrID == undefined) {
            ShowErrorBoxMessage("Save the material request information first. ");
            return;
        }
        if (!saveRecordValidationMRItemForm())
            return;

        DoLog("<-- Save Material Request Item :: Start");
        $mrItemForm.loading();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/SaveMRItem",
            data: JSON.stringify({
                mritem_id: $mrItemID.val(),
                user_id: get_current_user_id(),
                mr_id: $mrID.val(),
                generic_id: $genericID.val(),
                item_id: $itemID.val(),
                request_qty: $itemQty.val(),
                unit: $itemUnitID.val(),
                issue_qty: 0,
                remain_qty: 0,
                total_remain: 0,
                remark: $mrItemRemark.val(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    loadMRItemListByMRId($mrID.val());
                    loadNewMRItemForm();

                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $mrItemForm.loading('stop');
                DoLog("<-- Save Material Request Item :: End");
            },
            error: function (xhr, msg) {
                $mrItemForm.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected Material Request Item
 * Return      : Return deleting result string */
function deleteMRItemConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteMRItem");
}
function deleteMRItem() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_Item :: Start");
        $mrItemForm.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/DeleteMRItem",
            data: JSON.stringify({
                mritem_id: $mrItemID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id(),
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    loadMRItemListByMRId($mrID.val());
                    loadNewMRItemForm();
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
                $mrItemForm.loading('stop');
                DoLog("-->Delete_Item :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Loading new material request(MR) Item Form */
function loadNewMRItemForm() {
    $mrItemID.val("");
    $itemQty.val("");
    $mrItemRemark.val("");

    $itemID.val("");
    Item_DxAutoComplete.option('value', "");

    $genericID.val("");
    Generic_DxAutoComplete.option('value', "");
    GenericName = "";

    $itemUnitID.val("");
    ItemUnit_DxLookup.option('value', "");

    $mrItemRecordInfo.text("");
    $("ul.parsley-errors-list").css("display", "none");
    Item_DxAutoComplete.focus();

    if ($statusID.val() != "New" && $statusID.val() != "Checked") {
        $saveMRItemBtn.attr('disabled', 'disabled');
        $newMRItemBtn.attr('disabled', 'disabled');
        $deleteMRItemBtn.attr('disabled', 'disabled');
    }
    else {
        $saveMRItemBtn.removeAttr('disabled');
        $newMRItemBtn.removeAttr('disabled');
        $deleteMRItemBtn.attr('disabled', 'disabled');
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

