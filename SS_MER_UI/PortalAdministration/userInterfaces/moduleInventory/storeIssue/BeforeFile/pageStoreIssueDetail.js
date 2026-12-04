$('title').html(get_current_organization_title() + "Issue Detail");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_issue').addClass('active-link');
AutoScrollToGroupMenu('menu_issue');
$("#tab-main").tabs();

$("#hf_issue_by_id").val(get_current_user_id());
$("#hf_status_id").hide();
$("#hf_issue_by_id").hide();
$('#hf_itemgrouptype').val("Pharmacy");
lookup_item();
Setup_itemPopUp();
Load_ItemUnit_Name_List("All");
lookup_genericname();
numberbox();
//#region Get Conversion List 
function getCovQty(uom_id) {
    DoLog("<-- Load Item Price List :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMRItemUOMConversion.asmx/GetUOMCovByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var default_qty = parseInt(data.d);
            $("#tb_def_qty").val(data.d);
            var total;
            if ($("#tb_def_qty").val() != "") {
                total = parseInt(default_qty * $("#hf_qty_id").val());
                
                $("#tb_total_issue").val(total);

            }
            else {
                $("#tb_def_qty").val(1);
                total = parseInt($("#tb_def_qty").val() * $("#hf_qty_id").val());
                $("#tb_total_issue").val(total);
            }
      
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Load Item Price List :: End ");
}
//#endregion

//#region DateBox set up
function ConvertDateTime(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var hh = date.getHours();
    var mm = date.getMinutes();
    var ampm = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12;
    hh = hh ? hh : 12; // the hour '0' should be '12'
    mm = mm < 10 ? '0' + mm : mm;
    var strTime = (hh < 10 ? '0' : '') + hh + ':' + mm + ':00 ' + ampm;
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd + " " + strTime;
    return output;
}

var issue_date = ConvertDateTime(new Date());
$("#dtp_issue_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        issue_date = ConvertDateTime($("#dtp_issue_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

if (GetURLData('id') != null && GetURLData('id') != "") {
 
    Load_Status();
    lookup_location();
    lookup_station();
    Load_User_List();
    GetIssueDetail(GetURLData('id'));
}
else {
    
    Load_Status();
    lookup_location();
    lookup_station();
    Load_User_List();
    LoadNew();
}

//#region Status Select Box set up
var status_id = "";
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Issued",
        "StatusName": "Issued"
    },
    {
        "StatusID": "Rejected",
        "StatusName": "Rejected"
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
                $('#hf_status_id').val("New");
                status_id = "";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }
            $('#hf_status_id').val(status_id);
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }

}
//#endregion Status Select Box set up

//#region User Select Box set up
var issue_by_id = "";
function Load_User_List() {
    DoLog("--> Load User List :: Start ");
    $("#div_issue_by_control_popup").dxPopover({
        target: "#lbl_issue_by",
        showEvent: "dxclick",
        position: "top",
        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_issue_by").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'UserID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UserName;
                    },
                    placeholder: "Choose User Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            issue_by_id = get_current_user_id();
                        }
                        else {
                            issue_by_id = $("#lookup_issue_by").dxLookup("instance").option('value');
                            $('#hf_issue_by_id').val(issue_by_id);
                        }
                        $('#hf_issue_by_id').val(issue_by_id);
                    }

                });
                if ($("#hf_issue_by_id").val() != null || $("#hf_issue_by_id").val() != "") {
                    $("#lookup_issue_by").dxLookup('instance').option('value', $("#hf_issue_by_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Load User List :: End ");
}
//#endregion

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

//#region Qy Number Box set up
function numberbox() {
    $("#tb_issue_qty").dxNumberBox({


        placeholder: "Enter Qty",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);

            var total = parseInt($("#tb_def_qty").val() * $("#hf_qty_id").val());
            //$("#tb_total_issue").val(NumberWithCommas(total));
            $("#tb_total_issue").val(total);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0) {
                inputElement.value = 0;
            }
        }
    });

    $("#tb_price").dxNumberBox({


        placeholder: "Enter Price",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_price_id").val(data.value);
            var amount = parseInt($("#hf_qty_id").val() * $("#hf_price_id").val());
            $("#tb_total_cost").val(amount);
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 6)
                inputElement.value = inputElement.value.slice(0, 6);

            if (inputElement.value <= 0) {
                inputElement.value = 0;
            }
        }
    });
}
//#endregion

//#region UoM select Box initital Set Up
function Load_ItemUnit_Name_List(Newid) {
    DoLog("<-- Load Item Unit List :: Start");
    var new_uom = '';
    if (Newid.split('~')[1] == null) {
        new_uom = Newid;
    }
    else {
        new_uom = Newid.split('~')[0];
    }

    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: new_uom
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var DefaultVal = "";
                if (Newid.split('~')[1] == null) {
                    if (Newid != 'All') {
                        DefaultVal = JSON.parse(data.d)[0].ItemUOMID;
                    }
                    else {
                        DefaultVal = '';
                    }
                }
                else {
                    DefaultVal = Newid.split('~')[1];
                }
         
                $("#lookup_itemunit").dxLookup({
                    items: JSON.parse(data.d),
                    showClearButton: true,
                    showCancelButton: false,
                    valueExpr: 'ItemUOMID',
                    closeOnOutsideClick: true,
                    value: DefaultVal,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UomLabel;
                    },
                    placeholder: "Choose  Item Unit  Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_itemunit_id").val("");
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));

                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            //numberbox();

                        }

                    }


                });
                if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
                    $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
                }

            }
            DoLog("--> Load Item Unit List :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}
//#endregion UoM select Box initital Set Up

//#region Save Store Issue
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
function Save() {
    DoLog("--> Save Issue  :: Start ");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/SaveIssue",
        data: "{ " +
            "'issue_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'issue_no':'" + $("#tb_no").val() + "' " +
            ",'mr_id':'" + $("#tb_mr_id").val() + "' " +
            ",'issue_on':'" + issue_date + "' " +
            ",'status':'" + $("#hf_status_id").val() + "' " +
            ",'issue_by':'" + issue_by_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            ",'station':'" + $("#hf_station_id").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                UpdateStockBalance($("#tb_id").val());
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_no").val(data.d.toString().split('~')[2]);
                window.history.replaceState({}, document.title, "issue_detail?id=" + data.d.toString().split('~')[1]);       
                GetIssueDetail(data.d.toString().split('~')[1]);
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
            CheckStockData();
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Save Issue  :: End ");
}
var haveStock;
function SaveIssue() {
    if ($("#hf_status_id").val() == "Issued") {
        CheckAllStockBalance($("#tb_id").val());
        if (haveStock == false) {
            return;
        }
    }
    else {
        Save();
    }
}
//#endregion

//#region Checking Stock Detail For Button Disable
function CheckStockData() {
    if ($('#hf_status_id').val() == "Issued") {
        $('#save_btn').attr('disabled', '');
        $('#delete_btn').attr('disabled', '');
        $("#lookup_status").dxLookup({ disabled: true }).dxLookup("instance");
    }
    else {
        $('#save_btn').removeAttr('disabled');
        $('#delete_btn').removeAttr('disabled');
        $("#lookup_status").dxLookup({ disabled: false }).dxLookup("instance");
    }

    if (issue_qty > 0) {
        $('#save_item_btn').attr('disabled', '');
    }
    else {
        $('#save_item_btn').removeAttr('disabled');
    }
}
//#endregion

//#region New Store Issue Record
function LoadNew() {
    Pace.start();
    $("#tab_detail_header").html('Create New Issue');
    $("#tb_id").val("");
    $("#tb_no").val("");
    $("#tb_mr_no").val("");
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    $("#dtp_issue_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });

    $("#tb_remark").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxTextBox("instance").option('value', "");

    $("#hf_station_id").val("");
    $('#lookup_station').dxTextBox("instance").option('value', "");

    if ($("#hf_location_id").val() != "") {
        $("#lookup_location").dxTextBox({ disabled: true });
    }
    else {
        $("#lookup_location").dxTextBox({ disabled: false });
    }
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    CheckStockData();
    $("#tb_name").focus();

    if ((GetURLData('mr_id') != null && GetURLData('mr_id') != "") && (GetURLData('mr_no') != null && GetURLData('mr_no') != "") && (GetURLData('station_id') != null && GetURLData('station_id') != "")) {
        $("#tb_mr_id").val(GetURLData('mr_id'));
        $("#tb_mr_no").val(GetURLData('mr_no'));
        $("#hf_station_id").val(GetURLData('station_id'));
        $('#lookup_station').dxTextBox("instance").option('value', GetURLData('station_name'));

        SaveIssue();
        $("#hf_issue_by_id").val(get_current_user_id());

    }
    if ($("#hf_station_id").val() != "") {
        $("#lookup_station").dxTextBox({ disabled: true });
    }
    BindTable(0);
    $(".acceptCount").text(0);

    window.history.replaceState({}, document.title, "issue_detail");


}
//#endregion

//#region Store Issue Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteIssue");
}
function DeleteIssue() {
    DoLog("--> Delete Issue  :: Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/DeleteIssue",
        data: "{ " +
            "'issue_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                UpdateStockBalance($("#tb_id").val());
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
    DoLog("--> Delete Issue  :: End ");
}
//#endregion

//#region Load Store Issue Record
function GetIssueDetail(id) {
    DoLog("--> Get Issue  :: Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/GetIssueDetail",
        data: "{ " +
            "'issue_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["IssueID"]);

                $("#tab_detail_header").html(data.d["IssueNo"]);
                $("#tb_no").val(data.d["IssueNo"]);
                $("#tb_mr_no").val(data.d["MRNo"]);

                $("#hf_status_id").val(data.d["IssueStatus"]);
                Load_Status();

                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxTextBox("instance").option('value', data.d["LocationName"]);

                $("#hf_station_id").val(data.d["StationID"]);
                $('#lookup_station').dxTextBox("instance").option('value', data.d["StationName"]);

                $("#hf_issue_by_id").val(data.d["IssueBy"]);
                Load_User_List();
                $("#tb_mr_id").val(data.d["MRID"]);
                var issue_date = new Date(JsonDateToFormat(data.d["IssueOn"]));
                if (data.d["IssueOn"] == null) {
                    $("#dtp_issue_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_issue_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: issue_date
                    });
                }

                $("#tb_remark").val(data.d["Remark"]);

                Load_Issue_ItemList();

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                if ($("#hf_location_id").val() != "") {
                    $("#lookup_location").dxTextBox({ disabled: true });
                }
                if ($("#hf_station_id").val() != "") {
                    $("#lookup_station").dxTextBox({ disabled: true });
                }
                ShowSuccessMessage("Loaded.");
                CheckStockData();
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Get Issue  :: End ");
}
//#endregion

//#region URL Link
function GoIssueDetail() {
    window.open('issue_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/issue_list');
    }
    else {
        window.close();
    }

}
function GolocationDetail() {
    GotoPage('Portal/location_detail?id=' + $("#hf_location_id").val());

}
//#endregion

function GoUserDetail() {

    window.open('sysuser');
}

//#region Issue Item
function Load_Issue_ItemList() {
    DoLog("--> Load Issue Item List:: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/GetAllIssueItemDataJSON",
        data: "{ " +
            "'issue_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable(data.d);
                console.log("return_data", data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Load Issue Item List:: End ");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "Issue No",
            dataField: "IssueNo",
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Issue Date",
            dataField: "IssueOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Location Name",
            dataField: "LocationName",
            allowHeaderFiltering: false,
            width: 200,
            visible: false
        },
        {
            caption: "Requested MR No",
            dataField: "MRNo",
            allowHeaderFiltering: false,
            width: 150,
            visible: false
        },
        {
            dataField: "ItemName",
            caption: "Trade Name",
            allowHeaderFiltering: false,
            width: 150
        },
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            width: 150
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            allowEditing: false
        },
        {
            dataField: "RequestQty",
            caption: "Request",
            cssClass: 'cls',
            allowEditing: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 100
        },
        {
            dataField: "IssuedQty",
            caption: "Issued",
            cssClass: 'cls',
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 100
        },
        {
            dataField: "RemainQty",
            caption: "Remain",
            cssClass: 'cls',
            allowEditing: false,
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 100
        },
        {
            dataField: "IssueRemarks",
            caption: "Remarks",
            cssClass: 'cls',
            visible: false
        }
    ];
}

function BindTable(data) {
    Build_ColumnHeader();
    $(".acceptCount").text((JSON.parse(data)).length);
    var dataGrid = $("#gridContainer").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        keyExpr: "IssueItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Issue Item  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        wordWrapEnabled: true,
        hoverStateEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        paging: {
            pageSize: 10
        },
        pager: {
            visible: false,
            allowedPageSizes: [5, 10, 'all'],
            showPageSizeSelector: true,
            showInfo: true,
            showNavigationButtons: true
        },
        scrolling: {
            mode: "virtual"
        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;

            e.toolbarOptions.items.unshift({

                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Issue Item");
                }
            });
        },
        summary: {
            totalItems: [
                {
                    column: "ItemName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                }
            ]
        },
        height: 480,
        columns: Columns,
        editing: {
            mode: "form",
            useIcons: false,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: false
        },
        onExporting: function (e) {
            e.component.beginUpdate();
            e.component.columnOption("IssueNo", "visible", true);
            e.component.columnOption("IssueOn", "visible", true);
            e.component.columnOption("LocationName", "visible", true);
            e.component.columnOption("MRNo", "visible", true);
        },
        onExported: function (e) {
            e.component.columnOption("IssueNo", "visible", false);
            e.component.columnOption("IssueOn", "visible", false);
            e.component.columnOption("LocationName", "visible", false);
            e.component.columnOption("MRNo", "visible", false);
            e.component.endUpdate();
        },
        onContentReady: function (options) {
            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");

            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
      
        onRowClick: function (e) {    
            if (data) {

                GetIssueItemDetail(e.key, e.data["RefID"]);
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
//#endregion

//#region Get  issue Item Form 
var req_qty = 0, remain = 0, def_qty = 0, total = 0, total_remain = 0;
var issue_qty = 0, old_issue = 0;
var mr_remark = "";
var issue_barcode = "", ref_id = "";

function GetIssueItemDetail(id, refid) {
    DoLog("<-- Get Issue  Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/GetItem",
        data: "{ " +
            "'item_id':'" + id + "' " +
            ",'ref_id':'" + refid + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {


                $("#tb_item_id").val(data.d["IssueItemID"]);
                $("#refresh_item_btn").css("display", "block");

                req_qty = data.d["RequestQty"];
                remain = data.d["RemainQty"];
                $("#tb_req_qty").val(NumberWithCommas(remain));

                mr_remark = data.d["Remark"];
                issue_barcode = data.d["IssueBarcodes"];
                ref_id = data.d["RefID"];

                old_issue = data.d["IssueQty"];
                issue_qty = data.d["IssuedQty"];
                $("#hf_qty_id").val(data.d["IssuedQty"]);
                $("#tb_issue_qty").dxNumberBox(('instance')).option('value', data.d["IssuedQty"]);


                if (data.d["DefaultUnitQty"] != null)
                    def_qty = data.d["DefaultUnitQty"];
                $("#tb_def_qty").val(NumberWithCommas(def_qty));

                if (data.d["TotalIssueQty"] != null)
                    total = data.d["TotalIssueQty"];
                $("#tb_total_issue").val(NumberWithCommas(total));

                //#Start : Item Uom Bind for Unit
                $("#hf_itemunit_id").val(data.d["UnitID"]);            
                var uomName_list; var uomID_list;
                var uomObject_list = []; 
                if (data.d["UOMCombineLabels"] != null) {
                    uomName_list = data.d["UOMCombineLabels"].split('/');
                    uomID_list = data.d["UOMCombineIDs"] .split('/');

                   
                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);
                  //#End : Item Uom Bind for Unit
                $("#tb_remark2").val(data.d["IssueRemarks"]);
                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxTextBox("instance").option('value', data.d["ItemName"]);
                CheckStockBalance(data.d["ItemID"]);
                $("#hf_generic_name_id").val(data.d["GenericID"]);

                $('#lookup_generic_name').dxTextBox("instance").option('value', data.d["GenericName"]);
                generic_name = data.d["GenericName"];
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                CheckStockData();
                $("ul.parsley-errors-list").css("display", "none");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
          
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Get Issue  Item :: End");
}
//#endregion

//#region Save new issue Item Form 
function Save_StoreIssue_item() {
    DoLog("<-- Save Issue Item :: Start");
    //#region Save new issue Item Form Validation
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the  Issue Information First ");
    else
        Save_Issue_Item($("#tb_item_id").val(), ref_id, $("#hf_generic_name_id").val(), $("#hf_item_id").val(), $("#hf_qty_id").val(), issue_barcode, $("#hf_itemunit_id").val(), $("#tb_def_qty").val(), $("#tb_total_issue").val(), $("#tb_remark2").val());

    DoLog("-->Save Issue Item  :: End ");
}
function Save_Issue_Item(issue_item_id, ref_id, generic_id, item_id, issue_qty, issue_barcode, issue_uom, unit_qty, total_qty, remark) {

    $("#page-content2").loading();

    if (item_id == "" && generic_id == "") {
        ShowErrorBoxMessage("Please fill Trade Name or Generic Name.");
        $("#page-content2").loading('stop');
        return;
    }
    else if (ref_id == "" || ref_id == null) {
        ShowErrorBoxMessage("This item has no request. ");
        $("#page-content2").loading('stop');
        return;
    }
    else if (parseInt(bal) == 0) {
        ShowErrorBoxMessage(" Stock is not enough in this location. ");
        $("#page-content2").loading('stop');
        return;
    }
    else if (parseInt(issue_qty) > parseInt(remain)) {
        ShowErrorBoxMessage("Issue qty is greater than remain qty. ");
        $("#page-content2").loading('stop');
        return;
    }
    else if (parseInt(total_qty) > parseInt(bal)) {
        ShowErrorBoxMessage("Issue qty is greater than balance qty. ");
        $("#page-content2").loading('stop');
        return;
    }
      //#endregion Save new issue Item Form Validation
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssueItem.asmx/SaveIssueItem",
        data: "{ " +
            "'issue_item_id':'" + issue_item_id + "' " +
            ",'refId':'" + ref_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'issue_id':'" + $("#tb_id").val() + "' " +
            ",'generic_id':'" + generic_id + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'issue_qty':'" + issue_qty + "' " +
            ",'issue_barcode':'" + issue_barcode + "' " +
            ",'issue_uom':'" + issue_uom + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            ",'unit_qty':'" + unit_qty + "' " +
            ",'total_qty':'" + total_qty + "' " +
            ",'remark':'" + remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                UpdateStockBalance($("#tb_id").val());
                ShowSuccessMessage("Saved.");
                Load_Issue_ItemList();
                $("#page-content2").loading('stop');
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

//#region Refresh new issue Item Form (It reset MR Balnce and Issue Blanance to Original)
function Refresh_StoreIssue_item() {
    DoLog("<-- Refresh Issue Item :: Start");
    $("#panel_list_background").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/ResetIssueItemAndMrItem",
        data: "{ " +
            "'issue_id':'" + $("#tb_id").val() + "' " +
            ",'Issue_item_id':'" + $("#tb_item_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Refresh.");
                NewIssue_Item();
                Load_Issue_ItemList();     
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    $("#panel_list_background").loading('stop');
    DoLog("<-- Refresh Issue Item :: End");
}
//#endregion

//#region Load new issue Item Form
function NewIssue_Item() {
    DoLog("<-- New Stock In Item :: Start");
    $("#tb_item_id").val("");
    $("#tb_req_qty").val('');
    $("#hf_itemunit_id").val("");
    $("#lbl_balance").text("");
    $("#tb_def_qty").val('1');
    $("#tb_total_issue").val('');
    $("#tb_remark2").val("");
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxTextBox("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxTextBox("instance").option('value', "");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    numberbox();
    issue_qty = 0;
    CheckStockData();
    $("#lbl_addon").text("");
    $("#hf_qty_id").val('0');
    $("#tb_issue_qty").val('0');
    $("#tb_issue_qty").dxNumberBox('instance').option('value', 0);
    $("#lookup_item_no").dxTextBox('instance').focus();
    DoLog("--> New Stock In Item :: End ");
}
//#endregion

//#region Check All Stock Balance For Single item Save
var bal = 0;
function CheckStockBalance(item_id) {
    DoLog("<--Check Stock Balance by Item :: Start");
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data: "{ " +
            "'date':'" + issue_date + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#panel_list_background2").loading('stop');
                $("#lbl_balance").text(parseInt(data.d));
                bal = parseInt(data.d);
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<--Check Stock Balance by Item :: End");
}
//#endregion

//#region Check All Stock Balance After Completed Status Change
function CheckAllStockBalance(issue_id) {
    DoLog("<--Check Stock Balance by All :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_all_stock_balance",
        data: "{ " +
            "'date':'" + issue_date + "' " +
            ",'issue_id':'" + issue_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d == "Success") {
                haveStock = true;
                Save();
            }
            else {
                $('#hf_status_id').val("New");
                ShowErrorBoxMessage(data.d);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<--Check Stock Balance by All :: End");
}
//#endregion

//#region Single  Search
function do_single_search() {
    Pace.start();
    DoLog("<--Do Single Search :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVStoreIssue.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetIssueDetail(data.d.toString().split('~')[1]);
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
    DoLog("<--Do Single Search :: End");
}
//#endregion

//#region region Log
function GoToLog() {
    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}
//#endregion

//#region shortcut
function KeyBoardSaveEvent() {
    SaveIssue();
}

function KeyBoardRefreshEvent() {
    GetIssueDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion

//#region Search Location Panel
var tb_location_search_text = "";
function lookup_location() {
    $("#lookup_location").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            search_location();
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
                    search_location();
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
                    search_location_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
$(document).ready(function () {
    tb_location_search_text = $("#tb_location_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Location",
        onEnterKey: function (data) {
            Load_search_location_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_location_search = $("#popup_location_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                Load_search_location_List();
                BindTable_Location_SearchList("[]");
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();


            }
        });
});
var current_search_location_text_control = '';
function search_location() {
    current_search_location_text_control = "lookup_location";//Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.show();
}

//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location") {
        $("#hf_location_id").val("");
        $('#lookup_location').dxTextBox("instance").option('value', "");
        BindTable_Location_SearchList("[]");
    }

    var popup_location_search = $("#popup_location_search").dxPopup("instance");
    popup_location_search.hide();
}

/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_location_List() {
    DoLog("<-- Search Location :: Start");
    $("#panel_list_background5").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",      
    }).dxLoadPanel("instance");


    $("#panel_list_background5").dxLoadPanel("show");
 
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SearchStockLocationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_location_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Location_SearchList(data.d);
                console.log("return_data", data.d);
            }
            $("#panel_list_background5").dxLoadPanel("hide");
            DoLog("--> Search Location :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var ColumnLocation = [];
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [

        {
            dataField: "LocationName",
            caption: "Location Name",
            sortIndex: 0,
            sortOrder: "asc" ,
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "LocationCode",
            caption: "Location Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "LocationType",
            caption: "Location Type ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        }
    ];

}
var Location_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Location_SearchList(data) {
    Build_ColumnHeader_Location_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_LocationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "LocationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Location List",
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
                column: "LocationName",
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
        columns: ColumnLocation,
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
                var popup_location_search = $("#popup_location_search").dxPopup("instance");
                popup_location_search.hide();
                if (current_search_location_text_control == "lookup_location") {
                    $("input[id=hf_location_id]").parsley().reset();
                    $("#hf_location_id").val(data.LocationID);
                    $('#lookup_location').dxTextBox("instance").option('value', data.LocationName);

                }
                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_location_new() {
    tb_location_search_text.focus();
    GotoPageNewTab("portal/location_detail");
}

//#endregion

//#region Item Group Type Select Box
function Load_ItemGroupType() {
    var result = [
        {
            "ItemGroupID": "Pharmacy",
            "ItemGroupName": "Pharmacy"
        },
        {
            "ItemGroupID": "Medical Equipment",
            "ItemGroupName": "Medical Equipment"
        }
      
    ];

    $("#lookup_itemgrouptype").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'ItemGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.ItemGroupName;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_itemgrouptype').val("Pharmacy");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));
            }
        }
    });
    if ($("#hf_itemgrouptype").val() != null && $("#hf_itemgrouptype").val() != "" && $("#hf_itemgrouptype").val() != undefined) {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }
}
//#endregion

//#region Search Item Panel
Load_ItemGroupType();
var tb_Item_search_text = "";
var generic_name = "";
function lookup_item() {
    $("#lookup_item_no").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Type here to search",
        onEnterKey: function (data) {
            seach_item();
        },
        onValueChanged: function (data) {
            $("#tb_issue_qty").dxNumberBox(('instance')).focus();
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
                    seach_item();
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
                    search_item_new();
                    $('#item_grid').css('display', 'block');
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
function Setup_itemPopUp() {
    tb_item_search_text = $("#tb_item_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Item  no.",
        onEnterKey: function (data) {
            Load_search_item_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_item_search = $("#popup_item_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Item_SearchList("[]");

                tb_item_search_text.option('value', '');
                tb_item_search_text.focus();
                Load_ItemGroupType();

            }
        });
}
var current_search_item_text_control = '';
function seach_item() {
    current_search_item_text_control = "lookup_item_no";//Search engine change
    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    $('#hf_itemgrouptype').val("Pharmacy");
    Load_ItemGroupType();

    popup_item_search.show();

}
//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        $("#tb_item_id").val("");    
        $('#lookup_item_no').dxTextBox("instance").option('value', "");
        $('#hf_itemgrouptype').val("Pharmacy");
        Load_ItemGroupType();
        BindTable_Item_SearchList("[]");
    }


    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.hide();
}


/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_item_List() {
    DoLog("<-- Search Item Advance List :: Start");

    $("#panel_list_background4").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
    }).dxLoadPanel("instance");


    $("#panel_list_background4").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + $("#hf_itemgrouptype").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                console.log("return_data", data.d);
            }
            $("#panel_list_background4").dxLoadPanel("hide");
            DoLog("<-- Search Item Advance List :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [
        {
            dataField: "ItemName",
            caption: "Trade Name",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "asc" ,
            allowHeaderFiltering: true
        },
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },

        {
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemGroupName",
            caption: "Billing Category ",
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
var Item_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Item_SearchList(data) {
    Build_ColumnHeader_Items_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_ItemSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Irem No List",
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
                column: "ItemNo",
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
        columns: ColumnItemss,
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
                var popup_item_search = $("#popup_item_search").dxPopup("instance");
                popup_item_search.hide();
                if (current_search_item_text_control == "lookup_item_no") {
                    $('#hf_itemgrouptype').val("Pharmacy");
                    Load_ItemGroupType();
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxTextBox("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    CheckStockBalance(data.ItemID);
                    $("#hf_generic_name_id").val(data.GenericID);
                    $('#lookup_generic_name').dxTextBox("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
                    if ($('#hf_generic_name_id').val() == "") {
                        $("#tb_qty").dxNumberBox(('instance')).option('value', 1);
                        $('#tb_def_qty').val(1);
                        $('#tb_total_issue').val(1);
                    }
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

function search_item_new() {
    tb_item_search_text.focus();
    GotoPageNewTab("portal/item");
}
//#endregion

//#region Search Station Panel
var tb_station_search_text;
function lookup_station() {
    $("#lookup_station").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Station",
        onEnterKey: function (data) {
            search_station();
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
                    search_station();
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
                    search_station_new();
                }
            }
        }
        ]
    }).dxTextBox("instance");
}
$(document).ready(function () {
    tb_station_search_text = $("#tb_station_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Station",
        onEnterKey: function (data) {
            Load_search_station_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_station_search = $("#popup_station_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Station",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                Load_search_station_List();
                BindTable_Station_SearchList("[]");
                tb_station_search_text.option('value', '');
                tb_station_search_text.focus();
            }
        });
});

var current_search_station_text_control = '';
function search_station() {
    current_search_station_text_control = "lookup_station";//Search engine change
    var popup_location_search = $("#popup_station_search").dxPopup("instance");
    popup_location_search.show();
}
//Clear Value
function search_station_clear_value() {
    if (current_search_station_text_control == "lookup_station") {
        $("#hf_station_id").val("");
        $('#lookup_station').dxTextBox("instance").option('value', "");
        BindTable_Station_SearchList("[]");
    }
    var popup_station_search = $("#popup_station_search").dxPopup("instance");
    popup_station_search.hide();
}

/* function Load_search_visit_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_station_List() {
    DoLog("<-- Search Station :: Start");
    $("#panel_list_background6").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",     
    }).dxLoadPanel("instance");

    $("#panel_list_background6").dxLoadPanel("show");  
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/SearchAllStationDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_station_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Station_SearchList(data.d);
                console.log("return_data", data.d);
         
            }
            $("#panel_list_background6").dxLoadPanel("hide");
            DoLog("--> Search Station :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var ColumnStation = [];
function Build_ColumnHeader_Station_search() {
    ColumnStation = [

        {
            dataField: "StationName",
            caption: "Station Name",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "asc" ,
            allowHeaderFiltering: true,
        },
        {
            dataField: "StationCode",
            caption: "Station Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Address",
            caption: "Address",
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
var Station_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_Station_SearchList(data) {
    Build_ColumnHeader_Station_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_StationSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "StationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Station List",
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
                column: "StationName",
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
        columns: ColumnStation,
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
                var popup_location_search = $("#popup_station_search").dxPopup("instance");
                popup_location_search.hide();
                if (current_search_station_text_control == "lookup_station") {
                    $("#hf_station_id").val(data.StationID);
                    $('#lookup_station').dxTextBox("instance").option('value', data.StationName);
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
function search_station_new() {
    tb_station_search_text.focus();
    GotoPageNewTab("portal/station");
}
//#endregion

//#region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    console.log("<-- Update Stock Balance  :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "store_issue" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                NewIssue_Item();
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    console.log("<-- Update Stock Balance  :: End");
}
//#endregion

//#region Update MR balance
function UpdateStockRequestBalance(requestID) {
    console.log("<-- Update MR  Balance  :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_StockRequest.asmx/update_stock_request",
        data: "{ " +
            "'requestType':'" + "material request" + "' " +
            ",'requestID':'" + requestID + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                NewIssue_Item();
            }

            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    console.log("<-- Update MR  Balance  :: End");
}
//#endregion

//#region Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Generic Name",
        onEnterKey: function (data) {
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

//New Item Generic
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
    $("#panel_list_background3").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        visible: false,
        showIndicator: true,
        showPane: true,
        shading: true,
        closeOnOutsideClick: false,
        message: "Searching ...",
        onShown: function () {
        },
        onHidden: function () {
        }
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
}

var Column_itemgeneric = [];
function Build_ColumnHeader_Itemgeneric_search() {
    Column_itemgeneric = [
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            sortIndex: 0,
            sortOrder: "asc" ,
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
//#endregion Search item Generic