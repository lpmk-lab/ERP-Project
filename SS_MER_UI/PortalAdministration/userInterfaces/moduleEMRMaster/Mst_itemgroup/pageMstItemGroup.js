$('title').html(get_current_organization_title() + " Category List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_itemgroup').addClass('active-link');
AutoScrollToGroupMenu('menu_itemgroup');

$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

$('#tb_search_text').keyup(function (e) {
    Load_List();
});
Load_List();

function dateChanged(ev) {
    Load_List();
}

//#region Search History  #3
skip_loading = false;
//reload_current_search();
//#endregion

//Function_Name - Load_List
//To get List of Mst_ItemGroup data from Web Api
//Parameter is RequestID to check permission in assessing Api Data
function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();

        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroup",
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
                else {
                    ShowErrorBoxMessage("Error : You don't have permission to view this record.");
                    $('#panel_list_background').loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "ItemGroupName",
            caption: "Item Category Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "ItemGroupCode",
            caption: "Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
           
        },
        //{
        //    dataField: "itemGroupType",
        //    caption: "Billing Category Group",
        //    cssClass: 'cls',
        //    allowHeaderFiltering: true
        //},
      
        {
            dataField: "Seq",
            caption: "Display Order",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },

        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }, 
        {
            dataField: "CreatedOn",
            caption: "Create Date",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            visible: false,
            sortOrder:'desc'
        }

    ];
}


//Function_Name - BindTable
//To bind Mst_ItemGroup data from Web Api to Web UI
//Parameter is list of Mst_ItemGroup data
function BindTable(data) {
    Build_ColumnHeader();
    var dt = new Date();
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: data,
        showBorders: true,
        height: GetHeightOfWindow(),
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Billing Category List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
                    column: "ItemGroupName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoItemGroupDetail(data.ItemGroupID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


    //$("#autoExpand").dxCheckBox({
    //    value: true,
    //    text: "Expand All Groups",
    //    onValueChanged: function (data) {
    //        dataGrid.option("grouping.autoExpandAll", data.value);

    //    }
    //});
}

//Function_Name - GoItemGroupDetail
//To redirect ItemGroupDetail  with id
//Parameter is  ItemGrroup id to redirect
function GoItemGroupDetail(id) {

        GotoPage('portal/item_category_detial?id=' + id);

}
//Function_Name - GoItemGroupDetail
//To redirect New ItemGroupDetail  with id
//Parameter is  ItemGrroup id to redirect
function NewItemGroup() {

    GotoPage('portal/item_category_detial');
}

function Refresh() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Load_List();
    }
}
checkedSinglePage();


$('#date_search').click(function () {
    Load_List();
});




//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();

}
function KeyBoardNewEvent() {
    NewItemGroup();

}

//#endregion



