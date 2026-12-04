/* URL and Title of Order Page Edit */
$('title').html(get_current_organization_title() + "Lab Invoice Result Detail");
$('#menu_outside_data').addClass('active-sub');
$('#menu_outside_data_group').addClass('in');
$('#menu_result').addClass('active-link');
AutoScrollToGroupMenu('menu_result');

$("#tab-main").tabs();

function ConvertDate(sdate) {
    const date = new Date(sdate);
    var month = date.getMonth() + 1;
    var dd = date.getDate();
    var output = date.getFullYear() + '/' +
        (month < 10 ? '0' : '') + month + '/' + (dd < 10 ? '0' : '') + dd;
    return output;
}



function Save_order_item() {
    DoLog("<-- Save order item :: Start");
    if ($("#tb_id").val() == '' || $("#tb_id").val() == undefined)
        SaveInvoice("Item");
    else
        Save_Item($("#tb_item_id").val(), $("#hf_item_id").val(), $("#hf_itemunit_id").val(), $("#tb_price").val(), $("#hf_qty_id").val(), $("#tb_cost").val(), $("#hf_price_id").val(), parseFloat($("#hf_price_id").val()) * parseFloat($("#tb_cost").val()) / 100, $("#tb_amount").val(), $("#tb_remark").val(), /*$('#hf_requestby_id').val()*/ $('#hf_addtype_id').val(), /*add_date*/ $('#hf_addtype_id').val(), $('#hf_addtype_id').val());
    DoLog("--> Save order item :: End ");
}


//Region When Load Page  this section will do 
if (GetURLData('id') != null && GetURLData('id') != "") {

   
    GetInvoiceDetail(GetURLData('id'));

}


//endregion



function GetInvoiceDetail(id) {
    DoLog("<-- Get Invoice Result Detail :: Start");
    $("#panel_list_background").loading();
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetInvoice",
        data: "{ " +
            "'invoice_id':'" + id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                $("#tb_id").val(data.d["InvoiceID"]);
                $("#tab_detail_header").html(data.d["InvoiceNo"]);
                $("#tb_no").val(data.d["InvoiceNo"]);
              $("#tb_invNo").html(data.d["InvoiceNo"]);
                $("#tb_invNo_bredcrud").css("display", "block");
                $('title').html(data.d["InvoiceNo"] + " | Invoice Result Detail");
                
                
                
                $("#tb_patient_age").val(data.d["PatientAge"]);
                
               
                var StartOn = new Date(JsonDateToFormat(data.d["InvoiceDate"]));
                
               
             
                BindInvoiceItem(data.d["InvoiceID"]);

     
                $("#tb_inv_remark").val(data.d["Remark"]);
                $("#Invoice_date").val(ConvertDate(StartOn));
                $("#patientName").val(data.d["PatientSubName"]);
                $("#referDoctor").val(data.d["DoctorName"]);
         
               
                $("#lbl_created").text("စာရင်းသွင်းသူ : " + data.d["CreatedByCode"] + " on " + JsonDateToFormat(data.d["CreatedOn"], 'DD/MM/YYYY HH:mm'));
                $("#lbl_modified").text("ပြင်ဆင်သူ : " + data.d["ModifiedByCode"] + " on " + JsonDateToFormat(data.d["ModifiedOn"], 'DD/MM/YYYY HH:mm'));
                $("ul.parsley-errors-list").css("display", "none");
                ShowSuccessMessage("Loaded.");
            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Get Invoice Result Detail :: End ");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}
//#endregion



function UrlClose() {

    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/lab_invoices');
    }
    else {
        window.close();
    }

}






function BindInvoiceItem(invoice_id) {

    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/GetAllInvoiceResultDataJSONbyOrder",
        data: "{ " +
            "'invoice_id':'" + invoice_id + "' " +
            ",'RequestID':'" + get_current_user_id() + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {

                rebuild__invoice_item_table(data.d);
                var innerText, invoiceListCount;
                invoiceListCount = JSON.parse(data.d);

                if (invoiceListCount.length > 0) {
                    innerText = "Result - " + "(" + invoiceListCount.length + ")";
                } else {
                    innerText = "Result";
                }

                $("#gv_item").find(".modal-title").html(innerText);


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
var Column2s = [];
function Build_ColumnHeader2() {

    Column2s = [
        //{
        //    dataField: "ItemGroupName",
        //    caption: "Category",
        //    cssClass: 'cls',
        //    allowHeaderFiltering: true,
        //    groupIndex: 0
        //},

        {
            caption: "Item Name",
            dataField: "ItemName",
            allowHeaderFiltering: false,
           
            allowEditing: false,
        },
       
        {
            dataField: "Result",
            caption: "Result",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            
         
        },    {
            dataField: "Reference",
            caption: "Reference",
            allowHeaderFiltering: true,
            cssClass: 'cls',
           
            
        },  {
            dataField: "isNotDoctorIncentive",
            caption: "Refer Outsite",
            allowHeaderFiltering: true,
            cssClass: 'cls',
            width: "15%",
            
        },

        {
            caption: "Unit",
            dataField: "UomLabel",
            allowHeaderFiltering: false,
           width:"10%",
            allowEditing: false,
        }


       
       

    ];


}
var Something2;
function rebuild__invoice_item_table(data) {

    Build_ColumnHeader2();
    var result = "";
    if (data != "") {
        result = JSON.parse(data);
    }


    $(".acceptCount").text(result.length);
    var dataGrid = $("#gv_item").dxDataGrid({
        dataSource: result,
        showBorders: true,
        rowAlternationEnabled: true,
        keyExpr: "ResultID",
        selection: {
            mode: "single"
        },
        "export": {
            enabled: false,
            fileName: "Request Item  List",
            allowExportSelectedData: false
        },
        headerFilter: {
            visible: true
        },
        hoverStateEnabled: true,
        paging: {
            pageSize: 20
        },
        pager: {
            showPageSizeSelector: true,
            allowedPageSizes: [10, 20, 30, 40],
            showInfo: true,
            visible: false

        },
        onToolbarPreparing: function (e) {
            var dataGrid = e.component;
            e.toolbarOptions.items.unshift({
                location: "before",
                template: function () {
                    return $("<span/>")
                        .addClass("modal-title")
                        .text("Invoice");
                }
            });
        },
        wordWrapEnabled: true,
        allowColumnReordering: true,
        allowColumnResizing: true,
        columnResizingMode: "nextColumn",
        columnMinWidth: 50,
        columnAutoWidth: false,
        showColumnLines: true,

        searchPanel: {
            visible: false
        }, columns: Column2s
        ,
        editing: {
            mode: "form",
            useIcons: true,
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: false,
            confirmDelete: true,
        },
      
        onInitNewRow: function (e) {
           
        },
        onEditingStart: function (e) {
            editRowKey = e.key;

            //Something = e.row.rowIndex;Load_uon_Lists(e.data["ItemID"]);
            
        }, onRowUpdating: function (e) {

            var _Reference = e.oldData["Reference"]; if (e.newData["Reference"] != null) _Reference = e.newData["Reference"];
            var _Result = e.oldData["Result"]; if (e.newData["Result"] != null) _Result = e.newData["Result"];
            var _isNotIncentive = e.oldData["isNotDoctorIncentive"]; if (e.newData["isNotDoctorIncentive"] != null) _isNotIncentive = e.newData["isNotDoctorIncentive"];
            var _isNotIncentiveString = _isNotIncentive.toString();;

            Save_Item(e.oldData["ResultID"], _Reference, _Result, _isNotIncentiveString);
           
        },
   
        groupPanel: {
            visible: false
        },
        onEditorPrepared: function (options) {
            if (options.parentType == 'dataRow') {

                
                
            }
        },

        onRowClick: function (selectedItems) {
            var data = selectedItems.key;
            if (data) {

                //GetInvoiceItemsDetail(data)

            }
        },
    }).dxDataGrid("instance");

}



function Save_Item(_resultID, _Reference, _Result, _isNotIncentive) {
    var isConcurrent = IsAnotherUserLogin();
    if (!isConcurrent) {
       
        $("#panel_list_background_New_order_Item").loading();
       

        $.ajax({
            url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoiceItem.asmx/SaveInvoiceResultItem",
            data: "{ " +
                "'ResultID':'" + _resultID + "' " +
                ",'user_id':'" + get_current_user_id() + "' " +
                ",'Result':'" + _Result + "' " +
                ",'Reference':'" + _Reference + "' " +
                ",'isNotIncentive':'" + _isNotIncentive + "' " +
                
                " }",
            dataType: 'json',
            type: "POST",
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.d.toString().split('~')[0] == "Success") {

                    ShowSuccessMessage("Saved.");
                  
                    NewInvoiceItem();
                    BindInvoiceItem($("#tb_id").val());
                    

                }

                else {
                    ShowErrorBoxMessage("Oops. " + data.d.toString().split('~')[1]);
                }
            },
            error: function (xhr, msg) {
                LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

            }
        });

        $("#panel_list_background_New_order_Item").loading('stop');
    }
}




//shortcut

function GoPageResult() {
    if ($('#tb_id').val() == "" || $('#tb_id').val() == null) {
        ShowErrorBoxMessage("Oops. " + "Please Save the Invoice first.");
    }
    else
        window.open('report_labResult?id=' + $('#tb_id').val());
}

//end

