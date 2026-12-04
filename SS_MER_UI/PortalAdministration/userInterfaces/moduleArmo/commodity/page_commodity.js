$('title').html(get_current_organization_title() + "Commodities");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_commodity').addClass('active-link');


$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_Category_List();
Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/GetAllCommodityJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function BindTable(data) {
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "CommodityID",
        editing: {
            mode: "row",
            allowUpdating: true,
            allowDeleting: true
            //allowAdding: true
        },
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Commodity List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        // rowAlternationEnabled: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: true
        },
        paging: {
            pageSize: 50
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        //height: 600,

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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onRowRemoved: function (e) {
            delete_commo(e.data.CommodityID);
        },
        onRowUpdated: function (e) {
            var data_commoName;
            var data_commoNameUni;
            var data_remark;
            var data_category;
            $.ajax({
                url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/GetCommodity",
                data: "{ " +
                    "'commodity_id':'" + e.key + "' " +
                    ",'RequestID':'" + get_current_user_id() + "' " +
                    " }",
                dataType: 'json',
                type: "POST",
                contentType: "application/json; charset=utf-8",
                success: function (data) {
                    if (data.d != null) {
                        data_category = data.d.CategroyID;
                        data_commoName = data.d.CommodityName;
                        data_commoNameUni = data.d.CommodityName_Uni;
                        data_remark = data.d.Remark;
                        if (e.data.CommodityName == null) {
                            e.data.CommodityName = data_commoName;
                        }
                        if (e.data.CategoryID == null) {
                            e.data.CategoryID = data_category;
                        }
                        if (e.data.CommodityName_Uni == null) {
                            e.data.CommodityName_Uni = data_commoNameUni;
                        }
                        if (e.data.Remark == null) {
                            e.data.Remark = data_remark;
                        }
                        SaveUpdatedValue(e.key, e.data.CommodityName, e.data.CommodityName_Uni, e.data.CategroyID, e.data.Remark);
                    }
                },
                error: function (xhr, msg) {
                    LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                }
            });
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoCommodityDetail(data.CommodityID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


    $("#autoExpand").dxCheckBox({
        value: true,
        text: "Expand All Groups",
        onValueChanged: function (data) {
            dataGrid.option("grouping.autoExpandAll", data.value);

        }
    });
}

var category;
Load_Category_List();
function Load_Category_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/GetAllCategoryJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                category = JSON.parse(data.d);
            }
        }
    });
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "CommodityName",
            caption: "Commodity Name",
            cssClass: 'cls'
            
        },
        {
            dataField: "CommodityName_Uni",
            caption: "Commodity Name Unicode",
            cssClass: 'cls'
        },
        {
            dataField: "CategroyID",
            caption: "Category Name",
            cssClass: 'cls',
            lookup: {
                dataSource: category,
                displayExpr: "CategoryName",
                valueExpr: "CategroyID"

            }
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls'
        }

    ];
}

function delete_commo(id) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/DeleteCommodity",
        data: "{ " +
            "'commodity_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                var commdity = JSON.parse(data.d.toString().split('~')[1]);
                BindTable(commdity);
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                BindTable(commdity);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

function SaveUpdatedValue(id, CommoName, CommoNameUni, CategoryID, Remark) {
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/SaveCommodity",
        data: "{ " +
            "'commodity_id':'" + id + "' " +
            ",'commodity_name':'" + CommoName + "' " +
            ",'commodity_name_uni':'" + CommoNameUni + "' " +
            ",'category_id':'" + CategoryID + "' " +
            ",'remark':'" + Remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                ShowSuccessMessage("Saved.");
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        }
    });
}

checkedSinglePage();
function GoCommodityDetail(id) {
    GotoPage('portal/commodity_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/commodity_detail');
}

function Refresh() {
    Load_List();
}


//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List($("#tb_id").val());
}
function KeyBoardNewEvent() {
    NewRequest();
}

//#endregion



