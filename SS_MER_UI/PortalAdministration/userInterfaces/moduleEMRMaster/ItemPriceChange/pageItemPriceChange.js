$('title').html(get_current_organization_title() + "Price Change");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_item_price_change').addClass('active-link');
AutoScrollToGroupMenu('menu_item_price_change');

$("#tab-main").tabs();

//$('#tb_search_text').keyup(function (e) {
//    Load_List();
//});
var selectedFormulaType = "amount"; // default
var selectedFormulaSign = "+";
$('#formula_sign').on('change', function () {
    selectedFormulaSign = $(this).val();
});
$('input[name="value_type"]').on('change', function () {
    selectedFormulaType = $(this).val();
    $('#tb_formula_amount').val("");
    $('#formula_sign').val("+").trigger('change');

    if (selectedFormulaType === "percentage") {
        $('#percentage_suffix').show();
    } else {
        $('#percentage_suffix').hide();
    }


    Load_List();
});
$('#tb_formula_amount').on('input', function () {
    if (selectedFormulaType === 'percentage') {
        let val = parseFloat($(this).val());
        if (val > 100) {
            $(this).val(100);
        }
    }
});
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
var isSaveEvtDisable = true;
//#region Load List

function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
        Save_PriceChange("Save");
}

//#region location List
var selected_item_id = "";
Load_location_List();

//$("#hf_itemgroup_id").val("26553e2b-34a2-4afc-b2ae-c3a86162d962");

function Load_location_List() {
    DoLog("<-- Load_location_List :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetGenericJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                let defaultId = (result.length > 0) ? result[0].GenericID : null;
                $("#lookup_itemgroup").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'GenericID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.GenericName;
                    },
                    placeholder: "Show All Item Group",
                    calculateSortValue(data) {
                        var value = this.calculateCellValue(data);
                        return this.lookup.calculateCellValue(value);
                    },
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemgroup_id").val("");
                            selected_item_id = "";
                            Load_List();
                        }
                        else {
                            selected_item_id = $("#lookup_itemgroup").dxLookup("instance").option('value');
                            $('#hf_itemgroup_id').val(selected_item_id);
                            $('#hf_itemgroup_id').hide();
                            Load_List();
                            
                        }
                    }
                });
                //if ($("#hf_itemgroup_id").val() != null || $("#hf_itemgroup_id").val() != "") {
                //    $("#lookup_itemgroup").dxLookup('instance').option('value', $("#hf_itemgroup_id").val());
               
                //}
                if (!$("#hf_itemgroup_id").val()) {
                    $("#lookup_itemgroup").dxLookup('instance').option('value', defaultId);
                    $('#hf_itemgroup_id').val(defaultId).hide();
                    selected_item_id = defaultId;
                } else {
                    $("#lookup_itemgroup").dxLookup('instance').option('value', $("#hf_itemgroup_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_location_List :: End ");
}




function Load_List() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("--> load Item List :: Start ");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemForItemPrice",
            data: JSON.stringify({
                RequestID: get_current_user_id(),
                itemgroup_id: selected_item_id,
                formula_type: selectedFormulaType
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {
                    //delcDxAndEventsForItem();
                    //Items_DXDataGrid.option('dataSource', data.d);
                    reburebuild__item_table(data.d);
                }
                else {
                    ShowErrorBoxMessage("Oops. " + "Error : You don't have permission to view this record.");
                }
                $("#panel_list_background").loading('stop');
                DoLog("--> load Item List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}
var Columns = [];

function Build_ColumnHeader() {
    var selectedFormulaType = document.querySelector('input[name="value_type"]:checked').value;

    Columns = [
        {
            dataField: "ItemNo",
            caption: "Product Code",
            cssClass: 'cls',
            allowEditing: false,
            width: 120
        },
        {
            dataField: "ItemName",
            caption: "Product Name",
            cssClass: 'cls',
            allowEditing: false,
        },
        {
            dataField: "UomLabel",
            caption: "Unit",
            cssClass: 'cls',
            allowEditing: false,
            width: 120
        },
        {
            dataField: "OldPrice",
            caption: "Old Price",
            format: 'decimal fixedPoint',
            cssClass: 'cls',
            allowEditing: false,
        },
        //{
        //    dataField: "PriceChangeFormula",
        //    caption: selectedFormulaType === "amount" ? "Amount" : "Percentage(%)",
        //    cssClass: 'cls',
        //    alignment: "right", // Align input area left
        //    //headerCellTemplate: function (container) {
        //    //    container.style.textAlign = "right";
        //    //    container.innerText = selectedFormulaType === "amount" ? "Amount" : "Percentage(%)";
        //    //}
        //    editorOptions: {
        //        showClearButton: false,
        //        step: 0.01,
        //        format: "#,##0.##",
        //        min: 0
        //    },
        //    validationRules: [
        //        {
        //            type: "custom",
        //            validationCallback: function (e) {
        //                const selectedType = document.querySelector('input[name="value_type"]:checked').value;
        //                if (selectedType === "percentage" && e.value > 100) {
        //                    return false;
        //                }
        //                return true;
        //            },
        //            message: "Percentage cannot exceed 100"
        //        }
        //    ],
        //    cellTemplate: function (container, options) {
        //        const value = options.data.PriceChangeFormula;
        //        const type = options.data.PriceChangeFormulaType;
        //        const sign = options.data.PriceChangeSign;

        //        if (value == null || value === "") {
        //            container.text("");
        //            return;
        //        }

        //        let display = value;
        //        if (type === "amount") {
        //            display = (sign ? "+" : "-") + " (" + value + ")";
        //        } else if (type === "percentage") {
        //            display = (sign ? "+" : "-") + " " + value + "%";
        //        }
        //        container.text(display);
        //    }
        //},
        {
            dataField: "FormulaAmount",
            caption:"Amount",
            cssClass: 'cls',
            format: 'decimal fixedPoint',
            alignment: "right", // Align input area left
            editorOptions: {
                showClearButton: false,
                step: 0.01,
                format: "#,##0.##",
                min: 0
            },
            cellTemplate: function (container, options) {
                const value = options.data.FormulaAmount;
                const sign = options.data.PriceChangeSign;

                if (value == null || value === "") {
                    container.text("");
                    return;
                }

                const formattedValue = new Intl.NumberFormat('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }).format(value);

                const display = (sign ? "+" : "-") + " " + formattedValue;

                container.text(display);
            }
        },
        {
            dataField: "FormulaPercentage",
            caption: "Percentage(%)",
            cssClass: 'cls',
            alignment: "right", // Align input area left

            editorOptions: {
                showClearButton: false,
                step: 0.01,
                format: "#,##0.##",
                min: 0
            },
            validationRules: [
                {
                    type: "custom",
                    validationCallback: function (e) {
                        if (e.value > 100) {
                            return false;
                        }
                        return true;
                    },
                    message: "Percentage cannot exceed 100"
                }
            ],
            cellTemplate: function (container, options) {
                const value = options.data.FormulaPercentage;
                const sign = options.data.PriceChangeSign;

                if (value == null || value === "") {
                    container.text("");
                    return;
                }

                let display = value;
                    display = (sign ? "+" : "-") + " " + value + "%";
                container.text(display);
            }
        },
        {
            dataField: "Price",
            caption: "New Price",
            format: 'decimal fixedPoint',
            cssClass: 'cls',

        }
    ];
}

var selectedItemIds = [];

checkedSinglePage();
function reburebuild__item_table(data) {
    var dt = new Date();
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
         result = JSON.parse(data);
    }
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ItemPriceID",
        selection: {
            mode: "multiple",
            showCheckBoxesMode: "always"
        },
        "export": {
            enabled: true,
            fileName: "Item Price Change  List " + dt.getDate().toString() + "/" + (dt.getMonth() + 1).toString() + "/" + dt.getFullYear().toString(),
            allowExportSelectedData: false

        },
      
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 10
        },
        pager: {
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true,
            visible: false
        },
        scrolling: {
            mode: "virtual"
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,
        showRowLines: true,

        searchPanel: {
            visible: true
        },
        height: GetHeightOfWindow(),
        groupPanel: {
            visible: false
        },
        columns: Columns,
        editing: {
            mode: 'row',
            useIcons: true,
            allowUpdating: true,
            allowDeleting: false,
            allowAdding: false,
        }, summary: {
            totalItems: [{
                column: "ItemNo",
                summaryType: "count",
                valueFormat: " #,###,##0",
                displayFormat: " {0} Records"
            },
            ]
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {

            editRowKey = e.key;
        },
         onRowInserting: function (e) {
             var _PriceChangeFormula = e.oldData["PriceChangeFormula"]; if (e.newData["PriceChangeFormula"] != null) _PriceChangeFormula = e.newData["PriceChangeFormula"];
             var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
             var _FormulaAmount = e.oldData["FormulaAmount"]; if (e.newData["FormulaAmount"] != null) _FormulaAmount = e.newData["FormulaAmount"];
             var _FormulaPercentage = e.oldData["FormulaPercentage"]; if (e.newData["FormulaPercentage"] != null) _FormulaPercentage = e.newData["FormulaPercentage"];
             Save_PriceChange(e.oldData["ItemPriceID"], selectedFormulaType, _FormulaAmount, _FormulaPercentage, _Price, selectedFormulaSign);
        }
        , onRowUpdating: function (e) {
            var _PriceChangeFormula = e.oldData["PriceChangeFormula"]; if (e.newData["PriceChangeFormula"] != null) _PriceChangeFormula = e.newData["PriceChangeFormula"];
            var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            var _FormulaAmount = e.oldData["FormulaAmount"]; if (e.newData["FormulaAmount"] != null) _FormulaAmount = e.newData["FormulaAmount"];
            var _FormulaPercentage = e.oldData["FormulaPercentage"]; if (e.newData["FormulaPercentage"] != null) _FormulaPercentage = e.newData["FormulaPercentage"];
            Save_PriceChange(e.oldData["ItemPriceID"], selectedFormulaType, _FormulaAmount, _FormulaPercentage,_Price, selectedFormulaSign);
        },
        onEditorPreparing: function (e) {
            if (e.parentType === "dataRow") {
                const rowIndex = e.row.rowIndex;
                const grid = e.component;

                if (e.dataField === "FormulaPercentage") {
                    e.editorOptions.onValueChanged = function (args) {
                        let percentage = parseFloat(args.value) || 0;
                        let basePrice = parseFloat(grid.cellValue(rowIndex, "Price")) || 0;

                        let amount = (percentage / 100) * basePrice;
                        let newPrice = selectedFormulaSign === "+"
                            ? basePrice + amount
                            : basePrice - amount;

                        grid.cellValue(rowIndex, "FormulaAmount", amount.toFixed(2));
                        grid.cellValue(rowIndex, "Price", newPrice.toFixed(2));
                        grid.cellValue(rowIndex, "FormulaPercentage", percentage.toFixed(2));
                    };
                }

                if (e.dataField === "FormulaAmount") {
                    e.editorOptions.onValueChanged = function (args) {
                        let amount = parseFloat(args.value) || 0;
                        let basePrice = parseFloat(grid.cellValue(rowIndex, "Price")) || 0;

                        let percentage = basePrice !== 0 ? (amount / basePrice) * 100 : 0;
                        let newPrice = selectedFormulaSign === "+"
                            ? basePrice + amount
                            : basePrice - amount;

                        grid.cellValue(rowIndex, "FormulaPercentage", percentage.toFixed(2));
                        grid.cellValue(rowIndex, "Price", newPrice.toFixed(2));
                        grid.cellValue(rowIndex, "FormulaAmount", amount.toFixed(2));
                    };
                }
                if (e.dataField === "Price") {
                    e.editorOptions.onValueChanged = function (args) {
                        let newPrice = parseFloat(args.value) || 0;
                        let basePrice = parseFloat(grid.cellValue(rowIndex, "Price")) || 0;

                        let amount = Math.abs(newPrice - basePrice);
                        let percentage = basePrice !== 0 ? Math.abs((amount / basePrice) * 100) : 0;
                        if (newPrice > basePrice) {
                            selectedFormulaSign = '+';
                        }
                        if (newPrice < basePrice) {
                            selectedFormulaSign = '-';
                        }
                        grid.cellValue(rowIndex, "FormulaAmount", amount.toFixed(2));
                        grid.cellValue(rowIndex, "FormulaPercentage", percentage.toFixed(2));
                        grid.cellValue(rowIndex, "Price", newPrice.toFixed(2));
                    };
                }


            }
        },





        //onRowUpdating: function (e) {
        //    var _PriceChangeFormula = e.oldData["PriceChangeFormula"];
        //    if (e.newData["PriceChangeFormula"] != null) _PriceChangeFormula = e.newData["PriceChangeFormula"];

        //    Save_PriceChange(e.key, selectedFormulaType, _PriceChangeFormula, selectedFormulaSign);
        //},
        //onRowInserting: function (e) {
        //    var _PriceChangeFormula = e.oldData["PriceChangeFormula"];
        //    if (e.newData["PriceChangeFormula"] != null) _PriceChangeFormula = e.newData["PriceChangeFormula"];

         
        //    Save_PriceChange(e.key, selectedFormulaType, _PriceChangeFormula, selectedFormulaSign);
        //},
        onSelectionChanged: function (selectedItems) {
            selectedItemIds = selectedItems.selectedRowsData.map(item => item.ItemPriceID);

            if (selectedItems.selectedRowsData.length > 0) {
                var data = selectedItems.selectedRowsData[0];
            
            }
        },


        onRowRemoved: function (e) {
           // DeleteRecordConfirmation(e.data.GenericID);

        },

    }).dxDataGrid("instance");
}
//#endregion

//#region Save Generic
function Save_PriceChange(item_id, formula_type, formula_amount, formula_percentage,new_price,formula_sign) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<Save_PriceChange  : Start ");

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/Save_PriceChange",
            data: "{ " +
                "'item_id':'" + item_id + "' " +
                ",'formula_type':'" + formula_type + "' " +
                ",'formula_amount':'" + formula_amount + "' " +
                ",'formula_percentage':'" + formula_percentage + "' " +
                ",'new_price':'" + new_price + "' " +
                ",'formula_sign':'" + formula_sign + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    Load_List();
                    ResetApplyValues();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    Load_List();
           
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<Save_PriceChange   : End ");

    }
}
function ShowConfirmationForApply(Message, ContinueFunction, Paramenter1) {
    $('#confirmation_messages').html(Message);
    $('#div_confirmations').modal('show');

    $('#btn_confirmation_yess').off("click").on("click", function () {
        if (Paramenter1 == null || Paramenter1 == undefined)
            window[ContinueFunction]();
        else
            window[ContinueFunction](Paramenter1);
        $('#div_confirmations').modal('hide');
    });
}

function ConfirmApplyChanges() {

    var formula_amount = $("#tb_formula_amount").val();
    var confirmationMessage = "";
    if (selectedFormulaType === "percentage") {
        if (selectedFormulaSign === "+") {
            confirmationMessage = "Are you going to increase " + formula_amount + "% for selected items?";
        } else if (selectedFormulaSign === "-") {
            confirmationMessage = "Are you going to decrease " + formula_amount + "% for selected items?";
        }
    } else if (selectedFormulaType === "amount") {
        if (selectedFormulaSign === "+") {
            confirmationMessage = "Are you going to increase an amount of " + formula_amount + " for selected items?";
        } else if (selectedFormulaSign === "-") {
            confirmationMessage = "Are you going to decrease an amount of " + formula_amount + " for selected items?";
        }
    }
    if (!selectedItemIds || selectedItemIds.length === 0) {
        ShowErrorBoxMessage("Please Select Items.");
        return;
    }
    if (!formula_amount || isNaN(formula_amount)) {
        ShowErrorBoxMessage("Pleae Fill Formula.");
        return;
    }

    if (!selectedFormulaType || !selectedFormulaType) {
        ShowErrorBoxMessage("Formula type or sign not defined.");
        return;
    }
    ShowConfirmationForApply(confirmationMessage, "ApplyChanges");
}

function ApplyChanges() {
    DoLog("Apply Changes  : Start ");
    $('#btnApplyPriceChange').prop('disabled', true); 
    $('#refresh_btn').prop('disabled', true);
    var formula_amount = $("#tb_formula_amount").val();
   
    $("#panel_background").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/ApplyBulkPriceChange",
        data: "{ " +
            "'item_ids':'" + selectedItemIds + "' " +
            ",'formula_type':'" + selectedFormulaType + "' " +
            ",'formula':'" + formula_amount + "' " +
            ",'formula_sign':'" + selectedFormulaSign + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("All Records Successfully Updated.");
                Load_List();
                $("#panel_background").loading('stop');
                $('#btnApplyPriceChange').prop('disabled', false);
                ClearSelectedKeys();
                $('#refresh_btn').prop('disabled', false);
                ResetApplyValues();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
                Load_List();
                $("#panel_background").loading('stop');
                $('#btnApplyPriceChange').prop('disabled', false);
                $('#refresh_btn').prop('disabled', false);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("Apply Changes  : End ");
}

function ClearSelectedKeys() {
    var dataGrid = $("#gridContainer").dxDataGrid("instance");
    dataGrid.clearSelection();
    selectedItemIds = []; 
}
function ResetApplyValues() {
    $('#tb_formula_amount').val("");
    $('#formula_sign').val("+").trigger('change');
    $('#amount').prop('checked', true).trigger('change');

}
//#endregion
function Refresh() {
    Load_List();
}
