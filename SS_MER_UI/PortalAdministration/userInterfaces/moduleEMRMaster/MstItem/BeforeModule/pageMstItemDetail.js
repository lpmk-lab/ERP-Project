$('title').html(get_current_organization_title() + "Item Group Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_item').addClass('active-link');
$("#tab-main").tabs();
$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

var arr_item_uom = [];
var current_itemuom_id = '';

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetItem(GetURLData('id'));
    lookup_itemgroup();
    lookup_genericname();
}
else {
    LoadNew();
}

//#region Load UOM List
Load_itemUOM_List();
var UOM_List = '';
function Load_itemUOM_List() {
    DoLog("<-Load  Item UOm look up  : Start ");
    $("#div_uom_control_popup").dxPopover({
        target: "#lbl_uom",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    var id = $("#tb_id").val();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOM",
        data: JSON.stringify({
            item_id: id
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                UOM_List = data.d;
                $("#lookup_uom").dxLookup({
                    items: data.d,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }
                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item UOM  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_uom_id").val("");
                        }
                        else {
                            $("#hf_uom_id").val($("#lookup_uom").dxLookup("instance").option('value'));
                        }
                    }
                });
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-Load  Item UOm look up  : End ");
}
//#endregion

//#region Load Status
var status_id = "";
function Load_Status() {
    DoLog("<-Look up Status  : Start ");
    var result = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Inactive",
        "StatusName": "Inactive"
    }
    ];

    $("#lookup_status").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'StatusID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_status').val("Active");
            }
            else {
                $('#hf_status').val($("#lookup_status").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }
    DoLog("<-Look up Status  : End ");
}
//#endregion

//#region Save Item
function SaveRecordVerification() {
    var parsleyForm = $('#Form_detail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {

        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

function SaveItem() {
    DoLog("<-Save Item: Start ");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/SaveItem",
        data: "{ " +
            "'item_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_name':'" + esc_quot($("#tb_name").val()) + "' " +
            ",'item_group_id':'" + $("#hf_itemgroup_id").val() + "' " +
            ",'generic_id':'" + $("#hf_generic_name_id").val() + "' " +
            ",'status':'" + $("#hf_status").val() + "' " +
            ",'uon_id':'" + $("#hf_uom_id").val() + "' " +
            ",'price':'" + $("#tb_price").val() + "' " +
            ",'note':'" + $("#tb_note").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'shortcode':'" + $("#tb_searchname").val() + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'warning_qty':'" + $("#tb_warning_qty").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "item?id=" + data.d.toString().split('~')[1]);
                GetItem(data.d.toString().split('~')[1]);
            }
            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

    DoLog("<-Save Item: End ");
}
//#endregion

//#region New Record
function LoadNew() {
    DoLog("<-Load New: Start ");
    Pace.start();
    $("#tab_detail_header").html('Create New Item ');
    $("#tb_id").val("");
    $("#tb_itemno").val("");
    $("#tb_note").val("");
    $("#tb_remark").val("");
    $("#tb_name").val("");
    $("#hf_generic_name_id").val("");
    $("#tb_price").val("1");
    $('#hf_status').val("Active");
    $("#hf_uom_id").val("");
    Load_itemUOM_List();
    $("#shortcode").val("");
    $("#tb_seq").val("");
    $("#tb_warning_qty").val("");
    $("#tb_searchname").val("");
    Load_Status();
    lookup_itemgroup();
    lookup_genericname();
    $("#hf_itemgroup_id").val("547d1b64-0565-4468-839b-300ff2d438cd");
    $('#lookup_itemgroup').dxTextBox("instance").option('value', "Pharmacy");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('.acceptCount').html("0");
    var data = '';
    rebuild_item_UOM_table(data);
    rebuild__itemuom_converstion_table(data);
    rebuild__item_price_table(data);
    reburebuild__itemuom_barcode_table(data);
    $('.parsley-errors-list').hide();
    $("#tb_name").focus();
    window.history.replaceState({}, document.title, "item");
    UOM_List = '';
    DoLog("<-Load New: End ");
}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteItem");
}

function DeleteItem() {
    DoLog("<-Delete Item: Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/DeleteItem",
        data: "{ " +
            "'item_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                LoadNew();
                ShowSuccessMessage("Deleted.");

            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

    DoLog("<-Delete Item: End ");
}
//#endregion

//#region Load Record
function GetItem(id) {
    DoLog("<-Get Item: Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetItem",
        data: "{ " +
            "'item_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#tb_id").val(data.d["ItemID"]);
                $("#tb_name").val(data.d["ItemName"]);
                $("#hf_itemgroup_id").val(data.d["ItemGroupID"]);
                $("#hf_generic_name_id").val(data.d["GenericID"]);
                var price = 1;
                price = data.d["DefaultItemPrice"];
                $("#tb_price").val(NumberWithCommas(price));
                $("#tb_note").val(data.d["AlertNote"]);
                $("#tb_remark").val(data.d["Remark"]);
                $("#hf_status").val(data.d["Status"]);
                $("#tb_itemno").val(data.d["ItemNo"]);
                $("#tb_searchname").val(data.d["ShortCode"]);
                $("#tb_seq").val(data.d["ShowSeq"]);
                $("#tb_warning_qty").val(data.d["WarningLevelQuantity"]);
                $("#hf_uom_id").val(data.d["InventUOMID"]);
                Load_Status();
                Load_itemUOM_List();
                BindItemUOM();
                lookup_itemgroup();
                lookup_genericname();
                $('#lookup_itemgroup').dxTextBox("instance").option('value', data.d["ItemGroupName"]);
                $('#lookup_generic_name').dxTextBox("instance").option('value', data.d["GenericName"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                //Item UOMS
                RefreshUOMCon();
                RefreshPrice();
                RefreshBarcode();
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $("#panel_list_background").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Get Item: End ");
}

function BindItemUOM() {
    DoLog("<-- Bind Item UOM :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: "{ " +
            "'item_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {


                rebuild_item_UOM_table(data.d);
            }
            $('#panel_item_list_background').loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            $('#panel_item_list_background').loading('stop');
        }
    });
    DoLog("-->Bind Item UOM :: End ");
}

var Columns = [];
function Build_ColumnHeader() {

    Columns = [

        {
            caption: "Uom Label",
            dataField: "UomLabel",
            allowHeaderFiltering: true,
            validationRules: [{ type: "required" }],

            formItem: {
                colSpan: 2,
            }
        },
        {
            dataField: "ShowSeq",
            caption: "Sequence",
            dataType: "number",
            width: 75,
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            formItem: {
                colSpan: 2,
            }
        },

        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            lookup: {
                dataSource: result,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            visible: false

            ,
            formItem: {
                colSpan: 2,
            }

        }
    ];


}
var result = [{
    "StatusID": "Active",
    "StatusName": "Active"
},
{
    "StatusID": "Inactive",
    "StatusName": "Inactive"
}
];
//#endregion

//#region Bind Item UOM list
function rebuild_item_UOM_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $('.acceptCount').html(result.length);

    var dataGrid = $("#gv_itemUom").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ItemUOMID",
        selection: {
            mode: "single"
        },

        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        showColumnLines: false,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        editing: {
            mode: "form",
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
            useIcons: true
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onRowInserting: function (e) {

            Save_UOM_item('', e.data["UomLabel"], e.data["ShowSeq"], e.data["Status"]);



        }, onRowUpdating: function (e) {

            var _UOMName = e.oldData["UomLabel"]; if (e.newData["UomLabel"] != null) _UOMName = e.newData["UomLabel"];
            var _Sequence = e.oldData["ShowSeq"]; if (e.newData["ShowSeq"] != null) _Sequence = e.newData["ShowSeq"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            Save_UOM_item(e.oldData["ItemUOMID"], _UOMName, _Sequence, _Status);


        },
        onRowRemoved: function (e) {
            DeleteItemUOM(e.data.ItemUOMID);
        },
        groupPanel: {
            visible: false
        },
        columns: Columns,
        onCellClick: function (e) {
            if (e.column.dataField != 'ItemUOMID') {
                if (data) {
                    //GoItemUOMDetail(data);

                }
            }
        }

    }).dxDataGrid("instance");
}

function AddUOM() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        var detailGrid = $("#gv_itemUom").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
function RefreshUOM() {
    BindItemUOM();
}
//#endregion

function GoItemGroupDetail(id) {
    window.open('item?id=' + $("#hf_itemgroup_id").val());
}

checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/items');
    }
    else {
        window.close();
    }
}

//#region Save UOM Item
function Save_UOM_item(uom_id, uom_label, seq, status) {
    DoLog("<-Save UOM: Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/SaveUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'uom_label':'" + uom_label + "' " +
            ",'status':'" + status + "' " +
            ",'seq':'" + seq + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                Load_itemUOM_List();
                BindItemUOM();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Save UOM: End ");
}
//#endregion

//#region Delete UOM
function DeleteItemUOM(itemUOMID) {
    DoLog("<-Delete UOM: Start ");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/DeleteUOM",
        data: "{ " +
            "'uom_id':'" + itemUOMID + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Deleted Item UOM.");
                BindItemUOM();
                $("#panel_list_background2").loading('stop');
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-Delete UOM :End ");
}
//#endregion

//#region Single Search
function do_single_search() {
    Pace.start();
    DoLog("<-Single  Search: Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetItem(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Found.");
            }
            else {
                ShowErrorMessage(data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Single  Search: End ");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}
//#endregion

//#region UOM Convertion
function BindItemandUOM(itemUOMID, Item_id) {
    DoLog("<-Load UOM converstion: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetAllUOMCovDataJSONbyUOMID",
        data: "{ " +
            "'uom_id':'" + itemUOMID + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                rebuild__itemuom_converstion_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Load UOM converstion: End ");
}
var Columns_Con = [];
function Build_ConVertColumnHeader() {
    Columns_Con = [
        {
            caption: "From",
            dataField: "FromUOM",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,

                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            }
        },
        {
            caption: "To",
            dataField: "ToUOM",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,

                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            }
        },
        {
            caption: " Convert",
            dataField: "Conversion",
            allowHeaderFiltering: false,
            dataType: "number",
            format: 'decimal fixedPoint'
        },
        {
            caption: " Status",
            dataField: "Status",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: result,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            visible: false
        },
        {
            dataField: "ShowSeq",
            caption: "Seq",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 30
        }
    ];
}
function rebuild__itemuom_converstion_table(data) {
    Build_ConVertColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $(".convertionCount").text(result.length);
    var dataGrid = $("#gv_itemuom_conver").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ItemUOMCovID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "ItemUOM Coverstion  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: false
        }, columns: Columns_BarCode, editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onRowInserting: function (e) {
            Save_UOM_Convertion('', e.data["Name"], e.data["FromUOM"], e.data["ToUOM"], e.data["Conversion"], e.data["Status"], e.data["ShowSeq"]);
        }, onRowUpdating: function (e) {
            var _Name = e.oldData["Name"]; if (e.newData["Name"] != null) _Name = e.newData["Name"];
            var _FromUOM = e.oldData["FromUOM"]; if (e.newData["FromUOM"] != null) _FromUOM = e.newData["FromUOM"];
            var _ToUOM = e.oldData["ToUOM"]; if (e.newData["ToUOM"] != null) _ToUOM = e.newData["ToUOM"];
            var _Conversion = e.oldData["Conversion"]; if (e.newData["Conversion"] != null) _Conversion = e.newData["Conversion"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _Sequence = e.oldData["ShowSeq"]; if (e.newData["ShowSeq"] != null) _Sequence = e.newData["ShowSeq"];
            Save_UOM_Convertion(e.oldData["ItemUOMCovID"], _Name, _FromUOM, _ToUOM, _Conversion, _Status, _Sequence);
        },
        onRowRemoved: function (e) {
            DeleteUOMConvertion(e.data.ItemUOMCovID);
        },
        groupPanel: {
            visible: false
        },
        Columns: Columns_Con,
        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
        }
    }).dxDataGrid("instance");

}
function AddConVer() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        var detailGrid = $("#gv_itemuom_conver").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
function Save_UOM_Convertion(con_id, name, from_id, to_id, convert_amount, status, sequence) {
    DoLog("<-Save UOM converstion: Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/SaveUOMConverstion",
        data: "{ " +
            "'uom_cov_id':'" + con_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'fromuom':'" + from_id + "' " +
            ",'touom':'" + to_id + "' " +
            ",'conversion':'" + convert_amount + "' " +
            ",'status':'" + status + "' " +
            ",'seq':'" + sequence + "' " +
            ",'name':'" + name + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindItemandUOM($("#tb_id").val(), $("#tb_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                RefreshUOMCon();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Save UOM converstion: End ");
}

function DeleteUOMConvertion(itemUOMID) {
    DoLog("<-Delete UOM converstion: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/DeleteUOMConvertion",
        data: "{ " +
            "'uom_cov_id':'" + itemUOMID + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                BindItemandUOM($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

    DoLog("<-Delete UOM converstion: End ");
}
function RefreshUOMCon() {
    BindItemandUOM();
}
//#endregion

//#region Bind Barcode List
function BindBarcode(itemUOMID, Item_id) {
    DoLog("<-Load  Barcode: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/GetAllbarcodeDataJSONbyUOMID",
        data: "{ " +
            "'uom_id':'" + itemUOMID + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                reburebuild__itemuom_barcode_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

    DoLog("<-Load  Barcode: End ");
}

var Columns_BarCode = [];
function Build_BarCodeColumnHeader() {
    Columns_BarCode = [
        {
            dataField: "UOMID",
            caption: "Unit",

            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,

                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            },
            formItem: {
                colSpan: 2
            },
            validationRules: [{ type: "required" }]

        },
        {
            caption: "Bar-No",
            dataField: "BarcodeNo",
            allowHeaderFiltering: false,
            validationRules: [{ type: "required" }],
            formItem: {
                colSpan: 2
            }
        },
        {
            caption: " Status",
            dataField: "Status",
            allowHeaderFiltering: false,
            visible: false,
            lookup: {
                dataSource: result,
                displayExpr: "StatusName",
                valueExpr: "StatusID"
            },
            formItem: {
                colSpan: 2
            }
        },
        {
            caption: "Remark",
            dataField: "Remark",
            allowHeaderFiltering: false,
            visible: false,
            formItem: {
                colSpan: 2,
                editorType: "dxTextArea",
                editorOptions: {
                    height: 100
                }
            }
        }
    ];
}

function reburebuild__itemuom_barcode_table(data) {
    Build_BarCodeColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $(".barcodeCount").text(result.length);
    var dataGrid = $("#gv_itemuom_barcode").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ItemBarcodeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "ItemUOM Barcode  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: false
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },
        columns: Columns_BarCode,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {

            editRowKey = e.key;
        }
        , onRowInserting: function (e) {
            Save_UOM_Barcode('', e.data["BarcodeNo"], e.data["Remark"], e.data["Status"], e.data["UOMID"]);
        }
        , onRowUpdating: function (e) {
            var _BarcodeNo = e.oldData["BarcodeNo"]; if (e.newData["BarcodeNo"] != null) _BarcodeNo = e.newData["BarcodeNo"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remark"] != null) _Remark = e.newData["Remark"];
            var _Status = e.oldData["Status"]; if (e.newData["Status"] != null) _Status = e.newData["Status"];
            var _UomLabel = e.oldData["UOMID"]; if (e.newData["UOMID"] != null) _UomLabel = e.newData["UOMID"];
            Save_UOM_Barcode(e.oldData["ItemBarcodeID"], _BarcodeNo, _Remark, _Status, _UomLabel);
        },
        onRowRemoved: function (e) {
            DeleteUOMBarcode(e.data.ItemBarcodeID);
        },

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
        }
    }).dxDataGrid("instance");

}

function AddBarcode() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    } else {
        var detailGrid = $("#gv_itemuom_barcode").dxDataGrid("instance");
        detailGrid.addRow();
    }
}

function Save_UOM_Barcode(barcode_id, Barcode_no, remark, status, uom_label) {
    DoLog("<-Save  Barcode: Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/SaveBarcode",
        data: "{ " +
            "'barcode_id':'" + barcode_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'barcode_no':'" + Barcode_no + "' " +
            ",'uom_id':'" + uom_label + "' " +
            ",'remark':'" + remark + "' " +
            ",'status':'" + status + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindBarcode($("#tb_id").val(), $("#tb_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                RefreshBarcode();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Save  Barcode: End ");
}

function DeleteUOMBarcode(itemUOMID) {
    DoLog("<-UOM  Barcode: Start ");
    $("#panel_list_background2").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemBarcode.asmx/DeleteBarcode",
        data: "{ " +
            "'barcode_id':'" + itemUOMID + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Deleted Item UOM.");
                BindBarcode($("#tb_id").val(), $("#tb_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-UOM  Barcode: End ");

}
//#endregion

//#region Item Price
function BindItemPrice(Item_id) {
    DoLog("<- Load Item  Price: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetAllPriceDataJSON",
        data: "{ " +
            "'item_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__item_price_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<- Load Item  Price: End ");

}
var Columns_price = [];
function Build_ItemPriceColumnHeader() {
    Columns_price = [
        {
            caption: "Unit",
            dataField: "UnitID",
            allowHeaderFiltering: false,
            lookup: {
                dataSource: UOM_List,
                displayExpr: "UomLabel",
                valueExpr: "ItemUOMID"
            }
        },
        {
            caption: " Price",
            dataField: "Price",
            allowHeaderFiltering: false,
            dataType: "number",
            format: 'decimal fixedPoint',
        }
    ];
}
function rebuild__item_price_table(data) {
    Build_ItemPriceColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    $(".PriceCount").text(result.length);
    var dataGrid = $("#gv_item_price").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "ItemPriceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item Price  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: false,

        searchPanel: {
            visible: false
        },

        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onInitNewRow: function (e) {
            e.data.Status = "Active";
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

        }, onRowInserting: function (e) {
            Save_ItemPrice('', e.data["UnitID"], e.data["Price"]);

        }, onRowUpdating: function (e) {
            var _Name = e.oldData["UnitID"]; if (e.newData["UnitID"] != null) _Name = e.newData["UnitID"];
            var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            Save_ItemPrice(e.oldData["ItemPriceID"], _Name, _Price);
        },
        onRowRemoved: function (e) {
            DeleteItemPrice(e.data.ItemPriceID);
        },
        groupPanel: {
            visible: false
        },
        columns: Columns_price,

        onSelectionChanged: function (selectedItems) {
            var data = selectedItems.selectedRowsData[0];
        }
    }).dxDataGrid("instance");

}
function AddItemPrice() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Item First. ");
    }
    else {
        var detailGrid = $("#gv_item_price").dxDataGrid("instance");
        detailGrid.addRow();
    }
}

function Save_ItemPrice(price_id, uom_label, price) {
    DoLog("<- Save Item  Price: Start ");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/SavePrice",
        data: "{ " +
            "'price_id':'" + price_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_id':'" + $("#tb_id").val() + "' " +
            ",'unit_id':'" + uom_label + "' " +
            ",'price':'" + price + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                BindItemPrice($("#tb_id").val(), $("#tb_id").val());
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                RefreshPrice();
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<- Save Item  Price: End ");
}

function DeleteItemPrice(price_id) {
    DoLog("<- Delete Item  Price: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/DeletePrice",
        data: "{ " +
            "'price_id':'" + price_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background2").loading('stop');
                BindItemPrice($("#tb_id").val(), ($("#tb_id").val()));
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

    DoLog("<- Delete Item  Price: End ");
}

function RefreshPrice() {
    BindItemPrice();
}
function RefreshBarcode() {
    BindBarcode();
}
//#endregion

//#region Search item group Panel
function lookup_itemgroup() {
    $(".itemgroup_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Billing Category",
        onEnterKey: function (data) {
            search_itemgroup();
            $('#item_group_grid').css('display', 'block');
        },
        onFocusIn: function (data) {
            search_itemgroup();
            $('#item_group_grid').css('display', 'block');
        },
        onValueChanged: function (data) {
        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_itemgroup();
                    $('#item_group_grid').css('display', 'block');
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
                    search_item_group_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_itemgroup() {
    current_search_item_group_text_control = "lookup_itemgroup"; //Search engine change
    var popup_item_group_search = $("#popup_item_group_search").dxPopup("instance");
    popup_item_group_search.show();
}
//Clear Value
function search_item_group_clear_value() {
    if (current_search_item_group_text_control == "lookup_itemgroup") {

        $("#hf_itemgroup_id").val("");
        $('#lookup_itemgroup').dxTextBox("instance").option('value', "");
        BindTable_ItemGroyp_SearchList("[]");
    }
    var popup_item_group_search = $("#popup_item_group_search").dxPopup("instance");
    popup_item_group_search.hide();
}
//New Item Group
function search_item_group_new() {
    tb_item_group_search.focus();
    GotoPageNewTab("portal/item_category_detial");
}

var tb_item_group_search;
var popup_item_group_search;
var current_search_item_group_text_control = "";


$(document).ready(function () {
    tb_item_group_search = $("#tb_item_group_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item Group.",
        onEnterKey: function (data) {
            Load_search_item_group_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_item_group_search = $("#popup_item_group_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Item Group",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_ItemGroyp_SearchList("[]");
                tb_item_group_search.option('value', '');
                tb_item_group_search.focus();
                Load_search_item_group_List();
            }
        });
});

function Load_search_item_group_List() {
    DoLog("<-- Load_search_item_group_List :: Start");
    $("#panel_list_background2").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");

    $("#panel_list_background2").dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstItemGroup.asmx/GetAllGroupDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_item_group_search.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_ItemGroyp_SearchList(data.d);
                console.log("return_data", data.d);
                $('#panel_list_background').loading('stop');
            }
            $("#panel_list_background2").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Load_search_item_group_List :: End ");
}

var Column_itemgroup = [];
function Build_ColumnHeader_Itemgrpup_search() {
    Column_itemgroup = [
        {
            dataField: "ItemGroupName",
            caption: "Billing Category Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "itemGroupType",
            caption: "Billing Category Group",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "ItemGroupCode",
            caption: "Billing Category Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Seq",
            caption: "Sequence",
            allowHeaderFiltering: false,
            cssClass: 'cls'
        },
        {
            dataField: "StockType",
            caption: "Stock Type",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Remark",
            caption: "Remark",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];
}

function BindTable_ItemGroyp_SearchList(data) {
    Build_ColumnHeader_Itemgrpup_search();

    var dataGrid = $("#gridContainer_itemgroupSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item group List",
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
                column: "ItemGroupName",
                summaryType: "count"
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
        columns: Column_itemgroup,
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
                var popup_item_group_search = $("#popup_item_group_search").dxPopup("instance");
                popup_item_group_search.hide();
                if (current_search_item_group_text_control == "lookup_itemgroup") {
                    $("#hf_itemgroup_id").val(data.ItemGroupID);
                    $('#lookup_itemgroup').dxTextBox("instance").option('value', data.ItemGroupName);
                }

                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

//#retion Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Generic Name",
        onEnterKey: function (data) {
            search_itemgeneric();
            $('#item_generic_grid').css('display', 'block');
        },
        onFocusIn: function (data) {
            search_itemgeneric();
            $('#item_generic_grid').css('display', 'block');
        },
        onValueChanged: function (data) {

        },
        buttons: [{
            name: "Search",
            location: "before",
            options: {
                icon: "search",
                stylingMode: "text",
                width: 30,
                elementAttr: {
                    class: "currency"
                },
                onClick: function (e) {
                    search_itemgeneric();
                    $('#item_generic_grid').css('display', 'block');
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
                    search_item_generic_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_itemgeneric() {
    current_search_item_generic_text_control = "lookup_generic_name"; //Search engine change
    var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
    popup_item_generic_search.show();
}
//Clear Value
function search_item_generic_clear_value() {
    if (current_search_item_generic_text_control == "lookup_generic_name") {

        $("#hf_generic_name_id").val("");
        $('#lookup_generic_name').dxTextBox("instance").option('value', "");
        BindTable_ItemGeneric_SearchList("[]");
    }
    var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
    popup_item_generic_search.hide();
}
//New Item Group
function search_item_generic_new() {
    tb_item_generic_search.focus();
    GotoPageNewTab("portal/item_group");
}

var tb_item_generic_search;
var popup_item_generic_search;
var current_search_item_generic_text_control = "";


$(document).ready(function () {
    tb_item_generic_search = $("#tb_item_generic_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item Generic.",
        onEnterKey: function (data) {
            Load_search_item_generic_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_item_group_search = $("#popup_item_generic_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Item Generic",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_ItemGeneric_SearchList("[]");
                tb_item_generic_search.option('value', '');
                tb_item_generic_search.focus();
                Load_search_item_generic_List();
            }
        });
});

function Load_search_item_generic_List() {
    DoLog("<-- Load_search_item_generic_List :: Start");
    $("#panel_list_background3").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");

    $("#panel_list_background3").dxLoadPanel("show");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/SearchGenericDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_item_generic_search.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_ItemGeneric_SearchList(data.d);
                console.log("return_data", data.d);
                $('#panel_list_background').loading('stop');
            }
            $("#panel_list_background3").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("-->Load_search_item_generic_List :: End ");
}

var Column_itemgeneric = [];
function Build_ColumnHeader_Itemgeneric_search() {
    Column_itemgeneric = [
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }, {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls',
            allowHeaderFiltering: true
        }
    ];
}

function BindTable_ItemGeneric_SearchList(data) {
    Build_ColumnHeader_Itemgeneric_search();

    var dataGrid = $("#gridContainer_itemgenericSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "GenericID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Item generic List",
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
                column: "GenericName",
                summaryType: "count"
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
        columns: Column_itemgeneric,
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
                var popup_item_generic_search = $("#popup_item_generic_search").dxPopup("instance");
                popup_item_generic_search.hide();
                if (current_search_item_generic_text_control == "lookup_generic_name") {
                    $("#hf_generic_name_id").val(data.GenericID);
                    $('#lookup_generic_name').dxTextBox("instance").option('value', data.GenericName);
                }

                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}
//#endregion

//#region shortcut
function KeyBoardSaveEvent() {
    SaveItem();
}

function KeyBoardRefreshEvent() {
    GetItem($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion


