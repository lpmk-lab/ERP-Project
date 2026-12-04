$('title').html(get_current_organization_title() + "Staffs");
$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_staff').addClass('active-link');


$("#tab-main").tabs();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


var login_company_id = "";
if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
    login_company_id = $.cookie('LoginCompanyID');

}
if (localStorage.getItem('companyID') != null && localStorage.getItem('companyID') != "")
{
    login_company_id = localStorage.getItem('companyID');
}
var user_id = "";
if ($.cookie('userid') != null && $.cookie('userid') != "") {
    user_id = $.cookie('userid');

}

Load_List();


function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Staff.asmx/GetAllStaffJSON",
        data: "{ " +
            "'RequestID':'" + user_id + "' " +
            ",'CompanyID':'" + login_company_id + "' " +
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
        keyExpr: "StaffID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Staff List",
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
                GoStaffDetail(data.StaffID);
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
            dataField: "StaffNo",
            caption: "Staff No",
            cssClass: 'cls'
        },
        {
            dataField: "StaffName",
            caption: "Staff Name",
            cssClass: 'cls',
        },
        {
            dataField: "CompanyName",
            caption: "Company Name",
            cssClass: 'cls'
        },
        {
            dataField: "LoginCode",
            caption: "Login Code",
            cssClass: 'cls',
        },
        {
            dataField: "AdminRoleID",
            caption: "Admin Role",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls',
        }
     


    ];
}

checkedSinglePage();
function GoStaffDetail(id) {
    GotoPage('portal/staff_detail?id=' + id);
}

function NewStaff() {
    GotoPage('portal/staff_detail');
}

function Refresh() {
    Load_List();
}


