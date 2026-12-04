$('title').html(get_current_organization_title() + "Currency Exchange List");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');

$('#menu_currency').addClass('active-link');
AutoScrollToGroupMenu('menu_currency');


$("#tab-main").tabs();





$('#tb_search_text').keyup(function (e) {
    Load_List();
});

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_List();


function Load_List() {
    DoLog("<-Load  List   : Start ");
    $('#panel_list_background').loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/GetAllCurrencyExchangeJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +

            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                reburebuild__currency_table(data.d);
                $('#panel_list_background').loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Load  List   : End ");
}



var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            dataField: "CurrencyExchangeName",
            caption: "Currency Exchange Name",

            cssClass: 'cls',
            validationRules: [{ type: "required" }]
            //formItem: {
            //    colSpan: 2,

            //},
        }, {
            dataField: "CurrencyExchangeCode",
            caption: "Currency Exchange Code",

            cssClass: 'cls',
            validationRules: [{ type: "required" }]
            //formItem: {
            //    colSpan: 2,

            //},
        },
        {
            dataField: "CurrencyExchangeRate",
            caption: "Currency Exchange Rate",
            format: 'decimal',
            dataType: "number",
            allowHeaderFiltering: false,
            
            //width: 90,
            //visible: false

        }
       

    ];
}

checkedSinglePage();
//function GoBrandDetail(id) {
//    GotoPage('portal/mstBrand_detail?id=' + id);
//}

//function NewRequest() {
//    GotoPage('portal/mstBrand_detail');
//}

//function Refresh() {
//    Load_List();
//}
//function KeyBoardRefreshEvent() {
//    Load_List();

//}
//function KeyBoardNewEvent() {
//    NewRequest();

//}
function reburebuild__currency_table(data) {

    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    //$(".barcodeCount").text(result.length);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "CurrencyExchangeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Currency Exchange Group  List",
            allowExportSelectedData: false,

        },
        height: 700,
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: true,
            showNavigationButtons: true,
            showPageSizeSelector: false,
            visible: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: true
        },
        groupPanel: {
            visible: false
        },
        columns: Columns,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false
            ,
            allowDeleting: true,
            confirmDelete: true,
        }, summary: {
            totalItems: [{
                column: "CurrencyExchangeName",
                summaryType: "count",

            },
            ]
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {

            editRowKey = e.key;
        }
        , onRowInserting: function (e) {

            Save_Currency('', e.data["CurrencyExchangeName"], e.data["CurrencyExchangeCode"], e.data["CurrencyExchangeRate"]);


        }
        , onRowUpdating: function (e) {

            var _CurrencyExchangeName = e.oldData["CurrencyExchangeName"]; if (e.newData["CurrencyExchangeName"] != null) _CurrencyExchangeName = e.newData["CurrencyExchangeName"];
            var _CurrencyExchangeCode = e.oldData["CurrencyExchangeCode"]; if (e.newData["CurrencyExchangeCode"] != null) _CurrencyExchangeCode = e.newData["CurrencyExchangeCode"];
            var _CurrencyExchangeRate = e.oldData["CurrencyExchangeRate"]; if (e.newData["CurrencyExchangeRate"] != null) _CurrencyExchangeRate = e.newData["CurrencyExchangeRate"];
            Save_Currency(e.oldData["CurrencyExchangeID"], _CurrencyExchangeName, _CurrencyExchangeCode, _CurrencyExchangeRate);
        },
        onRowRemoved: function (e) {
            DeleteCurrency(e.data.CurrencyExchangeID);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];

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
function Save_Currency(cur_group_id, cur_name, cur_code, cur_rate) {
    DoLog("<Save Special group   : Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/SaveCurrency",
        data: "{ " +
            "'currency_id':'" + cur_group_id + "' " +
            ",'currency_code':'" + cur_code + "' " +
            ",'currency_name':'" + cur_name + "' " +
            ",'currency_rate':'" + cur_rate + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                Load_List();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                $("#panel_list_background2").loading('stop');
                Load_List();
            
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<Save Special group   : End ");
}
function DeleteCurrency(cur_id) {
    DoLog("< Delete Special group   : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_CurrencyExchange.asmx/DeleteCurrency",
        data: "{ " +
            "'currency_id':'" + cur_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //GetItem($("#tb_id").val());


                $("#panel_list_background2").loading('stop');
                Load_List();

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

    DoLog("< Delete Special group   : End ");
}
function AddCurrency() {
    var detailGrid = $("#gridContainer").dxDataGrid("instance");
    detailGrid.addRow();
}