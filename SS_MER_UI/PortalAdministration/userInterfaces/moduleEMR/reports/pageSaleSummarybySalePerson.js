/* URL and Title of Invoice Page Edit */
$('title').html(get_current_organization_title() + "Sale Summary By Sale Person Report");
$('#menu_billing_data').addClass('active-sub');
$('#menu_billing_data_group').addClass('in');
$('#menu_sale_report_byTotalCount').addClass('active-link');
AutoScrollToGroupMenu('menu_sale_report_byTotalCount');


if (GetURLData('fromDate') != null &&
    GetURLData('toDate') != null&&
    GetURLData('counterType') != null &&
    GetURLData('totalAmount') != null &&
    GetURLData('salePerson') != null &&
    GetURLData('totalPatient') != null) {  
    GeInvoiceReport(GetURLData('fromDate'), GetURLData('toDate'), GetURLData('counterType'), GetURLData('totalAmount'), GetURLData('totalPatient'), GetURLData('salePerson'));
}
else {
    //GeInvoiceReport();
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

function GeInvoiceReport(fromDate, toDate, counterType, totalAmount, totalPatient, salePerson) {
    Pace.start();
    $.ajax({
        url: baseUrl() + "Modules/EMR/WebServices/WebService_Sale_Report.asmx/GetSaleSummaryBySalePerson",
        data: "{ " +
            "'fromDate':'" + ConvertDateTime(fromDate)  + "' " +
            ",'toDate':'" + ConvertDateTime(toDate) + "' " +
            ",'counterType':'" + counterType + "' " +
            ",'totalAmount':'" + totalAmount + "' " +
            ",'totalPatient':'" + totalPatient + "' " +
            ",'salePerson':'" + salePerson + "' " +
            ",'userId':'" + get_current_user_id() + "' " +
            " }",

        dataType: 'json',
        type: "POST",
        contentType: "application/json; charset=utf-8",
        success: function (data) {
            if (data.d != null) {
                var result = JSON.parse(data.d);
                $("#item").html(result["Item"]);
                var today = new Date();
                var date_now = ConvertDateTime(today);

                $("#user_name").html(result["UserName"]);
                $("#print_on_date").html(date_now);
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





