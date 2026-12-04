$('title').html(get_current_organization_title() + "Car Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_vehicle').addClass('active-link');
AutoScrollToGroupMenu('menu_vehicle');


$("#tab-main").tabs();







if (GetURLData('id') != null && GetURLData('id') != "") {
    GetCar(GetURLData('id'));
   // request_attachment_type = "Project";
}
else {
    LoadNew();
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

function SaveCar() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCar.asmx/SaveCar",
        data: "{ " +
            "'car_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'car_no':'" + $("#tb_carNo").val() + "' " +
            ",'car_code':'" + $("#tb_car_code").val() + "' " +
            ",'driver_name':'" + $("#tb_driverName").val() + "' " +
            ",'driver_code':'" + $("#tb_driver_code").val() + "' " +
            ",'sale_name':'" + $("#tb_saleManName").val() + "' " +
            ",'sale_code':'" + $("#tb_saleMancode").val() + "' " +
            ",'helper_name':'" + $("#tb_helperName").val() + "' " +
            ",'helper_code':'" + $("#tb_helperCode").val() + "' " +
            ",'vehicle_name':'" + $("#tb_vehicleName").val() + "' " +
            ",'vehicle_code':'" + $("#tb_Vehiclecode").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetCar(data.d.toString().split('~')[1]);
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
}

//#endregion

//#region New Record
function LoadNew() {
   
    Pace.start();
    
    $("#tab_detail_header").html('Create New Car');
    $("#tb_id").val("");
    $("#tb_carNo").val("");
    $("#tb_car_code").val("");

    $("#tb_driverName").val("");
    $("#tb_driver_code").val("");
    $("#tb_saleManName").val("");
    $("#tb_saleMancode").val("");
    $("#tb_helperName").val("");
    $("#tb_helperCode").val("");
    $("#tb_vehicleName").val(""); 
    $("#tb_Vehiclecode").val(""); 

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_carNo").focus();
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_carNo').focus();
    });
    window.history.replaceState({}, document.title, "mstCar_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCar");
}
function DeleteCar() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCar.asmx/DeleteCar",
        data: "{ " +
            "'car_id':'" + $("#tb_id").val() + "' " +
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


}

//#endregion

//#region Load Record
function GetCar(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCar.asmx/GetCar",
        data: "{ " +
            "'car_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CarID"]);

                $("#tab_detail_header").html(data.d["tb_carNo"]);

                $("#tb_carNo").val(data.d["CarNo"]);
                $("#tb_car_code").val(data.d["CarCode"]);
                $("#tb_driverName").val(data.d["DriverName"]);
                $("#tb_driver_code").val(data.d["DriverCode"]);
                $("#tb_saleManName").val(data.d["SaleManName"]);
                $("#tb_saleMancode").val(data.d["SaleManCode"]);
                $("#tb_helperName").val(data.d["HelperName"]);
                $("#tb_helperCode").val(data.d["HelperCode"]);
                $("#tb_vehicleName").val(data.d["VehicleName"]);
                $("#tb_Vehiclecode").val(data.d["VehicleCode"]); 
               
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
}
//#endregion


//function GoMstCarDetail() {
//    window.open('mstCar_detail?id=' + $("#tb_id").val(), '_blank');
//}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_vehicles');
    }
    else {
        window.close();
    }

}



//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCar.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCar(data.d.toString().split('~')[1]);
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