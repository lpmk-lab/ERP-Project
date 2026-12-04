/* URL and Title of Order Page Edit */
$('title').html(get_current_organization_title() + "InPatient Detail");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_Inpatient').addClass('active-link');
AutoScrollToGroupMenu('menu_Inpatient');
$("#tab-main").tabs();
Setup_Expire_from_PopUp();
var itemExpireSavePackage = "";
var isSaveEvtDisable = false;
//regoin Hiding All id of look up combo box
lookup_customer();
Setup_Customer_PopUp();
Load_AutoComplete_Customer_List();
var isReload = true;
Load_AutoComplete_Location_List();
lookup_service();
lookup_location();
Setup_Location_PopUp();
loadseriveList();
lookup_service_person();
loadservice_personList("");
$('#hf_itemgrouptype').val("Medical Treatment");
$("#hf_status_id").hide();
$("#hf_customer_id").hide();
$("#hf_service_id").hide();
Load_Status();
Load_ItemUnit_Name_List("All");
//#region expire Date
var total = 0;
var invoice_item_id = "";
//var $discPercentNumberBox = $('#tb_discount_percent');
//var $discountPercent = $('#hf_discount_percent');
//end Region
//Load_ItemUnit_Name_List("All");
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
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getCovQty($("#lookup_itemunit").dxLookup("instance").option('value'));
                            getPrice($("#lookup_itemunit").dxLookup("instance").option('value'));
                        }
                        DoLog("--> Load Item Unit List :: End ");
                    }


                });
                if ($("#hf_itemunit_id").val() != null || $("#hf_itemunit_id").val() != "") {
                    $("#lookup_itemunit").dxLookup('instance').option('value', $("#hf_itemunit_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//rebuild__order_item_table('[]');
numberbox();
lookup_item();
Load_AutoComplete_Item_List();
CheckOTStatus();
//Region Create Status Combo Box (devexpress look up )
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status:: Start");
    var result = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "Completed",
            "StatusName": "Completed"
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
                status_id = "New";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
                $('#hf_status_id').val(status_id);
            }
            $('#hf_status_id').val(status_id);
            DoLog("--> Load Status :: End ");
        }

    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }

}
//#endregion

//#region Functions for Check Status
function CheckOTStatus() {
    if (status_id != 'New') {
        $("#save_ot").attr('disabled', 'disabled');
        $("#Print_invoice").removeAttr('disabled');

        $("#delete_ot").attr('disabled', 'disabled');
        $("#btn_service_save").attr('disabled', 'disabled');
        $("#save_item").attr('disabled', 'disabled');
        $("#new_item").attr('disabled', 'disabled');

        $("#add_service").prop("disabled", true);
        $("#btn_item_close").prop("disabled", true);

        isSaveEvtDisable = true;
        $("#gv_otItem").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false
            }
        }).dxDataGrid("instance");
        $("#gv_service").dxDataGrid({
            editing: {
                allowDeleting: false,
                confirmDelete: false
            }
        }).dxDataGrid("instance");
    }
    else {
        $("#save_ot").removeAttr('disabled');
        $("#Print_invoice").attr('disabled', 'disabled');
        $("#delete_ot").removeAttr('disabled');
        $("#btn_service_save").removeAttr('disabled');
        $("#save_item").removeAttr('disabled');
        $("#new_item").removeAttr('disabled');

        $("#add_service").prop("disabled", false);
        $("#btn_item_close").prop("disabled", false);


        isSaveEvtDisable = false;
        $("#gv_otItem").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true
            }
        }).dxDataGrid("instance");
        $("#gv_service").dxDataGrid({
            editing: {
                allowDeleting: true,
                confirmDelete: true
            }
        }).dxDataGrid("instance");
    }

}

//#endregion

/* function Name -ConvertDateTime (sdate)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To Change the devexpress Date Time box Selected DateTime Value To Date String Format(eg-2020/08/01 23:06 AM)
   Parameters :DateTime Fromat From devexpress DateTime box
    Return     : Date Time String Format(eg-2020/08/01 23:06 AM)
  */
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

// region Creating Devexpress Date Time Box 
var ot_date = ConvertDateTime(new Date());
$("#dtp_ot_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        ot_date = ConvertDateTime($("#dtp_ot_on").dxDateBox('instance').option('value'));
    }
});
var admission_date = ConvertDateTime(new Date());
$("#dtp_admission_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        admission_date = ConvertDateTime($("#dtp_admission_on").dxDateBox('instance').option('value'));
    }
});
//end Region

var tb_customer_search_text;
var popup_customer_search;
var current_search_customer_text_control = "";

//Creating  look up box 
function lookup_customer() {
    $("#lookup_customer").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Patient",
        onEnterKey: function (data) {
            $("#lookup_location").dxAutocomplete("instance").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_customer_id").val(data.selectedItem.CustomerID);
                $("#hf_customer_no").val(data.selectedItem.CustomerCode);
                $("input[id=hf_customer_id]").parsley().reset();
                GetDeposit();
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
                    search_customer();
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
                    search_customer_from();
                }
            }
        }
        ]
    }).dxAutocomplete("instance");
}
//Search the information

function Setup_Customer_PopUp() {
    tb_customer_search_text = $("#tb_customer_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient",
        onEnterKey: function (data) {
            Load_search_customer_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_customer_search = $("#popup_customer_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the Patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Customer_SearchList("[]");
                tb_customer_search_text.option('value', '');
                tb_customer_search_text.focus();

            }
        });
}
function search_customer() {
    current_search_customer_text_control = "lookup_customer"; //Search engine change
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.show();
}
//Clear Value
function search_customer_clear_value() {
    if (current_search_customer_text_control == "lookup_customer") {

        $("#hf_customer_id").val("");
        $("#hf_customer_no").val("");
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.hide();
}
//New Customer
function search_customer_new() {
    GotoPageNewTab("portal/mst_patient");
    tb_customer_search_text.focus();
}



/* function Load_search_customer_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Customer List fromSearchAllCustomerDetailJSON web API and bind advence search list table calling BindTable_Customer_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_customer_List() {
    DoLog("<-- Search Customer :: Start");
    $("#panel_list_background2").dxLoadPanel({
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
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background2").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SearchAllCustomerDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_customer_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Customer_SearchList(data.d);
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Customer  :: End");
        },
        error: function (xhr, msg) {
            $("#panel_list_background2").dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_Customer_List() {
    DoLog("<-- Search AutoComplete Customer :: Start");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetAllCustomerJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_customer").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'CustomerName_Code'
                });
                if ($("#hf_customer_id").val() == "" || $("#hf_customer_id").val() == null) {
                    $("#hf_customer_id").val("");
                    $("#hf_customer_no").val("");
                    $('#lookup_customer').dxAutocomplete("instance").option('value', "");
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search AutoComplete Customer  :: End");
}
/*Build Column Show the Customer Data
  */
var Columns = [];
function Build_ColumnHeader_Customer_search() {
    Columns = [
        {
            dataField: "CustomerName",
            caption: "Patient Name",
            cssClass: 'cls'
        },
        {
            dataField: "CustomerCode",
            caption: "Patient Code",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "ContactInfo",
            cssClass: 'cls'
        }
    ];
}
/* function BindTable_Customer_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Customer   List to Devexpress Table /This function is call from Load_search_customer_List function
    Parameters : Customer List Json Format String
    Return     : Table of Customer List
  */
function BindTable_Customer_SearchList(data) {
    Build_ColumnHeader_Customer_search();

    var dataGrid = $("#gridContainer_customerSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "CustomerID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Customer Name List",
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
                column: "CustomerCode",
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
        columns: Columns,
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
                var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
                popup_customer_search.hide();
                if (current_search_customer_text_control == "lookup_customer") {
                    $("#hf_customer_id").val(data.CustomerID);
                    $("#hf_customer_no").val(data.CustomerCode);
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.CustomerName_Code);
                    $("input[id=hf_customer_id]").parsley().reset();
                    GetDeposit();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

}

//#endregion

//START:: Search Location Panel
var tb_location_search_text;
function lookup_location() {
    $("#lookup_location").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Location",
        onEnterKey: function (data) {
            $("#tb_payment").dxNumberBox('instance').focus();

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_location_id").val(data.selectedItem.LocationID);
                $("input[id=hf_location_id]").parsley().reset();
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
                    seach_location();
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
                    search_location_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
function Setup_Location_PopUp() {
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
            height: 650,
            title: "Search the Location",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Location_SearchList("[]");
                Load_search_location_List();
                tb_location_search_text.option('value', '');
                tb_location_search_text.focus();
            }
        });
}
var current_search_location_text_control = '';
function seach_location() {
    current_search_location_text_control = "lookup_location";//Search engine change
    var popup_location_search = $("#popup_location_search").dxPopup("instance");

    popup_location_search.show();
}
//Clear Value
function search_location_clear_value() {
    if (current_search_location_text_control == "lookup_location") {
        $("#hf_location_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_location').dxAutocomplete("instance").option('value', "");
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
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background6").dxLoadPanel("hide");
            DoLog("--> Search Location :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_Location_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetAllLocationJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_location").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'LocationName'
                });
                //$("#hf_location_id").val("");
                //$('#lookup_location').dxAutocomplete("instance").option('value', "");
            }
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
                //GoPatientDetail(data.PatientID);

                if (current_search_location_text_control == "lookup_location") {

                    $("#hf_location_id").val(data.LocationID);

                    $('#lookup_location').dxAutocomplete("instance").option('value', data.LocationName);
                    $("#tb_payment").dxNumberBox('instance').focus();

                }
                $("input[id=hf_location_id]").parsley().reset();
                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance");

}
function search_location_new() {
    GotoPageNewTab("portal/location_detail");
    tb_location_search_text.focus();
}

//END:: Search Location Panel

//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

    Load_Status();
    //Load_location_List();

    GetInPatientDetail(GetURLData('id'));

}
else if (GetURLData('Ot_Id') != null && GetURLData('Ot_Id') != "") {
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', "New");
    Pace.start();
    //$("#hf_order_id").val(GetURLData('visit_id'));
    //$('#lookup_order').dxTextBox("instance").option('value', GetURLData('order_no')); 
    $("#hf_customer_id").val(GetURLData('customer_id'));
    $("#tb_ot_id").val(GetURLData('Ot_Id'));
    $('#lookup_customer').dxAutocomplete("instance").option('value', GetURLData('customer_name'));
    $("#tb_deposit").val(GetURLData('deposit'));
    $("#tb_OT_total").val(GetURLData('Remain'));
    $("#tb_Final_total").val(GetURLData('Remain'));
    $("#tb_bal").val(GetURLData('Remain'));
    $("#lookup_location").dxAutocomplete(('instance')).focus();
}
else {
    Load_Status();
    //Load_location_List();

    LoadNew();
}
//endregion
//#region New Record
/* function Name -LoadNew ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:All text box ,Date box,Commbo box clean by Clicking New button
   Call from : DeleteVisit
    */
function LoadNew() {
    DoLog("<-- Load New :: Start");
    Pace.start();
    $('title').html(get_current_organization_title() + "InPatient Detail");
    $("#tab_detail_header").html('Create New InPatient');
    Load_Status();
    $("#tb_id").val("");
    $("#tb_ot_id").val("");
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', "New");
    status_id = "New";

    $("#dtp_ot_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    $("#tb_sale_person").val("");
    $("#dtp_admission_on").dxDateBox({
        type: "datetime",
        value: new Date()
    });
    $("#tb_remark").val("");
    isSaveEvtDisable = false;

    $("#tb_IPNo").html("");
    $("#tb_IPNo_bredcrud").css("display", "none");

    $("#tb_total").val("0");
    $("#tb_OT_total").val("0");
    $("#tb_Final_total").val("0");
    $("#tb_deposit").val("0");

    $("#tb_payment").dxNumberBox(('instance')).option('value', 0);
    $("#tb_bal").val("0");
    $("#hf_location_id").val(get_location_id());
    $('#lookup_location').dxAutocomplete("instance").option('value', get_location());

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('#cb_usedeposit').prop('checked', false);
    $('.parsley-errors-list').hide();

    $("#hf_customer_id").val("");
    $("#hf_customer_no").val("");
    $('#lookup_customer').dxAutocomplete("instance").option('value', "");

    $("#gv_otItem").find(".modal-title").html("");
    CheckOTStatus();
    rebuild__invoice_item_table('');
    NewInvoiceItem();
    $("#add_service").prop("disabled", false);
    $("#btn_item_close").prop("disabled", false);
    var data = '';
    rebuild__service_table(data);

    //NewInPatientService();
    CloseItemDetailForm();
    $("#tb_remark").val("");
    $("#lookup_customer").dxAutocomplete(('instance')).focus();


    $("#tb_tax").val("0");
    $("#tb_tax_percent").val("0");
    $("#tb_discount_percent_summary").val("0");
    $("#tb_disc_summary").val("0");

    window.history.replaceState({}, document.title, "inpatient_invoice");
    DoLog("--> Load New :: End ");
}
//#endregion
//#region Save 
/* function Name -SaveRecordVerification ()
  Description- this function is used to check parsley check in form item
  return-if at least one need form items is forgetted to fill is return Warnning label in under this from item
  Call from -SaveVisit
  */
function SaveRecordVerification() {
    var parsleyForm = $('#Inpatient_Form_detail').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        //hf_patient_no_id
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}

/* function Name -SaveInPatient ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Save Visit record through SaveVisit Api when Click Save Button
   Parameters :Visit form Item Data
    Return     :Sussess Message and Visit ID  */
function SaveInPatient(event) {
    var isConcurrent = IsAnotherUserLogin();
    $("#save_ot").prop("disabled", true);
    if (status_id == "Completed" && parseInt($("#tb_bal").val().split(',').join('')) > 0) {
        ShowErrorBoxMessage("Oops. Remain Must be Zero to Complete Voucher");
        $("#save_ot").prop("disabled", false);
        return;
    }
    if (status_id == "Completed" && $("#cb_usedeposit").prop("checked") == true && (parseInt($("#tb_deposit").val().split(',').join('')) - parseInt($("#tb_Final_total").val().split(',').join(''))) > 0) {
        var Deposit_Refund = parseInt($("#tb_deposit").val().split(',').join('')) - parseInt($("#tb_Final_total").val().split(',').join(''));
        //ShowErrorBoxMessage(parseInt($("#tb_deposit").val().split(',').join('')) - parseInt($("#tb_Final_total").val().split(',').join('')) + "Will be Refund");
        Lobibox.alert("info", //AVAILABLE TYPES: "error", "info", "success", "warning"
            {
                msg: "Deposit Remain " + Deposit_Refund + "  Will be Refund " + "."
            });
        //return;
    }
    if (!isConcurrent) {
        DoLog("<-- Save v :: Start");
        if (SaveRecordVerification() == false) {
            $("#save_ot").prop("disabled", false);
            return;
        }
   
        $("#INpatient_Form_Panel").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/SaveInpatient",
            data: "{ " +
                "'inpatient_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'patient_id':'" + $("#hf_customer_id").val() + "' " +
                ",'start_on':'" + ot_date + "' " +
                ",'admission_on':'" + admission_date + "' " +
                ",'status':'" + status_id + "' " +
                ",'totalcost':'" + $("#tb_total").val() + "' " +
                ",'deposit':'" + $("#tb_deposit").val() + "' " +
                ",'Payment':'" + $("#hf_payment").val() + "' " +
                ",'Remain':'" + $('#tb_bal').val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'location_id':'" + $("#hf_location_id").val() + "' " +
                ",'remark':'" + $("#tb_remark").val() + "' " +
                ",'ot_voucherId':'" + $("#tb_ot_id").val() + "' " +
                ",'ot_amount':'" + $("#tb_OT_total").val() + "' " +
                ",'final_amount':'" + $("#tb_Final_total").val() + "' " +
                ",'staffBy_id':'" + "" + "' " +
                ",'use_deposit':'" + $("#cb_usedeposit").is(":checked") + "' " +
                ",'tax_amount':'" + $("#tb_tax").val() + "' " +
                ",'tax_percent':'" + $("#tb_tax_percent").val() + "' " +
                ",'disc_amount':'" + $("#tb_disc_summary").val() + "' " +
                ",'disc_percent':'" + $("#tb_discount_percent_summary").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            asyn: false,
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#INpatient_Form_Panel").loading('stop');
                    ShowSuccessMessage("Saved.");
                    UpdateStockBalance($("#tb_id").val());
                    $("#tb_id").val(data.d.toString().split('~')[1]);

                    $("#tb_IPNo").html(data.d.toString().split('~')[2]);
                    $("#tb_IPNo_bredcrud").css("display", "block");
                    window.history.replaceState({}, document.title, "inpatient_invoice?id=" + data.d.toString().split('~')[1]);
                    GetInPatientDetail(data.d.toString().split('~')[1]);
                    if (event == "True") {
                        saveServiceToDb();
                    }
                    if (event == "null") {
                        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
                    }
                    CheckOTStatus();
                    $("#lookup_service").dxAutocomplete(('instance')).focus();
                }
                else if (data.d.toString().split('~')[0] == "Error") {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    $("#INpatient_Form_Panel").loading('stop');
                    scrollToDiv('#tab-main');
                }

                else {
                    $("#INpatient_Form_Panel").loading('stop');
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
                $("#save_ot").prop("disabled", false);
                DoLog("-->Save InPatient :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

    }
}


//#endregion

//#region Delete

/* function Name -DeleteRecordConfirmation ()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Delete visit Record through DeleteVisit API
     Parameters :visit_id,user_id,Request_id
    Return     :Delete Message and Clean All Form Data (By Calling Load New)  */
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteInpatient");
}
function DeleteInpatient() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete InPatient :: Start");
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/DeleteInPatient",
            data: "{ " +
                "'inpatient_id':'" + $("#tb_id").val() + "' " +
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

                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }

                $("#panel_list_background").loading('stop');
                DoLog("--> Delete InPatient :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

    }
}

//#endregion

//#region Load Record
/* function Name -GetInviceDetail (id)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description:Get Detial of Selected Visit record From GetInviceDetail Web API and Show in All Form Items
     Parameters :id (visit_id) and RequestID
     call from : if URL link carry Id , this function will call at form load.
  */


function GetInPatientDetail(id) {
    DoLog("<-- Get InPatient Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/GetInpatient",
        data: "{ " +
            "'inpatient_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["InPatientVoucherID"]);

                $("#tb_ot_id").val(data.d["OTVoucherID"]);
                $("#tab_detail_header").html(data.d["InPatientVoucherNo"]);
                $("#tb_IPNo").html(data.d["InPatientVoucherNo"]);
                $("#tb_IPNo_bredcrud").css("display", "InPatientVoucherNo");
                $('title').html(data.d["InPatientVoucherNo"] + " | InPatient Detail");
                cost = data.d["TotalCost"];
                $("#tb_total").val(NumberWithCommas(cost));
                Ot_cost = data.d["OTAmount"];
                $("#tb_OT_total").val(NumberWithCommas(Ot_cost));
                total_cost = data.d["FinalAmount"];
                $("#tb_Final_total").val(NumberWithCommas(total_cost));
                if (data.d['IsUseDeposit'] == true)
                    $("#cb_usedeposit").prop("checked", true);
                else
                    $("#cb_usedeposit").prop("checked", false);

                payment = data.d["PayAmount"];
                $("#tb_payment").dxNumberBox(('instance')).option('value', payment);

                bal = parseInt(data.d["Remain"]);
                $("#tb_bal").val(NumberWithCommas(bal));

                $("#tb_deposit").val(NumberWithCommas(data.d["DepositAmount"]));

                $("#hf_status_id").val(data.d["VoucherStatus"]);
                status_id = data.d["VoucherStatus"];
                $("#tb_remark").val(data.d["Remark"]);
                $("#lookup_status").dxLookup('instance').option('value', status_id);
                //Load_item_Lists();
                
                var StartOn = new Date(JsonDateToFormat(data.d["VoucherDate"]));
                if (data.d["VoucherDate"] == null) {
                    $("#dtp_ot_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_ot_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: StartOn
                    });
                }

                var AdmissionOn = new Date(JsonDateToFormat(data.d["AdmissionDate"]));
                if (data.d["AdmissionDate"] == null) {
                    $("#dtp_admission_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_admission_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: AdmissionOn
                    });
                }
                //Load_uon_Lists('All');
                //BindInvoiceItem(data.d["InvoiceID"]);

                $("#tb_tax").val(NumberWithCommas(data.d["TaxAmount"] ?? 0));
                $("#tb_tax_percent").val(data.d["TaxPercent"]);
                $("#tb_disc_summary").val(NumberWithCommas(data.d["DiscountAmount"] ?? 0));
                $("#tb_discount_percent_summary").val(data.d["DiscountPercent"]);

                status = data.d["VoucherStatus"];


                $("#hf_customer_id").val(data.d["PatientID"]);
                $("#hf_customer_no").val(data.d["CustomerCode"]);
                $("#hf_location_id").val(data.d["LocationID"]);
                $('#lookup_location').dxAutocomplete("instance").option('value', data.d["LocationName"]);

                $('#lookup_customer').dxAutocomplete("instance").option('value', data.d["CustomerName"] + "(" + data.d["ContactPerson"] + ")" );
                BindService(data.d["InPatientVoucherID"]);
                BindInvoiceItem(data.d["InPatientVoucherID"]);
               // NewInPatientService();
                $("#serviceDetailform").hide();
                $("#tb_sale_person").val(data.d["OperatorName"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                CheckOTStatus();
                
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get InPatient Detail :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion

checkedSinglePage();
/* function UrlClose()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To redirect the visit list page when Click Close

  */
function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/inpatient_invoices');
    }
    else {
        window.close();
    }

}
//#region shortcut
var pressed = false;
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable) {
        if (!pressed) {
            pressed = true;
            return setTimeout(function () {
        SaveInPatient("False");
 pressed = false;
            }, 1000);
        }

    }
}
    
function KeyForItemForm() {
    $("#lookup_item_no").dxAutocomplete("instance").focus();
    window.scrollTo(0, document.body.scrollHeight);
}

function KeyBoardRefreshEvent() {
    GetInPatientDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion shortcut
//#region Servic  Load List

function BindService(service_id) {
    DoLog("<-- Load  Service Person List  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientService.asmx/GetAllInPatientServicesDataJSONbyOT",
        data: JSON.stringify({
            inpatient_id: $("#tb_id").val(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__service_table(data.d);
                //CheckOTStatus();
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-- Load  Service Person List  :: End");
}
var Columns_Service = [];
function Build_ColumnHeader() {
    Columns_Service = [
        {
            caption: "Service Type",
            dataField: "ServiceTypeName",
            allowHeaderFiltering: true,
           // width: "25%"
        },
        {
            dataField: "ServicePrice",
            caption: "Service Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
           //   width: "15%"
        },
        {
            caption: "Service Person",
            dataField: "ServiceSubCateName",
            allowHeaderFiltering: true,
           // width: "20%"
        },

        {
            dataField: "Price",
            caption: "Person Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
           // width: "10%"
        }, {
            dataField: "Time",
            caption: "Time",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            //width: "5%"
        },
        {
            dataField: "Total",
            caption: "Cost",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
           // width: "10%",
            visible: false,
        },
        {
            dataField: "Balance",
            caption: "Total Amount",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
          //  width: "10%"
        },
        {
            caption: "Is STFOC",
            dataField: "IsSTFOC",
            datatype: "checkbox",
            allowHeaderFiltering: false,
          //  width: "5%",
            cssClass: 'cls',
        },
        {
            caption: "Is SPFOC",
            dataField: "IsSPFOC",
            datatype: "checkbox",
            allowHeaderFiltering: false,
            //width: "5%",
            cssClass: 'cls',
        },

    ];
}

function rebuild__service_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    $(".ServiceAcceptCount").text(result.length);
    var dataGrid = $("#gv_service").dxDataGrid({
        width: "100%",
        rowAlternationEnabled: true,
        dataSource: result,
        showBorders: true,
        keyExpr: "InPatientServiceID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Service List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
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
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: true,
        showColumnLines: true,
        searchPanel: {
            visible: false
        }, columns: Columns_Service
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        summary: {
            totalItems: [
                {
                    column: "Balance",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: "{0}"
                }]
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                $("#serviceDetailform").show();
                $("#tb_serive_id").val(selectedItems.data["InPatientServiceID"]);

                $("#hf_service_person_id").val(selectedItems.data["ServiceTypePersonID"]);
                $('#lookup_service_person').dxAutocomplete("instance").option('value', selectedItems.data["ServiceSubCateName"]);
                $("#hf_service_id").val(selectedItems.data["ServiceTypeID"]);
                $('#lookup_service').dxAutocomplete("instance").option('value', selectedItems.data["ServiceTypeName"]);
                $("#cb_is_stfoc").prop('checked', selectedItems.data["IsSTFOC"]);
                $("#cb_is_spfoc").prop('checked', selectedItems.data["IsSPFOC"]);
                $("#tb_service_price").val(NumberWithCommas(selectedItems.data["Price"]));
                $("#tb_service_type_price").val(NumberWithCommas(selectedItems.data["ServicePrice"]));
                $("#tb_service_time").val(NumberWithCommas(selectedItems.data["Time"]));
                $("#tb_service_cost").val(NumberWithCommas(selectedItems.data["Total"]));
                $("#tb_discount_percent").val(NumberWithCommas(selectedItems.data["DiscountPercentage"]));
                $("#tb_service_balance").val(NumberWithCommas(selectedItems.data["Balance"]));
                $("#tb_discount_amount").val(NumberWithCommas(selectedItems.data["DiscountAmount"]));
            }
        },
        onRowRemoved: function (e) {
            deleteService(e.data.InPatientServiceID);
        },
        onCellPrepared: function (e) {
            //var status = $('#hf_status').val();
            if (status == "Completed") {
                $(".dx-link-delete").remove();
            };
        }
    }).dxDataGrid("instance");
}


//#endregion
//START::Search Service Panel

//Creating  look up box 
function lookup_service() {
    $("#lookup_service").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Service Type",
        onEnterKey: function (data) {
            //$("#tb_price").focus();
        },
        onValueChanged: function (data) {
            if (data.value == null || data.value == "") {
                
                $("#tb_serive_id").val("");
                $("#hf_service_id").val("");
                $("#tb_service_type_price").val("0");
                CalculateTotal();
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                
                $("#hf_service_id").val(data.selectedItem.ServiceTypeID);
                $("#tb_service_type_price").val(NumberWithCommas(data.selectedItem.Price));
                loadservice_personList(data.selectedItem.ServiceTypeID);
                CalculateTotal();
                //if (data.selectedItem.ServiceTypeName == "Clinic Fee") {
                //    $('#tb_service_price').focus();
                //    $("#tb_service_price").val("4000");
                //    $("#tb_service_time").val("1");

                //} else {
                //    $("#lookup_service_person").dxAutocomplete(('instance')).focus();
                //}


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
                    search_service();
                    $('#service_grid').css('display', 'block');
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
                    search_service_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
//Search the information
function search_service() {
    //if ($("#hf_speciality_id").val() != '') {
    current_search_service_text_control = "lookup_service"; //Search engine change
    var popup_service_search = $("#popup_service_search").dxPopup().dxPopup("instance");
    popup_service_search.show();
    //} else {
    //    ShowErrorMessage("Please select the speciality first");
    //}

}
//Clear Value
function search_service_clear_value() {

    if (current_search_service_text_control == "lookup_service") {
        $("#hf_service_id").val("");
        $('#lookup_service').dxAutocomplete("instance").option('value', "");
        BindTable_serive_SearchList("[]");
    }
    var popup_service_search = $("#popup_service_search").dxPopup("instance");
    popup_service_search.hide();
}
//New Patient
function search_service_new() {
    GotoPageNewTab("portal/service_type");
    tb_serive_search_text.focus();
}

var tb_serive_search_text;
var popup_service_search;
var current_search_service_text_control = "";
/* Description : Getting item list
   Return      : Json object string of item list */
function loadseriveList() {
    DoLog("<-- Load Service  List:: Start");
    //$itemPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/GetAllServiceDataJSONAutoComplete",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            searchText: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                //Item_DataGrid.option('dataSource', JSON.parse(data.d));
                $("#lookup_service").dxAutocomplete({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'ServiceTypeName'
                });


            }
            //$itemPanel.dxLoadPanel("hide");
            DoLog("<-- Load Service List:: End");
        },
        error: function (xhr, msg) {
            //$itemPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_serive_search_text = $("#tb_service_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Service Type name.",
        onEnterKey: function (data) {
            Load_search_service_List();
        },
        onValueChanged: function (data) {
         
        }
    }).dxTextBox("instance");

    popup_service_search = $("#popup_service_search").dxPopup(
        {
            showTitle: true,
            height: 520,
            title: "Search the Service Type",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_serive_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_serive_search_text.option('value', '');
                tb_serive_search_text.focus();
                Load_search_service_List();
            }
        })
});

function Load_search_service_List() {
    DoLog("<--Search Service :: Start");
    $("#panel_list_background5").dxLoadPanel({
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


    $("#panel_list_background5").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/GetAllServiceDataJSONAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_serive_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_serive_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background5").dxLoadPanel("hide");
            DoLog("-->Search Service :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_ServiceType = [];
function Build_ColumnHeader_Service_search() {
    Columns_ServiceType = [
        {
            dataField: "ServiceTypeName",
            caption: "Service Type Name ",
            cssClass: 'cls'
        },
        {
            dataField: "ServiceTypeCode",
            caption: "Service Type Code",
            cssClass: 'cls'
        },

    ];
}

function BindTable_serive_SearchList(data) {
    Build_ColumnHeader_Service_search();

    var dataGrid = $("#gridContainer_serviceSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ServiceTypeID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: " Service   List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 400,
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
                column: "ServiceTypeName",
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
        columns: Columns_ServiceType,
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
                $("#serviceDetailform").show();
                var popup_service_search = $("#popup_service_search").dxPopup("instance");
                popup_service_search.hide();
                if (current_search_service_text_control == "lookup_service") {
                    $("#hf_service_id").val(data.ServiceTypeID);
                    loadservice_personList(data.ServiceTypeID);
                    $('#lookup_service').dxAutocomplete("instance").option('value', data.ServiceTypeName);
                    $("#tb_service_type_price").val(NumberWithCommas(data.Price));
                    CalculateTotal();
                    $("#lookup_service_person").dxAutocomplete(('instance')).focus();
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}


//END::Search Service Panel


//START:: Search service_person Panel

//Creating  look up box 
function lookup_service_person() {
    $("#lookup_service_person").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Service ",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {
            if (data.value == null || data.value == "") {
                $("#hf_service_person_id").val("");
                $("#tb_service_price").val("0");
                CalculateTotal();

            }

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_service_person_id").val(data.selectedItem.ServiceTypePersonID);
                $('#tb_service_price').focus();
                $("#tb_service_price").val(data.selectedItem.Price);
                $("#tb_service_time").val("1");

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
                    search_service_person();
                    $('#service_person_grid').css('display', 'block');
                }
            }
        },
            //{
            //    name: "Add",
            //    location: "after",
            //    options: {
            //        icon: "add",
            //        //text: "Search",
            //        stylingMode: "text",
            //        width: 40,
            //        elementAttr: {
            //            class: "Search"
            //        },
            //        onClick: function (e) {
            //            search_service_person_new();
            //        }
            //    }
            //},
        ]
    }).dxAutocomplete("instance");
}
//Search the information
function search_service_person() {
    //if ($("#hf_speciality_id").val() != '') {
    current_search_service_person_text_control = "lookup_service_person"; //Search engine change
    var popup_service_person_search = $("#popup_service_person_search").dxPopup().dxPopup("instance");
    popup_service_person_search.show();
    //} else {
    //    ShowErrorMessage("Please select the speciality first");
    //}

}
//Clear Value
function search_service_person_clear_value() {

    if (current_search_service_person_text_control == "lookup_service_person") {
        $("#hf_service_person_id").val("");
        $('#lookup_service_person').dxAutocomplete("instance").option('value', "");
        BindTable_service_person_SearchList("[]");
    }
    var popup_service_person_search = $("#popup_service_person_search").dxPopup("instance");
    popup_service_person_search.hide();
}
//New Patient
function search_service_person_new() {
    GotoPageNewTab("portal/service_person_detail");
}

var tb_service_person_search_text;
var popup_service_person_search;
var current_search_service_person_text_control = "";
/* Description : Getting item list
   Return      : Json object string of item list */
function loadservice_personList(id) {
    DoLog("<-- Load service_person  List:: Start");
    //$itemPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            servicetype_id: id,
            searchText: ""
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                //Item_DataGrid.option('dataSource', JSON.parse(data.d));
                $("#lookup_service_person").dxAutocomplete({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'DoctorName'
                });
                

            }
            //$itemPanel.dxLoadPanel("hide");
            DoLog("<-- Load service_person List:: End");
        },
        error: function (xhr, msg) {
            //$itemPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_service_person_search_text = $("#tb_service_person_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Service  name.",
        onEnterKey: function (data) {
            Load_search_service_person_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_service_person_search = $("#popup_service_person_search").dxPopup(
        {
            showTitle: true,
            height: 600,
            title: "Search the Service ",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_service_person_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_service_person_search_text.option('value', '');
                tb_service_person_search_text.focus();
                Load_search_service_person_List();
            }
        })
});

function Load_search_service_person_List() {
    DoLog("<-- Search service_person :: Start");
    $("#panel_list_background10").dxLoadPanel({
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


    $("#panel_list_background10").dxLoadPanel("show");

    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: JSON.stringify({
            RequestID: get_current_user_id(),
            servicetype_id: $("#hf_service_id").val(),
            searchText: tb_service_person_search_text.option('value')
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_service_person_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background10").dxLoadPanel("hide");
            DoLog("--> Search service_person :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_service_person = [];
function Build_ColumnHeader_service_person_search() {
    Columns_service_person = [
        {
            dataField: "DoctorName",
            caption: "Service Person No",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorNo",
            caption: "Service Person No",
            cssClass: 'cls'
        },
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "Price",
            caption: "Price Info",
            cssClass: 'cls'
        }
    ];
}

function BindTable_service_person_SearchList(data) {
    Build_ColumnHeader_service_person_search();

    var dataGrid = $("#gridContainer_service_personSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ServiceTypePersonID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: " Service Person  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 400,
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
                column: "DoctorName",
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
        columns: Columns_service_person,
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
                var popup_service_person_search = $("#popup_service_person_search").dxPopup("instance");
                popup_service_person_search.hide();
                if (current_search_service_person_text_control == "lookup_service_person") {
                    $("#hf_service_person_id").val(data.ServiceTypePersonID);
                    $('#lookup_service_person').dxAutocomplete("instance").option('value', data.DoctorName);
                    $('#tb_service_price').focus();
                    $("#tb_service_price").val(data.Price);
                    $("#tb_service_time").val("1");
                    CalculateTotal();
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}


//END:: Search service_person Panel
//#region Calculation
$("#tb_service_price").keyup(function () {
    if ($("#tb_service_price").val().split(',').join('') == "") {
        $("#tb_service_price").val("0");
        $("#tb_service_time").val("1");
    }
    CalculateTotal();
});
$("#tb_service_price").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_service_time").focus();
    }
});
$("#tb_service_type_price").keyup(function () {
    if ($("#tb_service_type_price").val().split(',').join('') == "") {
        $("#tb_service_type_price").val("0");
    }
    CalculateTotal('price');
});
$("#tb_service_type_price").keypress(function (event) {
    if (event.keyCode === 13) {
        $("#tb_service_time").focus();
    }
});
$("#tb_service_time").keyup(function () {
    if ($("#tb_service_time").val().split(',').join('') == "") {
        $("#tb_service_time").val("0");
    }
    CalculateTotal();
});
$("#tb_discount_percent").keyup(function () {
    let value = parseInt($(this).val(), 10);

    if (value > 100) {
        $(this).val(100);
    }
    CalculateTotal('percent');
});

$("#tb_discount_amount").keyup(function () {
    CalculateTotal('amount');
});

//$('#cb_is_stfoc').click(function () {
//    if ($("#cb_is_stfoc").prop("checked") == true) {
//        $("#tb_service_type_price").val("0");
//    }
//    CalculateTotal();
//});
//$('#cb_is_spfoc').click(function () {
//    if ($("#cb_is_spfoc").prop("checked") == true) {
//        $("#tb_service_price").val("0");
//    }
//    CalculateTotal();
//});
function CalculateTotal(from) {
    var price = parseInt($("#tb_service_price").val().split(',').join('')) || 0;
    var service_price = parseInt($("#tb_service_type_price").val().split(',').join('')) || 0;
    var Time = parseInt($("#tb_service_time").val().split(',').join('')) || 1;

    var discount_percent = parseFloat($("#tb_discount_percent").val()) || 0;
    var disc_amount = parseFloat($("#tb_discount_amount").val().split(',').join('')) || 0;

    var Cost = (price + service_price) * Time;
    var balance_item = 0;

    if (from === 'percent') {
        disc_amount = (Cost * discount_percent) / 100;

        $("#tb_discount_amount").val(NumberWithCommas(disc_amount.toFixed(0)));
    } else if (from === 'amount') {
        discount_percent = (disc_amount / Cost) * 100;
        if (discount_percent > 100) {
            discount_percent = 100;
            $("#tb_discount_amount").val(NumberWithCommas(Cost.toFixed(0)));
            disc_amount = Cost;
        }
        if (isNaN(discount_percent)) {
            discount_percent = 0;
        }
        $("#tb_discount_percent").val(discount_percent.toFixed(2));
    }
    else if (from === 'price') {
        if (discount_percent > 0) {
            disc_amount = (Cost * discount_percent) / 100;
            $("#tb_discount_amount").val(NumberWithCommas(disc_amount.toFixed(0)));
        } else if (disc_amount > 0) {
            discount_percent = (disc_amount / Cost) * 100;
            if (discount_percent > 100) {
                discount_percent = 100;
                disc_amount = Cost;
                $("#tb_discount_amount").val(NumberWithCommas(disc_amount.toFixed(0)));
            }
            $("#tb_discount_percent").val(discount_percent.toFixed(2));
        }
    }

    balance_item = Cost - disc_amount;

    $("#tb_service_cost").val(NumberWithCommas(Cost));
    $("#tb_service_balance").val(NumberWithCommas(balance_item));
}
//function CalculateTotal() {
//    var price = parseInt($("#tb_service_price").val().split(',').join(''));
//    var service_price = parseInt($("#tb_service_type_price").val().split(',').join(''));
//    var Time = parseInt($("#tb_service_time").val().split(',').join(''));
//    var discount_percent = parseInt($("#tb_discount_percent").val().split(',').join(''));
//    var disc_amount = parseInt($("#tb_discount_amount").val().split(',').join(''));
//    var Cost = (price + service_price) * Time;
//    if (discount_percent > 0) {
//        var disc_amount = (Cost * discount_percent) / 100;
//    }
//    $("#tb_discount_amount").val(NumberWithCommas(disc_amount));
//    if (disc_amount >= 0) {
//        var balance_item = (Cost - disc_amount);
//    }
//    $("#tb_service_cost").val((Cost));
//    $("#tb_service_balance").val((balance_item));
//    //if (discount_percent <= 0) {
//    //    var balance_item = (Cost - disc_amount);
//    //}
//    //if (discount_percent > 0) {
//    //    var balance_item = (Cost - (Cost * discount_percent) / 100);
//    //}
//    //$("#tb_service_cost").val(NumberWithCommas(Cost));
//    //$("#tb_service_balance").val(NumberWithCommas(balance_item));
//}
//#endregion Calculation

function ViewItemDetailForm() {
    NewInPatientService();

}

//#region Service New,Save,Delete,Get
function NewInPatientService() {
    DoLog("<-- New Service item :: Start");
    //numberbox();
    $("#serviceDetailform").show();
    $("#tb_serive_id").val("");
    $("#hf_service_person_id").val("");
    $('#lookup_service_person').dxAutocomplete("instance").option('value', "");
    $("#hf_service_id").val("");
    $('#lookup_service').dxAutocomplete("instance").option('value', "");
    $('#tb_discount_percent').val("0");
    $('#tb_discount_amount').val("0");
    $('#tb_service_balance').val("0");
    $("#tb_service_price").val("0");
    $("#tb_service_type_price").val("0");
    $("#tb_service_time").val("1");
    $("#tb_service_cost").val("0");
    $('#cb_is_stfoc').prop('checked', false);
    $('#cb_is_spfoc').prop('checked', false);
    $("#lookup_service").dxAutocomplete(('instance')).focus();
    $('.parsley-errors-list').hide();
    DoLog("--> New Service item :: End ");
}
function CloseItemDetailForm() {
    $("#serviceDetailform").hide();
}

/* Description : Saving data of Purchase Order Item Form
 * Return      : Return saving result string */
function saveRecordValidationPOItemForm() {
    if ($("#hf_service_id").val() == "") {


        ShowErrorBoxMessage("Please fill Service Type .");
        return false;
    }

    return true;
}

function saveService() {
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined) {
        //ShowErrorBoxMessage("Save the Purchase Order information first. ");
        //return;
        SaveInPatient("True");
        //setTimeout(function () {
        //    saveServiceToDb();
        //}, 900);

    } else {
        saveServiceToDb();
    }
}

function saveServiceToDb() {
    if (!saveRecordValidationPOItemForm())
        return;
    if (status_id == "Completed") {
        ShowErrorBoxMessage("Record is Completed,Cannot Be Updated ");
        return;
    }
    DoLog("<-- Save Service  :: Start");
    $("#service_Panal").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientService.asmx/SaveInpatientServices",
        data: JSON.stringify({
            inpatient_service_id: $("#tb_serive_id").val(),
            user_id: get_current_user_id(),
            inpatient_id: $("#tb_id").val(),
            servicetype_id: $("#hf_service_id").val(),
            price: $("#tb_service_price").val(),
            time: $("#tb_service_time").val(),
            service_person_id: $("#hf_service_person_id").val(),
            service_type_sub_name: $('#lookup_service_person').dxAutocomplete("instance").option('value'),
            totalcost: $("#tb_service_cost").val(),
            service_price: $("#tb_service_type_price").val(),
            RequestID: get_current_user_id(),
            remark: $("#tb_remark").val(),

            Is_STFOC: $("#cb_is_stfoc").is(":checked"),
            Is_SPFOC: $("#cb_is_spfoc").is(":checked"),
            discount_percent: $("#tb_discount_percent").val(),
            balance_item: $("#tb_service_balance").val(),
            disc_amount: $("#tb_discount_amount").val()
        }),
        dataType: 'json',
        type: "POST",
        asyn: false,
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                ShowSuccessMessage("Saved.");
                status_id == "New"
                BindService($("#tb_id").val());
                BindInvoiceItem($("#tb_id").val());
                NewInPatientService();
                
                $('#lookup_service').dxAutocomplete("instance").focus();
                var total = data.d.toString().split('~')[2];
                var bal = data.d.toString().split('~')[3];
                var total_bal = data.d.toString().split('~')[4];
                $('#tb_total').val(NumberWithCommas(total));
                $('#tb_bal').val(NumberWithCommas(bal));
                $('#tb_Final_total').val(NumberWithCommas(total_bal));
                var dis = data.d.toString().split('~')[5];
                var tax = data.d.toString().split('~')[6];
                $('#tb_tax').val(NumberWithCommas(dis));
                $('#tb_disc_summary').val(NumberWithCommas(tax));
                
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }
            $("#service_Panal").loading('stop');
            DoLog("<-- Save Service :: End");
        },
        error: function (xhr, msg) {
            $("#service_Panal").loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

$('#cb_is_foc').click(function () {
    if ($("#cb_is_foc").prop("checked") == true) {
        $("#tb_amount").val("0");
    }
    else {
        var cost = $("#tb_cost").val().replace(/,/g, '');
        var amount = parseInt(cost) - ((parseInt(cost) * parseInt($("#tb_Discount").dxNumberBox(('instance')).option('value'))) / 100);
        $("#tb_amount").val(NumberWithCommas(amount));
    }

});


$('#cb_is_stfoc').click(function () {
    if ($("#cb_is_stfoc").prop("checked") == true) {
        /* serviceprice = $("#tb_service_type_price").val();*/
        $("#tb_service_type_price").val("0");
        var disc_percent = parseInt($("#tb_discount_percent").val().split(',').join(''));
    
        var service_price = parseInt($("#tb_service_type_price").val().split(',').join(''));
        var service_person_price = parseInt($("#tb_service_price").val().split(',').join(''));
        var service_time = parseInt($("#tb_service_time").val().split(',').join(''));
        var Cost = (service_price + service_person_price) * service_time;
        $("#tb_service_cost").val(Cost);
        var ttl_disc = (Cost * disc_percent) / 100;
        $("#tb_discount_amount").val(NumberWithCommas(ttl_disc));
        var ttl_balance = Cost - ttl_disc;
        $("#tb_service_balance").val(NumberWithCommas(ttl_balance));
    }
    else {
        GetServiceType($("#hf_service_id").val());
        /* $("#tb_service_type_price").val(NumberWithCommas(serviceprice));*/

    }
});
$('#cb_is_spfoc').click(function () {
    if ($("#cb_is_spfoc").prop("checked") == true) {
        /*servicepersonprice = $("#tb_service_price").val();*/
        $("#tb_service_price").val("0");
        var disc_percent = parseInt($("#tb_discount_percent").val().split(',').join(''));
       
        var service_price = parseInt($("#tb_service_type_price").val().split(',').join(''));
        var service_person_price = parseInt($("#tb_service_price").val().split(',').join(''));
        var service_time = parseInt($("#tb_service_time").val().split(',').join(''));
        var Cost = (service_price + service_person_price) * service_time;
        $("#tb_service_cost").val(NumberWithCommas(Cost));
        var ttl_disc = (Cost * disc_percent) / 100;
        $("#tb_discount_amount").val(NumberWithCommas(ttl_disc));
        var ttl_balance = Cost - ttl_disc;
        $("#tb_service_balance").val(NumberWithCommas(ttl_balance));
    }
    else {

        GetServicePersonType($("#hf_service_id").val(), $("#hf_service_person_id").val());
        /*$("#tb_service_price").val(NumberWithCommas(servicepersonprice));*/

    }
});
function GetServiceType(servicetypeID) {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Clinic_Service.asmx/GetServiceType",
        data: "{ " +
            "'servicetype_id':'" + servicetypeID + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            /*  serviceprice = NumberWithCommas(data.d);*/
            $('#tb_service_type_price').val(NumberWithCommas(data.d));
            var service_price = parseInt($("#tb_service_type_price").val().split(',').join(''));
            var service_person_price = parseInt($("#tb_service_price").val().split(',').join(''));
            var service_time = parseInt($("#tb_service_time").val().split(',').join(''));
            var disc_percent = parseInt($("#tb_discount_percent").val().split(',').join(''));
            var cost = (service_price + service_person_price) * service_time;
            $("#tb_service_cost").val(NumberWithCommas(cost));
            var ttl_disc = (cost * disc_percent) / 100;
            $("#tb_discount_amount").val(NumberWithCommas(ttl_disc));
            var ttl_balance = cost - ttl_disc;
            $("#tb_service_balance").val(NumberWithCommas(ttl_balance));
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

function GetServicePersonType(servicetype_id, service_person_id) {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Clinic_Service.asmx/GetServicePersonType",
        data: JSON.stringify({
            servicetype_id: servicetype_id,
            service_person_id: service_person_id
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            /*  servicepersonprice = NumberWithCommas(data.d);*/
            $('#tb_service_price').val(NumberWithCommas(data.d));
            var service_price = parseInt($("#tb_service_type_price").val().split(',').join(''));
            var service_person_price = parseInt($("#tb_service_price").val().split(',').join(''));
            var service_time = parseInt($("#tb_service_time").val().split(',').join(''));
            var disc_percent = parseInt($("#tb_discount_percent").val().split(',').join(''));
            var cost = (service_price + service_person_price) * service_time;
            $("#tb_service_cost").val(NumberWithCommas(cost));
            var ttl_disc = (cost * disc_percent) / 100;
            $("#tb_discount_amount").val(NumberWithCommas(ttl_disc));
            var ttl_balance = cost - ttl_disc;
            $("#tb_service_balance").val(NumberWithCommas(ttl_balance));
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

/* Description : Deleting data of selected Purchase Order Item
 * Return      : Return deleting result string */
function deleteServiceConfirmation(InpatientServiceID) {
    ShowConfirmation("Are you sure you want to delete?", "deleteService", InpatientServiceID);
}
function deleteService(id) {
    DoLog("<-- Delete_Item :: Start");
    $("#service_Panal").loading();

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientService.asmx/DeleteInPatientServices",
        data: JSON.stringify({
            inpatient_service_id: id,
            inpatient_id: $("#tb_id").val(),
            user_id: get_current_user_id(),
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d.toString().split('~')[0] == "Success") {
                NewInPatientService();
                var total = data.d.toString().split('~')[1];
                var bal = data.d.toString().split('~')[2];
                var total_bal = data.d.toString().split('~')[3];
                $('#tb_total').val(NumberWithCommas(total));
                $('#tb_bal').val(NumberWithCommas(bal));
                $('#tb_Final_total').val(NumberWithCommas(total_bal));
                var dis = data.d.toString().split('~')[4];
                var tax = data.d.toString().split('~')[5];
                $('#tb_disc_summary').val(NumberWithCommas(dis));
                $('#tb_tax').val(NumberWithCommas(tax));
                ShowSuccessMessage("Deleted.");
                status_id == "New"
                BindService($("#tb_id").val());
                BindInvoiceItem($("#tb_id").val());
            }
            else if (data.d.indexOf("Permission") != -1) {
                ShowErrorBoxMessage("Oops. " + data.d.toString());
            }

            $("#service_Panal").loading('stop');
            DoLog("-->Delete_Item :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}
//#endregion Item New,Save,Delete
$('#tb_service_time').keypress(function (event) {
    var keycode = (event.keyCode ? event.keyCode : event.which);
    if (keycode == '13') {
        saveService();
    }
});
$('#tb_payment').keypress(function (event) {
    var keycode = (event.keyCode ? event.keyCode : event.which);
    if (keycode == '13') {
        $("#lookup_service").dxAutocomplete(('instance')).focus();
    }
});

//START:: Search Item Panel
var tb_Item_search_text = "";
function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
        maxItemCount: 20,
        showClearButton: true,
        placeholder: "Type here to search",
        onValueChanged: function (data) {
            if ((data.value == null || data.value == "") && isReload == true) {
                $("#lookup_itemunit").dxLookup("instance").option("items", "");
                $("#lookup_itemunit").dxLookup("instance").option("value", "");
            }

        },
        onEnterKey: function (data) {
            if ($("#hf_item_id").val() != null && $("#hf_item_id").val() != "") {
                //$("#lookup_itemunit").dxLookup('instance').focus();
                $("#tb_qty").dxNumberBox(('instance')).focus();
            }
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_item_id").val(data.selectedItem.ItemID);
                $("#tb_qty").dxNumberBox('instance').option('value', "1");
                //#region for expire form
                //if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.selectedItem.isCheckExpire == true) {
                //        $("#check_expire").css("display", "block");
                //        $("#save_item").prop("disabled", true);
                //        ischeck_expire = true;
                //    }
                //    else {
                //        $("#check_expire").css("display", "none");
                //        $("#save_item").prop("disabled", false);
                //        ischeck_expire = false;
                //        itemExpireSavePackage = "";
                //        $("#tb_item_expire").val(itemExpireSavePackage);
                //    }
                //}
                ////#endregion22
                //Total_Qty = 1;
                //$("#hf_generic_name_id").val(data.selectedItem.GenericID);
                //$('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);
                var uomName_list; var uomID_list;
                var uomObject_list = []; var DefaultVal = '';
                if (data.selectedItem.UOMCombineLabels != null) {
                    uomName_list = data.selectedItem.UOMCombineLabels.split('/');
                    uomID_list = data.selectedItem.UOMCombineIDs.split('/');
                    DefaultVal = uomID_list[0];

                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", DefaultVal);
                if (data.selectedItem.isCheckExpire == true) {
                    $("#demo-container").css("display", "block");
                    CheckExpireForm();
                    ischeck_expire = true;
                } else {
                    $("#demo-container").css("display", "none");
                    CheckExpireForm();
                    ischeck_expire = false;
                }
                CheckStockBalance(data.selectedItem.ItemID);
                $("input[id=hf_item_id]").parsley().reset();
            }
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
    }).dxAutocomplete("instance");
}
$(document).ready(function () {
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
            height: 650,
            title: "Search the Item",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Item_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                //var grid = $('#gridContainer_patientSearch').dxDataGrid('instance');
                //grid.option('dataSource', []);  
                tb_item_search_text.option('value', '');
                tb_item_search_text.focus();

            },
        })
});
var current_search_item_text_control = '';
function seach_item() {
    current_search_item_text_control = "lookup_item_no";//Search engine change
    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.show();
    // $("#hf_itemgrouptype").val("");
    $('#hf_itemgrouptype').val("Medical Treatment");
    //Load_ItemGroupType();
}
//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_item_no').dxAutocomplete("instance").option('value', "");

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
    DoLog("<-- Search Item :: Start");
    $("#panel_list_background4").dxLoadPanel({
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


    $("#panel_list_background4").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemByItemGroupingDataJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_item_search_text.option('value') + "' " +
            ",'item_group_type':'" + "Medicine" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Item_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background4").dxLoadPanel("hide");

            DoLog("--> Search Item :: End ");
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
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },

        {
            dataField: "GenericName",
            caption: "Grouping",
            cssClass: 'cls',
            allowHeaderFiltering: true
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
        height: 450
        ,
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
            totalItems: [
                {
                    column: "ItemNo",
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

                //#region for expire form
                //if (ischeck_expire == false && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.isCheckExpire == true) {
                //        ischeck_expire = true;
                //        $("#check_expire").css("display", "block");
                //        $("#save_item").prop("disabled", true);
                //    }
                //    else {
                //        ischeck_expire = false;
                //        $("#check_expire").css("display", "none");
                //        $("#save_item").prop("disabled", false);
                //    }
                //}
                //#endregion
                if (current_search_item_text_control == "lookup_item_no") {
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    CheckStockBalance(data.ItemID);
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    if (data.isCheckExpire == true) {
                        CheckExpireForm();
                        $("#demo-container").css("display", "block");
                        ischeck_expire = true;
                    } else {
                        $("#demo-container").css("display", "none");
                        CheckExpireForm();
                        ischeck_expire = false;
                    }
                    $("input[id=hf_item_id]").parsley().reset();
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");

}
function search_item_new() {
    GotoPageNewTab("portal/item");
    tb_item_search_text.focus();
}
//END:: Search Item Panel

//#region Request Item


function BindInvoiceItem(ot_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientItem.asmx/GetAllInPatientItemDataJSONbyOrder",
        data: "{ " +
            "'Inpatient_id':'" + ot_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__invoice_item_table(data.d);
                //var innerText, invoiceListCount;
                //invoiceListCount = JSON.parse(data.d);

                //if (invoiceListCount.length > 0) {
                //    innerText = "InPatient Item - " + "(" + invoiceListCount.length + ")";
                //} else {
                //    innerText = "InPatient Item";
                //}

               // $("#gv_otItem").find(".modal-title").html(innerText);
                CheckOTStatus();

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
var Column2s = [];
function Build_ColumnHeader2() {

    Column2s = [
        {
            caption: "Item Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: "50%"
        }, {
            dataField: "ItemType",
            caption: "Grouping",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "30%",
            visible: false
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"
        },


        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            caption: "Is FOC",
            dataField: "IsFOC",
            datatype: "checkbox",
            allowHeaderFiltering: false,
            width: "10%",
            cssClass: 'cls',
        },
        {
            dataField: "Qty",
            caption: "Qty	",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            precision: 3,
            width: "10%"
        },
        {
            dataField: "TotalCost",
            caption: "Amount	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        }

    ];


}
var Something2;
function rebuild__invoice_item_table(data) {

    Build_ColumnHeader2();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    $(".OTItemCount").text(result.length);
    var dataGrid = $("#gv_otItem").dxDataGrid({
        dataSource: result,
        showBorders: true,
      
        rowAlternationEnabled: true,
        keyExpr: "InPatientItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "InPatient Item  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        summary: {
            totalItems: [
                {
                    column: "ItemName",
                    summaryType: "count",
                    valueFormat: " #,###,##0",
                    displayFormat: " {0} Records"
                },
                {
                    column: "TotalCost",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: "{0}"
                }]
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true,
            visible: false

        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    //return $("<span/>")
                    //    .addClass("modal-title")
                    //    .text("InPatient Item");
                }
            });
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,

        searchPanel: {
            visible: false
        }, columns: Column2s
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.DeliveryQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

            //Something = e.row.rowIndex;
            Load_uon_Lists(e.data["ItemID"]);
        }, onRowInserting: function (e) {

            Save_Item('', Item_ID, e.data["ItemUOMID"], e.data["Price"], e.data["Qty"], e.data["Cost"], e.data["Discount"], e.data["DiscountValue"], e.data["TotalCost"], e.data["Remarks"]);
            Load_uon_Lists('All~');

        }, onRowUpdating: function (e) {


            var _ItemID = Item_ID;
            var _Price = e.oldData["Price"]; if (e.newData["Price"] != null) _Price = e.newData["Price"];
            var _UOMLabel = e.oldData["ItemUOMID"]; if (e.newData["ItemUOMID"] != null) _UOMLabel = e.newData["ItemUOMID"];
            var _Qty = e.oldData["Qty"]; if (e.newData["Qty"] != null) _Qty = e.newData["Qty"];
            var _Cost = e.oldData["Cost"]; if (e.newData["Cost"] != null) _Cost = e.newData["Cost"];
            var _Discount = e.oldData["Discount"]; if (e.newData["Discount"] != null) _Discount = e.newData["Discount"];
            var _DiscountValue = e.oldData["DiscountValue"]; if (e.newData["DiscountValue"] != null) _DiscountValue = e.newData["DiscountValue"];
            var _TotalCost = e.oldData["TotalCost"]; if (e.newData["TotalCost"] != null) _TotalCost = e.newData["TotalCost"];
            var _Remark = e.oldData["Remark"]; if (e.newData["Remarks"] != null) _Remark = e.newData["Remarks"];

            Save_Item(e.oldData["InvoiceItemID"], _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.InPatientItemID);
        },
        groupPanel: {
            visible: false
        },
        onEditorPrepared: function (options) {

        },

        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                isReload = false;

                $("#tb_item_id").val(selectedItems.data["InPatientItemID"]);

                $("#hf_item_id").val(selectedItems.data["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', selectedItems.data["ItemName"]);
                $("#hf_qty_id").val(selectedItems.data["Qty"]);
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);
                $("#tb_price").val(selectedItems.data["Price"]);
                Load_ItemUnit_Name_List(selectedItems.data["ItemID"] + "~" + selectedItems.data["UnitID"]);
                CheckStockBalance(selectedItems.data["ItemID"]);
                $("#tb_amount").val(selectedItems.data["TotalCost"]);
                $("#tb_remark").val(selectedItems.data["Remarks"]);
                $("#tb_foc_qty").val(selectedItems.data["FOCQty"]);
                $("#tb_foc_unit").val(selectedItems.data["FOCUnit"]);
                $("#cb_is_foc").prop('checked', selectedItems.data["IsFOC"]);
                
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);
                $("#tb_item_expire").val(selectedItems.data["ItemExpireSave"]);
                var uomName_list; var uomID_list;
                var uomObject_list = [];
                if (selectedItems.data["UOMCombineLabels"] != null) {
                    uomName_list = selectedItems.data["UOMCombineLabels"].split('/');
                    uomID_list = selectedItems.data["UOMCombineIDs"].split('/');
                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                //#region for expire form
                //if (selectedItems.data["isCheckExpire"] == true) {
                //    ischeck_expire = true;
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-success");
                //    $("#btn_item_expire").removeClass("btn-dark");
                //}
                //else {
                //    ischeck_expire = false;
                //    $("#check_expire").css("display", "none");
                //}
                //#endregion
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", selectedItems.data["UnitID"]);



                $("#tb_qty").dxNumberBox(('instance')).option('value', selectedItems.data["Qty"]);

                $("#tb_Discount").dxNumberBox(('instance')).option('value', selectedItems.data["Discount"]);
                $("#hf_price_id").val(selectedItems.data["Discount"]);

                var cost = 0;
                cost = selectedItems.data["Cost"];
                $("#tb_cost").val(NumberWithCommas(cost));



                quantity = selectedItems.data["Qty"];
                def_qty = selectedItems.data["DefaultUnitQty"];
                $("#tb_def_qty").val(NumberWithCommas(def_qty));
                total = selectedItems.data["TotalQty"];
                $("#tb_total_qty").val(NumberWithCommas(total));
                //deposit = selectedItems.data["DepositAmount"];
                //$("#tb_deposit").val(NumberWithCommas(deposit));
                Total_Qty = total;
                //#region for expire form
                //invoice_item_id = selectedItems.data["ItemID"];
                //$("#in_qty").val(total + "/");
                //$("#total_qty").val(total.toString());
                if (selectedItems.data["isCheckExpire"] == false) {
                    $("#demo-container").css("display", "none");
                    ischeck_expire = false;
                }
                else {
                    $("#demo-container").css("display", "Block");
                    ischeck_expire = true;

                }
                CheckExpireForm();
                //#endregion
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + selectedItems.data["AddedByCode"] + " on " + JsonDateToFormat(selectedItems.data["AddedOn"], 'DD/MM/YYYY HH:mm'));
                isReload = true;

            }
        },
    }).dxDataGrid("instance");

}
function AddItem() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The In Patient  First.");
    }
    else {
        var detailGrid = $("#gv_otItem").dxDataGrid("instance");
        detailGrid.addRow();
    }
}
function get_price(uom_id) {

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByUOM",
        data: "{ " +
            "'uom_id':'" + uom_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            price = data;
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var item_bal = 0;
var IsCheckStock;
function CheckStockBalance(item_id) {
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/check_stock_balance",
        data: "{ " +
            "'date':'" + ot_date + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'location_id':'" + $("#hf_location_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var bal = data.d.split('~')[0];
                IsCheckStock = data.d.split('~')[1];
                $("#panel_list_background2").loading('stop');
                if (IsCheckStock == "False") {
                    $("#lbl_balance").text(parseInt(bal));
                    item_bal = parseInt(bal);
                }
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
function Save_order_item() {

    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined) {
        //ShowErrorBoxMessage("Save the Purchase Order information first. ");
        //return;
        SaveInPatient("null");
        //setTimeout(function () {
        //    saveServiceToDb();
        //}, 900);

    } else {
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
    }


}
function SaveItemVerification() {
    if ($("#hf_item_id").val() == "") {


        ShowErrorBoxMessage("Please fill Item  .");
        return false;
    }
}
function Save_Item(invoiceItem, _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark, addby, addon, addtype) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveItemVerification() == false)
            return;
        if (status_id == "Completed") {
            ShowErrorBoxMessage("Record is Completed,Cannot Be Updated ");
            return;
        }
        $("#panel_list_background_New_order_Item").loading();
        if (parseInt(item_bal) == 0 && IsCheckStock != "True") {
            $("#panel_list_background_New_order_Item").loading('stop');
            ShowErrorBoxMessage(" Stock is not enough in this location. ");
            return;
        }
        if (parseInt($("#tb_total_qty").val()) > parseInt(item_bal) && IsCheckStock != "True") {
            $("#panel_list_background_New_order_Item").loading('stop');
            ShowErrorBoxMessage("Sale qty is greater than balance qty. ");
            return;
        }
        if ($("#tb_total_qty").val() == 0) {
            ShowErrorBoxMessage("Total quantity of item cannot be 0. Please recheck. ");
            $("#panel_list_background_New_order_Item").loading('stop');
            return;
        }
        resultData = [];
        resultData = $('#gridContainer_expireSearch').dxDataGrid('instance').option('dataSource');
        if (ischeck_expire == true) {
            var JsonData = resultData;
            var total_Ex_out = 0;
            for (i = 0; i < JsonData.length; i++) {
                total_Ex_out += JsonData[i].OutQTY;
            }
            if (parseInt($("#tb_total_qty").val()) != total_Ex_out) {
                ShowErrorBoxMessage("Total  Qty must be same with Expire Out Qty. ");
                $("#panel_list_background_New_order_Item").loading('stop');
                return
            }
        }
        var ex_data = JSON.stringify(resultData);
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientItem.asmx/SaveInPatientItem",
            data: "{ " +
                "'Inpatient_item_id':'" + invoiceItem + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'Inpatient_id':'" + $("#tb_id").val() + "' " +
                ",'item_id':'" + _ItemID + "' " +
                ",'unit_id':'" + _UOMLabel + "' " +
                ",'price':'" + _Price + "' " +
                ",'qty':'" + _Qty + "' " +
                ",'cost':'" + _Cost + "' " +
                ",'discount':'" + _Discount + "' " +
                ",'dis_per':'" + 'true' + "' " +
                ",'dis_value':'" + _DiscountValue + "' " +
                ",'remark':'" + _Remark + "' " +
                ",'totalcost':'" + _TotalCost + "' " +
                ",'addby':'" + addby + "' " +
                ",'addon':'" + addon + "' " +
                ",'addtype':'" + "" + "' " +
                ",'unit_qty':'" + $("#tb_def_qty").val() + "' " +
                ",'total_qty':'" + $("#tb_total_qty").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'itemExpireSavePackage':'" + ex_data + "' " +
                ",'foc_qty':'" + $("#tb_foc_qty").val() + "' " +
                ",'foc_unit':'" + $("#tb_foc_unit").val() + "' " +
                ",'is_foc':'" + $("#cb_is_foc").is(":checked") + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background_New_order_Item").loading('stop');
                    ShowSuccessMessage("Saved.");
                    UpdateStockBalance($("#tb_id").val());
                    NewInvoiceItem();
                    status_id == "New"
                    BindInvoiceItem($("#tb_id").val());
                    var total = data.d.toString().split('~')[2];
                    var bal = data.d.toString().split('~')[3];
                    var total_bal = data.d.toString().split('~')[4];
                    $('#tb_total').val(NumberWithCommas(total));
                    $('#tb_bal').val(NumberWithCommas(bal));
                    $('#tb_Final_total').val(NumberWithCommas(total_bal));
                    var dis = data.d.toString().split('~')[5];
                    var tax = data.d.toString().split('~')[6];
                    $('#tb_tax').val(NumberWithCommas(dis));
                    $('#tb_disc_summary').val(NumberWithCommas(tax));

                }

                else {
                    $("#panel_list_background_New_order_Item").loading('stop');
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                $("#panel_list_background_New_order_Item").loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
function DeleteItemConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this items?", "Delete_item");

}
function Delete_item(invoice_item_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatientItem.asmx/DeleteInPatientItem",
            data: "{ " +
                "'Inpatient_item_id':'" + invoice_item_id + "' " +
                ",'Inpatient_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    //GetItem($("#tb_id").val());


                    $("#panel_list_background2").loading('stop');
                    status_id == "New"
                    BindInvoiceItem($("#tb_id").val());
                    UpdateStockBalance($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                    NewInvoiceItem();
                    var total = data.d.toString().split('~')[1];
                    var bal = data.d.toString().split('~')[2];
                    var total_bal = data.d.toString().split('~')[3];
                    $('#tb_total').val(NumberWithCommas(total));
                    $('#tb_bal').val(NumberWithCommas(bal));
                    $('#tb_Final_total').val(NumberWithCommas(total_bal));
                    var dis = data.d.toString().split('~')[4];
                    var tax = data.d.toString().split('~')[5];
                    $('#tb_disc_summary').val(NumberWithCommas(dis));
                    $('#tb_tax').val(NumberWithCommas(tax));
                    //GetInviceDetail($("#tb_id").val());
                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindInvoiceItem($("#tb_id").val());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON_forAutoCompleteByGrouping",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'item_type':'" + "Medicine" + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                var result = JSON.parse(data.d);
                $("#lookup_item_no").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'ItemName'
                });
                $("#hf_item_id").val("");
                $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
                $("#lookup_itemunit").dxLookup("instance").option("items", "");
                $("#lookup_itemunit").dxLookup("instance").option("value", "");
                if (result.length == 1) {
                    $("#hf_item_id").val(result[0].ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', result[0].ItemName);
                    var uomName_list; var uomID_list;
                    var uomObject_list = []; var DefaultVal = '';
                    if (result[0].UOMCombineLabels != null) {
                        uomName_list = result[0].UOMCombineLabels.split('/');
                        uomID_list = result[0].UOMCombineIDs.split('/');
                        DefaultVal = uomID_list[0];

                        for (i = 0; i < uomName_list.length; i++) {
                            var uomObject = {};
                            uomObject['ItemUOMID'] = uomID_list[i];
                            uomObject['UomLabel'] = uomName_list[i];
                            uomObject_list.push(uomObject);
                        }
                        CheckStockBalance(result[0].ItemID);
                    }
                    $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                    $("#lookup_itemunit").dxLookup("instance").option("value", DefaultVal);
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Item_List : End");
}
function getPrice(uom_id) {
    if (isReload == true) {
        DoLog("<-- Load Item Price List :: Start");
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemPrice.asmx/GetPriceByUOM",
            data: "{ " +
                "'uom_id':'" + uom_id + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                var price = parseInt(data.d);
                $("#tb_price").val(data.d);
                if ($("#tb_price").val() != "" && $("#tb_cost").val() == "") {
                    $("#tb_price").val(NumberWithCommas(price));
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    $("#tb_cost").val(NumberWithCommas(price));
                    if ($("#cb_is_foc").prop("checked") == true) {
                        $("#tb_amount").val("0");
                    }
                    else {
                        var amount = parseInt(price - (price * $("#hf_price_id").val()) / 100);
                        $("#tb_amount").val(NumberWithCommas(amount));
                    }

                }
                else if ($("#tb_price").val() == "" && data.d == "" && $("#hf_itemunit_id").val() == "") {
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    $("#tb_Discount").dxNumberBox('instance').option('value', "0");
                    $("#tb_cost").val("");
                    $("#tb_amount").val("");
                    $('#hf_addtype_id').val("EMR");
                    //Load_Add_type();
                    $("#tb_remark").val("");
                }
                else if (data.d) {
                    var update_uom_qty = 0;
                    update_uom_qty = $("#tb_qty").dxNumberBox("instance").option("value");
                    $("#tb_price").val(NumberWithCommas(price));
                    $("#tb_cost").val(NumberWithCommas(price * update_uom_qty/*quantity*/));
                    if ($("#cb_is_foc").prop("checked") == true) {
                        $("#tb_amount").val("0");
                    }
                    else {
                        var amt = parseInt(price - (price * $("#hf_price_id").val()) / 100) * update_uom_qty/*quantity*/;
                        $("#tb_amount").val(NumberWithCommas(amt));
                    }
                }
                DoLog("--> Load Item Price List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}
//#region Save Item when enter price box 
$("#tb_qty").keyup(function (event) {
    if (event.keyCode === 13 && status_id == "New") {
        //if (ischeck_expire == true)
        //    CheckExpireForm();
        //else
            Save_order_item();
    }
});
//#endregion


function numberbox() {
    $("#tb_payment").dxNumberBox({
        placeholder: "Enter Payment",
        step: 0,
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            var cost = parseInt($("#tb_Final_total").val().split(',').join(''));
            var depoist = parseInt($("#tb_deposit").val().split(',').join(''));
            if ($("#cb_usedeposit").prop("checked") == false) {
                if (data.value > cost)
                    $("#tb_payment").dxNumberBox(('instance')).option('value', 0);
                else
                    $("#hf_payment").val(data.value);
            }
            else {
                if (data.value > (cost - depoist))
                    $("#tb_payment").dxNumberBox(('instance')).option('value', 0);
                else
                    $("#hf_payment").val(data.value);

            }
            var bal = 0;
            if ($("#cb_usedeposit").prop("checked") == true) {
                var deposit = parseInt($("#tb_deposit").val().split(',').join(''));
                bal = cost - parseInt($("#hf_payment").val()) - deposit;

            } else {
                bal = cost - parseInt($("#hf_payment").val());
            }

            $("#tb_bal").val(NumberWithCommas(bal));

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var item_cost = $("#tb_Final_total").val().split(',').join('');
            var depoist = $("#tb_deposit").val().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 /*|| inputElement.value > parseInt(item_cost*//*)*/) {
                inputElement.value = 0;
            }
            if ($("#cb_usedeposit").prop("checked") == true) {
                if ((inputElement.value > (parseInt(item_cost) - parseInt(depoist)))) {
                    inputElement.value = 0;
                }
            }
            else {
                if (inputElement.value > parseInt(item_cost)) {
                    inputElement.value = 0;
                }
            }

        }
    });
    $("#tb_Discount").dxNumberBox({
        //format: "#0",
        step: 0,//disable mouse scrolling for number fields

        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            
            $("#hf_price_id").val(data.value);

            var cost = $("#tb_cost").val().replace(/,/g, ''); // Remove commas
            var discount = parseFloat(data.value) || 0; // Ensure discount is a number
            if ($("#cb_is_foc").prop("checked") == true) {
                $("#tb_amount").val("0");
            }
            else {
                var amount = parseInt(cost - (cost * discount) / 100);

                $("#tb_amount").val(NumberWithCommas(amount)); // Format result with commas
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var inputValue = Number(inputElement.value);

            if (isNaN(inputValue) || inputValue < 0 || inputValue > 100 || inputElement.value.includes("e")) {
                inputElement.value = 0;
            }
        }

    });
    $("#tb_discount_percent").dxNumberBox({
        //format: "#0",
        step: 0,//disable mouse scrolling for number fields

        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            $("#tb_discount_percent").val('');
            $("#tb_discount_percent").val(data.value);
                var balance = parseInt((Cost * data.value) / 100);
                $("#tb_service_balance").val(NumberWithCommas(balance));
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            //if (inputElement.value.length > 3)
            //    inputElement.value = inputElement.value.slice(0, 3);
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }

    });

    $("#tb_qty").dxNumberBox({


        placeholder: "Enter Qty",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onKeyDown: function (e) {
            //const keyCode = e.event.key;
            //if (keyCode == "Enter" && $("#hf_status_id").val() == "New") {
            //    if (ischeck_expire == true)
            //        CheckExpireForm();
            //    else
            //        Save_order_item();

            //}
            // Event handling commands go here
        },
        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);
            if ($("#tb_price").val() == "")
                $("#tb_price").val('0');
            var price = $("#tb_price").val().split(',').join('');
            var cost = price * data.value;
            $("#tb_cost").val(NumberWithCommas(cost));
            if ($("#cb_is_foc").prop("checked") == true) {
                $("#tb_amount").val("0");
            }
            else {
                var amount = parseInt(cost) - ((parseInt(cost) * parseInt($("#tb_Discount").dxNumberBox(('instance')).option('value'))) / 100);
                $("#tb_amount").val(NumberWithCommas(amount));
            }
            var total = parseFloat($("#hf_qty_id").val() * $("#tb_def_qty").val());
            $("#tb_total_qty").val(NumberWithCommas(total));
            //#region for expire form
            //if (total != Total_Qty && ischeck_expire == true) {
            //    $("#check_expire").css("display", "block");
            //    $("#btn_item_expire").addClass("btn-dark");
            //    $("#btn_item_expire").removeClass("btn-success");
            //    $("#save_item").prop("disabled", true);
            //}

            //else if (total == Total_Qty && ischeck_expire == true) {
            //    $("#check_expire").css("display", "block");
            //    $("#btn_item_expire").removeClass("btn-dark");
            //    $("#btn_item_expire").addClass("btn-success");
            //    $("#save_item").prop("disabled", false);
            //}
            //#endregion

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 1;
            }
        }
    });

    $("#tb_disc").dxNumberBox({


        placeholder: "Enter Disc",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value > cost)
                $("#tb_disc").dxNumberBox(('instance')).option('value', 0);
            else
                $("#hf_disc").val(data.value);
            var bal = cost - $("#hf_disc").val() - $("#hf_prepaid").val() - payment;
            if (bal <= 0) {
                $("#tb_bal").val(NumberWithCommas(0));
            }
            else {
                $("#tb_bal").val(NumberWithCommas(bal));
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var item_cost = $("#tb_total").val().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > parseInt(item_cost)) {
                inputElement.value = 0;
            }
        }
    });
    $("#tb_prepaid").dxNumberBox({


        placeholder: "Enter Prepaid",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {
            if (data.value > cost)
                $("#tb_prepaid").dxNumberBox(('instance')).option('value', 0);
            else
                $("#hf_prepaid").val(data.value);
            var bal = cost - $("#hf_disc").val() - $("#hf_prepaid").val() - payment;

            $("#tb_bal").val(NumberWithCommas(bal));

        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            var item_cost = $("#tb_Final_total").val().split(',').join('');
            var depoist = $("#tb_deposit").val().split(',').join('');
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 /*|| inputElement.value > parseInt(item_cost*//*)*/) {
                inputElement.value = 0;
            }
            if ($("#cb_usedeposit").prop("checked") == true) {
                if ((inputElement.value > (parseInt(item_cost) - parseInt(depoist)))) {
                    inputElement.value = 0;
                }
            }
            else {
                if (inputElement.value > parseInt(item_cost)) {
                    inputElement.value = 0;
                }
            }

        }
    });
    //$("#tb_payment").dxNumberBox({
    //    placeholder: "Enter Payment",
    //    step: 0,
    //    format: '#,##0',
    //    valueChangeEvent: "keyup",
    //    onValueChanged: function (data) {
    //        if (data.value > cost)
    //            $("#tb_payment").dxNumberBox(('instance')).option('value', 0);
    //        else
    //            $("#hf_payment").val(data.value);
    //        var bal = cost - $("#hf_disc").val() - $("#hf_prepaid").val() - $("#hf_payment").val();
    //        $("#tb_bal").val(NumberWithCommas(bal));

    //    },
    //    onInput: function (e) {
    //        var inputElement = e.jQueryEvent.target;
    //        if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 /*|| inputElement.value > parseInt(item_cost)*/) {
    //            inputElement.value = 0;
    //        }
    //    }
    //});

    $("#tb_doctor_percent").dxNumberBox({
        placeholder: "Enter %",
        min: 0,
        valueChangeEvent: "keyup",
        onValueChanged: function (data) {

            $("#hf_doctor_percent").val(data.value);
            if ($("#tb_total").val() == 0)
                $("#tb_doctor").val(0);
            else {
                var amt = (cost - $("#hf_disc").val()) * ($("#hf_doctor_percent").val() / 100);
                $("#tb_doctor").val(amt);
            }
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value.length > 3)
                inputElement.value = inputElement.value.slice(0, 3);

            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
                inputElement.value = 0;
            }
        }
    }).dxNumberBox("instance");
    //DiscPercent_DxNumberBox = $discPercentNumberBox.dxNumberBox({

    //    placeholder: "Enter Price",
    //    min: 0,
    //    max: 100,
    //    step: 0,//disable mouse scrolling for number fields
    //    valueChangeEvent: "keyup",
    //    format: "#0",
    //    onValueChanged: function (data) {

    //        $discountPercent.val(data.value);
    //        var balance = parseFloat(($poQty.val() * $price.val()) * ($discountPercent.val() / 100));
    //        //$discount.val(balance.toFixed(2));
    //        //Disc_DxNumberBox.option('value', balance.toFixed(2));
    //        $discount.val(NumberWithCommas(balance));
    //        Disc_DxNumberBox.option('value', balance);
    //    },
    //    onInput: function (e) {
    //        var inputElement = e.jQueryEvent.target;
    //        if (inputElement.value.length > 3)
    //            inputElement.value = inputElement.value.slice(0, 3);

    //        if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1 || inputElement.value > 100) {
    //            inputElement.value = 0;
    //        }
    //    }
    //}).dxNumberBox("instance");
}
var quantity = 1;
//#region Load_Unit_Conversion
function getCovQty(uom_id) {
    DoLog("<-- Load_Unit_Conversion :: Start");
    $("#panel_list_background_New_order_Item").loading();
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
                $("#tb_total_qty").val(NumberWithCommas(total));
            }
            else {
                $("#tb_def_qty").val(1);
                total = parseInt($("#tb_def_qty").val() * $("#hf_qty_id").val());
                $("#tb_total_qty").val(NumberWithCommas(total));
            }
            CheckTotal();
            $("#panel_list_background_New_order_Item").loading('stop');
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Unit_Conversion :: End ");
}
//#endregion
function NewInvoiceItem() {
    DoLog("<-- New inovice item :: Start");
    //numberbox();

    $("#tb_item_id").val("");
    $("#tb_Discount").dxNumberBox(('instance')).option('value', "0");
    $("#hf_price_id").val("");
    $("#hf_qty_id").val('1');
    $("#tb_def_qty").val('1');
    $("#tb_total_qty").val('');
    $("#hf_itemunit_id").val("");
    $("#tb_price").val("");
    $("#InvoiceNo").text("");
    $("#lbl_balance").text("");
    $('#warning').css('display', 'none');
    $("#tb_remark").val("");
    $("#tb_foc_qty").val("");
    $("#tb_foc_unit").val("");
    $('#cb_is_foc').prop('checked', false);
    //$('#hf_addtype_id').val("EMR");
    //Load_Add_type();

    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    Load_ItemUnit_Name_List("All");
    $("#tb_qty").dxNumberBox(('instance')).option('value', "1");
    $("#tb_cost").val("");
    $("#tb_amount").val("");
    //Load_RequestBy_List();
    $("#lbl_addon").text("");
    $("#save_item").prop("disabled", false);

    //#region for expire form
    //invoice_item_id = "";
    //$("#total_qty").val("");
    //$("#check_expire").css("display", "none");
   
    CheckExpireForm();
    $("#demo-container").css("display", "none");
    //Total_Qty = 0;
    //#endregion
    $('.parsley-errors-list').hide();
    $("#lookup_item_no").dxAutocomplete("instance").focus();
    DoLog("--> New InPatient Item item :: End ");

}
//Region Update Stock Balance
function UpdateStockBalance(transaction_id) {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/update_stock_transaction",
        data: "{ " +
            "'transactionType':'" + "InPatient" + "' " +
            ",'transactionID':'" + transaction_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                //NewInvoiceItem();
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
//end_Region
function saveCustomer() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if ($('#lookup_customer').dxAutocomplete("instance").option('value') == '') {
            ShowErrorBoxMessage("Oops. Customer Name can not be blank ");
        }



        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SaveCustomer",
            data: JSON.stringify({
                Customer_id: "",
                user_id: get_current_user_id(),
                Customer_code: "",
                Customer_name: $('#lookup_customer').dxAutocomplete("instance").option('value'),
                email: "",
                contact_info: "",
                contact_person: "",
                source: "",
                description: "",
                dob: "1920/03/03",
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $('#hf_customer_id').val(data.d.toString().split('~')[1]);
                    $("#lookup_location").dxAutocomplete("instance").focus();




                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                $customerFormPanel.loading('stop');
                DoLog("<-- Save Customer Form :: End");
            },
            error: function (xhr, msg) {
                $customerFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });


    }
}
//#region Single Search
/* function do_single_search()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To search the Visit  Detail when Click Search Button right Slider Bar calling do_single_search  API 
   Parameters :Search Text (from Silder Bar Text Box ) and Request ID
  */
function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_InPatient.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetInPatientDetail(data.d.toString().split('~')[1]);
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
}
//region Log
/* function GoToLog()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: redirect List Page that show  Some change in Selected record
  */
function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion
function GetDeposit() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/GetDepositbyCustomer",
        data: "{ " +
            "'customer_id':'" + $("#hf_customer_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var deposit = parseInt(data.d["Deposit"]);
                $("#tb_deposit").val(NumberWithCommas(deposit));
                DepositID = data.d["DepositID"];
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
function CalculateBalance() {
    var total = parseInt($("#tb_Final_total").val().split(',').join(''));
    var deposit = parseInt($("#tb_deposit").val().split(',').join(''));
    $("#tb_payment").dxNumberBox(('instance')).option('value', 0);
    var bal = 0;
    if ($("#cb_usedeposit").prop("checked") == true) {
        bal = total - deposit;
        if (bal < 0)
            bal = 0;
        $("#tb_bal").val(NumberWithCommas(bal));
    } else {
        bal = total - payment;
        $("#tb_bal").val(NumberWithCommas(bal));
    }
}
function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Inpatient Invoice first.");
    }
    else
        window.open('inpatient_report?id=' + $('#tb_id').val());
}
function search_customer_from() {
    current_search_customer_from_text_control = "lookup_customer"; //Search engine change
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.show();
}
function search_customer_from_clear_value() {
    if (current_search_customer_text_control == "lookup_customer") {

        $("#hf_customer_id").val("");
        $("#hf_customer_no").val("");
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.hide();
}
function SaveNewCustomer() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if ($('#tb_customer_Name').dxTextBox("instance").option('value') == '') {
            ShowErrorBoxMessage("Oops. Patient Name can not be blank ");
            return;
        }
        //if ($('#tb_customer_Phone').dxTextBox("instance").option('value') == '') {
        //    ShowErrorBoxMessage("Oops. Phone no can not be blank ");
        //    return;
        //}
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/SaveNewCustomer",
            data: JSON.stringify({
                Customer_id: "",
                user_id: get_current_user_id(),
                Customer_code: "",
                Customer_name: $('#tb_customer_Name').dxTextBox("instance").option('value'),
                email: "",
                contact_info: $('#tb_customer_Phone').dxTextBox("instance").option('value'),
                contact_person: "",
                source: "",
                description: "",
                dob: "1920/03/03",
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
                    popup_customer_form.hide();
                    $('#hf_customer_id').val(data.d.toString().split('~')[1]);
                    $('#hf_customer_no').val(data.d.toString().split('~')[3]);
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.d.toString().split('~')[2]);
                    $("#lookup_location").dxAutocomplete("instance").focus();




                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                //$customerFormPanel.loading('stop');
                DoLog("<-- Save Customer Form :: End");
            },
            error: function (xhr, msg) {
                //$customerFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });


    }
}
var tb_customer_Name;
var tb_customer_Phone;
var popup_customer_form;
var current_search_customer_from_text_control = "";
Setup_Customer_from_PopUp();
function Setup_Customer_from_PopUp() {
    tb_customer_Name = $("#tb_customer_Name").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient Name",
        onEnterKey: function (data) {
            $("#tb_customer_Phone").dxTextBox("instance").focus();
            //Load_search_customer_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    tb_customer_Phone = $("#tb_customer_Phone").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Patient Phone",
        onEnterKey: function (data) {
            //Load_search_customer_List();
            SaveNewCustomer();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");
    popup_customer_form = $("#popup_customer_form").dxPopup(
        {
            showTitle: true,
            height: 250,
            width: 600,
            title: "Create New Patient",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                //BindTable_Customer_SearchList("[]");
                tb_customer_Name.option('value', '');
                tb_customer_Phone.option('value', '');
                tb_customer_Name.focus();

            }
        });
}

function priceChange(price) {
    var qty = $("#hf_qty_id").val();
    if ($("#tb_price").val() == "")
        $("#tb_price").val('0');
    price = $("#tb_price").val().split(',').join('');
    var cost = price * qty;
    $("#tb_cost").val(NumberWithCommas(cost));
    var discount = 0;
    if ($("#tb_Discount").dxNumberBox('instance').option('value') != "") {
        discount = parseInt($("#tb_Discount").dxNumberBox(('instance')).option('value'));
    }

    if ($("#cb_is_foc").prop("checked") == true) {
        $("#tb_amount").val("0");
    }
    else {
        var amount = parseInt(cost) - ((parseInt(cost) * discount) / 100);
        $("#tb_amount").val(NumberWithCommas(amount));
    }
    var total = parseFloat($("#hf_qty_id").val() * $("#tb_def_qty").val());
    $("#tb_total_qty").val(NumberWithCommas(total));
}
//#region Expire Feature
var ischeck_expire = false;
var Total_Qty = 0;
function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

function CheckExpireForm() {
    //if (SaveItemVerification() == false)
    //    return;
    //$("#panel_list_background_New_order_Item").loading();
    ////if (status_id == "Completed") {
    ////    ShowErrorBoxMessage("Record is Completed,Cannot Be Updated ");
    ////    return;
    ////}
    //if (parseInt(item_bal) == 0 && IsCheckStock != "True") {
    //    ShowErrorBoxMessage(" Stock is not enough in this location. ");
    //    $("#panel_list_background_New_order_Item").loading('stop');
    //    return;
    //}
    //if (parseInt($("#tb_total_qty").val()) > parseInt(item_bal) && IsCheckStock != "True") {
    //    ShowErrorBoxMessage("Sale qty is greater than balance qty. ");
    //    $("#panel_list_background_New_order_Item").loading('stop');
    //    return;
    //}
    //search_expire_from();
    Load_search_expire_List(ot_date.split(' ')[0], $("#hf_item_id").val(), $("#hf_location_id").val());
}

function Load_search_expire_List(date, item_id, location_id) {
    DoLog("<-- Search Expire :: Start");
    //$("#panel_list_background2").dxLoadPanel({
    //    shadingColor: "rgba(0,0,0,0.4)",
    //    visible: false,
    //    showIndicator: true,
    //    showPane: true,
    //    shading: true,
    //    closeOnOutsideClick: false,
    //    message: "Searching ...",
    //    onShown: function () {
    //    },
    //    onHidden: function () {
    //        //showEmployeeInfo(employee);
    //    }
    //}).dxLoadPanel("instance");


    $("#panel_list_background2").dxLoadPanel("show");

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INVExpireDate.asmx/GetStockBalanceByExpire",
        data: "{ " +
            "'exp_date':'" + date + "' " +
            ",'selected_item_id':'" + item_id + "' " +
            ",'selected_location_id':'" + location_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            ",'Ref_ID':'" + $("#tb_item_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Expire_SearchList(data.d.toString().split('~')[0]);
                //JSON.parse(data.d);
                if ($("#hf_item_id").val().toString() == invoice_item_id) {
                    $("#out_qty").val(data.d.toString().split('~')[1]);
                }
                else
                    $("#out_qty").val(0);
                $("#total_qty").val("/" + $("#tb_total_qty").val());
            }
            $("#panel_list_background2").dxLoadPanel("hide");
            DoLog("--> Search Expire  :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
var itemkey = "";
var Columns_expire = [];
function Build_ColumnHeader_Expire_search() {
    Columns_expire = [
        {
            dataField: "ExpireDate",
            caption: "Expire Date",
            dataType: "date",
            format: "dd/MM/yyyy",
            cssClass: 'cls',
            allowEditing: false
        },
        {
            dataField: "RemainQty",
            caption: "Qty",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false
        },
        {
            dataField: "BatchNo",
            caption: "Batch No",
            allowHeaderFiltering: false,
            allowEditing: false
        }, {
            dataField: "OutQTY",
            caption: "Out",
            allowHeaderFiltering: false
        }
        //,
        //{

        //    dataField: "isCheck",
        //    caption: "isCheck",
        //    allowHeaderFiltering: false,

        //}
    ];
}
/* function BindTable_Expire_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Customer   List to Devexpress Table /This function is call from Load_search_expire_List function
    Parameters : Customer List Json Format String
    Return     : Table of Customer List
  */

function BindTable_Expire_SearchList(data) {
    var IsCheckArray = [];
    Build_ColumnHeader_Expire_search();
    var checkItem = JSON.parse(data);
    $.each(checkItem, function (key, value) {
        if (value.isCheck == true) {
            IsCheckArray.push(value.ExpireInID);
        }
    });

    var dataGrid = $("#gridContainer_expireSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "ExpireInID",
        //selection: {
        //    mode: 'multiple',
        //    deferred: false
        //},
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        allowColumnReordering: true,
        height: 400,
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
        editing: {
            mode: "cell",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: true
        },
        grouping: {
            autoExpandAll: true,
            contextMenuEnabled: true,
            expandMode: "rowClick"
        },

        searchPanel: {
            visible: false
        },
        groupPanel: {
            visible: false
        },

        columns: Columns_expire,
        selectedRowKeys: IsCheckArray,
        onContentReady: function (options) {

            var $dataGridElement = options.element,
                isNoData = $dataGridElement.find(".dx-datagrid-nodata").is(":visible");
            $dataGridElement.selectedRowindex = 1;
            $dataGridElement.focusedRowIndex = 1;
            $dataGridElement.find(".dx-datagrid-rowsview").toggleClass("customClass", isNoData);
        },
        //selectionFilter: ['isCheck', '=', true],
        onInitNewRow: function (e) {
            e.data.ExpireDate = new Date();
        },
        
        onRowUpdating: function (e) {

            var RemainQty = e.oldData["RemainQty"]; if (e.newData["RemainQty"] != null) RemainQty = e.newData["RemainQty"];


            var OutQTY = e.oldData["OutQTY"]; if (e.newData["OutQTY"] != null) OutQTY = e.newData["OutQTY"];
            if (OutQTY > RemainQty) {
                e.newData["OutQTY"] = e.oldData["OutQTY"];
            }
        },
        onSelectionChanged(selectedItems) {
            //var array = [];
            //$.each($("#gridContainer_expireSearch").dxDataGrid("instance").getSelectedRowsData(), function () {
            //    array.push(this.ExpireInID + "~" + this.RemainQty);
            //    //array.push($("#gridContainer_expireSearch").dxDataGrid("instance").getSelectedRowsData().ExpireInID);
            //});

            ////localStorage.setItem("dsfsd", array);
            ////var itemSort = itemExpireSavePackage.toString().split('/');
            ////selectedItems.component.getSelectedRowsData().then((rowData) => {
            //let Total_qty = 0;

            ////    if (itemSort.length > rowData.length) {
            ////        for (let i = 0; i < itemSort.length; i += 1) {
            ////            var isDelete = false;
            ////            for (let j = 0; j < rowData.length; j += 1) {
            ////                if (itemSort[i] == itemSort[j]) {
            ////                    isDelete == true;
            ////                } 
            ////            }
            ////            if (isDelete == false) {
            ////                itemSort.slice(i, 1)
            ////            }
            ////        }
            ////    } else {
            ////        alert("check");
            ////    }
            //itemExpireSavePackage = "";
            //itemkey = "";

            //var total_expireQty = 0;

            //var estamate_qty = parseInt($("#total_qty").val().split("/")[1]);
            //for (let i = 0; i < array.length; i += 1) {
            //    Total_qty += parseInt(array[i].toString().split('~')[1]);
            //    if (total_expireQty != estamate_qty) {
            //        itemExpireSavePackage += array[i].toString().split('~')[0] + "~";

            //        if (Total_qty <= estamate_qty) {
            //            itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) + "/";
            //            total_expireQty += parseInt(array[i].toString().split('~')[1]);
            //        }
            //        else {
            //            itemExpireSavePackage += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty) + "/";
            //            total_expireQty += parseInt(array[i].toString().split('~')[1]) - (Total_qty - estamate_qty);
            //        }
            //    }
            //}
            //$("#tb_item_expire").val(itemExpireSavePackage);
            //if (Total_qty >= parseInt($("#total_qty").val().split("/")[1])) {
            //    $("#out_qty").val($("#total_qty").val().split("/")[1]);
            //} else {
            //    $("#out_qty").val(Total_qty);
            //}

            //$("#lbl_error").text("");
        }
    }).dxDataGrid("instance");


}

var popup_expire_form;
var current_search_expire_from_text_control = "";
function Setup_Expire_from_PopUp() {

    popup_expire_form = $("#popup_expire_form").dxPopup(
        {
            showTitle: false,
            height: 500,
            width: 600,
            title: "Create New Expire Date",
            closeOnOutsideClick: false,
            fullScreen: false,
            visible: false,
            onShown: function () {

            }
        });
}
function search_expire_from() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.show();
    var status = $("#lookup_status").dxLookup("instance").option('value');
    if (status != "New") {
        $("#saveExpireBtn").prop("disabled", true);
    } else {
        $("#saveExpireBtn").prop("disabled", false);
    }
}
//Clear Value
function SaveExpireData() {
    $("#panel_list_background_New_order_Item").loading();
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    var in_qty = $("#out_qty").val().toString().split(',').join('');
    var total_qty = $("#total_qty").val().toString().split("/")[1];
    var total = total_qty.toString().split(',').join('');
    if (parseFloat(in_qty) < parseFloat(total)) {
        $("#lbl_error").text("Need to fill In Qty.");
        return;
    }
    else if (parseFloat(in_qty) > parseFloat(total)) {
        $("#lbl_error").text("Qty is greater than stock In Qty.");
        return;
    }
    popup_expire_form.hide();
    Save_order_item();
}

function CheckTotal() {
    //var newtotal = parseInt($("#hf_qty_id").val() * $("#tb_def_qty").val());
    //if (newtotal != total && ischeck_expire == true && $("#hf_item_id").val() != "") {
    //    $("#check_expire").css("display", "block");
    //    $("#btn_item_expire").addClass("btn-dark");
    //    $("#btn_item_expire").removeClass("btn-success");
    //    $("#save_item").prop("disabled", true);
    //}
    //else if (newtotal == total && ischeck_expire == true && $("#hf_item_id").val() != "" && invoice_item_id == $("#hf_item_id").val() && status == "New") {
    //    $("#btn_item_expire").removeClass("btn-dark");
    //    $("#btn_item_expire").addClass("btn-success");
    //    $("#save_item").prop("disabled", false);
    //}
    //else if (status != "New") {
    //    $("#btn_item_expire").removeClass("btn-dark");
    //    $("#btn_item_expire").addClass("btn-success");
    //    $("#save_item").prop("disabled", true);
    //}
}

function search_expire_from_clear_value() {
    var popup_expire_form = $("#popup_expire_form").dxPopup("instance");
    popup_expire_form.hide();
    $("#panel_list_background_New_order_Item").loading('stop');
}


//#endregion


function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "InPatient" + "' " +
            ",'UserID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString() == "Success") {
                //NewInvoiceItem();
                ShowSuccessMessage("Changed!.");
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

//End Region
//$("#tb_discount_percent_summary").keyup(function () {
//    if ($("#tb_discount_percent_summary").val() > cost) {
//        $("#tb_discount_percent_summary").val(0);
//    }

//    else updateBalance();
//});
$("#tb_discount_percent_summary").on("input", function () {
    let value = parseInt($(this).val(), 10);

    if (value > 100) {
        $(this).val(100);
    }
    else if (value < 0) {
        $(this).val(0);
    }

    updateBalance();
});
$("#tb_tax_percent").on("input", function () {
    let value = parseInt($(this).val(), 10);

    if (value > 100) {
        $(this).val(100);
    }
    else if (value < 0) {
        $(this).val(0);
    }

    updateBalance('percent');
});

let taxDebounceTimer;
$('#tb_tax').on('input', function () {
    clearTimeout(taxDebounceTimer);
    const rawValue = $(this).val();
    if (rawValue.endsWith('.')) return;

    taxDebounceTimer = setTimeout(() => {
        updateBalance('amount');
    }, 300);
});

function updateBalance(triggeredBy) {
    var tax = parseFloat($('#tb_tax').val().split(',').join(''));
    var tax_percent = parseFloat($('#tb_tax_percent').val().split(',').join(''));



    var discount_percent = parseFloat($("#tb_discount_percent_summary").val().split(',').join(''));
    var disc_amount = parseInt($("#tb_disc_summary").val().split(',').join(''));
    var tot_cost = parseInt($("#tb_total").val().split(',').join(''));

    var ttl_disc, ttl_balance;
    if (triggeredBy === 'percent') {
        tax = (tot_cost * tax_percent) / 100;
        $('#tb_tax').val(NumberWithCommas(tax.toFixed(2)));
    } else if (triggeredBy === 'amount') {
        tax_percent = tot_cost !== 0 ? (tax / tot_cost) * 100 : 0;
        if (tax_percent > 100) {
            tax_percent = 100;
            tax = tot_cost;
        }
        $('#tb_tax_percent').val(tax_percent.toFixed(2));
        $('#tb_tax').val(NumberWithCommas(tax));
    }

    if (isNaN(tax)) { tax = 0; $("#tb_tax").val("0"); }
    if (isNaN(tax_percent)) { tax_percent = 0; $("#tb_tax_percent").val("0"); }

    if (isNaN(discount_percent)) { discount_percent = 0; $("#tb_discount_percent").val("0"); }
    if (isNaN(disc_amount)) { disc_amount = 0; $("#tb_disc").val("0"); }
    if (isNaN(tot_cost)) { tot_cost = 0; $("#tb_total").val("0"); }

    ttl_balance = tot_cost + tax;
    ttl_disc = (tot_cost * discount_percent) / 100;
    $("#tb_disc_summary").val(NumberWithCommas(ttl_disc.toFixed(2)));
    var balance = ttl_balance - ttl_disc;
    $('#tb_balance').val(NumberWithCommas(balance.toFixed(2)));

    $('#tb_Final_total').val(NumberWithCommas(balance.toFixed(2)));
    var payment = $("#hf_payment").val();
    $('#tb_bal').val(NumberWithCommas((balance - payment).toFixed(2)));
    //var total_after_sale_return = parseFloat($('#tb_total_aftersaleReturn').val());
    //if (isNaN(total_after_sale_return)) total_after_sale_return = 0;
    //  var balance = (cost + tax + other1 + other2) - ttl_disc - prepaid - payment;

}
