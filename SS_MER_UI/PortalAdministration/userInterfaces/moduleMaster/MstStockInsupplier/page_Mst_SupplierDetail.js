$('title').html(get_current_organization_title() + "Supplier Detail");
$('#menu_emr').addClass('active-sub');
$('#menu_emr_group').addClass('in');
$('#menu_suppliers').addClass('active-link');
AutoScrollToGroupMenu('menu_suppliers');

$("#tab-main").tabs();

//tinymce.init({
//    selector: '#tb_des',
//    //plugins: "autoresize",
//    statusbar: false,
//    menubar: false,
//    autoresize_on_init: false,
//    min_height: 200,
//    fullpage_default_font_family: "Pyidaungsu",
//    font_formats: 'Pyi Daung Su=Pyidaungsu',
//    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
//    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
//});

//var start_date = ConvertDate(new Date());

$("#dtp_start").dxDateBox({

    displayFormat: "dd/MM/yyyy",
    applyValueMode: "instantly",
    type: "date",
    value: new Date(),
    max: new Date(8640000000000000),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        start_date = ConvertDate($("#dtp_start").dxDateBox('instance').option('value'));
    }
});


function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetSupplier(GetURLData('id'));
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

function SaveSupplier() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        var _cb_is_checkConsignment = "false";
        if ($("#cb_is_checkConsignment").is(":checked")) _cb_is_checkConsignment = "true";
        else _cb_is_checkConsignment = "false";
        DoLog("<- Save Supplier    : Start ");

        if (SaveRecordVerification() == false)
            return;
        $("#panel_list_background").loading();
        Pace.start();

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/SaveSupplier",
            data: "{ " +
                "'Supplier_id':'" + $("#tb_id").val() + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'Supplier_code':'" + $("#tb_code").val() + "' " +
                ",'Supplier_name':'" + $("#tb_name").val() + "' " +
                ",'email':'" + $("#tb_mail").val() + "' " +
                ",'contact_info':'" + $("#tb_info").val() + "' " +
                ",'contact_person':'" + $("#tb_person").val() + "' " +
                ",'source':'" + $("#tb_source").val() + "' " +
                ",'start_date':'" + start_date + "' " +
                ",'description':'" + $("#tb_des").val()/*esc_quot(tinyMCE.get('tb_des').getContent())*/ + "' " +
                ",'isCS':'" + _cb_is_checkConsignment + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                    $("#tb_id").val(data.d.toString().split('~')[1]);
                    GetSupplier(data.d.toString().split('~')[1]);
                    window.history.replaceState({}, document.title, "stock_in_supplier_detail?id=" + data.d.toString().split('~')[1]);
                } else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString());
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<- Save Supplier    : End ");
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region New Record
function LoadNew() {
    DoLog("<- Load New     : Start ");
    Pace.start();
    $('title').html(get_current_organization_title() + "Supplier Detail");
    $("#tab_detail_header").html('Create New Leader');
    $("#tb_id").val("");
    $("#tb_code").val("");

    $("#tb_supno").html("");
    $("#tb_supno_bredcrud").css("display", "none");
    $("#cb_is_checkConsignment").prop("checked", false);
    $("#tb_name").val("");
    $("#tb_mail").val("");
    $("#tb_info").val("");
    $("#tb_des").val("");
    $("#tb_person").val("");
    $("#tb_source").val("");
    //$("#tb_des").val("");
    //if (tinymce.get('tb_des') != null)
    //    tinymce.get('tb_des').setContent('');
    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    //var start_date = ConvertDate(new Date());

    //$("#dtp_start").dxDateBox({
    //    applyValueMode: "useButtons",
    //    displayFormat: "dd/MM/yyyy",

    //    type: "date",
    //    value: new Date(),
    //    //max: new Date(),
    //    min: new Date(1900, 0, 1),
    //    onValueChanged: function (data) {
    //        //start_date = ConvertDate($("#dtp_start").dxDateBox('instance').option('value'));
    //        start_date = ConvertDate(new Date());
    //    }
    //});
    $("#dtp_start").dxDateBox({
        value: new Date(),
    });


    $('.parsley-errors-list').hide();

    $("#tb_name").focus();

    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_name').focus();
    });
    window.history.replaceState({}, document.title, "stock_in_supplier_detail");

    DoLog("<- Load New     : End ");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteSupplier");
}
function DeleteSupplier() {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Delete Supplier    : Start ");

        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/DeleteSupplier",
            data: "{ " +
                "'Supplier_id':'" + $("#tb_id").val() + "' " +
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
                else if (data.d.toString().split('~')[0] = "Row not found or changed.") {


                    LoadNew();
                    ShowSuccessMessage("Deleted.");

                }
                else {
                    ShowErrorBoxMessage("Oops," + data.d.toString());
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-Delete Supplier    : End ");
        $("#panel_list_background").loading('stop');
    }
}

//#endregion

//#region Load Record
function GetSupplier(id) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
        DoLog("<-Delete Supplier    : Start ");

        $("#panel_list_background").loading();
        Pace.start();
        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/GetSupplier",
            data: "{ " +
                "'Supplier_id':'" + id + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d != null) {

                    $("#tb_id").val(data.d["SupplierID"]);

                    $("#tab_detail_header").html(data.d["tb_code"]);
                    $("#tb_code").val(data.d["CS_No"]);
                    $('title').html(data.d["SupplierCode"] + " | Supplier Detail");
                    $("#tb_supno").html(data.d["SupplierCode"]);
                    $("#tb_supno_bredcrud").css("display", "block");

                    $("#tb_name").val(data.d["SupplierName"]);
                    $("#tb_mail").val(data.d["Email"]);
                    $("#tb_info").val(data.d["ContactInfo"]);
                    if (data.d["Is_CS"] == true) {
                        $("#cb_is_checkConsignment").prop("checked", true);
                    }
                    else {
                        $("#cb_is_checkConsignment").prop("checked", false);
                    }      


                    $("#tb_person").val(data.d["ContactPerson"]);
                    $("#tb_source").val(data.d["Source"]);
                    var start_date = new Date(JsonDateToFormat(data.d["StartDate"], 'YYYY-MM-DD'));
                    $("#dtp_start").dxDateBox({
                        type: "date",
                        value: start_date,
                    });

                    $("#tb_des").val(data.d["Description"]);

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
        DoLog("<-Delete Supplier    : End ");
        $("#panel_list_background").loading('stop');
    }
}
//#endregion


function GoWaySupplierDetail() {
    window.open('mstSupplier_detail?id=', '_blank');
}
checkedSinglePage();



function UrlClose() {
    // tinymce.remove('#tb_des');
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/stock_in_supplier');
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
        DoLog("<-Single Search   : Start ");

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/Webservice_Mst_StockIn_Supplier.asmx/do_single_search",
            data: "{ " +
                "'search_text':'" + $("#tb_single_search").val() + "' " +
                ",'RequestID':'" + get_current_user_id() + "' " +
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "1") {
                    GetSupplier(data.d.toString().split('~')[1]);
                    ShowSuccessMessage("Found.");
                }
                else {
                    ShowErrorMessage(data.d.toString());
                }

            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });
        DoLog("<-Single Search   : End ");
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
    SaveSupplier();
}

function KeyBoardRefreshEvent() {
    GetSupplier($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end