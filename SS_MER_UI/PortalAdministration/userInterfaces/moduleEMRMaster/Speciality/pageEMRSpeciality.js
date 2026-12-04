$('title').html(get_current_organization_title() + "Speciality List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_speciality').addClass('active-link');
AutoScrollToGroupMenu('menu_speciality');



$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    DoLog("<-Load Speciality   : Start ");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/GetAllSpecialityJSON",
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
    DoLog("<-Load Speciality   : End ");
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
        keyExpr: "SpecialityID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Speciality List",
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
                GoSpecialityDetail(data.SpecialityID);
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");


  
   
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "SpecialityTitle",
            caption: "Speciality Title",

            cssClass: 'cls',


        }, {
            dataField: "SpecialityGroupName",
            caption: "Speciality Group",
            groupIndex: 0,
            cssClass: 'cls',
           


        },
        {
            dataField: "ShowSeq",
            caption: "Sequence",
          
            cssClass: 'cls',
            allowHeaderFiltering: false,
            allowSorting: false,
            width: 90,
            visible: false
        },{
            dataField: "Status",
            caption: "Status",
            width: 90,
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
function GoSpecialityDetail(id) {
    GotoPage('portal/speciality_detail?id=' + id);
}

function NewRequest() {
    GotoPage('portal/speciality_detail');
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

