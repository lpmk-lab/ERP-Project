$('title').html(get_current_organization_title() + "Daily Report");
$('#menu_distribution_data').addClass('active-sub');
$('#menu_distribution_data_group').addClass('in');
$('#menu_sale_report_bysaleMan').addClass('active-link');
AutoScrollToGroupMenu('menu_sale_report_bysaleMan');

var $saleManTxtBox = $("#lookup_saleman");
var $saleManPopUp = $("#popup_sale_man_search");
var $searchsaleManTxtBox = $("#tb_item_sale_man_search");
var $saleManID = $("#hf_saleman_id");
var $saleManDataGrid = $("#gridContainer_saleManSearch");
var $saleManPanel = $("#panel_list_background");
var $loadsaleMan_btn = $('#loadsaleManList_btn');
var $requestNewSaleMan_btn = $('#requestNewSaleMan_btn');
var $clearSelectedSaleManName_btn = $('#clearSelectedSaleManName_btn');
delcDxForSaleMan();
//loadSaleManList();
lookup_saleman();
Load_AutoComplete_Sale_Man_List();
$("#tb_search_from_date").val(moment(new Date()).format('YYYY/MM/DD'));
$('#tb_search_from_date').periodpicker({
    norange: true,
    cells: [1, 1],
    okButton: true,
    hideOnBlur: true,
    hideAfterSelect: false,
});

$("#tb_search_to_date").val(moment(new Date()).format('YYYY/MM/DD'));
$('#tb_search_to_date').periodpicker({
    norange: true,
    cells: [1, 1],
    okButton: true,
    hideOnBlur: true,
    hideAfterSelect: false,
});

function do_get_data() {

    var last_search =
        $('#tb_search_from_date').val() + "~" +  //0
        $saleManID.val() + "~" + //1

        $('#tb_search_to_date').val() + "~" +  //2
        get_current_user_org_id();//3

    $.cookie('report_daily', last_search, { expires: 1, path: '/' });

    $('#hf_selected_id').val(
        $('#tb_search_from_date').val() + '~' + $saleManID.val() + '~' + $('#tb_search_to_date').val() + '~' + get_current_user_org_id()
    );

}

restore_search();
function restore_search() {

    if ($.cookie('report_daily') != '' && $.cookie('report_daily') != undefined) {
        var search_values = $.cookie('report_daily').split('~');

        $('#tb_search_from_date').val(search_values[0]);
        $('#tb_search_from_date').periodpicker('change');

        $('#tb_search_to_date').val(search_values[2]);
        $('#tb_search_to_date').periodpicker('change');

        $saleManID.val(search_values[1]);
        //$('#lookup_saleman').dxAutocomplete("instance").option('value', $saleManID.val());


        $('#panel_list_background').loading('stop');
    }



}
//#region sale man
/* Declaration dev express functions for sale man*/
function lookup_saleman() {
    $("#lookup_saleman").dxAutocomplete({
        showClearButton: true,
        //placeholder: "Search the sale man",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_saleman_id").val(data.selectedItem.OperatorID);
                $('#lookup_saleman').dxAutocomplete("instance").option('value', data.selectedItem.OperatorName);
            }
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 27,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    searchSaleMan();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    requestNewSaleMan();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}

function Load_AutoComplete_Sale_Man_List() {

    DoLog("<-- Load_AutoComplete_Sale_Man_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperatorDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_saleman").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'OperatorName'
                });

                //$('#lookup_saleman').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Sale_Man_List : End");
}

function delcDxForSaleMan() {

    SaleMan_DXTxtBox = $saleManTxtBox.dxTextBox({
        showClearButton: true,
        //placeholder: "Search the sale man",
        onEnterKey: function (data) {
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    SaleMan_DXPopup = $saleManPopUp.dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the sale man",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                $('.dx-texteditor-input').focus();
            }
        }).dxPopup("instance");

    SearchSaleMan_DXTxtBox = $searchsaleManTxtBox.dxTextBox({
        showClearButton: true,
        placeholder: "Type Sale Man.",
        onEnterKey: function (data) {
            searchSaleMan();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    var saleManDataColumns = [
        {
            dataField: "OperatorCode",
            caption: "Operator Code",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "OperatorType",
            caption: "Operator Type",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "OperatorName",
            caption: "Operator Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "Status",
            caption: "Status",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];

    SaleMan_DXDataGrid = $saleManDataGrid.dxDataGrid({
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "OperatorID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Sale Man List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 520,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        pager: {
            allowedPageSizes: [20, 30, 40, 50],
            showInfo: false,
            showNavigationButtons: true,
            showPageSizeSelector: true,
            visible: false
        },
        paging: {
            pageSize: 200
        },
        summary: {
            totalItems: [{
                column: "OperatorName",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            }]
        },
        grouping: {
            autoExpandAll: false,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift(
                {
                    location: "before",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        text: "New",
                        type: "normal",
                        hoverStateEnabled: false,
                        template: function () {
                            return '<button type="button" class="btn btn-info btn-block btnAvsearch">New <i class="ion-plus"></i></button>';
                        },
                        onClick: function () {
                            requestNewSaleMan();
                        }
                    }
                },
                {
                    location: "before",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        text: "New",
                        type: "normal",
                        hoverStateEnabled: false,
                        template: function () {
                            return '<button type="button" class="btn btn-danger btn-block btnAvsearch">Clear <i class="ion-close"></i></button>';
                        },
                        onClick: function () {
                            clearSelectedSaleManName();
                        }
                    }
                },
                {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        stylingMode: "text",
                        type: "normal",
                        icon: "refresh",
                        hoverStateEnabled: false,
                        onClick: function () {
                            loadSaleManList();
                        }
                    }
                });
        },
        searchPanel: {
            visible: true,
            placeholder: "Search Sale Man"
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: saleManDataColumns,
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
            if (data) {
                SaleMan_DXPopup.hide();
                if (CurrentSearchPopupControl == "lookup_saleman") {
                    $saleManID.val(data.OperatorID);
                    SaleMan_DXTxtBox.option('value', data.OperatorName);

                }
                SaleMan_DXDataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

    $loadsaleMan_btn.on('click', loadSaleManList);
    $requestNewSaleMan_btn.on('click', requestNewSaleMan);
    $clearSelectedSaleManName_btn.on('click', clearSelectedSaleManName);

}

/* Generic List by search text in sale man popup form */
function loadSaleManList() {
    DoLog("<-- Search Sale Man  :: Start");
    $saleManPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperatorFormJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + SearchSaleMan_DXTxtBox.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $saleManPanel.loading('stop');
            if (data.d != null) {
                SaleMan_DXDataGrid.option('dataSource', JSON.parse(data.d));
            }
            DoLog("<-- Search Sale Man  :: End");
        },
        error: function (xhr, msg) {
            $saleManPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

/* Search sale man */
function searchSaleMan() {
    CurrentSearchPopupControl = "lookup_saleman"; //Search engine change
    SaleMan_DXPopup.show();
}

/* Clear value for selected sale man */
function clearSelectedSaleManName() {
    if (CurrentSearchPopupControl === "lookup_saleman") {
        $saleManID.val("");
        SaleMan_DXTxtBox.option('value', "");
    }
    SaleMan_DXPopup.hide();
}

/* Request new sale man */
function requestNewSaleMan() {
    GotoPageNewTab("portal/operator_detail");
}

var sale_man_id = "";
function Load_Sale_Man_List() {
    $("#div_sale_man_control_popup").dxPopover({
        target: "#lbl_sale_man",
        showEvent: "dxclick",
        position: "top",
        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperatorDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_saleman").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'OperatorID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.OperatorName;
                    },
                    placeholder: "Choose Created by Name",
                    onValueChanged: function (e) {
                        sale_man_id = $("#lookup_saleman").dxLookup("instance").option('value');
                        $('#hf_saleman_id').val(sale_man_id);
                        $('#hf_saleman_id').hide();
                    }
                });
                if ($("#hf_saleman_id").val() != null || $("#hf_saleman_id").val() != "") {
                    $("#lookup_saleman").dxLookup('instance').option('value', $("#hf_saleman_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
//#endregion
