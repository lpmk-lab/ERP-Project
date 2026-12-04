$('title').html(get_current_organization_title() + "Customer Detail");

$('#menu_mst').addClass('active-sub');
$('#menu_mst_group').addClass('in');
$('#menu_customer').addClass('active-link');
AutoScrollToGroupMenu('menu_customer');


$("#tab-main").tabs();




//tinymce.init({
//    selector: '#tb_description',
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



if (GetURLData('id') != null && GetURLData('id') != "") {
    Load_Township_list();
    GetCustomer(GetURLData('id'));
   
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

function SaveCustomer() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCustomer.asmx/SaveCustomer",
        data: "{ " +
            "'Customer_id':'" + $("#tb_id").val() + "' " +
            ",'customer_code':'" + esc_quot($("#tb_code").val()) + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'Customer_name':'" + esc_quot($('#tb_name').val()) + "' " + 
            ",'Customer_eng':'" + esc_quot($("#tb_nameEng").val()) + "' " +
            ",'Township_id':'" + $("#hf_township_name").val() + "' " +
            ",'email':'" + $("#tb_email").val() + "' " +
            ",'address':'" + esc_quot($("#tb_address").val()) + "' " +
            ",'phone':'" + esc_quot($("#tb_phone").val()) + "' " +
           // ",'description':'" + esc_quot(tinyMCE.get('tb_description').getContent())  + "' " +
            ",'description':'" + esc_quot($("#tb_description").val())  + "' " +
            ",'note':'" + $("#tb_note").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                GetCustomer(data.d.toString().split('~')[1]);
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
}

//#endregion

//#region New Record
function LoadNew() {
   
    Pace.start();
    
    $("#tab_detail_header").html('Create New Customer');
    $("#tb_id").val("");
    $("#tb_name").val("");
    $("#tb_code").val("");
    $("#tb_email").val("");
    $("#tb_address").val("");
    $("#tb_nameEng").val("");
    $("#tb_phone").val("");
    $("#hf_township_name").val("");
    Load_Township_list();
    $("#tb_note").val("");

    $("#tb_description").val("");
    //if (tinymce.get('tb_description') != null)
    //    tinymce.get('tb_description').setContent('');

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    $("#tb_name").focus();


    window.history.replaceState({}, document.title, "mstCustomer_detail");

}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteCustomer");
}
function DeleteCustomer() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCustomer.asmx/DeleteCustomer",
        data: "{ " +
            "'Customer_id':'" + $("#tb_id").val() + "' " +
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
function GetCustomer(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCustomer.asmx/GetCustomer",
        data: "{ " +
            "'Customer_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["CustomerID"]);

                $("#tab_detail_header").html(data.d["tb_name"]);
                $("#tb_name").val(data.d["CustomerName"]);
                $("#tb_code").val(data.d["CustomerCode"]);
                $("#tb_nameEng").val(data.d["CustomerNameEnglish"]);
                $("#tb_phone").val(data.d["Phone"]);
                $("#tb_description").val(data.d["Description"]);
                $("#tb_note").val(data.d["Note"]);
                $("#tb_address").val(data.d["Address"]);
                $("#tb_email").val(data.d["Email"]);

                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("#hf_township_name").val(data.d["TownshipID"]);
                $("#lookup_township_name").dxLookup('instance').option('value', $("#hf_township_name").val());

               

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

Load_Township_list();
function Load_Township_list() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Master/WebServices/WebService_MstTownship.asmx/GetAllTownshipJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_township_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'TownshipID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.TownshipName;
                    },
                    placeholder: "Choose Township",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            $("#hf_township_name").val("");
                        }
                        else {
                            $("#hf_township_name").val($("#lookup_township_name").dxLookup("instance").option('value'));
                        }

                    }


                });
                if ($("#hf_township_name").val() != null || $("#hf_township_name").val() != "") {
                    $("#lookup_township_name").dxLookup('instance').option('value', $("#hf_township_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function GoCustomerDetail() {
    window.open('mstCustomer_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/mst_patients');
    }
    else {
        window.close();
    }

}

//#region Single Search


function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Master/WebServices/WebService_MstCustomer.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetCustomer(data.d.toString().split('~')[1]);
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

function GoTownshipDetail() {
    window.open('mstTownship_detail?id=' + $("#hf_township_name").val());
}

