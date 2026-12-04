$('title').html(get_current_organization_title() + "Item Detail");

$('#menu_order').addClass('active-sub');
$('#menu_order_group').addClass('in');
$('#menu_item').addClass('active-link');

$('#hf_group_name').hide();
$("#tab-main").tabs();



if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_ItemGp_Name_List();

    GetItem(GetURLData('id'));
    // request_attachment_type = "Project";
}
else {
    LoadNew();
}



$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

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
    if (SaveRecordVerification() == false)
        return;
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/SaveItem",
        data: "{ " +
            "'Item_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Item_name':'" + esc_quot($('#tb_name').val()) + "' " +
            ",'unit':'" + $("#tb_unit").val() + "' " +
            ",'price':'" + $("#tb_price").val() + "' " +
            ",'ItemGroup_id':'" + $("#hf_group_name").val() + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'search_code':'" + $("#tb_search_code").val() + "' " +
            ",'note':'" + $("#tb_note").val() + "' " +
            ",'joint_key':'" + $("#tb_key").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetItem(data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
                var url = "";
                if (GetURLData('id') !== null && GetURLData('id') !== "") {
                    url = document.location.href;
                    var urlSplit = url.split("#");
                    document.location = urlSplit[0];
                }

                else {
                    url = document.location.href;
                    var urlSplit2 = url.split("#");
                    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    document.location = link;
                }

            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

//#endregion

//#region New Record
function LoadNew() {

    Pace.start();

    $("#tab_detail_header").html('Create New Item ');
    $("#tb_id").val("");
    $("#tb_seq").val("");
    $("#tb_name").val("");
    $("#tb_unit").val("");
    $("#tb_price").val("");
    $("#hf_group_name").val("");
    Load_ItemGp_Name_List();
    $("#tb_search_code").val("");
    $("#tb_key").val("");
    $("#tb_note").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_seq").focus();
    $('#dialogBox_Detail_Form').modal('show');
    $("#tb_name").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_name').focus();
    });

    window.history.replaceState({}, document.title, "mstItem_detail");


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteItem");
}
function DeleteItem() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/DeleteItem",
        data: "{ " +
            "'Item_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                LoadNew();
                ShowSuccessMessage("Deleted.");
                GoItemDetail();
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

//#region Load Record
function GetItem(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/GetItem",
        data: "{ " +
            "'Item_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ItemID"]);

                $("#tab_detail_header").html(data.d["tb_seq"]);

                $("#tb_seq").val(data.d["Seq"]);
                $("#tb_name").val(data.d["ItemName"]);
                $("#tb_unit").val(data.d["Unit"]);
                $("#tb_price").val(NumberWithCommas(data.d["Price"]));

                $("#tb_search_code").val(data.d["ItemNameSearchCode"]);
                $("#tb_key").val(data.d["JointItemKey"]);
                $("#tb_note").val(data.d["Note"]);

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#hf_group_name").val(data.d["ItemGroupID"]);
                $("#lookup_group_name").dxLookup('instance').option('value', $("#hf_group_name").val());


                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion
Load_ItemGp_Name_List();
function Load_ItemGp_Name_List() {
    $("#div_group_control_popup").dxPopover({
        target: "#lbl_itemGroup",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemGroup.asmx/GetAllItemGroupJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_group_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemGroupID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ItemGroupName;
                    },
                    placeholder: "Choose Item Group Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_group_name").val("");
                        }
                        else {
                            $("#hf_group_name").val($("#lookup_group_name").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_group_name").val() != null || $("#hf_group_name").val() != "") {
                    $("#lookup_group_name").dxLookup('instance').option('value', $("#hf_group_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GoItemDetail() {
    window.open('mstItem_detail', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_items');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItem.asmx/do_single_search",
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

}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion

//#region Item

//function Load_itemUnit_List() {
//    $('#panel_list_background').loading();
//    Pace.start();
//    $.ajax({
//        url: baseUrl() + "Modules/Armo/WebServices/WebService_MstItemUnit.asmx/GetAllItemUnitJSON",
//        data: "{ " +
//            "'RequestID':'" + get_current_user_id() + "' " +
//            ",'item_id':'" + $("#tb_id").val() + "' " +
//            " }",
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {
//                BindItemUnitTable(data.d);
//                $('#panel_list_background').loading('stop');
//            }
//        },
//        error: function (xhr, msg) {
//            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

//        }
//    });
//}


//function BindItemUnitTable(data) {
//    Build_ContactColumnHeader();
//    var result = JSON.parse(data);
//    var dataGrid = $("#gridContainer").dxDataGrid({
//        dataSource: result,
//        showBorders: true,
//        rowAlternationEnabled: true,
//        showRowLines: true,
//        // height: 700,
//        focusedRowEnabled: true,
//        keyExpr: "ItemUnitID",
//        selection: {
//            mode: "single"
//        },
//        "export": {
//            enabled: true,
//            fileName: "Item Unit List",
//            allowExportSelectedData: false
//        },
//        headerFilter: {
//            visible: true
//        },
//        hoverStateEnabled: true,
//        allowColumnReordering: true,
//        allowColumnResizing: true,
//        // rowAlternationEnabled: true,
//        columnResizingMode: "nextColumn",
//        columnMinWidth: 50,
//        columnAutoWidth: true,

//        pager: {
//            allowedPageSizes: [20, 30, 40, 50],
//            showInfo: true,
//            showNavigationButtons: true,
//            showPageSizeSelector: true,
//            visible: true
//        },
//        paging: {
//            pageSize: 20
//        },
//        columnChooser: {
//            enabled: true,
//            mode: "select"
//        },

//        height: 500,

//        grouping: {
//            autoExpandAll: true,
//            contextMenuEnabled: true,
//            expandMode: "rowClick"
//        },

//        searchPanel: {
//            visible: true
//        },
//        groupPanel: {
//            visible: true
//        },
//        editing: {
//            mode: 'row'
//        },
//        columns: Columns,
//        onContentReady: function (options) {
//            var $dataGridElement = options.element,
//                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

//            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
//        },
//        onSelectionChanged: function (selectedItems) {
//            var data = selectedItems.selectedRowsData[0];
//            if (data) {
//                GoItemUnitDetail(data.ItemUnitID);
//                dataGrid.clearSelection();
//            }
//        }

//    }).dxDataGrid("instance");


//}

//var Columns = [];
//function Build_ContactColumnHeader() {
//    Columns = [
//        {
//            dataField: "ItemName",
//            caption: "ItemName",
//            allowHeaderFiltering: false,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "UnitCode",
//            caption: "Unit Code",
//            allowHeaderFiltering: false,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "UnitQty",
//            caption: "Qty",
//            allowHeaderFiltering: false,
//            cssClass: 'cls'
//        },
//        {
//            dataField: "Price",
//            caption: "Price",
//            allowHeaderFiltering: false,
//            cssClass: 'cls'
//        },



//    ];
//}

//function GoItemUnitDetail(id) {

//    GotoPage('portal/itemUnit_detail?id=' + id);
//}


//function NewItemUnit() {
//    if ($("#tb_id").val() != '') {
//        GotoPage('portal/itemUnit_detail?item_id=' + $("#tb_id").val());
//    }
//    else {
//        alert('Plesae save the Item first.');
//    }
//}


//#endregion

function GoItemGroupDetail(id) {
   

    GotoPage('Portal/itemGroup?id=' + $("#hf_group_name").val());
}
function KeyBoardSaveEvent() {
    SaveItem();
}

function KeyBoardRefreshEvent() {
    GetItem($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
