//START:: Search Branch Panel
var tb_branch_search_text;
function lookup_branch() {
    $("#lookup_branch").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Branch",
        onEnterKey: function (data) {
            //$("#tb_payment").dxNumberBox('instance').focus();

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_branch_id").val(data.selectedItem.BranchID);
                $("input[id=hf_branch_id]").parsley().reset();
            }
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                //text: "Search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    seach_branch();
                }
            }
        },
        {
            name: "Add",
            location: "after",
            options: {
                icon: "add",
                //text: "Search",
                stylingMode: "text",
                width: 40,
                elementAttr: {
                    class: "Search"
                },
                onClick: function (e) {
                    search_branch_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
function Setup_Branch_PopUp() {
    tb_branch_search_text = $("#tb_branch_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Branch",
        onEnterKey: function (data) {
            Load_search_branch_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_branch_search = $("#popup_branch_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Branch",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Branch_SearchList("[]");
                Load_search_branch_List();
                tb_branch_search_text.option('value', '');
                tb_branch_search_text.focus();
            }
        });
}
var current_search_branch_text_control = '';
function seach_branch() {
    current_search_branch_text_control = "lookup_branch";//Search engine change
    var popup_branch_search = $("#popup_branch_search").dxPopup("instance");

    popup_branch_search.show();
}
//Clear Value
function search_branch_clear_value() {
    if (current_search_branch_text_control == "lookup_branch") {
        $("#hf_branch_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_branch').dxAutocomplete("instance").option('value', "");
        BindTable_Branch_SearchList("[]");
    }
    var popup_branch_search = $("#popup_branch_search").dxPopup("instance");
    popup_branch_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_branch_List() {
    DoLog("<-- Search Branch :: Start");
    $("#panel_list_background6").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        //position: { of: "#employee" },
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
            //setTimeout(function () {
            //    loadPanel.hide();
            //}, 3000);
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background6").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBranch.asmx/GetAllBranchBySearchText",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_branch_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Branch_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background6").dxLoadPanel("hide");
            DoLog("--> Search Branch :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_Branch_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstBranch.asmx/GetAllBranchAutoCompleteJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_branch").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'BranchName'
                });
                $("#hf_branch_id").val("");
                $('#lookup_branch').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

var ColumnBranch = [];
function Build_ColumnHeader_Branch_search() {
    ColumnBranch = [
        {
            dataField: "BranchName",
            caption: "Branch Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "BranchNo",
            caption: "Branch No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        //{
        //    dataField: "BranchType",
        //    caption: "Branch Type ",
        //    allowHeaderFiltering: true,
        //    cssClass: 'cls'
        //},
        //{
        //    dataField: "Status",
        //    caption: "Status",
        //    allowHeaderFiltering: true,
        //    cssClass: 'cls'
        //}
    ];
}
var Branch_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Branch_SearchList(data) {
    Build_ColumnHeader_Branch_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_BranchSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "BranchID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Branch List",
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
                column: "BranchName",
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

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        editing: {
            mode: 'row'
        },
        columns: ColumnBranch,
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
                var popup_branch_search = $("#popup_branch_search").dxPopup("instance");
                popup_branch_search.hide();
                //GoPatientDetail(data.PatientID);

                if (current_search_branch_text_control == "lookup_branch") {

                    $("#hf_branch_id").val(data.BranchID);

                    $('#lookup_branch').dxAutocomplete("instance").option('value', data.BranchName);
                    //$("#tb_payment").dxNumberBox('instance').focus();

                }
                $("input[id=hf_branch_id]").parsley().reset();
                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance");

}
function search_branch_new() {
    GotoPageNewTab("portal/mst_brands");
    tb_branch_search_text.focus();
}

//END:: Search Branch Panel