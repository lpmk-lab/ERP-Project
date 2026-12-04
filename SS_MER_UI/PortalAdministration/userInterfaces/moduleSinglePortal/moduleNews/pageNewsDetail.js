$('title').html(get_current_organization_title() + "News Detail");

$('#menu_portal').addClass('active-sub');
$('#menu_portal_group').addClass('in');
$('#menu_news').addClass('active-link');
AutoScrollToGroupMenu('menu_news');


$("#tab-main").tabs();

$('#hf_news_gp_id').hide();




tinymce.init({
    selector: '#tb_body',
    // plugins: "autoresize",
    menubar: false,
    statusbar: false,
    autoresize_on_init: false,
    min_height: 350,
    fullpage_default_font_family: "Pyidaungsu",
    font_formats: 'Pyi Daung Su=Pyidaungsu',

    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | table |alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | forecolor backcolor   removeformat | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media pageembed template link anchor codesample | a11ycheck ltr rtl ',
    plugins: 'print preview fullpage   importcss searchreplace autolink autosave save directionality  visualblocks visualchars fullscreen image link media  template codesample table charmap hr pagebreak nonbreaking anchor toc insertdatetime advlist lists  wordcount   imagetools textpattern noneditable help    charmap   quickbars  emoticons',
});

FinalStatus();
Load_NewsGroupName_List();

if (GetURLData('id') != null && GetURLData('id') != "") {
    GetNews(GetURLData('id'));


}
else {
    LoadNew();
}

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();

    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}

var date = ConvertDate(new Date());

$("#dt_date").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "yyyy/MM/dd",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        date = ConvertDate($("#dt_date").dxDateBox('instance').option('value'));
    }
});


$("#tab-main").tabs("option", "active", 0);
$(".tab-menu").removeClass("active");
$("#tab_list_menu").addClass("active");


var group_id;

function Load_NewsGroupName_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_NewsGroup.asmx/GetAllNewsGroupJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_news_gp_id").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'NewsGroupID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.NewsGroupName;
                    },
                    placeholder: "News Group Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            group_id = "";
                        }
                        else {
                            group_id = $("#lookup_news_gp_id").dxLookup("instance").option('value');
                            $('#newsgroup_form .parsley-errors-list').hide();
                        }

                        $("#hf_news_gp_id").val(group_id);

                    }


                });
               
                if (group_id != null || group_id != "") {
                    $("#lookup_news_gp_id").dxLookup('instance').option('value', $("#hf_news_gp_id").val());
                    
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

var status_id = '';
function FinalStatus() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Published",
        "StatusName": "Published"
    },


    {
        "StatusID": "Cancelled",
        "StatusName": "Cancelled"
    }
    ];

    $("#lookup_status").dxLookup({
        items: result,
        showClearButton: true,
        valueExpr: 'StatusID',
        closeOnOutsideClick: true,
        displayExpr: function (item) {
            if (!item) {
                return "";
            }

            return item.StatusName;
        },
        placeholder: "Select Status",

        showPopupTitle: false,
        onValueChanged: function (e) {
            if (e.value === "null" || e.value == null) {
                status_id = "New";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
            }
            $("#hf_status_id").val(status_id);
        }


    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }

}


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

function SaveNews() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    if (status_id == null || status_id == "") {
        status_id = "New";
    }
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_News.asmx/SaveNews",
        data: "{ " +
            "'news_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'title':'" + $('#tb_title').val() + "' " +
            ",'group':'" + group_id + "' " +
            ",'coverphoto':'" + $("#tb_coverphoto").val() + "' " +
            ",'tag':'" + $("#tb_tag").val() + "' " +
            ",'date':'" + date + "' " +
            ",'status':'" + status_id + "' " +
            ",'body':'" + esc_quot(tinyMCE.get('tb_body').getContent()) + "' " +
            ",'info':'" + esc_quot($("#tb_info").val()) + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
            ",'newsno':'" + $("#tb_newsno").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "Success") {

                //Load_List();
                ShowSuccessMessage("Saved.");
                $("#tb_id").val(data.d.toString().split('~')[1]);
                $("#tb_newsno").val(data.d.toString().split('~')[2]);
                window.history.replaceState({}, document.title, "news_detail?id=" + data.d.toString().split('~')[1]);
              
            }

            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage(data.d.toString().split('~')[1]);
                //scrollToDiv('#tab-main');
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
    new_Attachment();
    $("#tab_detail_header").html('Create New Project');
    $("#tb_id").val("");
   
    $("#tb_title").val("");
    $("#tb_group").val("");


    $("#hf_status_id").val("New");
    $("#lookup_status").val("");


    $("#hf_news_gp_id").val("");
    $("#lookup_news_gp_id").val("");
  
    var date = ConvertDate(new Date());

    $("#dt_date").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "yyyy/MM/dd",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            date = ConvertDate($("#dt_date").dxDateBox('instance').option('value'));
        }
    });

   


    $("#tb_coverphoto").val("");
    $("#tb_tag").val("");

  
    FinalStatus();
    Load_NewsGroupName_List();

    if (tinymce.get('tb_body') != null)
        tinymce.get('tb_body').setContent('');
    $("#tb_body").val("");
    $("#tb_info").val("");
    $("#tb_remark").val("");
    $("#tb_newsno").val("");

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();



    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "news_detail");

    $("#tb_title").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_title').focus();
    });


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteNews");
}
function DeleteNews() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_News.asmx/DeleteNews",
        data: "{ " +
            "'news_id':'" + $("#tb_id").val() + "' " +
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
                LoadList();
            }
            else if (data.d.toString().split('~')[0] == "Error") {
                ShowErrorBoxMessage("Oops, " + data.d.toString().split('~')[1]);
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
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_News.asmx/GetNews",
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

                $("#tab_detail_header").html(data.d["tb_title"]);
                
                $("#tb_title").val(data.d["Title"]);
                $("#hf_news_gp_id").val(data.d["NewsGroupID"]);
                Load_NewsGroupName_List();
                $("#lookup_news_gp_id").dxLookup('instance').option('value', $("#hf_news_gp_id").val());

                var date = new Date(JsonDateToFormat(data.d["PublishOn"], 'YYYY-MM-DD'));
                $("#dt_date").dxDateBox({
                    type: "date",
                    value: date
                });

                $("#tb_coverphoto").val(data.d["CoverPhotoURL"]);
                $("#tb_tag").val(data.d["Tags"]);
                $("#hf_status_id").val(data.d["Status"]);
                
                $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());

                $("#tb_info").val(data.d["AuthorInfo"]);

                $("#tb_body").val(data.d["Body"]);
                if (tinymce.get('tb_body') != null)
                    tinymce.get('tb_body').setContent(data.d["Body"]);

                $("#tb_newsno").val(data.d["NewsNo"]);
                $("#tb_remark").val(data.d["Remark"]);

                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                //Order Image Upload

                //------Attachment-------
                request_attachment_id = data.d["NewsID"];
                request_attachment_type = "News";
               // request_attachment_no = data.d["OrderNo"];
                Load_Attachment();
                // ---------------------------------------------------

                //------AttachmentRefresh()------- 
                getImage();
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





function GoNewsGroupName() {
    window.open('newsgroup_detail?id=' + group_id, '_blank');
}


checkedSinglePage();
function UrlClose() {


    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/news');
    }
    else {
        window.close();
    }

}


//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/Single_Portal/WebServices/WebService_News.asmx/do_single_search",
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

//#region Order Image
function UploadAttachment() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please.First,Save News Information.");
    else {
        request_attachment_id = $("#tb_id").val();
        request_attachment_type = "News";
        
        window.open('attachment?id=' + $("#tb_id").val()  + '&UserId=' + get_current_user_id() + '&refType=News', '_blank');
    }

}


//#region Barcode
function UploadBarcode() {
    if ($("#tb_id").val() == "")
        ShowErrorBoxMessage("Please.First,Save News Information.");
    else
        window.open('attachment?id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=News', '_blank');
}

function getImage() {
    $.ajax({
        url: baseUrl() + "WebServices/WebService_Attachment.asmx/getAllAttachment",
        data: "{ " +
            "'record_type':'" + "News" + "' " +
            ",'record_id':'" + $("#tb_id").val() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                $("#item_barcode_zone").css("display", "block");
                $("#barcode_item_image").css("display", "none");
                $("#barcode_drop_zone").css("display", "block");
                $.each(data.d, function (key, val) {

                    if (data.d[key]['RefType'] == "Order Barcode") {
                        var image_name = data.d[key]['ImageName'].split('/')[0];
                        $("#tb_imageid").val(data.d[key]['ID']);
                        $("#Ref_type").val(data.d[key]['RefType']);
                        //var src = "/PortalAdministration/img/Log_OrderBarcode/" +image_name;
                        var src = "http://" + data.d[key]['Path'];
                        $("#item_barcode_zone").css("display", "block");
                        $("#barcode_item_image").css("display", "block");
                        $("#barcode_drop_zone").css("display", "none");
                        $("#bind_item_image_src").attr("src", src);

                    }

                });

            }
            else {
                ShowBoxMessage("Oops, we can't find the record.");
            }

        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}

function changeItemImage() {

    $("#item_image_zone").css("display", "block");
    $("#bind_item_image").css("display", "none");
    window.open('attachment?id=' + $("#tb_id").val() + '&UserId=' + get_current_user_id() + '&refType=News', '_blank');
    GetOrder($("#tb_order_id").val());
}

function deleteImage() {
    if ($("#tb_id").val() == "") {
        ShowBoxMessage("Oops, There is no data. ");
    }
    else {
        ShowConfirmation("Are you sure you want to delete?", "DeleteImage");
    }
}

function DeleteImage() {

    $.ajax({
        url: baseUrl() + "WebServices/WebService_Image.asmx/DeleteImage",
        data: "{ " +
            "'ImageID':'" + $("#tb_imageid").val() + "' " +
            ",'RefType':'" + $("#Ref_type").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == 'Success') {
                $("#item_image_zone").css("display", "block");
                $("#image_item").css("display", "block");
                GetNews($("#tb_id").val());
                ShowSuccessMessage("Deleted.");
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
