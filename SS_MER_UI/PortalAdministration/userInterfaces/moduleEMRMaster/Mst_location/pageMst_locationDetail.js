$('title').html("Location Detail");
$('#menu_schmage').addClass('active-sub');
$('title').html(get_current_organization_title() + "Location Detail");

$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_location').addClass('active-link');
AutoScrollToGroupMenu('menu_location');

$("#tab-main").tabs();
Load_AutoComplete_Branch_List();

lookup_branch();
Setup_Branch_PopUp();
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetLocation(GetURLData('id'));
}
else {
   
    LoadNew();
}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");

Load_Status();
function Load_Status() {
    DoLog("<--Status Look up    :: Start");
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
    DoLog("<--Status Look up    :: End");
}

Load_LocationGroup();
function Load_LocationGroup() {
    DoLog("<--LocationGroup Look up    :: Start");
    var result = [{
        "StatusLocationGroupID": "MainStore",
        "LocationGroupName": "Main Store"
    },
    {
        "StatusLocationGroupID": "SubStore",
        "LocationGroupName": "Sub Store"
        },
        {
            "StatusLocationGroupID": "HouseStore",
            "LocationGroupName": "House Store"
        }
    ];

    $("#lookup_locationgroup").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'StatusLocationGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.LocationGroupName;
        },
        placeholder: "Select Location Group",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_locationgroup').val("");
            }
            else {
                $('#hf_locationgroup').val($("#lookup_locationgroup").dxLookup("instance").option('value'));

            }
        }
    });
    if ($("#hf_locationgroup").val() != null || $("#hf_locationgroup").val() != "") {
        $("#lookup_locationgroup").dxLookup('instance').option('value', $("#hf_locationgroup").val());
    }
    DoLog("<--LocationGroup Look up    :: End");
}
Load_LocationGroupType();
function Load_LocationGroupType() {
    var result = [
        {
            "LocationGroupID": "Stock",
            "LocationGroupName": "Stock"
        },
            {
                "LocationGroupID": "Patient",
                "LocationGroupName": "Patient"
        }
    ];

    $("#lookup_locationType").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'LocationGroupID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.LocationGroupName;
        },
        placeholder: "Select Location Type",

        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_locationType').val("Stock");
            }
            else {
                $('#hf_locationType').val($("#lookup_locationType").dxLookup("instance").option('value'));

            }

        }
    });
    if ($("#hf_locationType").val() != null && $("#hf_locationType").val() != "" && $("#hf_locationType").val() != undefined) {
        $("#lookup_locationType").dxLookup('instance').option('value', $("#hf_locationType").val());
    }
}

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

function SaveLocation() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
    DoLog("<--Save Location   :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/SaveLocation",
            data: "{ " +
                "'locationid':'" + $("#tb_id").val() + "' " +
                ",'location_code':'" + $("#tb_location_code").val() + "' " +
                ",'location_name':'" + $("#tb_location_name").val() + "' " +
                ",'locationtype':'" + $("#hf_locationType").val() + "' " +
                ",'locationgroup':'" + $("#hf_locationgroup").val() + "' " +
                ",'desc':'" + $("#tb_desc").val() + "' " +
                ",'status':'" + $("#hf_status").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'branch_id':'" + $("#hf_branch_id").val() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    // GetLocation(data.d.toString().split('~')[1]);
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
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<--Save Location   :: End");
    }
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<--Load New   :: Start");
    Pace.start();
    $('title').html(get_current_organization_title() + "Location Detail");
    $("#tab_detail_header").html('Create New City');
    $("#tb_id").val("");
    $("#tb_location_code").val("");

    $("#tb_locNo").html("");
    $("#tb_locNo_bredcrud").css("display", "none");

    $("#tb_location_name").val("");
    $("#tb_desc").val("");
    $("#hf_status").val("Active");
    $("#hf_locationgroup").val("MainStore");
    $("#hf_locationType").val("Stock");
    $("#LocationName").val("");
    Load_Status();
    Load_LocationGroup();
    Load_LocationGroupType();
    $("#hf_branch_id").val("");
    $('#lookup_branch').dxAutocomplete("instance").option('value', "");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_location_code").focus();
    window.history.replaceState({}, document.title, "location_detail");
    DoLog("<--Load New   :: End");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteLocation");
}
function DeleteLocation() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
    DoLog("<-Delete Location  :: Start");
    $("#panel_list_background").loading();
    Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/DeleteLocation",
            data: "{ " +
                "'locationid':'" + $("#tb_id").val() + "' " +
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
                else if (data.d.toString().split('~')[1] == "We can't find") {
                    $("#panel_list_background").loading('stop');
                    ShowSuccessMessage("Deleted.");
                    LoadNew();
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                    $("#panel_list_background").loading('stop');
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-Delete Location  :: End");
    }
}

//#endregion

//#region Load Record
function GetLocation(id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
    DoLog("<-Get Location  :: Start");

        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/GetLocation",
            data: "{ " +
                "'locationid':'" + id + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {

                    $("#tb_id").val(data.d["LocationID"]);

                    $("#tab_detail_header").html(data.d["tb_location_name"]);

                    $("#tb_location_name").val(data.d["LocationName"]);
                    $("#tb_location_code").val(data.d["LocationCode"]);
                    $('title').html(data.d["LocationCode"] + " | Location Detail");
                    $("#tb_locNo").html(data.d["LocationCode"]);
                    $("#tb_locNo_bredcrud").css("display", "block");

                    $("#tb_desc").val(data.d["Description"]);
                    $("#hf_locationType").val(data.d["LocationType"]);
                    $("#hf_status").val(data.d["Status"]);
                    $("#hf_locationgroup").val(data.d["LocationGroup"]);


                    Load_Status();
                    Load_LocationGroup();
                    Load_LocationGroupType();

                    $("#hf_branch_id").val(data.d["BranchID"]);
                    $('#lookup_branch').dxAutocomplete("instance").option('value', data.d["BranchName"]);


                    $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                    $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));




                    ShowSuccessMessage("Loaded.");
                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
                $("#panel_list_background").loading('stop');
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-Get Location  :: End");

    }
}
//#endregion
//function GoCityDetail() {
//    window.open('mstCity_detail?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/location');
    }
    else {
        window.close();
    }
}

//#region Single Search


function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();
        DoLog("<-Single Search  :: Start");

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_MstLocation.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetLocation(data.d.toString().split('~')[1]);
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
        DoLog("<-Single Search  :: End");

    }
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion


//shortcut
function KeyBoardSaveEvent() {
    SaveLocation();
}

function KeyBoardRefreshEvent() {
    GetLocation($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end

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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/GetAllBranchBySearchText",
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Branch.asmx/GetAllBranchAutoCompleteJSON",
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
    GotoPageNewTab("portal/item_Branch");
    tb_branch_search_text.focus();
}

//END:: Search Branch Panel