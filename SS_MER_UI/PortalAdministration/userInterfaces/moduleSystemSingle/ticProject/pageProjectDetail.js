$('title').html(get_current_organization_title() + "Project Detail");

$('#menu_system').addClass('active-sub');
$('#menu_system_group').addClass('in');
$('#menu_projects').addClass('active-link');


$("#tab-main").tabs();



var user_Control = [];
user_Control = JSON.parse(localStorage.getItem('UserControl'));

if (user_Control != null) {
    if (user_Control.AllowCreate) {
        $(".usercontrol_create").css("display", "block");
    }
    if (user_Control.AllowDelete) {
        $(".usercontrol_delete").css("display", "block");
    }

};


tinymce.init({
    selector: '#tb_des',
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


if (GetURLData('id') != null && GetURLData('id') != "") {
    GetProject(GetURLData('id'));
    // request_attachment_type = "Project";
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

var start_on = ConvertDate(new Date());

$("#dt_start_on").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "yyyy/MM/dd",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        start_on = ConvertDate($("#dt_start_on").dxDateBox('instance').option('value'));
    }
});

var end_on = ConvertDate(new Date());

$("#dt_end_on").dxDateBox({
    applyValueMode: "useButtons",
    displayFormat: "yyyy/MM/dd",

    type: "date",
    value: new Date(),
    //max: new Date(),
    min: new Date(1900, 0, 1),
    onValueChanged: function (data) {
        end_on = ConvertDate($("#dt_end_on").dxDateBox('instance').option('value'));
    }
});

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

function SaveProject() {
    if (SaveRecordVerification() == false)
        return;
    Pace.start();
    if (status_id == null || status_id == "") {
        status_id = "New";
    }
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Projects.asmx/SaveProject",
        data: "{ " +
            "'pro_id':'" + $("#tb_id").val() + "' " +
            ",'user_id':'" + get_current_user_id() + "' " +
            ",'title':'" + $("#tb_pro_title").val() + "' " +
            ",'code':'" + $("#tb_pro_code").val() + "' " +
            ",'start_on':'" + start_on + "' " +
            ",'end_on':'" + end_on + "' " +
            ",'company_id':'" + company_id + "' " +
            ",'pro_type':'" + $("#tb_pro_type").val() + "' " +
            ",'pro_status':'" + status_id + "' " +
            ",'desc':'" + esc_quot(tinyMCE.get('tb_des').getContent()) + "' " +
            ",'remark':'" + esc_quot($("#tb_remark").val()) + "' " +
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

                window.history.replaceState({}, document.title, "projectdetail?id=" + data.d.toString().split('~')[1]);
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

    $("#tab_detail_header").html('Create New Project');
    $("#tb_id").val("");
    $("#tb_pro_title").val("");
    $("#tb_pro_code").val("");

    var start_on = ConvertDate(new Date());

    $("#dt_start_on").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "yyyy/MM/dd",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            start_on = ConvertDate($("#dt_start_on").dxDateBox('instance').option('value'));
        }
    });

    var end_on = ConvertDate(new Date());

    $("#dt_end_on").dxDateBox({
        applyValueMode: "useButtons",
        displayFormat: "yyyy/MM/dd",

        type: "date",
        value: new Date(),
        //max: new Date(),
        min: new Date(1900, 0, 1),
        onValueChanged: function (data) {
            end_on = ConvertDate($("#dt_end_on").dxDateBox('instance').option('value'));
        }
    });

    $("#hf_company_name").val("");

    $("#tb_pro_type").val("");

    //  status_id = "New";

    $("#hf_status_id").val("New");
    FinalStatus();
    if (tinymce.get('tb_des') != null)
        tinymce.get('tb_des').setContent('');
    $("#tb_des").val("");
    $("#tb_remark").val("");
    

    Load_Company_Name_List();
    

    $("#lbl_created").text("");
    $("#lbl_modified").text("");
    $("#lbl_lastlogin").text("");

    $('.parsley-errors-list').hide();

    

    $('#dialogBox_Detail_Form').modal('show');

    window.history.replaceState({}, document.title, "project_detail");

    $("#tb_pro_title").focus();
    //for focus on first page load
    $('#dialogBox_Detail_Form').on('shown.bs.modal', function () {
        $(this).find('#tb_pro_title').focus();
    });


}
//#endregion


//#region Delete

function DeleteRecordConfirmation() {
    ShowConfirmation("Are you sure you want to delete?", "DeleteProject");
}
function DeleteProject() {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Projects.asmx/DeleteProject",
        data: "{ " +
            "'pro_id':'" + $("#tb_id").val() + "' " +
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
            else if (data.d.toString().split('~')[0] == "Error"){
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
function GetProject(id) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Projects.asmx/GetProject",
        data: "{ " +
            "'pro_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                $("#tb_id").val(data.d["ProjectID"]);

                $("#tab_detail_header").html(data.d["tb_pro_title"]);

                $("#tb_pro_title").val(data.d["ProjectTitle"]);
                $("#tb_pro_code").val(data.d["ProjectCode"]);

                var start_on = new Date(JsonDateToFormat(data.d["StartOn"], 'YYYY-MM-DD'));
                $("#dt_start_on").dxDateBox({
                    type: "date",
                    value: start_on
                });

                var end_on = new Date(JsonDateToFormat(data.d["EndOn"], 'YYYY-MM-DD'));
                $("#dt_end_on").dxDateBox({
                    type: "date",
                    value: end_on
                });

                $("#hf_company_name").val(data.d["CompanyID"]);

                $("#tb_pro_type").val(data.d["ProjectType"]);

                $("#hf_status_id").val(data.d["ProjectStatus"]);
                FinalStatus();
                $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());

                $("#tb_des").val(data.d["Description"]);


                if (tinymce.get('tb_des') != null)
                    tinymce.get('tb_des').setContent(data.d["Description"]);


                $("#tb_remark").val(data.d["Remark"]);
                
                $("#lbl_created").text("CreatedBy : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ModifiedBy : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));

                $("#lookup_company_name").dxLookup('instance').option('value', $("#hf_company_name").val());
               
                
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


FinalStatus();
var status_id = '';
function FinalStatus() {
    var result = [{
        "StatusID": "New",
        "StatusName": "New"
    },
    {
        "StatusID": "Pending",
        "StatusName": "Pending"
    },
    {
        "StatusID": "Developing",
        "StatusName": "Developing"
    },

    {
        "StatusID": "Support",
        "StatusName": "Support"
    },
    {
        "StatusID": "Completed",
        "StatusName": "Completed"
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
                status_id = "Active";
            }
            else {
                status_id = $("#lookup_status").dxLookup("instance").option('value');
            }
        }


    });
    if ($("#hf_status_id").val() != null || $("#hf_status_id").val() != "") {
        $("#lookup_status").dxLookup('instance').option('value', $("#hf_status_id").val());
    }

}


var company_id = "";
Load_Company_Name_List();
function Load_Company_Name_List() {
    Pace.start();
    $.ajax({

        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_SysCompany.asmx/GetAllcompanyJSON",
        data: JSON.stringify({
            RequestID: get_current_user_id()
        }),
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#lookup_company_name").dxLookup({
                    items: result,
                    showClearButton: true,
                    valueExpr: 'CompanyID',
                    closeOnOutsideClick: true,
                    displayExpr: function (item) {
                        if (!item) {
                            return "";
                        }

                        return item.CompanyName;
                    },
                    placeholder: "Choose Company Name",

                    showPopupTitle: false,
                    onValueChanged: function (e) {
                        if (e.value === "null" || e.value == null) {
                            company_id = "";
                        }
                        else {
                            company_id = $("#lookup_company_name").dxLookup("instance").option('value');
                        }
                    }


                });
                if ($("#hf_company_name").val() != null || $("#hf_company_name").val() != "") {
                    $("#lookup_company_name").dxLookup('instance').option('value', $("#hf_company_name").val());
                }

            }
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}


function GoCompanyDetail() {
    window.open('syscompany?id=' + company_id, '_blank');
}
checkedSinglePage();

function UrlClose() {

   
        if ($("#chk_single_page").is(":checked")) {
            GotoPage('Portal/projects');
        }
        else {
            window.close();
        }
   
}




//#region Single Search

function do_single_search() {
    Pace.start();

    $.ajax({
        url: baseUrl() + "Modules/SYSTEM/WebServices/WebService_Projects.asmx/do_single_search",
        data: "{ " +
            "'search_text':'" + $("#tb_single_search").val() + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d.toString().split('~')[0] == "1") {
                GetProject(data.d.toString().split('~')[1]);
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



