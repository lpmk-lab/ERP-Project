$('title').html(get_current_organization_title() + "Sale Report by Item List");


$('#menu_finance_data').addClass('active-sub');
$('#menu_finance_data_group').addClass('in');
$('#menu_sale_report_byItem').addClass('active-link');

function UrlClose() {
    if ($("#chk_single_page").is(":checked")) {
        GotoPage('Portal/sale_report_byitem');
    }
    else {
        window.close();
    }

}