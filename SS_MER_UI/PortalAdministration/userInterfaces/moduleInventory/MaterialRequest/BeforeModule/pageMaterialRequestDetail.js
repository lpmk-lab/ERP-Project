$('title').html(get_current_organization_title() + "Material Request List");
$('#menu_inventory_data').addClass('active-sub');
$('#menu_inventory_data_group').addClass('in');
$('#menu_mr').addClass('active-link');
AutoScrollToGroupMenu('menu_mr');

$("#tab-main").tabs();
$("#hf_status_id").hide();
$('#hf_requestby_id').hide();
$('#hf_requestto_id').hide();
$('#hf_approvedby_id').hide();
$('#hf_superApprovedby_id').hide();
$('#hf_location_id').hide();
$('#hf_itemgrouptype').val("Pharmacy");

var searchKey = "", searchGenericKey_service;
lookup_item();
lookup_itemUnit();
lookup_genericname();
lookup_location();
Setup_itemPopUp();
Load_AutoComplete_Item_List();

//#region Item Unit
function lookup_itemUnit() {
    $("#lookup_itemunit").dxLookup({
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
        placeholder: "UOM",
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
            var result = JSON.parse(data.d);
            if (result.length > 0) {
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
    DoLog("--> Load Item Unit List :: End ");
}

//#endregion

//#region Date change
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

var mr_date = ConvertDateTime(new Date());
$("#dtp_mr_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        mr_date = ConvertDateTime($("#dtp_mr_on").dxDateBox('instance').option('value'));
    }
});
//#endregion

if (GetURLData('id') != null && GetURLData('id') != "") {

    GetMR(GetURLData('id'));

}
else {
    LoadNew();

}

//#region Item Unit
var status_id = "";
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Requested",
        "StatusName": "Requested"
    },
    {
        "StatusID": "Partial Issued",
        "StatusName": "Partial Issued"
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
                $('#hf_status').val("New");
            }
            else {
                $('#hf_status').val($("#lookup_status").dxLookup("instance").option('value'));
            }
        }
    });
    if ($("#hf_status").val() != null || $("#hf_status").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status").val());
    }
}
//#endregion

//#region RequestBy List
function Load_RequestBy_List() {
    DoLog("<--Load_RequestBy_List :: Start");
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
                $("#lookup_requestby").dxLookup({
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
                            reg_by_id = get_current_user_id();
                        }
                        else {
                            reg_by_id = $("#lookup_requestby").dxLookup("instance").option('value');
                            $('#hf_requestby_id').val(reg_by_id);
                        }
                        $('#hf_requestby_id').val(reg_by_id);
                    }
                });
                if ($("#hf_requestby_id").val() != null || $("#hf_requestby_id").val() != "") {
                    $("#lookup_requestby").dxLookup('instance').option('value', $("#hf_requestby_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_RequestBy_List :: End ");
}
//#endregion

//#region RequestTo List
function Load_RequestTo_List() {
    DoLog("<-- Load_RequestTo_List :: Start");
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
                $("#lookup_requestto").dxLookup({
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
                            reg_by_id = get_current_user_id();
                        }
                        else {
                            reg_by_id = $("#lookup_requestto").dxLookup("instance").option('value');
                            $('#hf_requestto_id').val(reg_by_id);
                        }
                        $('#hf_requestto_id').val(reg_by_id);
                    }
                });
                if ($("#hf_requestto_id").val() != null || $("#hf_requestto_id").val() != "") {
                    $("#lookup_requestto").dxLookup('instance').option('value', $("#hf_requestto_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_RequestTo_List :: End ");
}
//#endregion

//#region ApprovedBy List
function Load_ApprovedBy_List() {
    DoLog("<-- Load_ApprovedBy_List :: Start");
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
                $("#lookup_approvedby").dxLookup({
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
                            reg_by_id = get_current_user_id();
                        }
                        else {
                            reg_by_id = $("#lookup_approvedby").dxLookup("instance").option('value');
                            $('#hf_approvedby_id').val(reg_by_id);
                        }
                        $('#hf_approvedby_id').val(reg_by_id);
                    }
                });
                if ($("#hf_approvedby_id").val() != null || $("#hf_approvedby_id").val() != "") {
                    $("#lookup_approvedby").dxLookup('instance').option('value', $("#hf_approvedby_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_ApprovedBy_List :: End ");
}
//#endregion

//#region SuperApprovedBy List
function Load_SuperApprovedBy_List() {
    DoLog("<-- Load_SuperApprovedBy_List :: Start");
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
                $("#lookup_superApprovedby").dxLookup({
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
                            reg_by_id = get_current_user_id();
                        }
                        else {
                            reg_by_id = $("#lookup_superApprovedby").dxLookup("instance").option('value');
                            $('#hf_superApprovedby_id').val(reg_by_id);
                        }
                        $('#hf_superApprovedby_id').val(reg_by_id);
                    }
                });
                if ($("#hf_superApprovedby_id").val() != null || $("#hf_superApprovedby_id").val() != "") {
                    $("#lookup_superApprovedby").dxLookup('instance').option('value', $("#hf_superApprovedby_id").val());
                }
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Load_SuperApprovedBy_List :: End ");
}
//#endregion

var Item_List = '';
function GoUser(id) {
    window.open('sysusers?id=' + $("#hf_superApprovedby_id").val());
}
function GolocationDetail() {
    window.open('location_detail?id=' + $("#hf_location_id").val());
}

//#region Load_ItemGroupType
Load_ItemGroupType();
function Load_ItemGroupType() {
    var result = [{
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

//#region Load New
function LoadNew() {
    Pace.start();
    NewMRItem();
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#tb_code").val("");
    $("#hf_status").val("New");
    $("#tb_no").val("");
    $("#hf_requestby_id").val(get_current_user_id());
    $("#hf_requestto_id").val("");
    $("#tb_request_by").val("");
    $("#tb_request_to").val("");
    $("#hf_location_id").val("");
    $('#lookup_location').dxTextBox("instance").option('value', "");
    $("#hf_approvedby_id").val("");
    $("#hf_superApprovedby_id").val("");
    $("#tb_approve_by").val("");
    $("#tb_super_approve_by").val("");
    $("#tb_remark").val("");
    $("#tb_sts_remark").val(""); 
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");
    $("#btn_delete_record").prop('disabled', false);
    $("#btn_item_save").prop('disabled', false);
    $("#btn_item_delete").prop('disabled', false);
    $("#dtp_mr_on").dxDateBox({     
        type: "datetime",
        value: new Date()
    });
    Load_RequestBy_List();
    Load_RequestTo_List();
    Load_ApprovedBy_List();
    Load_SuperApprovedBy_List();
    Load_Status();
    var data = '';
    rebuild__request_item_table(data);
    $('.parsley-errors-list').hide();
    $("#tb_code").focus();
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_code').focus();
    });
    window.history.replaceState({}, document.title, "mr_detail");
}
//#endregion

//#region Save MR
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

function SaveMR() {
    DoLog("<-- Save_MR :: Start");
    if (SaveRecordVerification() == false)
        return;
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/SaveMR",
        data: "{ " +
            "'mr_id':'" + $("#tb_id").val() + "' " +
            ",'mr_date':'" + mr_date + "' " +
            ",'mr_type':'" + $("#tb_code").val() + "' " +
            ",'requestby_user':'" + $("#tb_request_by").val()  + "' " +
            ",'requestto_user':'" + $("#tb_request_to").val()  + "' " +
            ",'location':'" + $("#hf_location_id").val() + "' " +
            ",'approvedby_user':'" + $("#hf_approvedby_id").val() + "' " +
            ",'superApprovedby_user':'" + $("#hf_superApprovedby_id").val()  + "' " +
            ",'status':'" + $("#hf_status").val() + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'stsremark':'" + $("#tb_sts_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                ShowSuccessMessage("Saved.");
                UpdateStockRequestBalance($("#tb_id").val());
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_no").val(data.d.toString().split('~')[2]);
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
    DoLog("-->Save_MR :: End ");
}
//#endregion

//#region Load Record
function GetMR(id) {
    DoLog("<--Get_MR:: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/GetMR",
        data: "{ " +
            "'mr_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["MRID"]);
                lookup_location();
                $("#tb_code").val(data.d["MRType"]);
                $("#hf_status").val(data.d["MRStatus"]);
                if (data.d["MRStatus"] != "New") {
                    $("#btn_delete_record").prop('disabled', true);
                    $("#btn_item_save").prop('disabled', true);
                    $("#btn_item_delete").prop('disabled', true);
                }
                $("#tb_no").val(data.d["MRNo"]);
                $("#hf_requestby_id").val(data.d["RequestByID"]);
                $("#tb_request_by").val(data.d["RequestByID"]);
                $("#hf_requestto_id").val(data.d["RequestToID"]);
                $("#tb_request_to").val(data.d["RequestToID"]);
                $("#hf_location_id").val(data.d["StationID"]);
                $('#lookup_location').dxTextBox("instance").option('value', data.d["StationName"]);
                $("#hf_approvedby_id").val(data.d["ApprovedBy"]);
                $("#hf_superApprovedby_id").val(data.d["SuperApprovedBy"]);
                $("#tb_approve_by").val(data.d["ApprovedBy"]);
                $("#tb_super_approve_by").val(data.d["SuperApprovedBy"]);
                Load_RequestBy_List();
                Load_RequestTo_List();
                Load_ApprovedBy_List();
                Load_SuperApprovedBy_List();
                Load_Status();
                var mr_date = new Date(JsonDateToFormat(data.d["MRDate"]));
                if (data.d["MRDate"] == null) {
                    $("#dtp_mr_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_mr_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: mr_date
                    });
                }
                $("#tb_remark").val(data.d["ApprovedRemark"]);
                $("#tb_sts_remark").val(data.d["StatusRemark"]);
                BindRequestItem(data.d["MRID"]);
                lookup_genericname();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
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
    DoLog("-->Get_MR :: End ");
}
//#endregion

//#region Delete
function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteMR");
}
function DeleteMR() {
    DoLog("<-- Delete_MR :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/DeleteMR",
        data: "{ " +
            "'mr_id':'" + $("#tb_id").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#panel_list_background").loading('stop');
                UpdateStockRequestBalance($("#tb_id").val());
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
    DoLog("-->Delete_MR :: End ");
}
//#endregion

checkedSinglePage();
function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mr_list');
    }
    else {
        window.close();
    }

}

//#region Request Item
function BindRequestItem(mr_id) {  
    DoLog("<-- Request_Item_List :: Start");
    Pace.start();   
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/GetAllMRItemDataJSON",
        data: "{ " +
            "'mr_id':'" + mr_id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__request_item_table(data.d);
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Request_Item_List :: End ");
}

var Columns = [];
function Build_ColumnHeader() {
    Columns = [
        {
            caption: "MR No",
            dataField: "MRNo",
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "MR Date",
            dataField: "MRDate",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "MR Type",
            dataField: "MRType",
            allowHeaderFiltering: false,
            width: 250,
            visible: false
        },
        {
            caption: "Station Name",
            dataField: "StationName",
            allowHeaderFiltering: false,
            visible: false
        },
        {
            caption: "Trade Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
            width: 170
        },
        {
            dataField: "GenericName",
            caption: "Generic Name",
            cssClass: 'cls',
            allowHeaderFiltering: true
        },
        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
            width: 30
        },
        {
            dataField: "RequestQty",
            caption: "Request",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            width: 70
        },

        {
            dataField: "IssueQty",
            caption: "Issue",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 50
        },
        {
            dataField: "RemainQty",
            caption: "Remain",
            dataType: "number",
            format: 'decimal fixedPoint',
            allowHeaderFiltering: false,
            allowEditing: false,
            width: 60
        },
        {
            dataField: "CreatedOn",
            caption: "CreatedOn",
            dataType: "datetime",
            format: "dd/MM/yyyy hh:mm a",
            cssClass: 'cls',
            allowHeaderFiltering: false,
            visible: false,
            sortOrder: "asc"
        }       
    ];
}

function rebuild__request_item_table(data) {
    Build_ColumnHeader();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }
    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        keyExpr: "MRItemID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: true,
            fileName: "Request Item  List",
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
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Request Item");
                }
            });
        },
        scrolling: {
            mode: "virtual"
        },
        wordWrapEnabled: true,
        height: 370,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,    
        searchPanel: {
            visible: false
        },
        columns: Columns,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: false,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete:false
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
        onExporting: function (e) {
            e.component.beginUpdate();
            e.component.columnOption("MRNo", "visible", true);
            e.component.columnOption("StationName", "visible", true);
            e.component.columnOption("MRDate", "visible", true);
            e.component.columnOption("MRType", "visible", true);
        },
        onExported: function (e) {
            e.component.columnOption("MRNo", "visible", false);
            e.component.columnOption("StationName", "visible", false);
            e.component.columnOption("MRDate", "visible", false);
            e.component.columnOption("MRType", "visible", false);
            e.component.endUpdate();
        },
        onInitNewRow: function (e) {
            e.data.IssueQty = 0;
            e.data.TotalRemainQty = 0;
        },
        onEditingStart: function (e) {
            editRowKey = e.key;
        },  
        groupPanel: {
            visible: false
        },
        searchPanel: {
            visible: true
        },
        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {
                GetMRItemsDetail(data);
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Get Item Detail
function GetMRItemsDetail(id) {
    DoLog("<-- Get MR Item :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/GetItem",
        data: "{ " +
            "'item_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_item_id").val(data.d["MRItemID"]);
                $("#hf_qty_id").val(data.d["RequestQty"]);
                $("#hf_itemunit_id").val(data.d["UnitID"]);
                var uomName_list; var uomID_list;
                var uomObject_list = [];
                if (data.d["UOMCombineLabels"] != null) {
                    uomName_list = data.d["UOMCombineLabels"].split('/');
                    uomID_list = data.d["UOMCombineIDs"].split('/');


                    for (i = 0; i < uomName_list.length; i++) {
                        var uomObject = {};
                        uomObject['ItemUOMID'] = uomID_list[i];
                        uomObject['UomLabel'] = uomName_list[i];
                        uomObject_list.push(uomObject);
                    }
                }
                $("#lookup_itemunit").dxLookup("instance").option("items", uomObject_list);
                $("#lookup_itemunit").dxLookup("instance").option("value", data.d["UnitID"]);

                $("#tb_remark2").val(data.d["Remark"]);

                $("#hf_item_id").val(data.d["ItemID"]);
                $('#lookup_item_no').dxAutocomplete("instance").option('value', data.d["ItemName"]);

                $("#hf_generic_name_id").val(data.d["GenericID"]);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.d["GenericName"]);
                generic_name = data.d["GenericName"];
                $("#lbl_addon").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#tb_qty").val(data.d["RequestQty"]);
                $("ul.parsley-errors-list").css("display", "none");
                $("#tb_qty").focus();
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Get MR Item :: End ");
}
//#endregion

//#region Save_MR_item
function Save_MR_item() { 
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        ShowErrorBoxMessage("Save the Order information First ");
    else
        Save_Item($("#tb_item_id").val(), $("#hf_generic_name_id").val(), $("#hf_item_id").val(), $("#tb_qty").val(), $("#hf_itemunit_id").val(), $("#tb_iss_qty").val(), '0', $("#tb_total_qty").val(), $("#tb_remark2").val());   
}

function Save_Item(mritem_id, generic_id, item_id, request_qty, unit, issue_qty, remain_qty, total_qty, remark) {
    DoLog("<-- Save_Item :: Start");
    if (item_id == "" && generic_id == "") {
        ShowErrorBoxMessage("Please fill Trade Name or Generic Name.");
        return;
    }
    $("#panel_list_background_New_order_Item").loading();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/SaveMRItem",
        data: "{ " +
            "'mritem_id':'" + mritem_id + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'mr_id':'" + $("#tb_id").val() + "' " +
            ",'generic_id':'" + generic_id + "' " +
            ",'item_id':'" + item_id + "' " +
            ",'request_qty':'" + request_qty + "' " +
            ",'unit':'" + unit + "' " +
            ",'issue_qty':'" + issue_qty + "' " +
            ",'remain_qty':'" + remain_qty + "' " +
            ",'total_remain':'" + total_qty + "' " +
            ",'remark':'" + remark + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                BindRequestItem($("#tb_id").val());               
                NewMRItem();
                $("#panel_list_background_New_order_Item").loading('stop');
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                $("#panel_list_background_New_order_Item").loading('stop');
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Save_Item :: End ");
}
//#endregion

//#region New MR Item
function NewMRItem() {
    DoLog("<-- New MR Item :: Start");
    $("#tb_item_id").val("");
    $("#hf_qty_id").val('');
    $("#tb_iss_qty").val('0');
    $("#hf_itemunit_id").val("");       
    $("#tb_remark2").val("");
    $("#hf_generic_name_id").val("");
    $('#lookup_generic_name').dxAutocomplete("instance").option('value', "");
    generic_name = "";
    $("#hf_item_id").val("");
    $('#lookup_item_no').dxAutocomplete("instance").option('value', "");
    $("#lookup_itemunit").dxLookup("instance").option('value', "");
    $("#tb_qty").val("");
    $("#lbl_addon").text("");
    $("#lookup_item_no").dxAutocomplete(('instance')).focus();
    DoLog("--> New MR Item :: End ");
}
//#endregion

//#region Delete MR Item
function DeleteItemRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteMRItem");
}
function DeleteMRItem() {
    DoLog("<-- Delete_Item :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebServiceINV_MRItem.asmx/DeleteMRItem",
        data: "{ " +
            "'mritem_id':'" + $("#tb_item_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {              
                $("#panel_list_background2").loading('stop');
                BindRequestItem($("#tb_id").val());             
                ShowSuccessMessage("Deleted.");
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Delete_Item :: End ");
}
//#endregion

//#region Single Search
function do_single_search() {
    DoLog("<-- Single_Search :: Start");
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_INV_MR.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetMR(data.d.toString().split('~')[1]);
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

    DoLog("-->Single_Search :: End ");
}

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
    SaveMR();
}

function KeyBoardRefreshEvent() {
    GetMR($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//#endregion

//#region Search Item Panel
var tb_Item_search_text = "";
var generic_name = "";
function lookup_item() {
    $("#lookup_item_no").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Type here to search",
        onEnterKey: function (data) {
            $("#tb_qty").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_item_id").val(data.selectedItem.ItemID);
                $("#hf_generic_name_id").val(data.selectedItem.GenericID);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.selectedItem.GenericName);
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

//#region Load_AutoComplete_Item_List
function Load_AutoComplete_Item_List() {
    DoLog("<-- Load_AutoComplete_Item_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Mst_Item.asmx/GetAllItemJSON_forAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                DoLog("<-- Load_AutoComplete_Item_List :: Got Result");
                var result = JSON.parse(data.d);
                $("#lookup_item_no").dxAutocomplete({
                    dataSource: result,
                    valueExpr: 'ItemName'
                });
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<-- Load_AutoComplete_Item_List ::End ");
}
//#endregion

//#region Load_search_item_List
function Load_search_item_List() {
    DoLog("<-- Search Item :: Start");
    $("#panel_list_background4").dxLoadPanel({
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
        
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
    DoLog("--> Search Item :: End ");
}
//#endregion

var ColumnItemss = [];
function Build_ColumnHeader_Items_search() {
    ColumnItemss = [
        {
            dataField: "ItemName",
            caption: "Trade Name",
            cssClass: 'cls',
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
                    $('#lookup_item_no').dxAutocomplete("instance").option('value', data.ItemName);
                    $('#tb_item_type').val(data.ItemID);
                    Load_ItemUnit_Name_List(data.ItemID);
                    $('#hf_generic_name_id').val(data.GenericID);
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                    generic_name = data.GenericName;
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

//#region Update Stock Balance
function UpdateStockRequestBalance(requestID) {
    DoLog("<-- Update_Stock_Request_Balance :: Start");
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
                NewMRItem();
            }
            else {
                ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("-->Update_Stock_Request_Balance :: End ");
}
//#endregion

//#region Search Location Panel
var tb_location_search_text = "";
function lookup_location() {
    $("#lookup_location").dxTextBox({
        value: "",
        showClearButton: true,
        placeholder: "Search the Station",
        onEnterKey: function (data) {
            search_location();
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
        placeholder: "Type Station",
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

//#region Search location List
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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Station.asmx/SearchAllStationDetailJSON",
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
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Search Location :: End ");
}
  //#endregion

var ColumnLocation = [];
function Build_ColumnHeader_Location_search() {
    ColumnLocation = [

        {
            dataField: "StationName",
            caption: "Station Name",
            cssClass: 'cls',
            allowHeaderFiltering: true,
            sortOrder:"asc"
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
                    $("#hf_location_id").val(data.StationID);
                    $('#lookup_location').dxTextBox("instance").option('value', data.StationName);
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}

function search_location_new() {
    tb_location_search_text.focus();
    GotoPageNewTab("portal/station");
}
 //#endregion

//#region  Search item Generic
function lookup_genericname() {
    $(".itemgeneric_lookup").dxAutocomplete({
        value: "",
        showClearButton: true,
        placeholder: "Search the Generic Name",
        onEnterKey: function (data) {           
        },
        onValueChanged: function (data) {
            searchGenericKey_service = data.value;
            Load_search_item_generic_ID(searchGenericKey_service);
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
    }).dxAutocomplete("instance");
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

//#region Load_search_item_generic_ID
function Load_search_item_generic_ID(generic_name) {
    DoLog("<-- Load_search_item_generic_ID  :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetAllGenericDetailJSONAutoComplete",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            ",'searchText':'" + esc_quot(generic_name) + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            var result = JSON.parse(data.d);
            if (result.length > 0) {
                $("#hf_generic_name_id").val(result[0].GenericID);
                $('#lookup_generic_name').dxAutocomplete("instance").option('value', result[0].GenericName);
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("--> Load_search_item_generic_ID  :: End");
}
 //#endregion

//#region Load_AutoComplete_Generic_List
function Load_AutoComplete_Generic_List() {
    console.log("<-- Load_AutoComplete_Generic_List :: Start");
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMR_Generic.asmx/GetGenericJSON",
        data: "{ " +
            "'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                var i; var j = 0;
                var cc = new Array();
                for (i = 0; i < result.length; i++) {
                    var aa = result[i];
                    var bb = aa.GenericName;
                    cc[i] = bb;
                }
                $("#lookup_generic_name").dxAutocomplete({ dataSource: cc });
            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);
        }
    });
    DoLog("<--Load_AutoComplete_Generic_List :: End");
}
 //#endregion

//#region  Load_search_item_generic_List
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
    DoLog("-->Load_search_item_generic_List :: End ");
}
 //#endregion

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
                    $('#lookup_generic_name').dxAutocomplete("instance").option('value', data.GenericName);
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");
}
//#endregion

//#region Refresh 
function RefreshForm() {
    location.reload();
}
//#endregion

//#region Save Item when enter qty box 
$("#tb_qty").keyup(function (event) {   
    if (event.keyCode === 13 && $('#hf_status').val() == "New") {
            Save_MR_item();
        }   
});
//#endregion

