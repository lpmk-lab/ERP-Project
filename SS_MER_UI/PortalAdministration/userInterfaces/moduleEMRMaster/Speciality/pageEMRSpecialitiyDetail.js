$('title').html(get_current_organization_title() + "Brand Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_speciality').addClass('active-link');
AutoScrollToGroupMenu('menu_speciality');


$("#tab-main").tabs();






if (GetURLData('id') != null && GetURLData('id') != "") {
    GetSpeciality(GetURLData('id'));
    
    // request_attachment_type = "Project";
}
else {
    LoadNew();
   
}

lookup_title();
Load_Status();
var status_id = "";
function Load_Status() {
    DoLog("<-Load Status   : Start ");
    var result = [{
        "StatusID": "Active",
        "StatusName": "Active"
    },
    {
        "StatusID": "Cancel",
        "StatusName": "Cancel"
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
    DoLog("<-Load Status   : End ");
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

function SaveSpeciality() {
    DoLog("<-Save Speciality    : Start ");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/SaveSpeciality",
        data: "{ " +
            "'special_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'special_group_id':'" + $("#hf_title_id").val() + "' " +
            ",'status':'" + $("#hf_status_id").val() + "' " +
            ",'seq':'" + $("#tb_seq").val() + "' " +
            ",'desc':'" + $("#tb_des").val() + "' " +
            ",'special_title':'" + $("#tb_speciality").val() + "' " +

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
                //GetSpeciality(data.d.toString().split('~')[1]);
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
                $("#panel_list_background").loading('stop');         
                KeyBoardRefreshEvent();
            }

            else {
                ShowBoxMessage("Oops. " + data.d.toString().split('~')[1]);
               
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Save Speciality    : End ");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<-Load New    : Start ");
    Pace.start();
    lookup_title();
    $("#tab_detail_header").html('Create New City');
    $("#tb_id").val("");
    $("#hf_title_id").val("");
    $("#hf_status_id").val("Active");
    $("#tb_des").val("");
    $("#tb_seq").val("");
    $("#tb_speciality").val("");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $('#lookup_title').dxTextBox("instance").option("");
   
    Load_Status();
    $('.parsley-errors-list').hide();

    $("#tb_code").focus();

    window.history.replaceState({}, document.title, "speciality_detail");
    DoLog("<-Load New    : End ");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSpeciality");
}
function DeleteSpeciality() {
    DoLog("<-Delete Speciality   : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/DeleteSpeciality",
        data: "{ " +
            "'special_id':'" + $("#tb_id").val() + "' " +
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
    DoLog("<-Delete Speciality   : End ");

}

//#endregion

//#region Load Record
function GetSpeciality(id) {
    DoLog("<-Get Speciality   : Start ");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/GetSpeciality",
        data: "{ " +
            "'special_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["SpecialityID"]);

                $("#tab_detail_header").html(data.d["SpecialityID"]);
                lookup_title();
                $("#tb_seq").val(data.d["ShowSeq"]);
                $("#hf_title_id").val(data.d["SpecialityGroupID"]);
                $("#hf_status_id").val(data.d["Status"]);
                $("#tb_des").val(data.d["Description"]);
                $("#tb_speciality").val(data.d["SpecialityTitle"]);
            
                $('#lookup_title').dxTextBox("instance").option('value', data.d["SpecialityGroupName"]);
                
                Load_Status();


                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));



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
    DoLog("<-Get Speciality   : End ");
}
//#endregion


//function GoBrandDetail() {
//    window.open('mstBrand_detail?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/speciality');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();
    DoLog("<-Single Search   : Start ");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Speciality.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetSpeciality(data.d.toString().split('~')[1]);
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
    DoLog("<-Single Search   : End ");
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
    SaveSpeciality();
}

function KeyBoardRefreshEvent() {
    GetSpeciality($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end


//START:: Search Patient Panel

//Creating  look up box 
function lookup_title() {

    $("#lookup_title").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search Speciality Group Title",
        onEnterKey: function (data) {

        },
        onValueChanged: function (data) {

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
                    search_title();
                    $('#title_grid').css('display', 'block');
                   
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
                    search_title_new();
                }
            }
        },
        ]
    }).dxTextBox("instance");
}
//Search the information
function search_title() {
    current_search_title_text_control = "lookup_title"; //Search engine change
    var popup_title_search = $("#popup_title_search").dxPopup("instance");
    popup_title_search.show();
   
}
//Clear Value
function search_title_clear_value() {
    if (current_search_title_text_control == "lookup_title") {

        $("#hf_title_id").val("");
        $('#lookup_title').dxTextBox("instance").option('value', "");

        BindTable_title_SearchList("[]");
    }
    var popup_title_search = $("#popup_title_search").dxPopup("instance");
    popup_title_search.hide();
}
//New Patient
function search_title_new() {
    GotoPageNewTab("portal/speciality_group");
}


var tb_title_search_text;
var popup_title_search;
var current_search_title_text_control = "";

//Creating  dev text box  and pop up form of advence search  
$(document).ready(function () {
    tb_title_search_text = $("#tb_title_search").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Type Session  Title",
        onEnterKey: function (data) {
            Load_search_title_List();
        },
        onValueChanged: function (data) {
        }
    }).dxTextBox("instance");

    popup_title_search = $("#popup_title_search").dxPopup(
        {
            showTitle: true,
            height: 700,
            title: "Search the Session Title",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_title_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_title_search_text.option('value', '');
                tb_title_search_text.focus();
                Load_search_title_List();

            },
        })
});

/* function Load_search_title_List()
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: get Patient List fromSearchAllPatientDetailJSON web API and bind advence search list table calling BindTable_title_SearchList
   Parameters :RequestID,searchText
  */
function Load_search_title_List() {
    DoLog("<-Load  Speciality Group   : Start ");
    $("#panel_list_background2").dxLoadPanel({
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


    $("#panel_list_background2").dxLoadPanel("show");
    //#endregion
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/Webservice_EMR_SpecialityGroup.asmx/SearchAllSpecialityGroupDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'search_text':'" + tb_title_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_title_SearchList(data.d);
                console.log("return_data", data.d);


            }
            $("#panel_list_background2").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Load  Speciality Group   : End ");
}
/*Build Column Show the Patient Data
  */
var Columns = [];
function Build_ColumnHeader_Title_search() {
    Columns = [
        {
            dataField: "SpecialityGroupName",
            caption: "Speciality Group Name",

            cssClass: 'cls',
        }, {
            dataField: "Status",
            caption: "Status",

            cssClass: 'cls',
           

        },
        {
            dataField: "ShowSeq",
            caption: "Sequence",
            format: 'decimal fixedPoint',
            dataType: "number",
            allowHeaderFiltering: false,


        }
        ,
        {
            dataField: "Description",
            caption: "Description",
           
            cssClass: 'cls'
        },
    ];
}
/* function BindTable_title_SearchList(data)
   Author1: Systematic
   Author2: La Pyae Min Khant
   Date:    9/9 /2020
   Description: To bind the Patient   List to Devexpress Table /This function is call from Load_search_title_List function
    Parameters : Patient List Json Format String
    Return     : Table of patient List
  */
function BindTable_title_SearchList(data) {
    Build_ColumnHeader_Title_search();

    var dataGrid = $("#gridContainer_titleSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "SpecialityGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Speciality Group  Name List",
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
                column: "SpecialityGroupName",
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
                var popup_title_search = $("#popup_title_search").dxPopup("instance");
                popup_title_search.hide();
                if (current_search_title_text_control == "lookup_title") {
                    $("#hf_title_id").val(data.SpecialityGroupID);
                    $('#lookup_title').dxTextBox("instance").option('value', data.SpecialityGroupName);


                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}


//END:: Search Session Panel