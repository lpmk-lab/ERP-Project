$('title').html(get_current_organization_title() + "Price Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_price').addClass('active-link');


$("#tab-main").tabs();
$('#hf_market_id').hide();
$('#hf_category_id').hide();
$('#hf_commodity_id').hide();
$('#hf_unit_id').hide();

if (GetURLData('id') != null && GetURLData('id') != "") {
    load_market_list();
    load_category_list();
    load_commodity_list();
    load_unit_list();
    Load_UpDown();
    GetPrice(GetURLData('id'));
   
}
else {
    Load_UpDown();
    load_category_list();
    LoadNew();
}

Load_UpDown();
function Load_UpDown() {
    var result = [{
        "UpDown": "Up",
        "Type": "Up"
    },
    {
        "UpDown": "Down",
        "Type": "Down"
    }
    ];

    $("#lookup_upDown").dxLookup({
        items: result,
        showClearButton: true,
        showCancelButton: false,
        closeOnOutsideClick: true,
        clearButtonText: "Clear",
        showPopupTitle: false,

        valueExpr: 'UpDown',

        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.Type;
        },
        placeholder: "Select Up or Down",


        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                $('#hf_upDown').val("Up");
            }
            else {
                $('#hf_upDown').val($("#lookup_upDown").dxLookup("instance").option('value'));

            }

        }

    });
    if ($("#hf_upDown").val() != null || $("#hf_upDown").val() != "") {
        $("#lookup_upDown").dxLookup('instance').option('value', $("#hf_upDown").val());
    }

}


$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var dtp_date = ConvertDate(new Date());
$("#dtp_date").dxDateBox({
    displayFormat: "dd/MM/yyyy",
    type: "date",
    value: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        dtp_date = ConvertDate($("#dtp_date").dxDateBox('instance').option('value'));
    }
});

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
load_market_list();

function load_market_list() {
    $("#div_market_control_popup").dxPopover({
        target: "#lbl_market",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Market.asmx/GetAllMarketJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_market").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'MarketID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.MarketName;
                    },
                    placeholder: "Choose Market Name",
                    onValueChanged: function (e) {

                        if (e.value === "null" || e.value == null) {
                            $("#hf_market_id").val("");
                        }
                        else {
                            market_id = $("#lookup_market").dxLookup("instance").option('value');
                            $('#hf_market_id').val(market_id);
                            $('#the_market_form .parsley-errors-list li').hide();
                         
                        }

                    }

                });

                if ($("#hf_market_id").val() != null || $("#hf_market_id").val() != "") {
                    $("#lookup_market").dxLookup('instance').option('value', $("#hf_market_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

load_category_list();

function load_category_list() {
    $("#div_category_control_popup").dxPopover({
        target: "#lbl_category",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Category.asmx/GetAllCategoryJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_category").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'CategroyID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CategoryName;
                    },
                    placeholder: "Choose Category Name",
                    onValueChanged: function (e) {

                        if (e.value === "null" || e.value == null) {
                            $("#hf_category_id").val("");
                        }
                        else {
                            $('#hf_category_id').val($("#lookup_category").dxLookup("instance").option('value'));                          
                            $('#the_category_form .parsley-errors-list li').hide();

                        }

                    }

                });

                if ($("#hf_category_id").val() != null || $("#hf_category_id").val() != "") {
                    $("#lookup_category").dxLookup('instance').option('value', $("#hf_category_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}



load_commodity_list();

function load_commodity_list() {
    $("#div_commodity_control_popup").dxPopover({
        target: "#lbl_commodity",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Commodity.asmx/GetAllCommodityJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_commodity").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'CommodityID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CommodityName;
                    },
                    placeholder: "Choose Commodity Name",
                    onValueChanged: function (e) {

                        if (e.value === "null" || e.value == null) {
                            $("#hf_commodity_id").val("");
                        }
                        else {
                            commodity_id = $("#lookup_commodity").dxLookup("instance").option('value');
                            $('#hf_commodity_id').val(commodity_id);
                            $('#the_commodity_form .parsley-errors-list li').hide();

                        }

                    }

                });

                if ($("#hf_commodity_id").val() != null || $("#hf_commodity_id").val() != "") {
                    $("#lookup_commodity").dxLookup('instance').option('value', $("#hf_commodity_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
load_unit_list();
function load_unit_list() {
    $("#div_unit_control_popup").dxPopover({
        target: "#lbl_unit",
        showEvent: "dxclick",
        position: "top",

        showTitle: true,
        title: "Tools",
        shading: true,
        shadingColor: "rgba(0, 0, 0, 0.2)"
    });
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Armo/WebServices/WebService_Unit.asmx/GetAllUnitJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()

        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_unit").dxLookup({
                    items: result,
                    showClearButton: true,
                    showCancelButton: false,
                    closeOnOutsideClick: true,
                    clearButtonText: "Clear",
                    showPopupTitle: false,
                    valueExpr: 'UnitID',
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.UnitName;
                    },
                    placeholder: "Choose Unit Name",
                    onValueChanged: function (e) {

                        if (e.value === "null" || e.value == null) {
                            $("#hf_unit_id").val("");
                        }
                        else {
                            $("#hf_unit_id").val($("#lookup_unit").dxLookup("instance").option('value'));
                            $('#the_unit_form .parsley-errors-list li').hide();

                        }

                    }

                });

                if ($("#hf_unit_id").val() != null || $("#hf_unit_id").val() != "") {
                    $("#lookup_unit").dxLookup('instance').option('value', $("#hf_unit_id").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function SavePrice() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Price.asmx/SavePrice",
        data: "{ " +
            "'price_id':'" + $("#tb_id").val() + "' " +
            ",'date':'" + dtp_date + "' " +
            ",'market_id':'" + $("#hf_market_id").val() + "' " +
            ",'category_id':'" + $("#hf_category_id").val() + "' " +
            ",'commodity_id':'" + $("#hf_commodity_id").val()+ "' " + 
            ",'unit_id':'" + $("#hf_unit_id").val()+ "' " +
            ",'price':'" + $("#tb_price").val()+ "' " +
            ",'updown':'" + $("#hf_upDown").val() + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#tb_id').val(data.d.toString().split('~')[1]);
                $('#hf_market_id').val(data.d.toString().split('~')[2]);
                GetPrice(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "price_detail?id=" + data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");

            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops." + data.d.toString().split('~')[1]);
                scrollToDiv('#tab-main');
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

//#region New Record
function LoadNew() {
   
    Pace.start();
    
    $("#tab_detail_header").html('Create New Customer');
    $("#tb_id").val("");
    $("#tb_price").val("");

    $("#hf_upDown").val("Up");
    $("#lookup_upDown").dxLookup('instance').option('value', $("#hf_upDown").val());
    Load_UpDown();

    $("#tb_remark").val("");
    $("#hf_market_id").val("");
    $("#hf_category_id").val("");
    $("#hf_commodity_id").val("");
    $("#hf_unit_id").val("");
    load_market_list();
    load_category_list();
    load_commodity_list();
    load_unit_list();

    $("#dtp_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "price_detail");

   


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeletePrice");
}
function DeletePrice() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Price.asmx/DeletePrice",
        data: "{ " +
            "'price_id':'" + $("#tb_id").val() + "' " +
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


}

//#endregion

//#region Load Record
function GetPrice(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Price.asmx/GetPrice",
        data: "{ " +
            "'price_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["PriceID"]);

                $("#tab_detail_header").html(data.d["MarketName"]);
                $("#tb_price").val(NumberWithCommas(data.d["Price"]));
                
                $("#tb_remark").val(data.d["Remark"]);
                var dtp_date = new Date(JsonDateToFormat(data.d["Date"]));
                if (data.d["Date"] == null) {
                    $("#dtp_date").dxDateBox({
                        type: "date",
                        value: new Date()
                    });
                }
                else {
                    $("#dtp_date").dxDateBox({
                        type: "date",  
                        value: dtp_date
                    });
                }
 
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#hf_category_id").val(data.d["CategroyID"]);
                load_category_list();

                $("#hf_upDown").val(data.d["UpDown"]);
                Load_UpDown();

                $("#hf_market_id").val(data.d["MarketID"]);
                load_market_list();

                

                $("#hf_commodity_id").val(data.d["CommodityID"]);
                load_commodity_list();
                $("#hf_unit_id").val(data.d["UnitID"]);
               
                load_unit_list();
                
               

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
}
//#endregion



function GoPriceDetail() {
    GotoPage('Portal/price_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/price');
    }
    else {
        window.close();
    }

}

//#region Single Search
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_Price.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetPrice(data.d.toString().split('~')[1]);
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

function GoMarketList() {
    window.open('market?id=' + $("#hf_market_id").val());
}

function GoCategoryList() {
    window.open('category?id=' + $("#hf_category_id").val());
}
function GoCommodityList() {
    window.open('commodity_detail?id=' + $("#hf_commodity_id").val());
}
function GoUnitList() {
    window.open('units?id=' + $("#hf_unit_id").val());
}
//shortcut
function KeyBoardSaveEvent() {
    SavePrice();
}

function KeyBoardRefreshEvent() {
    GetPrice($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end