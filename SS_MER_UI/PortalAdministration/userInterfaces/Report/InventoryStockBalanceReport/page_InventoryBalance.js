
storage = $.localStorage
/* Variables for Supplier*/
var Supplier_DxAutoComplete = "";

var $supplierID = $("#hf_supplier_id");
var $supplierAutoComplete = $("#lookup_supplier_no");

/* Variables for Location*/
var $lookup_location_id = $("#hf_location_id");
var $lookup_location_control = $("#lookup_location");
var selectedLocIDs = [];


$(function () {
    $('title').html(get_current_organization_title() + "Inventory Balance Report");
    $('#menu_finance_data').addClass('active-sub');
    $('#menu_finance_data_group').addClass('in');
    $('#menu_inventory_report_bystockbalance').addClass('active-link');

    delcDxForSupplier();
    lookup_location_setup();
    restore_search();
   
    loadSupplierList();
});

function loadSupplierList() {
    DoLog("<-- Load Item List:: Start");

    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                Supplier_DxAutoComplete.option({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'SupplierName'
                });


            }

            DoLog("<-- Load Item List:: End");
        },
        error: function (xhr, msg) {

            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

/* Description : Declaration dev express for Item */
function delcDxForSupplier() {
    Supplier_DxAutoComplete = $supplierAutoComplete.dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {
            if (data.value == "" || data.value == null) {
                $supplierID.val("");
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $supplierID.val(data.selectedItem.SupplierID);
                do_get_data();
            }
        },

    }).dxAutocomplete("instance");



}


//#region START:: Location Lookup 
function lookup_location_setup() {


    let treeView;

    const syncTreeViewSelection = function (treeViewInstance, value) {
        if (!value) {
            // treeViewInstance.unselectAll();
            return;
        }

        value.forEach((key) => {
            treeViewInstance.selectItem(key);
        });
    };
    const makeAsyncDataSource = function () {
        return new DevExpress.data.CustomStore({
            loadMode: 'raw',
            key: 'LocationID',
            load() {
                var dataInfo = Storage_Load_LocationMulti();
                dataInfo[0].expanded = true;
                return dataInfo;
            },
        });
    };


    $lookup_location_control.dxDropDownBox({
        valueExpr: 'LocationID',
        displayExpr: 'LocationName',
        maxItemCount: 100,
        placeholder: '-',
        stylingMode: "filled",
        dataSource: makeAsyncDataSource(),// Get from local storage
        contentTemplate(e) {
            const v = e.component.option('value');
            const $treeView = $('<div>').dxTreeView({
                dataSource: e.component.getDataSource(),
                dataStructure: 'plain',
                keyExpr: 'LocationID',
                parentIdExpr: 'BranchID',
                selectionMode: 'multiple',
                displayExpr: 'LocationName',
                selectByClick: true,
                onContentReady(args) {
                    syncTreeViewSelection(args.component, v);
                },
                selectNodesRecursive: false,
                showCheckBoxesMode: 'normal',
                onItemSelectionChanged(args) {
                    const selectedKeys = args.component.getSelectedNodeKeys();
                    var select_loc = selectedKeys;

                    var currentSelectItem = args.itemData;
                    var check_Loc = selectedKeys.filter(function (entry) {
                        return entry == currentSelectItem.LocationID
                    })

                    if (typeof currentSelectItem.BranchID === "undefined") // check branch
                    {

                        var loc_list = Storage_Load_LocationMulti().filter(function (entry) {
                            return entry.BranchID == currentSelectItem.LocationID
                        }).map(item => item.LocationID);

                        //Remove location id in previous selected locations
                        //Two array difference
                        var currentSelected = [];
                        $.grep(selectedKeys, function (el) {
                            if ($.inArray(el, loc_list) == -1) {
                                currentSelected.push(el);
                            }
                        });

                        if (check_Loc.length != 0) // select branch
                        {

                            select_loc = $.merge(currentSelected, loc_list);
                        }
                        else // unselect branch
                        {
                            treeView.unselectAll();
                            select_loc = currentSelected;
                        }

                    }

                    e.component.option('value', select_loc);


                    selectedLocIDs = select_loc;
                    lookup_location_SetValue();

                },
            });

            treeView = $treeView.dxTreeView('instance');

            e.component.on('valueChanged', (args) => {
                const { value } = args;
                syncTreeViewSelection(treeView, value);
            });

            return $treeView;
        },

        buttons: [
            {
                name: "Search",
                location: "after",
                options: {
                    focusStateEnabled: false,
                    icon: "refresh",
                    stylingMode: "text",
                    width: 30,
                    onClick: function (e) {
                        Storage_Get_Data_LocationMulti(lookup_location_setup);
                    }
                }
            }]
    }).dxDropDownBox("instance");

}

function lookup_location_selection_change() {

}

function lookup_location_Value(seleted_ids) {
    selectedLocIDs = seleted_ids;
    lookup_location_SetValue();
    $lookup_location_control.dxDropDownBox("instance").option('value', seleted_ids);
}

function lookup_location_SetValue() {

    var selectedLocationIDs = []
    jQuery(Storage_Load_LocationMulti()).each(function (i, loc_data) {
        selectedLocIDs.filter(function (loc) {
            if (loc_data.LocationID == loc && typeof loc_data.BranchID != "undefined") {
                selectedLocationIDs.push(loc_data.LocationID);
            }
        });
    })
    var selected_value = selectedLocationIDs.join([separator = ',']);
    $lookup_location_id.val(selected_value);
}

function lookup_location_GetSelectedID() {
    return $lookup_location_id.val();
}

function lookup_location_GetBrachBySelectedLocID() {
    var selectedBranchName = []
    jQuery(Storage_Load_LocationMulti()).each(function (i, loc_data) {
        selectedLocIDs.filter(function (loc) {
            if (loc_data.LocationID == loc && typeof loc_data.BranchID != "undefined") {
                selectedBranchName.push(loc_data.BranchName);
            }
        });
    })
    return selectedBranchName.join([separator = ',']);

}
//#endregion END:: Search Location Panel


//#region storage - Location
var Storage_LocationMulti = "str_LocationMulti";
if (storage.get(Storage_LocationMulti) == null) {
    Storage_Get_Data_LocationMulti(null);
}
function Storage_Get_Data_LocationMulti(closeCallback) {

    DoLog("<-- Store Location Multi:: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocationJSON_BranchMulti",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                storage.set(Storage_LocationMulti, result);
                DoLog("<-- Store Location Multi: End");
                if (closeCallback) {
                    closeCallback();
                }

                ShowSuccessMessage("Location data are synced.");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}
function Storage_Load_LocationMulti() {
    return storage.get(Storage_LocationMulti);
}
//#endregion

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

$("#tb_search_from_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        do_get_data();
    }
});

$("#tb_search_to_date").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        do_get_data();
    }
});

function lookup_location_selection_change(id, text) {
    do_get_data();
}

function do_get_data() {

    var from_date = moment($("#tb_search_from_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD');
    var to_date = moment($("#tb_search_to_date").dxDateBox('instance').option('value')).format('YYYY-MM-DD');
   // var dateRange = changeFormatDateForReport(from_date);

    //if (from_date != to_date) {
    //    dateRange = dateRange + "-" + changeFormatDateForReport(to_date);
    //}
    var selected_loc_id = lookup_location_GetSelectedID();
    if (selected_loc_id == "") {
        selected_loc_id = null;
    }
    //var print_by = get_current_user_nmae();
    var last_search = from_date + "~" +  //0
        to_date + "~" +  //1
        selected_loc_id + "~" +  //2
        // print_by + "~" +//3
        // dateRange + "~" +//4
        $supplierID.val() + "~" + //3
        $supplierAutoComplete.dxAutocomplete("instance").option('value');//4
     //   get_current_user_id()

    $.cookie('report_inventory_balance', last_search, { expires: 1, path: '/' });

    $('#hf_selected_id').val(last_search);

}


function restore_search() {

    if ($.cookie('report_inventory_balance') != '' && $.cookie('report_inventory_balance') != undefined) {
        var search_values = $.cookie('report_inventory_balance').split('~');

        $("#tb_search_from_date").dxDateBox({ type: "date", value: search_values[0] });

        $("#tb_search_to_date").dxDateBox({ type: "date", value: search_values[1] });
        if (search_values[2] == "null")
            lookup_location_Value("");
        else {
            lookup_location_Value(search_values[2].split(","));
        }
        if (search_values[4] == "null" || search_values[4] == "undefined") {
            search_values[4] = "";
        }
        $supplierID.val(search_values[3]);
        $supplierAutoComplete.dxAutocomplete("instance").option('value', search_values[4]);
       
        $('#panel_list_background').loading('stop');
    }
    else {
        $("#tb_search_from_date").val(moment(new Date()).format('YYYY/MM/DD'));
        $("#tb_search_to_date").val(moment(new Date()).format('YYYY/MM/DD'));
    }

}

//#endregion