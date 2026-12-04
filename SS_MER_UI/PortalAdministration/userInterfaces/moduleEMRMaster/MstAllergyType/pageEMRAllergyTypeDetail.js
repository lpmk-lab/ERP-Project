$('title').html(get_current_organization_title() + "Allergy Type Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_allergy').addClass('active-link');
AutoScrollToGroupMenu('menu_allergy');

$("#tab-main").tabs();
$("#hf_level_id").hide();
$("#hf_level_id").val("White");
Load_ItemUnit_Name_List("All");

Load_ItemGroupType();
function Load_ItemGroupType() {
    DoLog("<-Item Group Type Lookup  :: Start");
    var result = [{
        "ItemGroupID": "Medical Treatment",
        "ItemGroupName": "Medical Treatment"
    }, {
        "ItemGroupID": "Doctor Procedure",
        "ItemGroupName": "Doctor Procedure"
    },
    {
        "ItemGroupID": "Nursing Procedures",
        "ItemGroupName": "Nursing Procedures"
    },
    {
        "ItemGroupID": "Equipment and medicines",
        "ItemGroupName": "Equipment and medicines"
    },
    {
        "ItemGroupID": "Reception and Cashier",
        "ItemGroupName": "Reception and Cashier"
    },
    {
        "ItemGroupID": " Ambulance",
        "ItemGroupName": " Ambulance"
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
        placeholder: "Select Category Group",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_itemgrouptype').val("");
            }
            else {
                $('#hf_itemgrouptype').val($("#lookup_itemgrouptype").dxLookup("instance").option('value'));
                //$("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());


            }

        }

    });
    if ($("#hf_itemgrouptype").val() != null && $("#hf_itemgrouptype").val() != "" && $("#hf_itemgrouptype").val() != undefined) {
        $("#lookup_itemgrouptype").dxLookup('instance').option('value', $("#hf_itemgrouptype").val());
    }
    DoLog("<-Item Group Type Lookup  :: End");
}

var Something;
Load_item_Lists();
Load_uon_Lists('All');
lookup_item();
var Item_List = '';

var level_id = "";
function Load_Level() {
    DoLog("<-Level Lookup  :: Start");
    var result = [
        {
            "LevelID": "White",
            "Level": "White"
        },
        {
            "LevelID": "Black",
            "Level": "Black"
        },
        {
            "LevelID": "Warning",
            "Level": "Warning"
        }
    ];

    $("#lookup_level").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'LevelID',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Level;
        },
        placeholder: "Select Level",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                level_id = "White";
            }
            else {
                level_id = $("#lookup_level").dxLookup("instance").option('value');
                $('#hf_level_id').val(level_id);
            }
            $('#hf_level_id').val(level_id);
        }

    });
    if ($("#hf_level_id").val() != null || $("#hf_level_id").val() != "") {
        $("#lookup_level").dxLookup('instance').option('value', $("#hf_level_id").val());
    }
    DoLog("<-Level Lookup  :: End");
}

function Load_item_Lists() {
    DoLog("<-Item  List  Lookup  :: Start");
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                Item_List = JSON.parse(data.d);


            }
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Item  List  Lookup  :: End");
}

function Load_ItemUnit_Name_List(Newid) {
    DoLog("<-Item  Unit   Lookup  :: Start");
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
                        }
                        else {
                            $("#hf_itemunit_id").val($("#lookup_itemunit").dxLookup("instance").option('value'));
                        
                        }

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
    DoLog("<-Item  Unit   Lookup  :: End");
}

function Load_uon_Lists(id) {
    DoLog("<-Item  Uom   List  :: Start");
    var Newid = "";
    if (id.split("~")[1] = "1") {
        Newid = id.split("~")[0];
    } else {
        Newid = id;
    }
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRItemUOM.asmx/GetAllUOMDataJSON",
        data: JSON.stringify({
            item_id: Newid
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                uom_list = JSON.parse(data.d);
                if (Something != '' && Something != undefined)
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);
                if (Something == 0 && id.split("~")[1] != "1")
                    $("#gv_item").dxDataGrid('instance').getCellElement(Something, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("dataSource", uom_list);

            }
            return uom_list;
        },



        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Item  Uom   List  :: End");
}

function SaveItemVerification() {
    var parsleyForm = $('#Form_detail2').parsley();
    parsleyForm.validate();
    if (!parsleyForm.isValid()) {
        $('.parsley-errors-list').show();
        return false;
    }
    else {
        return true;
    }

}
function NewAllergyItem() {
    DoLog("<-New Allergy Item :: Start");
    $("#tb_recom_id").val("");   
    recom_id = "";
    $("#hf_item_id").val("");
    $("#hf_itemunit_id").val(""); 
    $('#warning').css('display', 'none');  
    $("#tb_remark").val(""); 
    $('#lookup_item_no').dxTextBox("instance").option('value', "");
    Load_ItemUnit_Name_List("All");  
    $("#hf_level_id").val("White");
    $("#lbl_addon").text("");
    Load_Level();
    DoLog("<-New Allergy Item :: End");
}

function Save_allergy_item() {
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Allergy information First ");
    else
        Save_Item($("#tb_recom_id").val(), $("#hf_item_id").val(), item_group,$("#hf_itemunit_id").val(),  $("#tb_remark").val());
}

function GetAllergyItemsDetail(id) {
    DoLog("<-Get Allergy Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Recommendation.asmx/GetRecommendationDetail",
        data: "{ " +
            "'recom_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {


                $("#tb_recom_id").val(data.d["RecommendationID"]);
                $("#hf_itemunit_id").val(data.d["ItemUnitID"]);         
                Load_ItemUnit_Name_List(data.d["SecondaryItemID"] + "~" + data.d["ItemUnitID"]);            
                $("#tb_remark").val(data.d["RecommendationInfo"]);
                $("#hf_level_id").val(data.d["Level"]);
                Load_Level();
                $("#hf_item_id").val(data.d["SecondaryItemID"]);
                $('#lookup_item_no').dxTextBox("instance").option('value', data.d["ItemName"]);                

                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["AddedByCode"] + " on " + JsonDateToFormat(data.d["AddedOn"], 'DD/MM/YYYY HH:mm'));
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Get Allergy Item :: End");
}

var Save_button = $("#Save_button").dxButton({
    stylingMode: "contained",
    text: "Save",
    type: "normal",
    width: 120,
    onClick: function () {
        DevExpress.ui.notify("The Contained button was clicked");
    }
});

if (GetURLData('id') != null && GetURLData('id') != "") {   
    GetAllergyType(GetURLData('id'));   
    Load_Level();
    
    // request_attachment_type = "Project";
}
else {  
    Load_Level();
    LoadNew();  
   
}
lookup_title();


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

function SaveAllergyType() {
    DoLog("<-Save Allergy Type :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyType.asmx/SaveAllergyType",
        data: "{ " +
            "'allergy_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'allergy_title':'" + $("#tb_allergytype").val() + "' " +
            ",'allergy_group_id':'" + $("#hf_title_id").val()+ "' " +          
            ",'desc':'" + $("#tb_des").val() + "' " +         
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
                //GetAllergyType(data.d.toString().split('~')[1]);

 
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
    DoLog("<-Save Allergy Type :: End");
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<-Load New :: Start");
    Pace.start();
    lookup_title();
    $("#tab_detail_header").html('Create New Allergy Type');
    $("#tb_id").val("");
    $("#tb_allergytype").val("");  
    $("#tb_des").val("");
    $("#hf_title_id").val("");
    $('#lookup_title').dxTextBox("instance").option('value', "");
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    //$('#lookup_title').dxTextBox("instance").option("");
    rebuild__allergy_item_table('');
    NewAllergyItem();
    $('.parsley-errors-list').hide();

    $("#tb_code").focus();

    window.history.replaceState({}, document.title, "allergytype_detail");
    DoLog("<-Load New :: End");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteAllergyType");
}
function DeleteAllergyType() {
    DoLog("<-Delete New :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyType.asmx/DeleteAllergyType",
        data: "{ " +
            "'allergy_id':'" + $("#tb_id").val() + "' " +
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
    DoLog("<-Delete New :: End");

}

//#endregion

var allergy_group = "";
//#region Load Record
function GetAllergyType(id) {
    DoLog("<-Get Allergy Type: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyType.asmx/GetAllergyType",
        data: "{ " +
            "'allergy_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["AllergyTypeID"]);
                $("#tb_allergytype").val(data.d["AllergyTypeName"]);
                $("#tb_des").val(data.d["Description"]);
                allergy_group = data.d["AllergyTypeGroupName"];
                Load_item_Lists();
                Load_uon_Lists('All');
                BindAllergyItem(data.d["AllergyTypeID"]);
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                lookup_title()
                $("#hf_title_id").val(data.d["AllergyTypeGroupID"]);
                $('#lookup_title').dxTextBox("instance").option('value', data.d["AllergyTypeGroupName"]);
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
    DoLog("<-Get Allergy Type: End");
}
//#endregion


//function GoBrandDetail() {
//    window.open('mstBrand_detail?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/allergytype');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();
    DoLog("<-Single Search: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyType.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetAllergyType(data.d.toString().split('~')[1]);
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
    DoLog("<-Single Search: End");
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
    SaveAllergyType();
}

function KeyBoardRefreshEvent() {
    GetAllergyType($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end


//START:: Search Patient Panel

//Creating  look up box 
function lookup_title() {
    DoLog("<- Speciality Group lookup: Start");
    $("#lookup_title").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search Allergy Group Title",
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
    DoLog("<- Speciality Group lookup: End");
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
    GotoPageNewTab("portal/allergytype_group");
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
    DoLog("<- Load All Allergy TypeGroup: Start");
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstAllergyTypeGroup.asmx/SearchAllAllergyTypeGroupDetailJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + tb_title_search_text.option('value') + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                BindTable_title_SearchList(data.d);
                //console.log("return_data", data.d);


            }
            $("#panel_list_background2").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<- Load All Allergy TypeGroup: End");
}
/*Build Column Show the Patient Data
  */
var Columns = [];
function Build_ColumnHeader_Title_search() {
    Columns = [
        {
            dataField: "AllergyTypeGroupName",
            caption: "Allergy Type Group Name",

            cssClass: 'cls',
        },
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
    DoLog("<- Bind Table Allergy TypeGroup: Start");
    Build_ColumnHeader_Title_search();

    var dataGrid = $("#gridContainer_titleSearch").dxDataGrid({
        dataSource: JSON.parse(data),
        showBorders: true,
        rowAlternationEnabled: true,
        showRowLines: true,
        focusedRowEnabled: true,
        keyExpr: "AllergyTypeGroupID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Allergy Type Group  Name List",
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
                column: "AllergyTypeGroupName",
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
                    $("#hf_title_id").val(data.AllergyTypeGroupID);
                    $('#lookup_title').dxTextBox("instance").option('value', data.AllergyTypeGroupName);


                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")
    DoLog("<- Bind Table Allergy TypeGroup: End");
}
//END:: Search Session Panel

//START:: Search Item Panel
var tb_Item_search_text = "";
function lookup_item() {
    DoLog("<-item List Lookup: Start ");
    $("#lookup_item_no").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Item",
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
                    seach_item();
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
                    search_item_new();
                    $('#item_grid').css('display', 'block');
                }
            }
        },
        ]
    }).dxTextBox("instance");
    DoLog("<-item List Lookup: End ");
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
    $('#hf_itemgrouptype').val(" ");
    //$("#lookup_itemgrouptype").dxLookup('instance').option('value', "");
    Load_ItemGroupType();

    popup_item_search.show();

}
//Clear Value
function search_item_clear_value() {
    if (current_search_item_text_control == "lookup_item_no") {
        $("#hf_item_id").val("");
        //$('#lookup_visit_no').dxTextBox("instance").option('value', "");
        $('#lookup_item_no').dxTextBox("instance").option('value', "");
        $('#hf_itemgrouptype').val("");
        Load_ItemGroupType();
        BindTable_Item_SearchList("[]");
    }


    var popup_item_search = $("#popup_item_search").dxPopup("instance");
    popup_item_search.hide();
}


function Load_search_item_List() {
    DoLog("<-Search tem List : Start ");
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
         
        },
        onHidden: function () {
            //showEmployeeInfo(employee);
        }
    }).dxLoadPanel("instance");


    $("#panel_list_background4").dxLoadPanel("show");
    //#endregion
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
                //$('#panel_list_background').loading('stop');
            }
            $("#panel_list_background4").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Search tem List : End ");
}

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [

        {
            dataField: "ItemName",
            caption: "Item Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
        },
        {
            dataField: "ItemNo",
            caption: "Item No",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "ItemGroupName",
            caption: "ItemGroup Name",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "itemGroupType",
            caption: "Item Category Group",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            dataField: "UomLabel",
            caption: "Sale UOM",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "Status",
            caption: "Status",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            dataField: "DefaultItemPrice",
            caption: "Default Price Per Unit",
            allowHeaderFiltering: true,
            format: {
                type: "fixedPoint",
                precision: 0
            },
            cssClass: 'cls'
        },

    ];

}
var Item_ID = "";
var item_group = "";
function BindTable_Item_SearchList(data) {
    DoLog("<-Search tem List Bind Table: Start ");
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
                //GoPatientDetail(data.PatientID);

                if (current_search_item_text_control == "lookup_item_no") {

                    $('#hf_itemgrouptype').val("");
                    item_group = data.ItemGroupName;
                    Load_ItemGroupType();
                    $("#hf_item_id").val(data.ItemID);
                    $('#lookup_item_no').dxTextBox("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);

                }

                dataGrid.clearSelection();
            }
        }

    }).dxDataGrid("instance");
    DoLog("<-Search tem List Bind Table: End ");
}
function search_item_new() {
    GotoPageNewTab("portal/item");
}
//END:: Search Item Panel


function BindAllergyItem(allergy_id) {
    DoLog("<-Bind  Allergy Item: Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Recommendation.asmx/GetAllRecommendationDataJSONbyOrder",
        data: "{ " +
            "'allergy_id':'" + allergy_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__allergy_item_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Bind  Allergy Item: End ");

}
var Column2s = [];
function Build_ColumnHeader2() {
    Column2s = [
        {
            caption: "Medicine/Treatment",
            dataField: "ItemName",
            width: 300,
            allowHeaderFiltering: false

        }, {
            caption: "Type",
            dataField: "itemGroupType",
            allowHeaderFiltering: false,
            groupIndex: 0

        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false

        },  
        {
            dataField: "Level",
            caption: "Level ",
            allowHeaderFiltering: true,
            cssClass: 'cls'
        },
        {
            caption: "Remark",
            dataField: "RecommendationInfo",
            allowHeaderFiltering: false,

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
var Something2;
function rebuild__allergy_item_table(data) {

    Build_ColumnHeader2();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "RecommendationID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Allergy Item  List",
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

            Save_Item('', Item_ID, item_group,e.data["ItemUnitID"], e.data["RecommendationInfo"]);
            Load_uon_Lists('All~');

        }, onRowUpdating: function (e) {


            var _ItemID = Item_ID;        
            var _UOMLabel = e.oldData["ItemUnitID"]; if (e.newData["ItemUnitID"] != null) _UOMLabel = e.newData["ItemUnitID"];
            item_group = e.oldData["SecondaryType"]; if (e.newData["SecondaryType"] != null) item_group = e.newData["SecondaryType"];
            var _Remark = e.oldData["RecommendationInfo"]; if (e.newData["RecommendationInfo"] != null) _Remark = e.newData["RecommendationInfo"];

            Save_Item(e.oldData["RecommendationID"], _ItemID, item_group, _UOMLabel, _Remark);
            Load_uon_Lists('All~1');
        },
        onRowRemoved: function (e) {
            DeleteRecommendation(e.data.RecommendationID);
        },
       
        onEditorPrepared: function (options) {
            if (options.parentType == 'dataRow') {

                if (options.dataField == 'ItemID') {
                    Something = options.row.rowIndex;
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                     
                        Load_uon_Lists(e.value);
                        Item_ID = e.value;
                       
                        $("#gv_item").dxDataGrid('instance').getCellElement(options.row.rowIndex, 'ItemUOMID').find(".dx-selectbox").dxSelectBox("instance").option("value", '');

                    }
                    );
                }
                else if (options.dataField == 'UOMLabel') {
                    options.editorElement.dxSelectBox('instance').option('onValueChanged', function (e) {
                     
                    }
                    );

                }

            }
        },



        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                GetAllergyItemsDetail(data);
            }
        }
    }).dxDataGrid("instance");

}
function AddItem() {
    if ($("#tb_id").val() == '') {
        ShowErrorBoxMessage("Please Save The Allergy  First.");
    }
    else {
        var detailGrid = $("#gv_item").dxDataGrid("instance");
        detailGrid.addRow();
    }
}

function Save_Item(recom_id, _ItemID, item_group, _UOMLabel, _Remark) {   
    DoLog("<-Save Item :  Start ");
    if (SaveItemVerification() == false)
        return;
    $("#panel_list_background2").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Recommendation.asmx/SaveRecommendation",
        data: "{ " +
            "'recom_id':'" + recom_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'record_id':'" + $("#tb_id").val() + "' " +
            ",'parent_type':'" + allergy_group + "' " +
            ",'item_id':'" + _ItemID + "' " +
            ",'secondary_type':'" + item_group + "' " +
            ",'unit_id':'" + _UOMLabel + "' " +        
            ",'level':'" + $("#hf_level_id").val()  + "' " +
            ",'info':'" + _Remark + "' " +           
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                $("#panel_list_background2").loading('stop');
                ShowSuccessMessage("Saved.");
                NewAllergyItem();
                BindAllergyItem($("#tb_id").val());
             
            }            
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Save Item: End ");
}
function DeleteItemConfirmation() {
    ShowConfirmation("Are you sure you want to Cancel this items?", "DeleteRecommendation");

}
function DeleteRecommendation(recom_id) {
    DoLog("<-Delete Recommendation : Start ");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Recommendation.asmx/DeleteRecommendation",
        data: "{ " +
            "'recom_id':'" + recom_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
             
                $("#panel_list_background2").loading('stop');
                BindAllergyItem($("#tb_id").val());
                ShowSuccessMessage("Deleted.");
                NewAllergyItem();
            }
            else {
                ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("<-Delete Recommendation : End ");

}