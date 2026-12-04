_object_expiry_item = false;
_object_expiry_control_type = "";
_object_ref_type = "";
_object_ref_id = "";

//#region Expiry
_object_grid_expiry_in_setup = false;
_object_grid_expiry_out_setup = false;
function lookup_item_expiry_control_type(type) {
    _object_expiry_control_type = type;
}

function lookup_item_expiry_setnew() {
    lookup_Item_SetReferecne("", "");
    $('#lookup_item_expiry_in_panel').hide();
    $('#lookup_item_expiry_out_panel').hide();

    if (_object_grid_expiry_in_setup)
        $('#lookup_item_expiry_ins').dxDataGrid('instance').option('dataSource', []);
    if (_object_grid_expiry_out_setup)
        $('#lookup_item_expiry_outs').dxDataGrid('instance').option('dataSource', []);

    if (_object_expiry_item != true) return;

    if (_object_expiry_control_type == "in") {
        $('#lookup_item_expiry_in_panel').show();
    }
    else {
        $('#lookup_item_expiry_out_panel').show();
    }


}


function lookup_item_getExipryTotalQty() {
    if (_object_expiry_item == false) return 0;

    var total_expire_qty = 0;
    if (_object_expiry_control_type == "in") {
        expiryInData = $('#lookup_item_expiry_ins').dxDataGrid('instance').option('dataSource');
        total_expire_qty = expiryInData.reduce(function (_this, val) {
            return _this + val.InQty
        }, 0);
    } else if (_object_expiry_control_type == "out") {
        expiryOutData = $('#lookup_item_expiry_outs').dxDataGrid('instance').option('dataSource');
        total_expire_qty = expiryOutData.reduce(function (_this, val) {
            if (val.RemainQty < val.outQty) {
                return "Overflow";
            }
            return _this + val.outQty
        }, 0);
    }

    return total_expire_qty;
};

function lookup_item_getExipryData() {
    if (_object_expiry_item == false) return "";
    if (_object_expiry_control_type == "in") {
        return $('#lookup_item_expiry_ins').dxDataGrid('instance').option('dataSource');
    } else if (_object_expiry_control_type == "out") {
        return $('#lookup_item_expiry_outs').dxDataGrid('instance').option('dataSource');
    }

};

function lookup_item_getExipryDataString() {
    if (_object_expiry_item == false) return "";
    resultData = [];
    if (_object_expiry_control_type == "in") {
        resultData = $('#lookup_item_expiry_ins').dxDataGrid('instance').option('dataSource');
    } else if (_object_expiry_control_type == "out") {
        resultData = $('#lookup_item_expiry_outs').dxDataGrid('instance').option('dataSource');
    }
    if (resultData == null) return "";
    if (resultData.length == 0) return "";
    return JSON.stringify(resultData);
};

function lookup_item_ExpiryQuantityValidation() {
    if (_object_expiry_item == false) return true; //No expiry date item, return true;

    if (lookup_item_getExipryTotalQty() != lookup_Item_GetTotalQuantity()) {

        if (lookup_item_getExipryTotalQty().toString().includes("Overflow")) {
            ShowErrorBoxMessage("Out Qty is greater than Remian Qty. ");
            return false; //Error
        }
        else {
            ShowErrorBoxMessage("Total expiry quantity must be same as total quantity. Please check. ");
            return false; //Error
        }

    }
    return true;// No Error 
}


//#region Expiry in
expiryInData = [
    //{ExpireInID:'', ExpireDate: '01-01-2022', InQty: 2, BatchNo: "2000B",TotalOutQty:"" },
];

var today = new Date();
function lookup_item_expiry_in_setup(data) {
    if (_object_expiry_control_type != "in") return;
    if (_object_expiry_item == true) {
        $('#lookup_item_expiry_in_panel').show();
    } else {
        $('#lookup_item_expiry_in_panel').hide();
    }
    if (data == "" || data == null) {
        expiryInData = [];
    }
    else {
        expiryInData = JSON.parse(data);
    }

    $('#lookup_item_expiry_ins').dxDataGrid({
        onInitialized: function (e) {
            _object_grid_expiry_in_setup = true;
        },
        dataSource: expiryInData,
        keyExpr: "ExpireInID",
        showBorders: false,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        editing: {
            mode: 'cell',
            useIcons: true,
            allowUpdating: true,
            allowAdding: true,
            allowDeleting: true,
            confirmDelete: true,
        },
        selection: {
            mode: 'single',
            showCheckBoxesMode: false,
        },
        onInitNewRow: function (e) {
            e.data.ExpireDate = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
            e.data.SellingValidateDate = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
        },
        columns: [
            {
                dataField: 'BatchNo',
                dataType: 'string',
                allowEditing: false
            },
            {
                dataField: 'SellingValidateDate',
                format: project_date_format,
                dataType: 'date',
                width: 120,
            },
            {
                dataField: 'ExpireDate',
                format: project_date_format,
                dataType: 'date',
                width: 120,
            },
            {
                dataField: 'InQty',
                caption: 'Qty',
                dataType: 'number',
                width: 80,
            },
            //{
            //    dataField: 'TotalOutQty',
            //    caption: 'Out',
            //    dataType: 'number',
            //    width: 100,
            //    allowEditing: false
            //},
        ],
        summary: {
            totalItems: [
                {
                    column: "InQty",
                    summaryType: "sum"
                }
            ]
        },
        toolbar: {
            items: [
                {
                    name: 'addRowButton',
                },
                {
                    location: 'before',
                    template() {
                        return $('<div>')
                            .append(
                                $('<h5>')
                                    .text("Expiry Info"),
                            );
                    },
                }
            ]
        },
        onSelectionChanged(data) {
        },
        onRowRemoved: function (e) {
            Delete_ExpireIn(e.data.ExpireInID);
        },
        onEditorPreparing: function (e) {
            if (e.row.rowType === "data" && enable_editing == false) {
                e.editorOptions.disabled = true;
            }
        },
    }).dxDataGrid('instance');
    if (enable_deleting == true) {
        $('#lookup_item_expiry_ins').dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true,
            }
        }).dxDataGrid("instance");
    }
    else {
        $('#lookup_item_expiry_ins').dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false,
            }
        }).dxDataGrid("instance");
    }

    Lookup_Item_Get_Expiry_In_Records();
}

function Delete_ExpireIn(expireIn_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete_item :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/DeleteExpire",
            data: "{ " +
                "'exp_id':'" + expireIn_id + "' " +
                ",'ref_id':'" + "" + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    Lookup_Item_Get_Expiry_In_Records();
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
        DoLog("-->Delete_item :: End ");
    }
}

function Lookup_Item_Get_Expiry_In_Records() {

    //Controller_INVExpireDate.Get_Expire_Out_Data_For_Record(itemid, locationid, refType, refID, RequestID );
    DoLog("<-- Lookup Item Expiry In Item :: Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/Get_Expire_In_Data_For_Record",
        data: "{ " +
            "'itemid':'" + lookup_Item_GetSelectedID() + "' " +
            ",'locationid':'" + lookup_location_GetSelectedID() + "' " +
            ",'refType':'" + _object_ref_type + "' " +
            ",'refID':'" + _object_ref_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var update_count = 0
            if (data.d != null && data.d != '[]') {
                var new_records = JSON.parse(data.d);
                $('#lookup_item_expiry_ins').dxDataGrid('instance').option('dataSource', new_records);
            }

            DoLog("<--Lookup Item Expiry In Item: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

//#endregion Expiry In

//#region Expiry out
expiryOutData = [
    //{expireoutID:'', ExpireDate: '01-01-2022', RemainQty: 2, BatchNo: "2000B",outQty:0 },
];


function lookup_item_expiry_out_setup() {

    if (_object_expiry_control_type != "out") return;
    if (_object_expiry_item == true) {
        $('#lookup_item_expiry_out_panel').show();
    } else {
        $('#lookup_item_expiry_out_panel').hide();
    }

    expiryOutData = [];


    $('#lookup_item_expiry_outs').dxDataGrid({
        onInitialized: function (e) {
            _object_grid_expiry_out_setup = true;
        },
        dataSource: expiryOutData,
        keyExpr: "ExpireInID",
        showBorders: false,
        editing: {
            mode: 'cell',
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: false,
        },
        selection: {
            mode: 'single',
            showCheckBoxesMode: false,
        },
        columns: [
            {
                dataField: 'ExpireDate',
                format: project_date_format,
                dataType: 'date',
                width: 120,
                allowEditing: false
            },
            {
                dataField: 'RemainQty',
                caption: 'Remain',
                dataType: 'number',
                width: 100,
                allowEditing: false
            },
            {
                dataField: 'BatchNo',
                dataType: 'string',
                allowEditing: false
            },
            {
                dataField: 'outQty',
                caption: 'Out',
                dataType: 'number',
                width: 100,
                allowEditing: true,
            }
        ],
        summary: {
            totalItems: [
                {
                    column: "outQty",
                    summaryType: "sum"
                }
            ]
        },
        toolbar: {
            items: [
                {
                    location: 'before',
                    template() {
                        return $('<div>')
                            .append(
                                $('<h5>')
                                    .text("Expiry Remain Info"),
                            );
                    },
                }
            ]
        },
        onSelectionChanged(data) {

        },
    }).dxDataGrid('instance');
    Lookup_Item_Get_Expiry_Out_Records();
}

function Lookup_Item_Get_Expiry_Out_Records() {

    //Controller_INVExpireDate.Get_Expire_Out_Data_For_Record(itemid, locationid, refType, refID, RequestID );
    DoLog("<-- Lookup Item Expiry Out Item :: Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/Get_Expire_Out_Data_For_Record",
        data: "{ " +
            "'itemid':'" + lookup_Item_GetSelectedID() + "' " +
            ",'locationid':'" + lookup_location_GetSelectedID() + "' " +
            ",'refType':'" + _object_ref_type + "' " +
            ",'refID':'" + _object_ref_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var update_count = 0
            if (data.d != null && data.d != '[]') {
                var new_records = JSON.parse(data.d);
                $('#lookup_item_expiry_outs').dxDataGrid('instance').option('dataSource', new_records);
            }

            DoLog("<--Lookup Item Expiry Out Item: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}



//#endregion Expiry Out
//#endregion Expiry 