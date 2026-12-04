$('title').html(get_current_organization_title() + "Income Detail");

$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_income').addClass('active-link');
AutoScrollToGroupMenu('menu_income');

$('#hf_customer_id').hide();
$("#tab-main").tabs();
$("#hf_status_id").hide();
$("#hf_operator_id").hide();
$("#hf_supplier_id").hide();
$("#hf_title_id").hide();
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
var isSaveEvtDisable = false;
var income_date = ConvertDateTime(new Date());
$("#dtp_income_on").dxDateBox({
    displayFormat: "dd/MM/yyyy hh:mm:ss a",
    type: "datetime",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        income_date = ConvertDateTime($("#dtp_income_on").dxDateBox('instance').option('value'));
    }
});

if (GetURLData('id') != null && GetURLData('id') != "") {
    //lookup_title();
    //Load_staffs();
    //Load_Supplier_List();
    //Load_Status();
    GetIncome(GetURLData('id'));
}
else {
    lookup_title();
    Load_staffs();
    Load_Supplier_List();
    Load_Customer_List();
    Load_Status();
    lookup_title();
    LoadNew();
}

//var title_id = "";
//function lookup_title() {
//    $("#div_title_control_popup").dxPopover({
//        target: "#lbl_title",
//        showEvent: "dxclick",
//        position: "top",
//        showTitle: true,
//        title: "Tools",
//        shading: true,
//        shadingColor: "rgba(0, 0, 0, 0.2)"
//    });
//    Pace.start();
//    $.ajax({

//        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncomeSession.asmx/GetAllIncomeSessionDataJSON",
//        data: JSON.stringify({
//            RequestID: get_current_user_id()

//        }),
//        dataType: 'json',
//        type: "POST",
//        contentType: "application/json; charset=utf-8",
//        success: function (data) {
//            if (data.d != null) {
//                var result = JSON.parse(data.d);
//                $("#lookup_title").dxLookup({
//                    items: result,
//                    showClearButton: true,
//                    showCancelButton: false,
//                    closeOnOutsideClick: true,
//                    clearButtonText: "Clear",
//                    showPopupTitle: false,

//                    valueExpr: 'IncomeSessionID',

//                    displayExpr: function (item) {
//                        if (!item) {
//                            return "";
//                        }

//                        return item.SessionTitle;
//                    },
//                    placeholder: "Choose Session Title",

//                    onValueChanged: function (e) {
//                        if (e.value === "null" || e.value == null) {
//                            $("#hf_title_id").val("");
//                        }
//                        else {
//                            title_id = $("#lookup_title").dxLookup("instance").option('value');
//                            $('#hf_title_id').val(title_id);
//                            $('#hf_title_id').hide();
//                        }
//                    }
//                });
//                if ($("#hf_title_id").val() != null || $("#hf_title_id").val() != "") {
//                    $("#lookup_title").dxLookup('instance').option('value', $("#hf_title_id").val());
//                }

//            }
//        },
//        error: function (xhr, msg) {
//            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

//        }
//    });

//}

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

                    valueExpr: 'OperatorID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.OperatorName;
                    },
                    placeholder: "Choose Operator Name",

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
        "StatusID": "Approved",
        "StatusName": "Approved"
    },
    {
        "StatusID": "Cancelled",
        "StatusName": "Cancelled"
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

var customer_id = "";
function Load_Customer_List() {
    
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_MstCustomer.asmx/GetAllCustomerDataJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_customer").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,

                    valueExpr: 'CustomerID',

                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CustomerName;
                    },
                    placeholder: "Choose Customer Name",

                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_customer_id").val("");
                        }
                        else {
                            customer_id = $("#lookup_customer").dxLookup("instance").option('value');
                            $('#hf_customer_id').val(supplier_id);
                            $('#hf_customer_id').hide();
                        }
                    }
                });
                if ($("#hf_customer_id").val() != null || $("#hf_customer_id").val() != "") {
                    $("#lookup_customer").dxLookup('instance').option('value', $("#hf_customer_id").val());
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

function SaveIncome() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncome.asmx/SaveIncome",
            data: "{ " +
                "'income_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'code':'" + $("#tb_code").val() + "' " +
                ",'income_on':'" + income_date + "' " +
                ",'desc':'" + esc_quot($('#tb_desc').val()) + "' " +
                ",'income_no':'" + esc_quot($("#tb_no").val()) + "' " +
                ",'session_id':'" + $("#hf_title_id").val() + "' " +
                ",'operator_id':'" + operator_id + "' " +
                ",'customer_id':'" + customer_id + "' " +
                ",'supplier_id':'" + supplier_id + "' " +
            ",'status':'" + $("#hf_status_id").val() + "' " +
                ",'note':'" + $("#tb_admin_note").val() + "' " +
                ",'seq':'" + $("#tb_seq").val() + "' " +
                ",'key':'" + $("#tb_key").val() + "' " +
                ",'amount':'" + $("#tb_amount").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    $("#tb_no").val(data.d.toString().split('~')[2]);
                    $("#tb_inNo").html(data.d.toString().split('~')[2]);
                    $("#tb_inNo_bredcrud").css("display", "block");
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
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region New Record
function LoadNew() {

    Pace.start();
    $('title').html(get_current_organization_title() + "Income Detail");
    $("#tab_detail_header").html('Create New Expense');
    $("#tb_id").val("");
    $("#tb_no").val("");
    $("#tb_inNo").html("");
    $("#tb_inNo_bredcrud").css("display", "none");
    $("#tb_code").val("");
    $("#hf_status_id").val("New");
    $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    $("#hf_title_id").val("");   
    lookup_title();
    $("#hf_operator_id").val("");
    Load_staffs();
    $("#hf_supplier_id").val("");
    $("#hf_customer_id").val("");
    Load_Supplier_List();
    Load_Customer_List();
    $("#dtp_income_on").dxDateBox({
        //displayFormat: "dd/MM/yyyy",
        type: "datetime",
        value: new Date()
    });
    isSaveEvtDisable = false;
    $("#hf_title_id").val("");
    $('#lookup_title').dxTextBox("instance").option('value', "");

    $("#tb_seq").val("");
    $("#tb_key").val("");
    $("#tb_amount").val("");
    $("#tb_desc").val("");
    $("#tb_admin_note").val("");
    $(".disableclss").removeAttr('disabled');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_name").focus();


    window.history.replaceState({}, document.title, "daily_income");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteIncome");
}
function DeleteIncome() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncome.asmx/DeleteIncome",
            data: "{ " +
                "'income_id':'" + $("#tb_id").val() + "' " +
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
function GetIncome(id) {
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncome.asmx/GetIncome",
        data: "{ " +
            "'income_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            
            if (data.d != null) {
                lookup_title();
                $("#tb_id").val(data.d["IncomeID"]);

                $("#tab_detail_header").html(data.d["IncomeNo"]);
                $("#tb_no").val(data.d["IncomeNo"]);
                $("#tb_inNo").html(data.d["IncomeNo"]);
                $("#tb_inNo_bredcrud").css("display", "block");
                $("#tb_code").val(data.d["IncomeCode"]);
                $("#tb_desc").val(data.d["Description"]);
                $('title').html(data.d["IncomeNo"]+ " | Income Detail");
                $("#hf_title_id").val(data.d["IncomeSessionID"]);
                
                $("#hf_title_id").val(data.d["IncomeSessionID"]);
                $('#lookup_title').dxTextBox("instance").option('value', data.d["SessionTitle"]);
                $("#hf_operator_id").val(data.d["OperatorID"]);
                Load_staffs();

                $("#hf_status_id").val(data.d["IncomeStatus"]);
                Load_Status();
                if (data.d["IncomeStatus"] == 'Approved' || data.d["IncomeStatus"] == 'Cancelled') {
                    $(".disableclss").attr('disabled', 'disabled');
                    isSaveEvtDisable = true;
                }
                $("#hf_supplier_id").val(data.d["SupplierID"]);
                $("#hf_customer_id").val(data.d["CustomerID"]);
                Load_Supplier_List();
                Load_Customer_List();
                var income_date = new Date(JsonDateToFormat(data.d["IncomeOn"]));
                if (data.d["IncomeOn"] == null) {
                    $("#dtp_income_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_income_on").dxDateBox({
                        type: "datetime",
                        showClearButton: true,
                        value: income_date
                    });
                }

                $("#tb_admin_note").val(data.d["AdminNote"]);
                $("#tb_seq").val(data.d["Seq"]);
                $("#tb_key").val(data.d["HashKeys"]);
                
                var amount = 0;
                amount = data.d["Amount"];
                $("#tb_amount").val(NumberWithCommas(amount));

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
    $("#panel_list_background").loading('stop');
}
//#endregion


//function GoExpenseDetail() {
//    window.open('daily_expense?id=', '_blank');
//}
checkedSinglePage();

function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/daily_incomes');
    }
    else {
        window.close();
    }

}

function GoExpenseSessionDetail() {

    window.open('income_session_detail?id=' + $("#hf_title_id").val());
}

function GoOperatorDetail() {

    window.open('staff?id=' + $("#hf_operator_id").val());
}

function GoSupplierDetail() {

    window.open('stock_in_supplier_detail?id=' + $("#hf_supplier_id").val());
}


//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncome.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetIncome(data.d.toString().split('~')[1]);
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
//START:: Search Patient Panel

//Creating  look up box 
function lookup_title() {
    $("#lookup_title").dxTextBox({
        value: "",
        showClearButton: true,

        placeholder: "Search the Session Title",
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
    GotoPageNewTab("portal/income_session_detail");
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
            height: 650,
            title: "Search the Session Title",
            closeOnOutsideClick: true,
            fullScreen: false,
            visible: false,
            onShown: function () {
                BindTable_title_SearchList("[]");
                //$("#gridContainer_patientSearch").html('');
                tb_title_search_text.option('value', '');
                tb_title_search_text.focus();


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
        url: baseUrl() + "Modules/EMR/WebServices/WebService_FinIncomeSession.asmx/SearchAllSessionDetailJSON",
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
                console.log("return_data", data.d);


            }
            $("#panel_list_background2").dxLoadPanel("hide");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
/*Build Column Show the Patient Data
  */
var Columns = [];
function Build_ColumnHeader_Title_search() {
    Columns = [
        {
            dataField: "SessionTitle",
            caption: "Title",
            cssClass: 'cls'
        },
        {
            dataField: "IncomeCode",
            caption: "Code",
            cssClass: 'cls'
        },
        {
            dataField: "AccountCode",
            caption: "Account Code",
            cssClass: 'cls'
        },
        {
            dataField: "Description",
            caption: "Description",
            cssClass: 'cls'
        }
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
        keyExpr: "IncomeSessionID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Session  Name List",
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
                column: "SessionTitle",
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
                var popup_title_search = $("#popup_title_search").dxPopup("instance");
                popup_title_search.hide();
                if (current_search_title_text_control == "lookup_title") {
                    $("#hf_title_id").val(data.IncomeSessionID);
                    $('#lookup_title').dxTextBox("instance").option('value', data.SessionTitle);
                  

                }

                dataGrid.clearSelection();
            }
        },

    }).dxDataGrid("instance")

}


//END:: Search Session Panel
//shortcut
function KeyBoardSaveEvent() {
    if (!isSaveEvtDisable)
    SaveIncome();
}

function KeyBoardRefreshEvent() {
    GetIncome($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end
