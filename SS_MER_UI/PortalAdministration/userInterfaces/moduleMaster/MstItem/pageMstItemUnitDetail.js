$('title').html(get_current_organization_title() + "Item Unit Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_item').addClass('active-link');
AutoScrollToGroupMenu('menu_item');


$("#tab-main").tabs();

tinymce.init({
    selector: '#tb_des',
    //plugins: "autoresize",
    menubar: false,
    statusbar: false,
    autoresize_on_init: false,
    min_height: 350,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});



if (GetURLData('id') != null && GetURLData('id') != "") {
    GetItemUnit(GetURLData('id'));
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

function SaveItemUnit() {


    var is_default = false;
    
    var check = $("input[name='cb_is_default']:checked").val();
   
    if (check == "on")
        is_default = true;
    
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstItemUnit.asmx/SaveItemUnit",
        data: "{ " +
            "'unit_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'item_id':'" + $("#hf_item_name").val() + "' " +
            ",'unit_code':'" + $("#tb_code").val() + "' " +
            ",'unit_des':'" + esc_quot(tinyMCE.get('tb_des').getContent()) + "' " +
            ",'unit_qty':'" + $("#tb_qty").val() + "' " +
            ",'unit_price':'" + $("#tb_price").val() + "' " +
            ",'is_default_unit':'" + is_default + "' " +
            ",'remark':'" + $("#tb_remark").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $("#tb_id").val(data.d.toString().split('~')[1]);
                ShowSuccessMessage("Saved.");
                GetItemUnit(data.d.toString().split('~')[1]);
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
                ShowErrorBoxMessage("Duplicate Item Unit Code");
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
    $('title').html(get_current_organization_title() + "Item Unit Detail");
    $("#tab_detail_header").html('Create New Item Unit');
    $("#tb_id").val("");
    $("#hf_item_name").val("");
    $("#tb_code").val("");
    $("#tb_qty").val("");
    $("#tb_price").val("");
    $("#tb_remark").val("");
    if (tinymce.get('tb_des') != null)
        tinymce.get('tb_des').setContent('');

    $("#hf_item_name").val("");

    if (GetURLData('item_id') != null && GetURLData('item_id') != "") {
        $("#hf_item_name").val(GetURLData('item_id'));
    }
    load_item_list();



    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    
    $('#dialogBox_Detail_Form').modal('show');
    $("#tb_code").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_code').focus();
    });
    window.history.replaceState({}, document.title, "itemUnit_detail");



}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteItemUnit");
}
function DeleteItemUnit() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstItemUnit.asmx/DeleteItemUnit",
        data: "{ " +
            "'unit_id':'" + $("#tb_id").val() + "' " +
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
                ShowBoxMessage("Oops, we can't save. " + data.d.toString().split('~')[1]);
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });


}

//#endregion

//#region Load Record
function GetItemUnit(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstItemUnit.asmx/GetItemUnit",
        data: "{ " +
            "'unit_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ItemUnitID"]);

                $("#tab_detail_header").html(data.d["tb_code"]);
                $("#hf_item_name").val(data.d["ItemID"]);
                $("#tb_code").val(data.d["UnitCode"]);
                $("#tb_qty").val(data.d["UnitQty"]);
                $("#tb_price").val(data.d["Price"]);
                $("#tb_des").val(data.d["UnitDescription"]);
                tinymce.get('tb_des').setContent(data.d["UnitDescription"]);
                $("#tb_remark").val(data.d["Remark"]);
               
                if (data.d["DefaultUnit"] == true) {
                    $("#is_default").prop("checked", true);
                   
                }

                else
                {

                    $("#is_default").prop("checked", false);
                  
                }
                   
               
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                $("#lookup_item_name").dxLookup('instance').option('value', $("#hf_item_name").val());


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


function GoItemDetail() {
    window.open('mstItem_detail?id=' + $("#hf_item_name").val(), '_blank');
}
checkedSinglePage();
function UrlClose() {
   // GotoPage('Portal/mstItem_detail');
    history.back();
}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstItemUnit.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetItemUnit(data.d.toString().split('~')[1]);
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

load_item_list();
function load_item_list() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Master/WebServices/WebService_MstItem.asmx/GetAllItemJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_item_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'ItemID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.ItemName;
                    },
                    placeholder: "Choose Item Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_item_name").val();
                        }
                        else {
                            $("#hf_item_name").val($("#lookup_item_name").dxLookup("instance").option('value'));
                        }
                    }


                });
                if ($("#hf_item_name").val() != null || $("#hf_item_name").val() != "") {
                    $("#lookup_item_name").dxLookup('instance').option('value', $("#hf_item_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

