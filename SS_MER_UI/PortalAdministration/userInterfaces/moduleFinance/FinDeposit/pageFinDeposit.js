$('title').html(get_current_organization_title() + "Deposit Detail");

$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_deposit').addClass('active-link');
AutoScrollToGroupMenu('menu_deposit');

$("#tab-main").tabs();
$("#hf_status_id").hide();
var isSaveEvtDisable = false;
lookup_customer();
Load_AutoComplete_Customer_List();
Setup_Customer_PopUp();
Load_staffs();
Load_Supplier_List();
Load_Status();
Setup_Customer_from_PopUp();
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

var deposit_date = ConvertDateTime(new Date());
$("#dtp_deposit_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        deposit_date = ConvertDateTime($("#dtp_deposit_on").dxDateBox('instance').option('value'));
    }
});

if (GetURLData('id') != null && GetURLData('id') != "") {


    GetDeposit(GetURLData('id'));
}
else {

    LoadNew();
}



var operator_id = "";
function Load_staffs() {
    $("#div_operator_control_popup").dxPopover({
        target: "#lbl_operator",
        showEvent: "dxclick",
        position: "top",
        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstOperator.asmx/GetAllOperatorDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_operator").dxLookup({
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
                    placeholder: "Choose Approved by Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_patient_no_id").val("");
                        }
                        else {
                            operator_id = $("#lookup_operator").dxLookup("instance").option('value');
                            $('#hf_operator_id').val(operator_id);
                            $('#hf_operator_id').hide();
                        }
                    }
                });
                if ($("#hf_operator_id").val() != null || $("#hf_operator_id").val() != "") {
                    $("#lookup_operator").dxLookup('instance').option('value', $("#hf_operator_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });

}

var status_id = "";
function Load_Status() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Received",
        "StatusName": "Received"
    }
        //{
        //    "StatusID": "Completed",
        //    "StatusName": "Completed"
        //}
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

}

var supplier_id = "";
function Load_Supplier_List() {
    $("#div_supplier_control_popup").dxPopover({
        target: "#lbl_supplier",
        showEvent: "dxclick",
        position: "top",
        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetAllSupplierDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_supplier").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'SupplierID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.SupplierName;
                    },
                    placeholder: "Choose Supplier Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_supplier_id").val("");
                        }
                        else {
                            supplier_id = $("#lookup_supplier").dxLookup("instance").option('value');
                            $('#hf_supplier_id').val(supplier_id);
                            $('#hf_supplier_id').hide();
                        }
                    }
                });
                if ($("#hf_supplier_id").val() != null || $("#hf_supplier_id").val() != "") {
                    $("#lookup_supplier").dxLookup('instance').option('value', $("#hf_supplier_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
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
function control_status() {
    if ($("#hf_status_id").val() == "New") {
        $("#Print_invoice").prop("disabled", true);
    }
    else if ($("#hf_status_id").val() == "Received") {
        $("#Print_invoice").prop("disabled", false);

    }
}

function SaveDeposit() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/SaveDeposit",
            data: "{ " +
                "'deposit_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'patient_id':'" + $("#hf_customer_id").val() + "' " +
                ",'start_on':'" + deposit_date + "' " +
                ",'status':'" + $('#hf_status_id').val() + "' " +
                ",'use':'" + $("#tb_use").val() + "' " +
                ",'Payment':'" + $("#tb_amount").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                ",'approveBy_iD':'" + operator_id + "' " +
                ",'remark':'" + esc_quot($('#tb_remark').val()) + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {
                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    //$("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_depNo").html(data.d.toString().split('~')[2]);
                    $("#tb_depNo_bredcrud").css("display", "block");
                    window.history.replaceState({}, document.title, "?id=" + data.d.toString().split('~')[1]);
                    GetDeposit(data.d.toString().split('~')[1]);
                    //scrollToDiv('#tab-main');
                    //var url = "";
                    //if (GetURLData('id') !== null && GetURLData('id') !== "") {
                    //    url = document.location.href;
                    //    var urlSplit = url.split("#");
                    //    document.location = urlSplit[0];
                    //}

                    //else {
                    //    url = document.location.href;
                    //    var urlSplit2 = url.split("#");
                    //    var link = urlSplit2[0] + "?id=" + data.d.toString().split('~')[1];
                    //    document.location = link;
                    //}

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
    }
}

//#endregion

//#region New Record
function LoadNew() {

    Pace.start();
    $('title').html(get_current_organization_title() + "Deposit Detail");
    var status_data = [
        {
            "StatusID": "New",
            "StatusName": "New"
        },
        {
            "StatusID": "Received",
            "StatusName": "Received"
        }
    ];
    isSaveEvtDisable = false;
    var look_up = $("#lookup_status").dxLookup("instance").option('items', status_data);
    $("#tab_detail_header").html('Create New Deposit');
    $("#tb_id").val("");
    $("#tb_no").val("");
    $("#tb_depNo").html("");
    $("#tb_depNo_bredcrud").css("display", "none");
    $("#tb_code").val("");
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    $("#hf_customer_id").val("");
    //lookup_customer();
    $("#hf_operator_id").val("");
    Load_staffs();
    //Setup_Customer_PopUp();
    $("#hf_supplier_id").val("");
    Load_Supplier_List();
    $("#dtp_deposit_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    $('#tb_amount').attr("disabled", false);
    $("#hf_customer_id").val("");
    $('#lookup_customer').dxAutocomplete("instance").option('value', "");
    $("#tb_seq").val("");
    $("#tb_key").val("");
    $("#tb_amount").val("");
    $("#tb_use").val("");
    $("#tb_remian").val("");
    $("#tb_remark").val("");
    $("#tb_admin_note").val("");
    $(".disableclss").removeAttr('disabled');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    $("#save_btn").prop("disabled", false);
    $("#btn_delete").prop("disabled", false);
    control_status();
    $('#lookup_customer').dxAutocomplete("instance").option('readOnly', false);
    $('#lookup_operator').dxLookup("instance").option('readOnly', false);
    $('#tb_amount').attr("readonly", false)
    $("#lookup_customer").dxAutocomplete('instance').focus();
    if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
        $("#backtoInitaial_invoice").hide();
    }

    window.history.replaceState({}, document.title, "deposit");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteDeposit");
}
function DeleteDeposit() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/DeleteDeposit",
            data: "{ " +
                "'deposit_id':'" + $("#tb_id").val() + "' " +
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
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString().split('~')[1]);
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region Load Record
function GetDeposit(id) {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/GetDeposit",
        data: "{ " +
            "'deposit_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data.d != null) {
                $('title').html(data.d["DepositVoucherNo"] + " | Deposit Detail");

                $("#tb_id").val(data.d["DepositID"]);

                $("#tab_detail_header").html(data.d["DepositVoucherNo"]);
                $("#tb_no").val(data.d["DepositVoucherNo"]);
                $("#tb_depNo").html(data.d["DepositVoucherNo"]);
                $("#tb_depNo_bredcrud").css("display", "block");
                $("#tb_code").val(data.d["RefNO"]);
                $("#tb_remark").val(data.d["Remark"]);

                //$("#hf_customer_id").val(data.d["CustomerID"]);


                $("#hf_operator_id").val(data.d["ApprovedbyID"]);
                Load_staffs();

                $("#hf_status_id").val(data.d["VoucherStatus"]);
                $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
                //Load_Status();

                //$("#hf_supplier_id").val(data.d["SupplierID"]);
                //Load_Supplier_List();


                var deposit_date = new Date(JsonDateToFormat(data.d["depositDate"]));
                if (data.d["depositDate"] == null) {
                    $("#dtp_deposit_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_deposit_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: deposit_date
                    });
                }
                //if (data.d["VoucherStatus"] == 'Received') {

                //    $("#save_btn").prop("disabled", true);
                //    $("#btn_delete").prop("disabled", true);

                //    isSaveEvtDisable = true;
                //    //$("#save_item").prop("disabled", true);

                //}
                if (data.d["VoucherStatus"] == 'Received') {
                      isSaveEvtDisable = true;
                    $("#save_btn").prop("disabled", true);
                    $("#btn_delete").prop("disabled", true);
                    $('#tb_amount').attr("disabled", true)
                    $('#lookup_customer').dxAutocomplete("instance").option('readOnly', true);
                    $('#lookup_operator').dxLookup("instance").option('readOnly', true);
                    $('#tb_amount').attr("readonly", true)
                    //$("#save_item").prop("disabled", true);
                    $("#Print_invoice").prop("disabled", false);
                }
                else {
                    $("#Print_invoice").prop("disabled", true);
                }
                
                if (data.d["VoucherStatus"] == "Received") {
                    var status_data = [

                        {
                            "StatusID": "Received",
                            "StatusName": "Received"
                        }
                    ];

                    var look_up = $("#lookup_status").dxLookup("instance").option('items', status_data);
                }
                if (data.d["VoucherStatus"] == "Completed") {
                    var status_data = [

                        {
                            "StatusID": "Received",
                            "StatusName": "Received"
                        },

                        {
                            "StatusID": "Completed",
                            "StatusName": "Completed"
                        }
                    ];
                    var look_up = $("#lookup_status").dxLookup("instance").option('items', status_data);
                }
                var amount = 0;
                amount = data.d["Deposit"];
                $("#tb_amount").val(NumberWithCommas(amount));
                var use = 0;
                use = data.d["UseAmount"];
                $("#tb_use").val(NumberWithCommas(use));
                var remian = 0;
                remian = data.d["Remains"];
                $("#tb_remian").val(NumberWithCommas(remian));
                //if (data.d["VoucherStatus"] == 'Pending' || data.d["VoucherStatus"] == 'Completed') {
                //    $(".disableclss").attr('disabled', 'disabled');

                //}
                //$("#tb_admin_note").val(data.d["AdminNote"]);
                //$("#tb_seq").val(data.d["Seq"]);
                //$("#tb_key").val(data.d["Hashkeys"]);
               // control_status();
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#hf_customer_id").val(data.d["CustomerID"]);
                $('#lookup_customer').dxAutocomplete("instance").option('value', data.d["CustomerName"]);
                if (get_current_user_roleName() != 'STD Super Admin' && get_current_user_roleName() != 'System Admin') {
                    $("#backtoInitaial_invoice").hide();
                }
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
    $("#panel_list_background").loading('stop');
}
//#endregion


function GoExpenseDetail() {
    window.open('deposit?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/deposits');
    }
    else {
        window.close();
    }

}

function GoExpenseSessionDetail() {

    window.open('expense_session_detail?id=' + $("#hf_customer_id").val());
}

function GoOperatorDetail() {

    window.open('staff?id=' + $("#hf_operator_id").val());
}

function GoSupplierDetail() {

    window.open('stock_in_supplier_detail?id=' + $("#hf_supplier_id").val());
}


//#region Single Search


function do_single_search() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_Fin_Deposit.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetDeposit(data.d.toString().split('~')[1]);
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

function GoToLog() {

    if ($("#tb_id").val() == "") {
        window.open('logs?id=', '_blank');
    } else {
        window.open('logs?id=' + $("#tb_id").val(), '_blank');
    }
}

//#endregion
//#region Search Customer Panel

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
            $("#lookup_operator").dxLookup("instance").focus();
        },
        onSelectionChanged: function (data) {
            if (data.selectedItem != null) {
                $("#hf_customer_id").val(data.selectedItem.CustomerID);
                $("input[id=hf_customer_id]").parsley().reset();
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
        },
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
            $("input[id=hf_customer_id]").parsley().reset();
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
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");

        //$("#hf_order_id").val("");
        //$('#lookup_order').dxTextBox("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_search = $("#popup_customer_search").dxPopup("instance");
    popup_customer_search.hide();
}
//New Customer
function search_customer_new() {
    GotoPageNewTab("portal/mst_patient");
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
                    valueExpr: 'CustomerName'
                });
                //$("#hf_customer_id").val("");
                //$('#lookup_customer').dxAutocomplete("instance").option('value', "");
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
            fileName: "Patient Name List",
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
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.CustomerName);
                    $("input[id=hf_customer_id]").parsley().reset();
                    $("#lookup_operator").dxLookup("instance").focus();
                }
                dataGrid.clearSelection();
            }
        }
    }).dxDataGrid("instance");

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
                contact_info: "",
                contact_person: $('#tb_customer_Phone').dxTextBox("instance").option('value'),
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
                    $('#lookup_customer').dxAutocomplete("instance").option('value', data.d.toString().split('~')[2]);
                    $("input[id=hf_customer_id]").parsley().reset();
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

//#endregion

function GoPage() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Deposit first.");
    }
    else
        window.open('report_deposit?id=' + $('#tb_id').val());
}


//shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveDeposit();
}

function KeyBoardRefreshEvent() {
    GetDeposit($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end
function search_customer_from() {
    current_search_customer_from_text_control = "lookup_customer"; //Search engine change
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.show();
}
function search_customer_from_clear_value() {
    if (current_search_customer_text_control == "lookup_customer") {

        $("#hf_customer_id").val("");
        $('#lookup_customer').dxAutocomplete("instance").option('value', "");
        BindTable_Customer_SearchList("[]");
    }
    var popup_customer_form = $("#popup_customer_form").dxPopup("instance");
    popup_customer_form.hide();
}

var tb_customer_Name;
var tb_customer_Phone;
var popup_customer_form;
var current_search_customer_from_text_control = "";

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

function ChangetoInitalStageConfirmation() {
    ShowConfirmation("Are you sure you want to Reset?", "ChangetoInitalStage");
}
//Region Update Stock Balance
function ChangetoInitalStage() {
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Stock.asmx/ChangetoInitalStage",
        data: "{ " +
            "'refID':'" + $("#tb_id").val() + "' " +
            ",'refType':'" + "Deposit" + "' " +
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