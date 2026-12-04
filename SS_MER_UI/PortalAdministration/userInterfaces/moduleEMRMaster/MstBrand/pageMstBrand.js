$('title').html(get_current_organization_title() + "FDAs");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_brand').addClass('active-link');
AutoScrollToGroupMenu('menu_brand');


$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBrand.asmx/GetAllBrandJSON",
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
        keyExpr: "BrandID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Brand List",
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
            showPageSizeSelector: false,
            visible: true
        },
        paging: {
            pageSize: 50
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        }
        , summary: {
            totalItems: [{
                column: "FDACode",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            ]
        },
        height: 700,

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
        columns: Columns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                GoBrandDetail(data.BrandID);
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

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "BrandCode",
            caption: "FDA Code",
            
            cssClass: 'cls',
           
            
        },
        {
            dataField: "BrandName",
            caption: "FDA Name",
           
            cssClass: 'cls'
        },
        {
            dataField: "Description",
            caption: "Description",

            cssClass: 'cls'
        },
       
    ];
}

checkedSinglePage();
function GoBrandDetail(id) {
    GotoPage('portal/mstBrand_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/mstBrand_detail');
}

function Refresh() {
    Load_List();
}
function KeyBoardRefreshEvent() {
    Load_List();

}
function KeyBoardNewEvent() {
    NewRequest();

}

