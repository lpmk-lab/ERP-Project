//#region Module Description
/*
  *Module Name         : ServiceType Form
  *Date of creation    :13/10/2021
  *Author              :La Pyae Min Khant

  *Summary of module
  

  *Functions in module


    <!--  Functions for ServiceType Form --!>
    13.delcDxAndEventsForServiceType()
    14.loadNewServiceTypeForm()
    15.getServiceType(id)
    16.saveRecordValidationServiceTypeForm()
    17.saveServiceType()
    18.DeleteServiceTypeRecordComfirmation()
    19. deleteServiceType()
    20.goToLog()
    21.closeURL()
    22. doSingleSearch()


    <!--  Functions for key shortcut  --!>
    46.KeyBoardSaveEvent()
    47.KeyBoardRefreshEvent()
    48.KeyBoardNewEvent()

//#endregion 


var CurrentSearchPopupControl = '';



/* Variables for ServiceType*/


var $ServiceTypeID = $("#tb_id");
var $ServiceTypeName = $("#tb_name");
var $ServiceTypePrice = $("#tb_service_price");
var $ServiceTypeNo = $("#tb_code");

var $recordCreatedInfo = $("#lbl_created");
var $recordModifiedInfo = $("#lbl_modified");
var $ServiceTypeForm = $('#ServiceType_Form_detail');
var $ServiceTypeFormPanel = $("#ServiceType_Form_Panel");
var $saveServiceTypeBtn = $("#saveServiceType_Btn");
var $newServiceTypeBtn = $("#newServiceType_Btn");

var $closeURLBtn = $("#closeUrl_Btn");
var $deleteServiceTypeBtn = $("#btn_delete_record");
var $viewLogBtn = $("#btn_view_log");
var $searchSingleInput = $("#tb_single_search");
var $searchSingleBtn = $("#btn_Research");
var isReload = true;


$(function () {
    $('title').html(get_current_organization_title() + "ServiceType Detail");
    $('#menu_emr').addClass('active-sub');
    $('#menu_emr_group').addClass('in');
    $('#menu_service_type').addClass('active-link');
    ScrollToGroupMenu('menu_service_type');

    checkedSinglePage();

   
    delcDxAndEventsForServiceType();


    if (GetURLData('id') != null && GetURLData('id') != "") {
        getServiceType(GetURLData('id'));
        NewInvoiceItem();
    }
    else {
        loadNewServiceTypeForm();
    }
});
function ScrollToGroupMenu(elementId) {
    var targetElement = document.getElementById(elementId);

    if (!targetElement) {
        console.warn("ScrollToGroupMenu: Element with ID '" + elementId + "' not found.");
        return;
    }

    // Optionally, scroll the window
    targetElement.scrollIntoView({
        behavior: 'smooth',   // can be 'auto' or 'smooth'
        block: 'start',       // 'start', 'center', 'end', or 'nearest'
        inline: 'nearest'
    });

    console.log("ScrollToGroupMenu: Scrolled to #" + elementId);
}
//#region Functions for ServiceType
Load_ItemUnit_Name_List("All");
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
Load_AutoComplete_Item_List();
//#region Functions for ServiceType Form

/* Description : Declaration dev express functions for ServiceType Form */
function delcDxAndEventsForServiceType() {
  
    lookup_doctor();
    lookup_item();
    loadDoctorList();
    $saveServiceTypeBtn.on('click', saveServiceType);
    $newServiceTypeBtn.on('click', loadNewServiceTypeForm);
    $closeURLBtn.on('click', closeURL);
    $deleteServiceTypeBtn.on('click', DeleteServiceTypeRecordComfirmation);
    $viewLogBtn.on('click', goToLog);
    $searchSingleBtn.on('click', doSingleSearch);
}

/* Description : Loading new ServiceType(MR) Form */
function loadNewServiceTypeForm() {
    $('title').html(get_current_organization_title() + "ServiceType Detail");
    Pace.start();
    $('.parsley-errors-list').hide();
   

    $ServiceTypeID.val("");
    $ServiceTypeName.val("");
    $ServiceTypePrice.val("0");
    $ServiceTypeNo.val("");

    $("#tb_sertype").html("");
    $("#tb_sertype_bredcrud").css("display", "none");
    $('#cb_is_show_voucher').prop('checked', true);
    NewServicePerson();
    var data = '';
    rebuild__service_person_table(data);
    rebuild__invoice_item_table(data);
    $deleteServiceTypeBtn.attr('disabled', 'disabled');
    $saveServiceTypeBtn.removeAttr('disabled');
    $deleteServiceTypeBtn.removeAttr('disabled');
    NewInvoiceItem();
    window.history.replaceState({}, document.title, "service_type");
    $ServiceTypeName.focus();
}

/* Description : Getting detail information of selected ServiceType ID
 * Parameter   : id (ServiceType ID)
 * Return      : Json object of selected ServiceType Record */
function getServiceType(id) {
    DoLog("<--Get ServiceType Info :: Start");
    $ServiceTypeFormPanel.loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/GetServiceType",
        data: JSON.stringify({
            service_id: id,
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $ServiceTypeID.val(data.d["ServiceTypeID"]);
                $ServiceTypeName.val(data.d["ServiceTypeName"]);
                $ServiceTypePrice.val(NumberWithCommas( data.d["Price"]));
                $ServiceTypeNo.val(data.d["ServiceTypeCode"]);
                $('title').html(data.d["ServiceTypeCode"] + " | ServiceType Detail");
                $("#tb_sertype").html(data.d["ServiceTypeCode"]);
                $("#tb_sertype_bredcrud").css("display", "block");
                BindServicePerson(data.d["ServiceTypeID"]);
                BindItem(data.d["ServiceTypeID"]);
                $("#cb_is_show_voucher").prop("checked", data.d["IsShowInVoucher"]);
                $recordCreatedInfo.text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $recordModifiedInfo.text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            $ServiceTypeFormPanel.loading('stop');
            DoLog("<--Get ServiceType Info :: End");
        },
        error: function (xhr, msg) {
            $ServiceTypeFormPanel.loading('stop');
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });

}

/* Description : Saving data of Material Record Form
 * Return      : Return saving result string , ServiceType ID and No. */
function saveRecordValidationMRForm() {
    var parsleyForm = $ServiceTypeForm.parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }
}

var notDuplicate = true;

function saveServiceType() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {

        DoLog("<-- Save ServiceType Form :: Start");
        if (saveRecordValidationMRForm() == false)
            return;

        $ServiceTypeFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/SaveServiceType",
            data: JSON.stringify({
                service_id: $ServiceTypeID.val(),
                user_id: get_current_user_id(),
                servicename: $ServiceTypeName.val(),
                service_price: $ServiceTypePrice.val(),
                is_show_voucher: $("#cb_is_show_voucher").prop("checked"),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $ServiceTypeID.val(data.d.toString().split('~')[1]);
                    $ServiceTypeNo.val(data.d.toString().split('~')[2]);
                    
                    $("#tb_sertype").html(data.d.toString().split('~')[2]);
                    $("#tb_sertype_bredcrud").css("display", "block");

                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);

                    $deleteServiceTypeBtn.removeAttr('disabled');
                    getServiceType($ServiceTypeID.val());
                    $(".doctor_lookup").dxAutocomplete(('instance')).focus();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }

                $ServiceTypeFormPanel.loading('stop');
                DoLog("<-- Save ServiceType Form :: End");
            },
            error: function (xhr, msg) {
                $ServiceTypeFormPanel.loading('stop');
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Deleting data of selected ServiceType 
 * Return      : Return deleting result string */
function DeleteServiceTypeRecordComfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "deleteServiceType");
}
function deleteServiceType() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete ServiceType Record :: Start");

        $ServiceTypeFormPanel.loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/DeleteServiceType",
            data: JSON.stringify({
                service_id: $ServiceTypeID.val(),
                user_id: get_current_user_id(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {

                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Deleted.");
                    loadNewServiceTypeForm();
                }
                else if (data.d.indexOf("Permission") != -1) {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $ServiceTypeFormPanel.loading('stop');
                DoLog("<-- Delete ServiceType Record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
            }
        });
    }
}

/* Description : Viewing changing log of selected Material Record  */
function goToLog() {
    if ($ServiceTypeID.val() == "") {
        window.open('logs?id=', '_blank');
    }
    else {
        window.open('logs?id=' + $ServiceTypeID.val(), '_blank');
    }
}

/* Description : Closeing current url and go to list  */
function closeURL() {
    GotoPage('Portal/service_types');
}

/* Description : Searching data with text in searching text box
 * Return      : Return ID of ServiceType of searching text */
function doSingleSearch() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Search single record :: Start");

        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_ServiceType.asmx/do_single_search",
            data: JSON.stringify({
                search_text: $searchSingleInput.val(),
                RequestID: get_current_user_id()
            }),
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    getServiceType(data.d.toString().split('~')[1]);
                    ShowSuccessMessage("Found.");
                }
                else {
                    ShowErrorMessage(data.d.toString().split('~')[1]);
                }
                DoLog("<-- Search single record :: End");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

//#endregion

//#endregion


//#region Functions for key shortcut

function KeyBoardSaveEvent() {
    saveServiceType();
}

function KeyBoardRefreshEvent() {
    getServiceType($ServiceTypeID.val());
}

function KeyBoardNewEvent() {
    loadNewServiceTypeForm();
}

//#endregion
//START:: Search Doctor Panel

//Creating  look up box 
function lookup_doctor() {
    $(".doctor_lookup").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the Service Person",
        onEnterKey: function (data) {
            $("#tb_price").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_doctor_id").val(data.selectedItem.DoctorID);

               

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
                    search_doctor();
                    $('#doctor_grid').css('display', 'block');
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
                    search_doctor_new();
                }
            }
        },
        ]
    }).dxAutocomplete("instance");
}
//Search the information
function search_doctor() {
    if ($("#hf_speciality_id").val() != '') {
        current_search_doctor_text_control = "lookup_doctor"; //Search engine change
        var popup_doctor_search = $("#popup_doctor_search").dxPopup().dxPopup("instance");
        popup_doctor_search.show();
    } else {
        ShowErrorMessage("Please select the speciality first");
    }

}
//Clear Value
function search_doctor_clear_value() {

    if (current_search_doctor_text_control == "lookup_doctor") {
        $("#hf_doctor_id").val("");
        $('#lookup_doctor').dxAutocomplete("instance").option('value', "");
        BindTable_Doctor_SearchList("[]");
    }
    var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
    popup_doctor_search.hide();
}
//New Patient
function search_doctor_new() {
    GotoPageNewTab("portal/service_person");
}

var tb_doctor_search_text;
var popup_doctor_search;
var current_search_doctor_text_control = "";
/* Description : Getting item list
   Return      : Json object string of item list */
function loadDoctorList() {
    DoLog("<-- Load Doctor  List:: Start");
    //$itemPanel.dxLoadPanel("show");
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/GetAllDoctorDataJSONAutoComplete",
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
                $(".doctor_lookup").dxAutocomplete({
                    dataSource: JSON.parse(data.d),
                    valueExpr: 'DoctorName'
                });


            }
            //$itemPanel.dxLoadPanel("hide");
            DoLog("<-- Load Doctor List:: End");
        },
        error: function (xhr, msg) {
            //$itemPanel.dxLoadPanel("hide");
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}
//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_doctor_search_text = $("#tb_doctor_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Service Person name.",
        onEnterKey: function (data) {
            Load_search_service_persons();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_speciality_search = $("#popup_doctor_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the Service Person",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_Doctor_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_doctor_search_text.option('value', '');
                tb_doctor_search_text.focus();
                Load_search_service_persons();
            }
        })
});

function Load_search_service_persons() {
    DoLog("<-- Search Doctor :: Start");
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
    Load_itemList();
}
function Load_itemList(){
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstDoctor.asmx/GetAllDoctorDataJSONAuto",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_doctor_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_Doctor_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background5").dxLoadPanel("hide");
            DoLog("--> Search Doctor :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns_Doctor = [];
function Build_ColumnHeader_Doctor_search() {
    Columns_Doctor = [
        {
            dataField: "DoctorNo",
            caption: "Service Person No",
            cssClass: 'cls'
        },
        {
            dataField: "DoctorName",
            caption: "Service Person Name",
            cssClass: 'cls'
        },
        {
            dataField: "Title",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "ContactInfo",
            caption: "Contact Info",
            cssClass: 'cls'
        },
        {
            dataField: "Email",
            caption: "Email",
            cssClass: 'cls'
        }
    ];
}

function BindTable_Doctor_SearchList(data) {
    Build_ColumnHeader_Doctor_search();

    var dataGrid = $("#gridContainer_doctorSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "DoctorID",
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
        columns: Columns_Doctor,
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
                var popup_doctor_search = $("#popup_doctor_search").dxPopup("instance");
                popup_doctor_search.hide();
                if (current_search_doctor_text_control == "lookup_doctor") {
                    $("#hf_doctor_id").val(data.DoctorID);
                    $('#lookup_doctor').dxAutocomplete("instance").option('value', data.DoctorName);
                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance")

}


//END:: Search Doctor Panel

//#region Servic Person Load List
function BindServicePerson(serviceperson_id) {
    DoLog("<-- Load  Service Person List  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetAllServiceTypePerson",
        data: "{ " +
            "'RequestID':'" +get_current_user_id()  + "' " +
            ",'servicetype_id':'" + serviceperson_id+ "' " +
            ",'searchText':'" + ""+ "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__service_person_table(data.d);

                //var innerText, stockMoveItemListCount;

                //stockMoveItemListCount = JSON.parse(data.d);

                //if (stockMoveItemListCount.length > 0) {
                //    innerText = "Stock Move - " + "(" + stockMoveItemListCount.length + ")";
                //} else {
                //    innerText = "Stock Move";
                //}

                //$("#gv_item").find(".modal-title").html(innerText);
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
var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "Service Person Name",
            dataField: "DoctorName",
            allowHeaderFiltering: true,
            width: "40%"
        },
        {
            caption: "Service Person Code",
            dataField: "DoctorNo",
            allowHeaderFiltering: true,
            width: "30%"
        },

        {
            dataField: "Price",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "20%"
        },
     
    ];
}
function rebuild__service_person_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }

    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_service_person").dxDataGrid({
        width: "100%",
        rowAlternationEnabled: true,
        dataSource: result,
        showBorders: true,
        keyExpr: "ServiceTypePersonID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Service Person  List",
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
        //onToolbarPreparing: function (e) {
        //    var dataGrid = e.component;
        //    e.toolbarOptions.items.unshift({
        //        location: "before",
        //        template: function () {
        //            return $("<span/>")
        //                .addClass("modal-title")
        //                .text("Stove Move");
        //        }
        //    });
        //},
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
        height: 230,
        searchPanel: {
            visible: false
        }, columns: Columns
        , editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: true,
            confirmDelete: true,
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                GetServicePersonDetail(data);
            }
        },
        onRowRemoved: function (e) {
            Delete_ServicePerson(e.data.ServiceTypePersonID);
        },
        onCellPrepared: function (e) {
            var status = $('#hf_status').val();
            if (status == "Completed") {
                $(".dx-link-delete").remove();
            };
        }
    }).dxDataGrid("instance");
}


//#endregion

//#region get   Doctor detail
var def_qty = 0;
var total = 0;

function GetServicePersonDetail(id) {

    DoLog("<-- Get Service Person :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/GetServiceTypePerson",
        data: "{ " +
            "'serviceperson_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_serive_person_id").val(data.d["ServiceTypePersonID"]);
             
                $("#tb_price").val(NumberWithCommas(data.d["Price"]));
                $("#cb_is_show_voucher").prop('checked', data.d["IsShowInVoucher"]);
                $("#hf_doctor_id").val(data.d["PersonID"]);
                $('.doctor_lookup').dxAutocomplete("instance").option('value', data.d["DoctorName"]);
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                $(".doctor_lookup").dxAutocomplete(('instance')).focus();
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Get Service Person:: End ");
}
//#endregion

//#region load new item
function NewServicePerson() {
    DoLog("<-- New Move Item :: Start");
    $("#tb_serive_person_id").val("");

    $("#tb_price").val("0");
    
    $("#hf_doctor_id").val("");
    $('.doctor_lookup').dxAutocomplete("instance").option('value',"");

    $("#lbl_addon").text("");
    $(".doctor_lookup").dxAutocomplete(('instance')).focus();
    DoLog("--> New Move Item :: End ");
}
//#endregion
//#region  Save Item
$('#tb_price').keypress(function (event) {
    var keycode = (event.keyCode ? event.keyCode : event.which);
    if (keycode == '13') {
        Save_ServicePeron();
    }
});
function Save_ServicePeron() {
    DoLog("<-- Save Service Person :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Service Type Information First ");
    else
        Save_service_type($("#tb_serive_person_id").val(), $("#hf_doctor_id").val(), $("#tb_price").val());
    DoLog("-->Save Move Item  :: End ");
}
function Save_service_type(Service_person_id, doctor_id, price) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        //$("#panel_list_background_New_move_Item").loading();

        if (doctor_id == "" && doctor_id == "") {
            ShowErrorBoxMessage("Please fill Service Person.");
            $("#panel_list_background_New_move_Item").loading('stop');
            return;
        }
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/SaveServiceTypePerson",
            data: "{ " +
                "'serviceperson_id':'" + Service_person_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'service_type_id':'" + $("#tb_id").val() + "' " +
                ",'personid':'" + doctor_id + "' " +
                ",'price':'" + price + "' " +   
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    //$("#panel_list_background_New_move_Item").loading('stop');
                    ShowSuccessMessage("Saved.");
                    BindServicePerson($("#tb_id").val());
                    NewServicePerson();
                }
                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    //$("#panel_list_background_New_move_Item").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-- Save Service Person :: End");
    }
}
//#endregion

//#region  Delete Move Item
function Delete_ServicePerson(Service_person_id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-- Delete Service Person :: Start");
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Service_Person.asmx/DeleteServiceTypePerson",
            data: "{ " +
                "'serviceperson_id':'" + Service_person_id + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    $("#panel_list_background2").loading('stop');
                    BindServicePerson($("#tb_id").val());
                    ShowSuccessMessage("Deleted.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindServicePerson($("#tb_id").val());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-- Delete Service Person :: End");
    }

}
//#endregion

//START:: Search Item Panel
var tb_Item_search_text = "";
function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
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
                //$("#hf_generic_name_id").val(data.selectedItem.GenericID);
                //$('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);

                //#region for expire form
                //if (ischeck_expire == false && data.selectedItem.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && data.selectedItem.isCheckExpire == true) {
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
                //#endregion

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
                //CheckStockBalance(data.selectedItem.ItemID);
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
                //BindTable_Item_SearchList("[]");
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
    Load_search_item_List();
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
            dataField: "ItemGroupName",
            caption: "Category",
            allowHeaderFiltering: true,
            cssClass: 'cls'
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
        height: 450,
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
                //GoPatientDetail(data.PatientID);

                //#region for expire form
                //if (ischeck_expire == false && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else if (ischeck_expire == true && data.isCheckExpire == true) {
                //    $("#check_expire").css("display", "block");
                //    $("#btn_item_expire").addClass("btn-dark");
                //    $("#btn_item_expire").removeClass("btn-success");
                //    $("#save_item").prop("disabled", true);
                //    ischeck_expire = true;
                //}
                //else {
                //    if (data.isCheckExpire == true) {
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
                //#endregion

                if (current_search_item_text_control == "lookup_item_no") {


                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    //CheckStockBalance(data.ItemID);                    //CheckStockBalance(data.ItemID);
                    $("#tb_qty").dxNumberBox('instance').option('value', 1);
                    $("#tb_def_qty").val(1);
                    $("#tb_total_qty").val(1);
                    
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
function numberbox() {
   

    $("#tb_qty").dxNumberBox({


        placeholder: "Enter Qty",
        step: 0,//disable mouse scrolling for number fields
        format: '#,##0',
        valueChangeEvent: "keyup",
        onKeyDown: function (e) {
            const keyCode = e.event.key;
            if (keyCode == "Enter") {
                //Save_order_item();
            }
            // Event handling commands go here
        },
        onValueChanged: function (data) {

            $("#hf_qty_id").val(data.value);
            var price = $("#tb_item_price").val().split(',').join('');
            //if ($("#tb_item_price").val() == "")
            //    $("#tb_item_price").val('0');

            var total = parseFloat($("#hf_qty_id").val() * $("#tb_def_qty").val());
            $("#tb_total_qty").val(NumberWithCommas(total));

            //var cost = price * data.value;
            var cost = parseFloat($("#hf_qty_id").val() * price);
            $("#tb_cost").val(NumberWithCommas(cost));
          
        },
        onInput: function (e) {
            var inputElement = e.jQueryEvent.target;
            if (inputElement.value <= 0 || inputElement.value.toString().indexOf("e") != -1) {
                inputElement.value = 1;
            }
        }
    });

  
   
  

}
var quantity = 1;
//#region Load_Unit_Conversion
function getCovQty(uom_id) {
    DoLog("<-- Load_Unit_Conversion :: Start");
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
            // region for expire form
            

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_Unit_Conversion :: End ");
}
//#endregion
function getPrice(uom_id) {
    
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
                $("#tb_item_price").val(data.d);
                if ($("#tb_item_price").val() != "" && $("#tb_cost").val() == "") {
                    $("#tb_item_price").val(NumberWithCommas(price));
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    $("#tb_total_qty").val("1");
                    $("#tb_cost").val(NumberWithCommas(price));
                    var amount = parseInt(price - (price * $("#hf_price_id").val()) / 100);
                    $("#tb_amount").val(NumberWithCommas(amount));

                }
                else if ($("#tb_item_price").val() == "" && data.d == "" && $("#hf_itemunit_id").val() == "") {
                    $("#tb_qty").dxNumberBox('instance').option('value', "1");
                    $("#tb_total_qty").val("1");
                 
                }
                else if (data.d) {
                    $("#tb_item_price").val(NumberWithCommas(price));
                    $("#tb_cost").val(NumberWithCommas(price * quantity));
                    //var amt = parseInt(price - (price * $("#hf_price_id").val()) / 100) * quantity;
                    //$("#tb_amount").val(NumberWithCommas(amt));
                }
                DoLog("--> Load Item Price List :: End ");
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    
}
function priceChange(price) {
    var qty = $("#hf_qty_id").val();
    if ($("#tb_item_price").val() == "")
        $("#tb_item_price").val('0');
    price = $("#tb_item_price").val().split(',').join('');
    var cost = price * qty;
    $("#tb_cost").val(NumberWithCommas(cost));

}


function BindItem(service_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_ServiceType_Item.asmx/GetAllServiceTypeItem_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'servicetype_id':'" + service_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__invoice_item_table(data.d);
                var innerText, invoiceListCount;
                invoiceListCount = JSON.parse(data.d);

                if (invoiceListCount.length > 0) {
                    innerText = "Service Item - " + "(" + invoiceListCount.length + ")";
                } else {
                    innerText = "Service Item";
                }

                $("#gv_clinicItem").find(".modal-title").html(innerText);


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
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: "10%"
        },


        {
            dataField: "ItemPrice",
            caption: "Price",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        {
            dataField: "DefaultItemQty",
            caption: "Qty	",
            dataType: "number",
            format: 'decimal',
            allowHeaderFiltering: false,
            precision: 3,
            width: "10%"
        },
        {
            dataField: "ItemCost",
            caption: "Amount	",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: "10%"
        },
        

    ];


}
var Something2;
function rebuild__invoice_item_table(data) {

    Build_ColumnHeader2();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    //$(".acceptCount").text(result.length);
    var dataGrid = $("#gv_clinicItem").dxDataGrid({
        dataSource: result,
        showBorders: true,
        height: 550,
        rowAlternationEnabled: true,
        keyExpr: "ServiceTypeItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Service Item  List",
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
                    column: "ItemCost",
                    summaryType: "sum",
                    valueFormat: " #,###,##0.##",
                    displayFormat: " Total: {0}"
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
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Service Item");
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
            confirmDelete: true,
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

            Save_Item(e.oldData["ServiceTypeItemID"], _ItemID, _UOMLabel, _Price, _Qty, _Cost, _Discount, _DiscountValue, _TotalCost, _Remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            Delete_item(e.data.ServiceTypeItemID);
        },
        groupPanel: {
            visible: false
        },
        onEditorPrepared: function (options) {
            //if (options.parentType == 'dataRow') {

            //    if (options.dataField == 'ItemID') {
            //        Something = options.row.rowIndex;
            //        options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
            //            //Something = options.row.rowIndex;
            //            Load_uon_Lists(e.value);
            //            Item_ID = e.value;
            //            //$("#gv_clinicItem").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("datasource", uom_list);

            //            //$("#gv_clinicItem").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("value", '');

            //        }
            //        );
            //    }
            //    else if (options.dataField == 'UOMLabel') {
            //        options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
            //            //Something2 = options.component;
            //            //get_price(e.value);
            //            //$("#gv_clinicItem").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'Price').dxTextBox("instance").option("value", price);
            //        }
            //        );

            //    }
            //}
        },
        onCellPrepared: function (e) {
            //status_id = $('#hf_status').val();
            //if (status_id == "Completed") {
            //    $(".dx-link-delete").remove();
            //};
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                isReload = false;

                $("#tb_item_id").val(selectedItems.data["ServiceTypeItemID"]);


                $("#hf_qty_id").val(selectedItems.data["DefaultItemQty"]);
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);

           

                $("#hf_item_id").val(selectedItems.data["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', selectedItems.data["ItemName"]);
                //Load_ItemUnit_Name_List(selectedItems.data["ItemID"] + "~" + selectedItems.data["UnitID"]);
               
               
              
                $("#hf_itemunit_id").val(selectedItems.data["UnitID"]);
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

                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", selectedItems.data["UnitID"]);

                $("#tb_qty").dxNumberBox(('instance')).option('value', selectedItems.data["DefaultItemQty"]);

              

                var cost = 0;
                cost = selectedItems.data["ItemCost"];
                $("#tb_cost").val(NumberWithCommas(cost));

                //#region for expire form
                invoice_item_id = selectedItems.data["ItemID"];
                $("#tb_item_price").val(selectedItems.data["ItemPrice"]);
                $("#tb_amount").val(selectedItems.data["ItemCost"]);
                //#endregion


                //quantity = selectedItems.data["Qty"];
                //def_qty = selectedItems.data["DefaultUnitQty"];
                //$("#tb_def_qty").val(NumberWithCommas(def_qty));
                //total = selectedItems.data["TotalQty"];
                //$("#tb_total_qty").val(NumberWithCommas(total));
                //$("#InvoiceNo").text(" ( Clinic Item No-" + selectedItems.data["InvoiceNo"] + " )");
                //$("#lbl_addon").text("စာရင်းသွင်းသူ : " + selectedItems.data["AddedByCode"] + " on " + JsonDateToFormat(selectedItems.data["AddedOn"], 'DD/MM/YYYY HH:mm'));
                isReload = true;

            }
        },
    }).dxDataGrid("instance");

}
function Save_order_item() {

    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined) {
        //ShowErrorBoxMessage("Save the Purchase Order information first. ");
        //return;
        ShowErrorBoxMessage("Save the Service Type Information First ");
        //setTimeout(function () {
        //    saveServiceToDb();
        //}, 900);

    } else {
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_item_price").val(), $("#hf_qty_id").val(), $("#tb_def_qty").val(), $("#tb_total_qty").val(), $("#tb_cost").val());
    }


}
function SaveItemVerification() {
    if ($("#hf_item_id").val() == "") {


        ShowErrorBoxMessage("Please fill Item  .");
        return false;
    }
}
function Save_Item(invoiceItem, _ItemID, _UOMLabel, _Price, _Qty, default_qty,total_qty,_Cost) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveItemVerification() == false)
            return;


        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_ServiceType_Item.asmx/SaveServiceTypeItem",
            data: "{ " +
                "'serviceitem_id':'" + invoiceItem + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'service_type_id':'" + $("#tb_id").val() + "' " +
                ",'itemid':'" + _ItemID + "' " +
                ",'qty':'" + _Qty + "' " +
                ",'price':'" + _Price + "' " +
                ",'cost':'" + _Cost + "' " +
                ",'UnitId':'" + _UOMLabel + "' " +
                ",'DefaultQTY':'" + default_qty + "' " +
                ",'Total':'" + total_qty + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    
                    ShowSuccessMessage("Saved.");
                    BindItem($("#tb_id").val());
                    NewInvoiceItem();
                    $("#panel_list_background_New_order_Item").loading('stop');
          

                }

                else {
                   
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                    $("#panel_list_background_New_order_Item").loading('stop');
                }
            },
            error: function (xhr, msg) {
               
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
                $("#panel_list_background_New_order_Item").loading('stop');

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
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_ServiceType_Item.asmx/DeleteServiceTypeItem",
            data: "{ " +
                "'serviceitem_id':'" + invoice_item_id + "' " +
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
                    BindItem($("#tb_id").val());
                   
                    ShowSuccessMessage("Deleted.");
                    NewInvoiceItem();
                   
                }

                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                    BindItem($("#tb_id").val());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
    }
}

function NewInvoiceItem() {
    DoLog("<-- New inovice item :: Start");
    //numberbox();

    $("#tb_item_id").val("");
  
    $("#hf_price_id").val("");
    $("#hf_qty_id").val('1');
    $("#tb_qty").dxNumberBox(('instance')).option('value', "1");
    $("#tb_def_qty").val('1');
    $("#tb_total_qty").val('1');
    $("#hf_itemunit_id").val("");
    $("#tb_item_price").val("");
    
    //$('#hf_addtype_id').val("EMR");
    //Load_Add_type();

    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    Load_ItemUnit_Name_List("All");
    $("#tb_cost").val("");
    
    $('.parsley-errors-list').hide();
    $("#lookup_item_no").dxAutocomplete(('instance')).focus();
    //$("#lookup_item_no").dxAutocomplete("instance").focus();
    $("#save_item").prop("disabled", false);

    //#region for expire form
    invoice_item_id = "";
    $("#total_qty").val("");
   
    Total_Qty = 0;
    //#endregion
    DoLog("--> New Clinic Item item :: End ");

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