$('title').html(get_current_organization_title() + "News Detail");

$('#menu_schmage').addClass('active-sub');
$('#menu_schmage_group').addClass('in');
$('#menu_news').addClass('active-link');


$("#tab-main").tabs();
$('#hf_category_id').hide();


if (GetURLData('id') != null && GetURLData('id') != "") {
    load_category_list();
    GetNews(GetURLData('id'));
   
}
else {
    LoadNew();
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

        url: baseUrl() + "Modules/Armo/WebServices/WebService_News_Category.asmx/GetAllNewsCategoryJSON",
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
                    valueExpr: 'NewCategoryID',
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
                            category_id = $("#lookup_category").dxLookup("instance").option('value');
                            $('#hf_category_id').val(category_id);
                            $('#the_category_form.parsley-errors-list li').hide();
                         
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


function SaveNews() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
   
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News.asmx/SaveNews",
        data: "{ " +
            "'news_id':'" + $("#tb_id").val() + "' " +
            ",'source':'" + $("#tb_source").val() + "' " +
            ",'title':'" + $("#tb_title").val() + "' " +
            ",'title_uni':'" + $("#tb_title_uni").val() + "' " +
            ",'categoryID':'" + $("#hf_category_id").val()+ "' " +
            ",'description':'" + $("#tb_desc").val() + "' " +
            ",'description_uni':'" + $("#tb_desc_uni").val() + "' " +
            ",'coverphoto':'" + $("#tb_coverphoto").val() + "' " +
            ",'notifications':'" + $("#chk_noti").is(":checked")+ "' " +
            ",'post_date':'" + dtp_date + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {
                $('#tb_id').val(data.d.toString().split('~')[1]);
                $('#hf_category_id').val(data.d.toString().split('~')[2]);
                GetNews(data.d.toString().split('~')[1]);
                window.history.replaceState({}, document.title, "newspage_detail?id=" + data.d.toString().split('~')[1]);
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
    new_Attachment();
    AttachmentRefresh();
    $("#tab_detail_header").html('Create News');
    $("#tb_id").val("");
    $("#tb_title").val("");
    $("#tb_source").val("");
    $("#tb_title_uni").val("");
    $("#tb_desc").val("");
    $("#tb_desc_uni").val("");
    $("#tb_source").val("");
    $("#tb_coverphoto").val("");
    $('#chk_noti').prop('checked', false);
    $("#hf_category_id").val("");
    $("#tb_remark").val("");
    load_category_list();
   
    $("#dtp_date").dxDateBox({
        displayFormat: "dd/MM/yyyy",
        type: "date",
        value: new Date()
    });

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();
    window.history.replaceState({}, document.title, "newspage_detail");
    
}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteNews");
}
function DeleteNews() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News.asmx/DeleteNews",
        data: "{ " +
            "'news_id':'" + $("#tb_id").val() + "' " +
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
function GetNews(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News.asmx/GetNews",
        data: "{ " +
            "'news_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["NewsID"]);
                $("#tab_detail_header").html(data.d["Title"]);
                if (data.d['Notifications'] == true)
                    $("#chk_noti").prop("checked", true);
                else
                    $("#chk_noti").prop("checked", false);
                $("#tb_source").val(data.d["Source"]);
                $("#tb_title").val(data.d["Title"]);
                $("#tb_title_uni").val(data.d["Title_Uni"]);
                $("#tb_desc").val(data.d["Description"]);
                $("#tb_desc_uni").val(data.d["Description_Uni"]);
                $("#tb_coverphoto").val(data.d["CoverPhoto"]);
                $("#tb_remark").val(data.d["Remark"]);
                var dtp_date = new Date(JsonDateToFormat(data.d["PostDateTime"]));
                if (data.d["PostDateTime"] == null) {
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
                $("#hf_category_id").val(data.d["CategoryID"]);
                load_category_list();
                //attachment news
                request_attachment_id = data.d["NewsID"];
                request_attachment_type = "news";
                Load_Attachment();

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

//attachement news
function UploadAttachment() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please.First,Save News Information.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "news";
        showUploadPanel('id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=news');
    }

}

function GoNewsDetail() {
    GotoPage('Portal/newspage_detail?id=', '_blank');
}
checkedSinglePage();

function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/news_list');
    }
    else {
        window.close();
    }

}

//#region Single Search
function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Armo/WebServices/WebService_News.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetNews(data.d.toString().split('~')[1]);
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

function GoCategoryDetail() {
    GotoPage('Portal/news_category?id=' + $("#hf_category_id").val());
}

//shortcut
function KeyBoardSaveEvent() {
    SaveNews();
}

function KeyBoardRefreshEvent() {
    GetNews($("#tb_id").val());
}
function KeyBoardNewEvent() {
    LoadNew();
}
//end