$('title').html("Companys");
$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_cmpany').addClass('active-link');
AutoScrollToGroupMenu('menu_cmpany');


$("#tab-main").tabs();

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
$('.user').html($.cookie('staffname'));
$('.usercompany').html($.cookie('companyname'));


var login_company_id = "";
if ($.cookie('LoginCompanyID') != null && $.cookie('LoginCompanyID') != "") {
    login_company_id = $.cookie('LoginCompanyID');

}
else {
    login_company_id = "";
    $.removeCookie('LoginCompanyID', { path: '/' });
}

var user_id = "";
if ($.cookie('userid') != null && $.cookie('userid') != "") {
    user_id = $.cookie('userid');
}

if ($.cookie('staffname') != null && $.cookie('staffname') != "") {
    $('#com_name').css("display", "none");
}
else {
    $.removeCookie('LoginCompanyID', { path: '/' });
    $('#com_name').css("display", "block");
}

Load_List();

function Load_List() {
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/CheckIn/WebServices/WebService_Company.asmx/GetAllCompanyJSON",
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
        keyExpr: "CompanyID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Company List",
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
                GoCompanyDetail(data.CompanyID);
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
            dataField: "CompanyNo",
            caption: "Company No",
            cssClass: 'cls',
        },
        {
            dataField: "CompanyName",
            caption: "Company Name",
            cssClass: 'cls'
        },
        {
            dataField: "CompanyEmail",
            caption: "Company Email",
            cssClass: 'cls',
        },
        {
            dataField: "CompanyStatus",
            caption: "Status",
            cssClass: 'cls'
        },
        {
            dataField: "NotifyEmail",
            caption: "Notify Email",
            cssClass: 'cls',
        },
        {
            dataField: "PhoneNo",
            caption: "Phone No",
            cssClass: 'cls'
        }

       
    ];
}

//checkedSinglePage();
function GoCompanyDetail(id) {
    GotoPage('portal/company_detail?id=' + id);
}

function NewCompany() {
    GotoPage('portal/company_detail');
}

function Refresh() {
    Load_List();
}

function KeyBoardRefreshEvent() {
    Load_List();
}

function KeyBoardNewEvent() {
    NewCompany();
}
