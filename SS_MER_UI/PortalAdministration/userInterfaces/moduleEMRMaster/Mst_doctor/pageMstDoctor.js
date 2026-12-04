$('title').html(get_current_organization_title() + "Service Person");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_doctor').addClass('active-link');
AutoScrollToGroupMenu('menu_doctor');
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/GetAllDoctorJSON",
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
        keyExpr: "DoctorID",
        selection: {
            mode: "single"
        }
        , summary: {
            totalItems: [{
                column: "DoctorNo",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            ]
        },
        "export": {
            enabled: true,
            fileName: "Service  Person List",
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
                GoDoctorDetail(data.DoctorID);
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
            dataField: "DoctorNo",
            caption: "Service Person No",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "Service Person Name",
            cssClass: 'cls',
            sortIndex: 1,
            sortOrder: "asc"
        }, 
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },
      
        {
            dataField: "ContactInfo",
            caption: "Contact Info",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },
       
    ];
}

checkedSinglePage();
function GoDoctorDetail(id) {
    GotoPage('portal/service_person?id=' + id);
}

function NewRequest() {
    GotoPage('portal/service_person');
}

function Refresh() {
    Load_List();
}


//#region keyboard shortcut


function KeyBoardRefreshEvent() {
    Load_List();

}
function KeyBoardNewEvent() {
    NewRequest();

}

//#endregion





