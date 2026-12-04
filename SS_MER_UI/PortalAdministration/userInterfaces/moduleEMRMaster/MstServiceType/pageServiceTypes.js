$('title').html(get_current_organization_title() + "ServiceType");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_service_type').addClass('active-link');
AutoScrollToGroupMenu('menu_service_type');

$("#tab-main").tabs();

$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $('#panel_list_background').loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/GetAllServiceTypeJSON",
            data: "{ " +
                "'RequestID':'" + get_current_user_id() + "' " +

                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    if (data.d.indexOf("Error") != -1) {
                        ShowErrorBoxMessage("Oops. " + data.d.toString());
                        $('#panel_list_background').loading('stop');
                    } else {
                        BindTable(data.d);
                        $('#panel_list_background').loading('stop');
                    }
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}


function BindTable(data) {
    var dt = new Date();
    Build_ColumnHeader();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        // height: 700,
        focusedRowEnabled: true,
        keyExpr: "ServiceTypeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Service Type List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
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
        }, summary: {
            totalItems: [{
                column: "ServiceTypeCode",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            ]
        },
        paging: {
            pageSize: 50
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        height: GetHeightOfWindow(),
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

                GoServiceTypeDetail(data.ServiceTypeID);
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
            dataField: "ServiceTypeCode",
            caption: "Service Type Code",
            cssClass: 'cls',
        },
        {
            dataField: "ServiceTypeName",
            caption: "Service Type Name",
            cssClass: 'cls',
            sortIndex: 1,
            sortOrder: "asc"
        }, 
        {
            dataField: "Price",
            caption: "Price",
            cssClass: 'cls',
            dataType: 'number',
            format: '#,##0.##'
        },  
        {
            caption: "Show In Voucher",
            dataField: "IsShowInVoucher",
            datatype: "checkbox",
            allowHeaderFiltering: false,
            width: "8%",
            cssClass: 'cls',
        },
       
    ];
}

checkedSinglePage();
function GoServiceTypeDetail(id) {
    GotoPage('portal/service_type?id=' + id);
}

function NewRequest() {
    GotoPage('portal/service_type');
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


