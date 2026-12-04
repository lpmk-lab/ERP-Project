$('title').html(get_current_organization_title() + "KnowledgeBase Groups");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_knowledge_group').addClass('active-link');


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
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBaseGroup.asmx/GetAllKnowledgeBaseGroupJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            //",'from_date':'" + form_date + "' " +
            //",'to_date':'" + to_date + "' " +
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
        keyExpr: "KnowledgeGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Knowledge Group List",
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

        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: true
        },
        paging: {
            pageSize: 20
        },
        columnChooser: {
            enabled: true,
            mode: "select"
        },

        height: 600,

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
                GoKnowledgeBaseGroupDetail(data.KnowledgeGroupID);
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
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "GroupName",
            caption: "Group Name",
            cssClass: 'cls',
        },
        {
            dataField: "GroupCode",
            caption: "Group Code",
            cssClass: 'cls',
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
        },

        //{
        //    dataField: "ReportInformation",
        //    caption: "Report Information",
        //    cssClass: 'cls',
        //},
        //{
        //    dataField: "Remark",
        //    caption: "Remark",
        //    cssClass: 'cls',
        //},
    ];
}

checkedSinglePage();

function GoKnowledgeBaseGroupDetail(id) {

    window.open('knowledge_group_detail?id=' + id, '_blank');

}

function NewRequest() {
    //window.open('Portal/barcodegenerators?id=', '_blank');
    GotoPage('portal/knowledge_group_detail', '_blank');
}


function Refresh() {
    Load_List();
}


