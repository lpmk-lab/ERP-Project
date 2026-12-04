
$('title').html(get_current_organization_title() + "Invoice Report");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_lab_invoice').addClass('active-link');

if (GetURLData('id') != null && GetURLData('id') != "") {
    GeInvoiceReport(GetURLData('id'));
    lookup_invoice();
}
else {
    GeInvoiceReport(GetURLData('id'));
    lookup_invoice();
}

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
    var output = (dd < 10 ? '0' : '') + dd + '/' + (month < 10 ? '0' : '') + month + '/' + +date.getFullYear() +
        " " + strTime;
    return output;
}

function GeInvoiceReport(id) {
    DoLog("<-- Ge Invoice Report :: Start");
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_EMRInvoice.asmx/GetInvoiceReport",
        data: "{ " +
            "'invoice_id':'" + id + "' " +
            " }",
        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            $("#panel_list_background").loading('stop');
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#patient_name").html(result["CustomerName"]);
                $("#patient_no").html(result["Phone"]);
                $("#sale_person").html(result["SalePerson"]);
                $("#address_no").html(result["Address"]);
                $("#invoice_no").html(result["InvoiceNo"]);
                //$("#order_status").html(result["InvoiceStatus"]);              
                $("#invoice_date").html(result["BillingDate"]);
                $("#item").html(result["Item"]);
                $("#BranchType").html(result["BranchType"]);
                $("#Branchaddress").html(result["BranchAddress"]);
                $("#sub_total").html(result["SubTotal"]);
                $("#payment").html(result["InvoicePayment"]);
                $("#total").html(result["Balance"]);
                $("#doctor").html(result["doctor"]);
                $("#patient_age").html(result["PatientAge"]);
                $("#dis").html(result["Discount"]);
                $("#Final_balance").html(result["Balance"]);
              
                var today = new Date();
                var date_now = ConvertDateTime(today);

                $("#print_on_date").html(date_now);


            }
            else {
                ShowBoxMessage("Oops, we can't find the record. ");
            }
            DoLog("--> Ge Invoice Report :: End");
        },
        error: function (xhr, msg) {
            LogJSError('Web Service Fail: ' + msg + '\n' + xhr.responseText);

        }
    });
}