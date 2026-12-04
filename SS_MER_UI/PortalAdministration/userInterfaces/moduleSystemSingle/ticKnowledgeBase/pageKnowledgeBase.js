$('title').html(get_current_organization_title() + "KnowledgeBase");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_knowledge').addClass('active-link');


$("#tab-main").tabs();

var user_Control = [];
user_Control = JSON.parse(localStorage.getItem('UserControl'));
if (user_Control != null) {
    if (user_Control.AllowCreate) {
        $(".usercontrol_create").css("display", "block");
    }
    if (user_Control.AllowDelete) {
        $(".usercontrol_delete").css("display", "block");
    }
};

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}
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
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_KnowledgeBase.asmx/GetAllKnowledgeBaseJSON",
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
        keyExpr: "KnowledgeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Knowledge List",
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
                GoKnowledgeBaseDetail(data.RequestID);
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
            dataField: "KnowledgeNo",
            caption: "Knowledge No",
            cssClass: 'cls',
        },
        {
            dataField: "GroupName",
            caption: "Group Name",
            cssClass: 'cls',
        },
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls',
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
        },
        {
            dataField: "PreparedByName",
            caption: "Prepared By",
            cssClass: 'cls',
        },
        {
            dataField: "PreparedOn",
            caption: "Prepared On",
            dataType: "date",
            format: 'dd-MM-yyyy',
            cssClass: 'cls',
        },
        {
            dataField: "ApprovedByName",
            caption: "Approved By",
            cssClass: 'cls',
        },
        {
            dataField: "ApprovedOn",
            caption: "ApprovedOn",
            dataType: "date",
            format: 'dd-MM-yyyy',
            cssClass: 'cls',

        },
        {
            dataField: "SearchKeywords",
            caption: "Search Keywords",
            cssClass: 'cls',
        },
        {
            dataField: "Remark",
            caption: "Remark",
            cssClass: 'cls',
        }
    ];
}

checkedSinglePage();

function GoKnowledgeBaseDetail(id) {

    window.open('knowledge_detail?id=' + id, '_blank');

}

function NewRequest() {
    //window.open('Portal/barcodegenerators?id=', '_blank');
    GotoPage('portal/knowledge_detail', '_blank');
}

function Refresh() {
    Load_List();
}