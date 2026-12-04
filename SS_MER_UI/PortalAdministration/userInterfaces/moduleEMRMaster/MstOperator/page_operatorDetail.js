$('title').html(get_current_organization_title() + "Staff Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_operator').addClass('active-link');
AutoScrollToGroupMenu('menu_operator');

$("#tab-main").tabs();
Load_AutoComplete_Branch_List();

lookup_branch();
Setup_Branch_PopUp();
Load_AutoComplete_User_List();

lookup_user();
Setup_User_PopUp();
Load_Status();
if (GetURLData('id') != null && GetURLData('id') != "") {
    GetOperatorDetail(GetURLData('id'));
}
else {
    LoadNew();

}

$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");
var status_id = "";
function Load_Status() {
    DoLog("<-- Load Status lookup  :: Start");
    var result = [
        {
            "StatusID": "Active",
            "Status": "Active"
        },
        {
            "StatusID": "Inactive",
            "Status": "Inactive"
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

            return item.Status;
        },
        placeholder: "Select Status",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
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
    DoLog("<-- Load status lookup  :: End");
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

function SaveOperator() {
    DoLog("<- Save Operator  : Start ");
    var male = true;
    var radioValue = $("input[name='rdo']:checked").val();
    if (radioValue == "male") male = true;
    else if (radioValue == "female") male = false;
    if (SaveRecordVerification() == false)
        return;

    Pace.start();
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/SaveOperator",
        data: "{ " +
            "'operator_id':'" + $("#tb_id").val() + "' " +
            ",'opt_code':'" + $("#tb_opt_code").val() + "' " +
            ",'opt_type':'" + $("#tb_type").val() + "' " +
            ",'opt_name':'" + $("#tb_name").val() + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +
            ",'status':'" + $('#hf_status_id').val() + "' " +
            ",'contact':'" + $("#tb_contact").val() + "' " +
            ",'emergency_contact':'" + $("#tb_emergency").val() + "' " +
            ",'address':'" + $("#tb_address").val() + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'speciality':'" + $("#tb_speciality").val() + "' " +
            ",'qualification':'" + $("#tb_qualification").val() + "' " +
            ",'gender':'" + male + "' " +
            ",'user_id':'" + $("#hf_user_id").val()  + "' " +
            ",'branch_id':'" + $("#hf_branch_id").val() + "' " +
           
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);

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


            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<- Save Operator  : End ");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<- Load New  : Start ");
    Pace.start();

    $("#tab_detail_header").html('Create New Operator');

    $("#hf_status_id").val("Active");
    Load_Status();
    $("#tb_id").val("");
    $("#hf_branch_id").val("");
    $('#lookup_branch').dxAutocomplete("instance").option('value', "");
    $("#hf_user_id").val("");
    $('#lookup_user').dxAutocomplete("instance").option('value', "");
 
    $("#tb_opt_code").val("");
    $("#tb_name").val("");
    $("#tb_type").val("");
    $("#tb_email").val("");
    $("#tb_contact").val("");
    $("#tb_emergency").val("");
    $("#tb_status").val("");
    $("#tb_title").val("");
    $("#tb_speciality").val("");
    $("#tb_qualification").val("");
    $("#tb_address").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_name").focus();

    window.history.replaceState({}, document.title, "staff");
    DoLog("<- Load New  : End ");
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteOperator");
}
function DeleteOperator() {
    DoLog("<- Delete Operator   : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/DeleteOperator",
        data: "{ " +
            "'operator_id':'" + $("#tb_id").val() + "' " +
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
    DoLog("<- Delete Operator   : End ");

}

//#endregion

//#region Load Record
function GetOperatorDetail(id) {
    DoLog("<- Get Operator   : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetOperator",
        data: "{ " +
            "'operator_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {

                $("#tb_id").val(data.d["OperatorID"]);

                $("#tab_detail_header").html(data.d["OperatorCode"]);

                $("#tb_opt_code").val(data.d["OperatorCode"]);

                if (data.d["Gender"] == "1")
                    $("#male").attr("checked", true);
                else
                    $("#female").attr("checked", true);

                $("#tb_name").val(data.d["OperatorName"]);
                $("#tb_type").val(data.d["OperatorType"]);
                $("#tb_email").val(data.d["Email"]);
                $("#tb_contact").val(data.d["ContactInfo"]);
                $("#tb_emergency").val(data.d["EmergencyContact"]);
               // $("#tb_status").val(data.d["Status"]);
                $("#tb_title").val(data.d["Title"]);
                $("#tb_speciality").val(data.d["Speciality"]);
                $("#tb_qualification").val(data.d["Qualification"]);
                $("#tb_address").val(data.d["Address"]);
                $("#hf_branch_id").val(data.d["BranchID"]);
                $('#lookup_branch').dxAutocomplete("instance").option('value', data.d["BranchName"]);
                $("#hf_user_id").val(data.d["UserID"]);
                $('#lookup_user').dxAutocomplete("instance").option('value', data.d["UserName"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));


                $("#hf_status_id").val(data.d["Status"]);
                Load_Status();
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
    DoLog("<- Get Operator   : End ");
}
//#endregion


function GoOperatorDetail() {
    window.open('staff?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/staffs');
    }
    else {
        window.close();
    }

}


function do_single_search() {
    DoLog("<- Single Search   : Start ");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetOperatorDetail(data.d.toString().split('~')[1]);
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
    DoLog("<- Single Search   : End ");
}

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}


function KeyBoardSaveEvent() {
    SaveOperator();
}

function KeyBoardRefreshEvent() {
    GetOperatorDetail($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}

function validateEmail(email) {
    var re = /\S+@\S+\.\S+/;
    var isValidEmail = re.test(email);
    return isValidEmail;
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




//START:: Search User Panel
var tb_user_search_text;
function lookup_user() {
    $("#lookup_user").dxAutocomplete({
        value: "",
        showClearButton: true,

        placeholder: "Search the User",
        onEnterKey: function (data) {
            //$("#tb_payment").dxNumberBox('instance').focus();

        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_user_id").val(data.selectedItem.UserID);
                $("input[id=hf_user_id]").parsley().reset();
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
                    seach_user();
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
            //            search_user_new();
            //        }
            //    }
            //},
        ]
    }).dxAutocomplete("instance");
}
function Setup_User_PopUp() {
    tb_user_search_text = $("#tb_user_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type User",
        onEnterKey: function (data) {
            Load_search_user_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_user_search = $("#popup_user_search").dxPopup(
        {
            showTitle: true,
            height: 650,
            title: "Search the User",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_User_SearchList("[]");
                Load_search_user_List();
                tb_user_search_text.option('value', '');
                tb_user_search_text.focus();
            }
        });
}
var current_search_user_text_control = '';
function seach_user() {
    current_search_user_text_control = "lookup_user";//Search engine change
    var popup_user_search = $("#popup_user_search").dxPopup("instance");

    popup_user_search.show();
}
//Clear Value
function search_user_clear_value() {
    if (current_search_user_text_control == "lookup_user") {
        $("#hf_user_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_user').dxAutocomplete("instance").option('value', "");
        BindTable_User_SearchList("[]");
    }
    var popup_user_search = $("#popup_user_search").dxPopup("instance");
    popup_user_search.hide();
}


/* function Load_search_visit_List()
Author1: Systematic
Author2: La Pyae Min Khant
Date:    9/9 /2020
Description: get Visit List GetAllVisitDataJSON web API and bind advence search list table calling BindTable_Visit_SearchList
Parameters :RequestID,searchText
*/
function Load_search_user_List() {
    DoLog("<-- Search User :: Start");
    $("#panel_list_background7").dxLoadPanel({
        shadingColor: "rgba(0,0,0,0.4)",
        //position: {of: "#employee" },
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


    $("#panel_list_background7").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserBySearchText",
        data: "{" +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_user_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_User_SearchList(data.d);
                //console.log("return_data", data.d);
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background7").dxLoadPanel("hide");
            DoLog("--> Search User :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function Load_AutoComplete_User_List() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysUser.asmx/GetAllUserJSON",
        data: "{" +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_user").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'UserName'
                });
                $("#hf_user_id").val("");
                $('#lookup_user').dxAutocomplete("instance").option('value', "");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
}

var ColumnUser = [];
function Build_ColumnHeader_User_search() {
    ColumnUser = [
        {
            dataField: "UserName",
            caption: "User Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "UserCode",
            caption: "User Code",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        //{
        //    dataField: "UserType",
        //    caption: "User Type ",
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
var User_ID = "";
/* function BindTable_Visit_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Visit    List to Devexpress Table /This function is call from Load_search_visit_List function
    Parameters : Visit List Json Format String
    Return     : Table of Visit List
  */
function BindTable_User_SearchList(data) {
    Build_ColumnHeader_User_search();
    var result = JSON.parse(data);
    var dataGrid = $("#gridContainer_UserSearch").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "UserID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "User List",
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
                column: "UserName",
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
        columns: ColumnUser,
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
                var popup_user_search = $("#popup_user_search").dxPopup("instance");
                popup_user_search.hide();
                //GoPatientDetail(data.PatientID);

                if (current_search_user_text_control == "lookup_user") {

                    $("#hf_user_id").val(data.UserID);

                    $('#lookup_user').dxAutocomplete("instance").option('value', data.UserName);
                    //$("#tb_payment").dxNumberBox('instance').focus();

                }
                $("input[id=hf_user_id]").parsley().reset();
                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance");

}
function search_user_new() {
    GotoPageNewTab("portal/item_User");
    tb_user_search_text.focus();
}

//END:: Search User Panel
